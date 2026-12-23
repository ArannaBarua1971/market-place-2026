"use client"

import { Suspense } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, Receipt, Wallet } from "lucide-react"
import { Button } from "@/components/common/Button"
import { StatCard } from "@/components/common/StatCard"
import { StatusBadge } from "@/components/common/StatusBadge"
import { listings } from "@/lib/sample-listings"
import { orders } from "@/lib/sample-orders"
import { receivedOrders } from "@/lib/sample-seller"
import { users } from "@/lib/sample-users"

const allOrders = [...orders, ...receivedOrders]

export default function AdminUserDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col gap-4">
          <BackLink />
          <p className="text-sm text-muted-foreground">Loading user…</p>
        </div>
      }
    >
      <UserDetail />
    </Suspense>
  )
}

function BackLink() {
  return (
    <Link
      href="/dashboard/admin/users"
      className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      <ArrowLeft className="size-4" />
      Back to users
    </Link>
  )
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

const formatDate = (date: Date) =>
  date.toLocaleDateString("en-US", { timeZone: "UTC" })

function UserDetail() {
  const params = useParams<{ id: string }>()
  const user = users.find((item) => item._id?.toString() === params?.id)

  if (!user) {
    return (
      <div className="flex flex-col gap-4">
        <BackLink />
        <p className="text-sm text-muted-foreground">User not found.</p>
      </div>
    )
  }

  const userOrders = allOrders
    .filter((order) => order.buyerId.toString() === params?.id)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())

  const paidOrders = userOrders.filter(
    (order) => order.paymentStatus === "paid",
  )
  const totalSpent = paidOrders.reduce((sum, order) => sum + order.amount, 0)

  return (
    <div className="flex flex-col gap-5">
      <BackLink />

      <div className="flex flex-wrap items-center gap-3">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold uppercase">
          {initials(user.name)}
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-lg font-semibold tracking-tight sm:text-xl">
              {user.name}
            </h1>
            {user.isBanned && (
              <span className="rounded-full border border-destructive/30 px-2 py-0.5 text-xs font-medium text-destructive">
                banned
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{user.email}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* User details */}
        <section className="flex flex-col gap-3 lg:col-span-5">
          <h2 className="text-sm font-semibold">User details</h2>
          <div className="rounded-xl border bg-background p-4">
            <dl className="flex flex-col gap-2.5 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Role</dt>
                <dd className="capitalize">{user.role}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Phone</dt>
                <dd>{user.phone ?? "—"}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Address</dt>
                <dd>{user.address ?? "—"}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Joined</dt>
                <dd>{formatDate(user.createdAt)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">User ID</dt>
                <dd className="font-mono text-xs">
                  {user._id?.toString()}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Stats + orders */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          <section className="grid gap-4 sm:grid-cols-2">
            <StatCard
              label="Total Orders"
              value={String(userOrders.length)}
              hint={`${paidOrders.length} paid`}
              icon={Receipt}
            />
            <StatCard
              label="Total Spent"
              value={`৳${totalSpent.toLocaleString("en-US")}`}
              hint="paid orders"
              icon={Wallet}
            />
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold">
              Orders ({userOrders.length})
            </h2>
            {userOrders.length === 0 ? (
              <p className="rounded-xl border bg-background p-4 text-sm text-muted-foreground">
                No orders yet.
              </p>
            ) : (
              <ul className="flex flex-col gap-3">
                {userOrders.map((order) => {
                  const listing = listings.find(
                    (item:any) =>
                      item._id?.toString() === order.listingId.toString(),
                  )
                  const seller = users.find(
                    (item) =>
                      item._id?.toString() === order.sellerId.toString(),
                  )

                  return (
                    <li
                      key={order._id?.toString()}
                      className="rounded-xl border bg-background p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex min-w-0 gap-3">
                          <img
                            src={listing?.images[0]}
                            alt={listing?.title ?? ""}
                            className="size-14 shrink-0 rounded-lg border bg-muted object-cover"
                          />
                          <div className="min-w-0">
                            <p className="text-xs text-muted-foreground">
                              {order._id?.toString()} ·{" "}
                              {formatDate(order.createdAt)}
                            </p>
                            <p className="mt-0.5 truncate text-sm font-medium sm:text-base">
                              {listing?.title ?? order.listingId.toString()}
                            </p>
                            <p className="mt-1 truncate text-xs text-muted-foreground">
                              Seller: {seller?.name ?? order.sellerId.toString()}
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
                          <Button
                            href={`/dashboard/user/orders/${order._id?.toString()}`}
                            variant="outline"
                            size="sm"
                          >
                            View Details
                          </Button>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
