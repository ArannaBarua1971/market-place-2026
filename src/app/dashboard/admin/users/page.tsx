"use client"

import { useState } from "react"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { StatusBadge } from "@/components/common/StatusBadge"
import { listings } from "@/lib/sample-listings"
import { orders } from "@/lib/sample-orders"
import { receivedOrders } from "@/lib/sample-seller"
import { users } from "@/lib/sample-users"
import type { IUser } from "@/lib/type"

const allOrders = [...orders, ...receivedOrders]
const userAccounts = users.filter((user) => user.role === "user")

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", { timeZone: "UTC" })
}

export default function AdminUsersPage() {
  const [query, setQuery] = useState("")
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const normalized = query.trim().toLowerCase()
  const filtered = normalized
    ? userAccounts.filter(
        (user) =>
          user.name.toLowerCase().includes(normalized) ||
          user.email.toLowerCase().includes(normalized),
      )
    : userAccounts

  function toggleDetails(user: IUser) {
    const id = user._id?.toString() ?? ""
    setExpandedId((current) => (current === id ? null : id))
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-lg font-semibold tracking-tight">Manage Users</h1>

      <div className="sm:max-w-xs">
        <Input
          type="search"
          placeholder="Search by name or email…"
          aria-label="Search users"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-xl border bg-background p-4 text-sm text-muted-foreground">
          No users match your search.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {filtered.map((user) => {
            const id = user._id?.toString() ?? ""
            const expanded = expandedId === id
            const userOrders = allOrders.filter(
              (order) => order.buyerId.toString() === id,
            )

            return (
              <li
                key={id}
                className="rounded-xl border bg-background p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold uppercase">
                      {initials(user.name)}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-medium sm:text-base">
                          {user.name}
                        </p>
                        {user.isBanned && (
                          <span className="rounded-full border border-destructive/30 px-2 py-0.5 text-xs font-medium text-destructive">
                            banned
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {user.email}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Joined {formatDate(user.createdAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleDetails(user)}
                    >
                      {expanded ? "Hide Details" : "View Details"}
                    </Button>
                    <Button variant="outline" size="sm">
                      {user.isBanned ? "Unban" : "Ban"}
                    </Button>
                    {!user.isBanned && (
                      <Button size="sm">Promote to Seller</Button>
                    )}
                  </div>
                </div>

                {expanded && (
                  <div className="mt-3 flex flex-col gap-3 border-t pt-3">
                    <dl className="grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
                      <div className="flex gap-2">
                        <dt className="text-muted-foreground">Email:</dt>
                        <dd>{user.email}</dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="text-muted-foreground">Role:</dt>
                        <dd>{user.role}</dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="text-muted-foreground">Phone:</dt>
                        <dd>{user.phone ?? "—"}</dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="text-muted-foreground">Address:</dt>
                        <dd>{user.address ?? "—"}</dd>
                      </div>
                    </dl>

                    <div className="flex flex-col gap-2">
                      <h2 className="text-xs font-semibold uppercase text-muted-foreground">
                        Their Orders
                      </h2>
                      {userOrders.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                          No orders yet.
                        </p>
                      ) : (
                        <ul className="flex flex-col gap-2">
                          {userOrders.map((order) => {
                            const listing = listings.find(
                              (item) =>
                                item._id?.toString() ===
                                order.listingId.toString(),
                            )
                            return (
                              <li
                                key={order._id?.toString()}
                                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 text-sm"
                              >
                                <div className="min-w-0">
                                  <p className="font-medium">
                                    {listing?.title ?? order.listingId.toString()}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    {order._id?.toString()} ·{" "}
                                    {formatDate(order.createdAt)}
                                  </p>
                                </div>
                                <div className="flex shrink-0 items-center gap-2">
                                  <StatusBadge status={order.paymentStatus} />
                                  <span className="font-semibold">
                                    ৳{order.amount.toLocaleString("en-US")}
                                  </span>
                                </div>
                              </li>
                            )
                          })}
                        </ul>
                      )}
                    </div>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
