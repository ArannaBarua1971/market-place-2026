"use client"

import { useState } from "react"
import { Star, Trash2 } from "lucide-react"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { StatusBadge } from "@/components/common/StatusBadge"
import { listings } from "@/lib/sample-listings"
import { reviewListings } from "@/lib/sample-admin"
import { users } from "@/lib/sample-users"
import { cn } from "@/lib/utils"
import type { ListingStatus } from "@/lib/type"

const fieldClasses =
  "w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"

const allListings = [...listings, ...reviewListings]

const statusOptions: Array<"all" | ListingStatus> = [
  "all",
  "pending",
  "approved",
  "rejected",
  "sold",
  "active",
]

type Sort = "newest" | "oldest" | "price-desc" | "price-asc" | "views"

const sortOptions: Array<{ value: Sort; label: string }> = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "views", label: "Most viewed" },
]

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", { timeZone: "UTC" })
}

export default function AdminListingsPage() {
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState<"all" | ListingStatus>("all")
  const [sort, setSort] = useState<Sort>("newest")

  const normalized = query.trim().toLowerCase()

  const filtered = allListings
    .filter(
      (listing) =>
        !normalized || listing.title.toLowerCase().includes(normalized),
    )
    .filter((listing) => status === "all" || listing.status === status)
    .sort((a, b) => {
      switch (sort) {
        case "oldest":
          return a.createdAt.getTime() - b.createdAt.getTime()
        case "price-desc":
          return b.price - a.price
        case "price-asc":
          return a.price - b.price
        case "views":
          return b.views - a.views
        default:
          return b.createdAt.getTime() - a.createdAt.getTime()
      }
    })

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-lg font-semibold tracking-tight">Manage Listings</h1>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Input
          type="search"
          placeholder="Search by title…"
          aria-label="Search listings"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <select
          aria-label="Filter by status"
          className={fieldClasses}
          value={status}
          onChange={(event) =>
            setStatus(event.target.value as "all" | ListingStatus)
          }
        >
          {statusOptions.map((option) => (
            <option key={option} value={option}>
              {option === "all" ? "All statuses" : option}
            </option>
          ))}
        </select>
        <select
          aria-label="Sort listings"
          className={fieldClasses}
          value={sort}
          onChange={(event) => setSort(event.target.value as Sort)}
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-xl border bg-background p-4 text-sm text-muted-foreground">
          No listings match your filters.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {filtered.map((listing) => {
            const seller = users.find(
              (user) => user._id?.toString() === listing.sellerId.toString(),
            )
            return (
              <li key={listing._id?.toString()} className="rounded-xl border bg-background p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 gap-3">
                    <img
                      src={listing.images[0]}
                      alt=""
                      className="size-14 shrink-0 rounded-lg border bg-muted object-cover"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate text-sm font-medium sm:text-base">
                          {listing.title}
                        </p>
                        <StatusBadge status={listing.status} />
                        {listing.isFeatured && (
                          <span className="rounded-full border bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
                            featured
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {seller?.name ?? listing.sellerId.toString()} ·{" "}
                        {listing.location} · {listing.views.toLocaleString("en-US")}{" "}
                        views · Created {formatDate(listing.createdAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    <p className="text-base font-semibold">
                      ৳{listing.price.toLocaleString("en-US")}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {listing.status === "pending" && (
                        <>
                          <Button size="sm">Approve</Button>
                          <Button variant="destructive" size="sm">
                            Reject
                          </Button>
                        </>
                      )}
                      <Button variant="outline" size="sm">
                        <Star
                          className={cn(
                            "size-3.5",
                            !listing.isFeatured && "opacity-60",
                          )}
                        />
                        {listing.isFeatured ? "Unfeature" : "Feature"}
                      </Button>
                      <Button variant="destructive" size="sm">
                        <Trash2 />
                        Remove
                      </Button>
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
