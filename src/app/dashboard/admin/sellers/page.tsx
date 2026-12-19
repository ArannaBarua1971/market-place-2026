"use client"

import { useState } from "react"
import { Button } from "@/components/common/Button"
import { StatusBadge } from "@/components/common/StatusBadge"
import { sellerApplications, users } from "@/lib/sample-users"
import { cn } from "@/lib/utils"
import type { SellerStatus } from "@/lib/type"

type Filter = "all" | SellerStatus

const filters: Filter[] = ["all", "pending", "approved", "rejected"]

const sellerAccounts = users.filter((user) => user.role === "seller")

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

export default function AdminSellersPage() {
  const [filter, setFilter] = useState<Filter>("all")

  const filtered =
    filter === "all"
      ? sellerAccounts
      : sellerAccounts.filter((seller) => seller.sellerStatus === filter)

  const pendingApplications = sellerApplications.filter(
    (application) => application.status === "pending",
  )
  const showApplications = filter === "all" || filter === "pending"

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-lg font-semibold tracking-tight">Manage Sellers</h1>

      <div className="flex w-fit flex-wrap gap-1 rounded-lg border p-1">
        {filters.map((value) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm font-medium capitalize transition-colors",
              filter === value
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {value}
          </button>
        ))}
      </div>

      {showApplications && pendingApplications.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold">
            Pending Applications ({pendingApplications.length})
          </h2>
          <ul className="flex flex-col gap-3">
            {pendingApplications.map((application) => {
              const applicant = users.find(
                (user) => user._id?.toString() === application.userId.toString(),
              )
              return (
                <li
                  key={application._id?.toString()}
                  className="rounded-xl border bg-background p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-medium sm:text-base">
                          {application.businessName}
                        </p>
                        <StatusBadge status={application.status} />
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {applicant?.name ?? application.userId.toString()} ·{" "}
                        {applicant?.email} · Submitted{" "}
                        {formatDate(application.createdAt)}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed">
                        {application.businessDescription}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {application.nidOrDocument}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm">Approve</Button>
                      <Button variant="destructive" size="sm">
                        Reject
                      </Button>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold">
          Sellers ({filtered.length})
        </h2>
        {filtered.length === 0 ? (
          <p className="rounded-xl border bg-background p-4 text-sm text-muted-foreground">
            No sellers with this status.
          </p>
        ) : (
          <ul className="flex flex-col gap-3">
            {filtered.map((seller) => (
              <li
                key={seller._id?.toString()}
                className="rounded-xl border bg-background p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold uppercase">
                      {initials(seller.businessName ?? seller.name)}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-medium sm:text-base">
                          {seller.businessName ?? seller.name}
                        </p>
                        <StatusBadge status={seller.sellerStatus ?? "pending"} />
                      </div>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {seller.name} · {seller.email}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Joined {formatDate(seller.createdAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm">
                      View Listings
                    </Button>
                    <Button variant="outline" size="sm">
                      View Sales
                    </Button>
                    {seller.sellerStatus === "approved" && (
                      <Button variant="destructive" size="sm">
                        Suspend
                      </Button>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
