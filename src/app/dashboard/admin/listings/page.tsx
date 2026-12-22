"use client"

import { useEffect, useState } from "react"
import { Star, Trash2 } from "lucide-react"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { StatusBadge } from "@/components/common/StatusBadge"
import {
  getAllProducts,
  reviewProduct,
  setProductFeatured,
  removeProduct,
} from "@/lib/api/ProductsApi"
import { users } from "@/lib/sample-users"
import { cn } from "@/lib/utils"
import type { IListing, ListingStatus } from "@/lib/type"

const fieldClasses =
  "w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"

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

function formatDate(date?: Date | string) {
  return date ? new Date(date).toLocaleDateString("en-US", { timeZone: "UTC" }) : "—"
}

export default function AdminListingsPage() {
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState<"all" | ListingStatus>("all")
  const [sort, setSort] = useState<Sort>("newest")

  const [listings, setListings] = useState<IListing[]>([])
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState<string | null>(null)
  // Bumped after every successful mutation so the list refetches.
  const [version, setVersion] = useState(0)

  const search = query.trim()

  // The backend does the searching, filtering and sorting — refetch
  // (debounced) whenever a control changes or a mutation succeeds.
  useEffect(() => {
    let cancelled = false
    const timer = setTimeout(async () => {
      setLoading(true)
      const res = await getAllProducts({
        search: search || undefined,
        status: status !== "all" ? status : undefined,
        sort,
      })
      if (cancelled) return
      if (res.ok && res.data) {
        setListings(res.data)
        setNotice(null)
      } else {
        setNotice(res.message ?? "could not load listings")
      }
      setLoading(false)
    }, 300)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [search, status, sort, version])

  // Runs an API mutation, surfaces its message on failure and
  // triggers a refetch on success.
  const runAction = async (
    action: () => Promise<{ ok: boolean; message?: string }>,
  ) => {
    setNotice(null)
    const res = await action()
    if (!res.ok) {
      setNotice(res.message ?? "something went wrong")
      return
    }
    setVersion((v) => v + 1)
  }

  const handleReview = (listing: IListing, action: "approve" | "reject") => {
    const id = listing._id?.toString()
    if (!id) return
    runAction(() => reviewProduct(id, action))
  }

  const handleFeature = (listing: IListing) => {
    const id = listing._id?.toString()
    if (!id) return
    runAction(() => setProductFeatured(id, !listing.isFeatured))
  }

  const handleRemove = (listing: IListing) => {
    const id = listing._id?.toString()
    if (!id) return
    if (!window.confirm(`Remove "${listing.title}"?`)) return
    runAction(() => removeProduct(id))
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-lg font-semibold tracking-tight">Manage Listings</h1>

      {notice && (
        <p className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
          {notice}
        </p>
      )}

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

      {loading && listings.length === 0 ? (
        <p className="rounded-xl border bg-background p-4 text-sm text-muted-foreground">
          Loading listings…
        </p>
      ) : listings.length === 0 ? (
        <p className="rounded-xl border bg-background p-4 text-sm text-muted-foreground">
          No listings match your filters.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {listings.map((listing) => {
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
                          <Button size="sm" onClick={() => handleReview(listing, "approve")}>
                            Approve
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleReview(listing, "reject")}
                          >
                            Reject
                          </Button>
                        </>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleFeature(listing)}
                      >
                        <Star
                          className={cn(
                            "size-3.5",
                            !listing.isFeatured && "opacity-60",
                          )}
                        />
                        {listing.isFeatured ? "Unfeature" : "Feature"}
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleRemove(listing)}
                      >
                        <Trash2 />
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
