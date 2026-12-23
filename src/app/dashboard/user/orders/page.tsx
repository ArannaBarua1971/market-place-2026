"use client"

import { PackageCheck, Star } from "lucide-react"
import { Button } from "@/components/common/Button"
import { StatusBadge } from "@/components/common/StatusBadge"
import { useEffect, useState } from "react"
import { getUserOrders } from "@/lib/api/OrderApi"
import { authClient } from "@/lib/auth-client"
import { IListing, IOrder } from "@/lib/type"

interface OrderType extends IOrder{
  productDetails:IListing
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<OrderType[]>([])
  const [loading, setLoading] = useState(true)

  const { data: session, isPending } = authClient.useSession()

  useEffect(() => {
    if (isPending) return

    if (!session?.user.id) {
      setLoading(false)
      return
    }

    const getAllOrderData = async () => {
      try {
        const res = await getUserOrders(session.user.id)

        if (res.ok) {
          setOrders(res.data ?? [])
        }
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    getAllOrderData()
  }, [session?.user.id, isPending])

  if (isPending || loading) {
    return <p>Loading orders...</p>
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-lg font-semibold tracking-tight">My Orders</h1>

      {orders.length === 0 ? (
        <p className="text-sm text-muted-foreground">No orders found.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {orders.map((order) => {
            const listing = order.productDetails

            return (
              <li
                key={order._id?.toString()}
                className="rounded-xl border bg-background p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 gap-3">
                    <img
                      src={listing?.images?.[0] ?? "/placeholder.png"}
                      alt={listing?.title ?? ""}
                      className="size-14 shrink-0 rounded-lg border bg-muted object-cover"
                    />

                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">
                        {order._id?.toString()}
                      </p>

                      <p className="mt-0.5 truncate text-sm font-medium sm:text-base">
                        {listing?.title}
                      </p>

                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <StatusBadge status={order.paymentStatus} />
                        <StatusBadge status={order.status} />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    <p className="text-base font-semibold">
                      ৳{order.amount.toLocaleString("en-US")}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      <Button
                        href={`/dashboard/user/orders/${order._id?.toString()}`}
                        variant="outline"
                        size="sm"
                      >
                        View Details
                      </Button>

                      {order.status === "shipped" && (
                        <Button size="sm">
                          <PackageCheck />
                          Mark as Delivered
                        </Button>
                      )}

                      {order.status === "delivered" && (
                        <Button size="sm">
                          <Star />
                          Leave a Review
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}