"use client"

import { Heart, Package, Receipt } from "lucide-react"
import type { ObjectId } from "mongodb"
import { useEffect, useState } from "react"
import { ReviewCard } from "@/components/common/ReviewCard"
import { StatCard } from "@/components/common/StatCard"
import { StatusBadge } from "@/components/common/StatusBadge"
import { getUserOverview } from "@/lib/api/OverviewApi"
import { authClient } from "@/lib/auth-client"
import type { IOrder, IReview } from "@/lib/type"

const asId = (value: string) => value as unknown as ObjectId

// Wishlist is not part of the overview endpoint yet, so it stays local.
const wishlist: ObjectId[] = [
  asId("listing-1"),
  asId("listing-2"),
  asId("listing-3"),
  asId("listing-4"),
  asId("listing-5"),
  asId("listing-6"),
  asId("listing-7"),
  asId("listing-8"),
]

// Shape of the document returned by GET /overview/userOverview.
// Dates arrive as ISO strings over the wire.
type OrderStats = {
  totalOrders?: number
  totalPrice?: number
}

type OverviewOrder = Omit<IOrder, "createdAt" | "updatedAt"> & {
  createdAt: string
  updatedAt: string
}

type OverviewReview = Omit<IReview, "createdAt"> & {
  createdAt: string
}

type UserOverview = {
  orderStats?: OrderStats[]
  recentOrders?: OverviewOrder[]
  recentReviews?: OverviewReview[]
}

export default function DashboardUserPage() {
  const [overview, setOverview] = useState<UserOverview | null>(null)
  const [loading, setLoading] = useState(true)

  const { data: session, isPending } = authClient.useSession()

  useEffect(() => {
    if (isPending) return

    if (!session?.user.id) {
      setLoading(false)
      return
    }

    const loadOverview = async () => {
      try {
        const res = await getUserOverview(session.user.id)
        if (res.ok && res.data) {
          setOverview(res.data as UserOverview)
        }
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    loadOverview()
  }, [session?.user.id, isPending])

  const orderStats = overview?.orderStats?.[0]
  const totalOrders = orderStats?.totalOrders ?? 0
  const totalSpent = orderStats?.totalPrice ?? 0
  const wishlistCount = wishlist.length

  const recentOrders: IOrder[] = (overview?.recentOrders ?? []).map((order) => ({
    ...order,
    createdAt: new Date(order.createdAt),
    updatedAt: new Date(order.updatedAt),
  }))

  const recentReviews: IReview[] = (overview?.recentReviews ?? []).map(
    (review) => ({
      ...review,
      createdAt: new Date(review.createdAt),
    }),
  )

  if (isPending || loading) {
    return <p className="text-sm text-muted-foreground">Loading overview...</p>
  }

  return (
    <div className="flex flex-col gap-6">
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Total Orders placed"
          value={String(totalOrders)}
          icon={Package}
        />
        <StatCard
          label="Total Amount Spent"
          value={`৳${totalSpent.toLocaleString("en-US")}`}
          icon={Receipt}
        />
        <StatCard label="Wishlist Count" value={String(wishlistCount)} icon={Heart} />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold">Recent Orders</h2>
        <div className="rounded-xl border bg-background">
          {recentOrders.length === 0 ? (
            <p className="px-4 py-3 text-sm text-muted-foreground">
              No recent orders yet.
            </p>
          ) : (
            <ul>
              {recentOrders.map((order) => (
                <li
                  key={String(order._id)}
                  className="flex items-center justify-between gap-3 border-b px-4 py-3 last:border-b-0"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      {order._id?.toString()}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {order.createdAt.toLocaleDateString("en-US", {
                        timeZone: "UTC",
                      })}{" "}
                      · {order.paymentStatus}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <StatusBadge status={order.status}/>
                    <span className="text-sm font-semibold">
                      ৳{order.amount.toLocaleString("en-US")}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold">Recent Reviews</h2>
        {recentReviews.length === 0 ? (
          <p className="text-sm text-muted-foreground">No reviews yet.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentReviews.map((review) => (
              <ReviewCard key={String(review._id)} review={review} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
