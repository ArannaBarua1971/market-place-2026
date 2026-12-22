"use client"

import { useEffect, useState } from "react"
import { Eye, Plus } from "lucide-react"
import { Button } from "@/components/common/Button"
import { StatusBadge } from "@/components/common/StatusBadge"
import { authClient } from "@/lib/auth-client"
import { getSellerProducts, removeProduct } from "@/lib/api/ProductsApi"
import type { IListing } from "@/lib/type"

function formatDate(date?: Date | string) {
  return date ? new Date(date).toLocaleDateString("en-US", { timeZone: "UTC" }) : "—"
}

export default function SellerListingsPage() {
  const { data: session, isPending } = authClient.useSession()
  const sellerId = session?.user.id

  const [listings, setListings] = useState<IListing[]>([])
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState<string | null>(null)
  // Bumped after a successful delete so the list refetches.
  const [version, setVersion] = useState(0)

  // The seller's own listings, straight from the API.
  useEffect(() => {
    if (!sellerId) return
    let cancelled = false
    ;(async () => {
      setLoading(true)
      const res = await getSellerProducts(sellerId)
      if (cancelled) return
      if (res.ok) {
        setListings(res.data)
        setNotice(null)
      } else {
        setNotice(res.message ?? "could not load listings")
      }
      setLoading(false)
    })()
    return () => {
      cancelled = true
    }
  }, [sellerId, isPending, version])

  const handleDelete = async (listing: IListing) => {
    const id = listing._id?.toString()
    if (!id) return
    if (!window.confirm(`Remove "${listing.title}"?`)) return
    const res = await removeProduct(id)
    if (!res.ok) {
      setNotice(res.message ?? "something went wrong")
      return
    }
    setVersion((v) => v + 1)
  }

  if (!isPending && !sellerId) {
    return (
      <div className="flex flex-col gap-4">
        <h1 className="text-lg font-semibold tracking-tight">My Listings</h1>
        <p className="rounded-xl border bg-background p-4 text-sm text-muted-foreground">
          Sign in to see your listings.
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between">
        <h1 className="text-lg font-semibold tracking-tight">My Listings</h1>
        <Button href="/dashboard/seller/listings/create">
          Create <Plus />
        </Button>
      </div>

      {notice && (
        <p className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
          {notice}
        </p>
      )}

      {loading && listings.length === 0 ? (
        <p className="rounded-xl border bg-background p-4 text-sm text-muted-foreground">
          Loading listings…
        </p>
      ) : listings.length === 0 ? (
        <p className="rounded-xl border bg-background p-4 text-sm text-muted-foreground">
          You have no listings yet.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {listings.map((listing) => (
            <li
              key={listing._id?.toString()}
              className="rounded-xl border bg-background p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 gap-3">
                  <img
                    src={listing.images[0]}
                    alt=""
                    className="size-14 shrink-0 rounded-lg border bg-muted object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium sm:text-base">
                      {listing.title}
                    </p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Eye className="size-3.5" />
                        {listing.views.toLocaleString("en-US")} views
                      </span>
                      <span>Created {formatDate(listing.createdAt)}</span>
                    </p>
                    <div className="mt-2">
                      <StatusBadge status={listing.status} />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-start gap-2 sm:items-end">
                  <p className="text-base font-semibold">
                    ৳{listing.price.toLocaleString("en-US")}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      href={`/dashboard/seller/listings/${listing._id?.toString()}/edit`}
                      variant="outline"
                      size="sm"
                    >
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(listing)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
