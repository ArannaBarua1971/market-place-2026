"use client"

import { useCallback, useEffect, useState } from "react"
import { Button } from "@/components/common/Button"
import { StatusBadge } from "@/components/common/StatusBadge"
import {
  banSeller,
  getAllSellers,
  reviewSellerApplication,
  suspendSeller,
} from "@/lib/api/sellerApi"
import { cn } from "@/lib/utils"
import type { IUser, SellerStatus } from "@/lib/type"

type Filter = "all" | SellerStatus

const filters: Filter[] = ["all", "pending", "approved", "rejected"]

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

function formatDate(date?: Date) {
  if (!date || Number.isNaN(date.getTime())) return ""
  return date.toLocaleDateString("en-US", { timeZone: "UTC" })
}

export default function AdminSellersPage() {
  const [filter, setFilter] = useState<Filter>("all")
  const [sellers, setSellers] = useState<IUser[]>([])
  const [notice, setNotice] = useState("")
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)

  const loadSellers = useCallback(async () => {
    const status = filter === "all" ? undefined : filter
    const res = await getAllSellers(status)
    if (!res.ok) {
      setNotice(res.message ?? "Could not load sellers.")
      setLoading(false)
      return
    }
    setNotice("")
    setSellers(res.data ?? [])
    setLoading(false)
  }, [filter])

  useEffect(() => {
    loadSellers()
  }, [loadSellers])

  // Runs an action, surfaces its error, then reloads the list.
  const run = async (
    action: () => Promise<{ ok: boolean; message?: string }>,
    fallback: string,
  ) => {
    setBusy(true)
    setNotice("")
    const res = await action()
    if (!res.ok) {
      setNotice(res.message ?? fallback)
      setBusy(false)
      return
    }
    await loadSellers()
    setBusy(false)
  }

  const review = (userId: string, action: "approve" | "reject") =>
    run(
      () => reviewSellerApplication(userId, action),
      `Could not ${action} this application.`,
    )

  const toggleSuspend = (seller: IUser) => {
    const id = seller._id?.toString()
    if (!id) return
    run(
      () => suspendSeller(id, !seller.suspended),
      "Could not update this seller.",
    )
  }

  const toggleBan = (seller: IUser) => {
    const id = seller._id?.toString()
    if (!id) return
    run(
      () => banSeller(id, !seller.isBanned),
      "Could not update this seller.",
    )
  }

  const pendingApplications = sellers.filter(
    (seller) => seller.sellerStatus === "pending",
  )
  const showApplications = filter === "all" || filter === "pending"

  const filtered =
    filter === "all"
      ? sellers
      : sellers.filter((seller) => seller.sellerStatus === filter)

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-lg font-semibold tracking-tight">Manage Sellers</h1>

      {notice && (
        <p
          role="alert"
          className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
        >
          {notice}
        </p>
      )}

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
              const id = application._id?.toString() ?? ""
              return (
                <li
                  key={id}
                  className="rounded-xl border bg-background p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-medium sm:text-base">
                          {application.businessName ?? application.name}
                        </p>
                        <StatusBadge status={application.sellerStatus ?? "pending"} />
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {application.name} · {application.email} · Submitted{" "}
                        {formatDate(application.createdAt)}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed">
                        {application.businessDescription}
                      </p>
                      {application.nid && (
                        <p className="mt-1 text-xs text-muted-foreground">
                          {application.nid}
                        </p>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        disabled={busy}
                        onClick={() => review(id, "approve")}
                      >
                        Approve
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        disabled={busy}
                        onClick={() => review(id, "reject")}
                      >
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
        {loading ? (
          <p className="rounded-xl border bg-background p-4 text-sm text-muted-foreground">
            Loading sellers…
          </p>
        ) : filtered.length === 0 ? (
          <p className="rounded-xl border bg-background p-4 text-sm text-muted-foreground">
            No sellers with this status.
          </p>
        ) : (
          <ul className="flex flex-col gap-3">
            {filtered.map((seller) => {
              const id = seller._id?.toString() ?? ""
              return (
                <li
                  key={id}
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
                          {seller.suspended && (
                            <span className="rounded-full border border-amber-500/40 px-2 py-0.5 text-xs font-medium text-amber-600 dark:text-amber-400">
                              suspended
                            </span>
                          )}
                          {seller.isBanned && (
                            <span className="rounded-full border border-destructive/30 px-2 py-0.5 text-xs font-medium text-destructive">
                              banned
                            </span>
                          )}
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
                      <Button
                        href="/dashboard/admin/listings"
                        variant="outline"
                        size="sm"
                      >
                        View Listings
                      </Button>
                      <Button
                        href="/dashboard/admin/orders"
                        variant="outline"
                        size="sm"
                      >
                        View Sales
                      </Button>
                      {seller.sellerStatus === "approved" && (
                        <>
                          <Button
                            variant="outline"
                            size="sm"
                            disabled={busy}
                            onClick={() => toggleBan(seller)}
                          >
                            {seller.isBanned ? "Unban" : "Ban"}
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            disabled={busy}
                            onClick={() => toggleSuspend(seller)}
                          >
                            {seller.suspended ? "Resume" : "Suspend"}
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </div>
  )
}
