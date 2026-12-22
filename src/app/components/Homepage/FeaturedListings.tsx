"use client"

import { useEffect, useState } from "react"
import { ProductCard } from "@/components/common/ProductCard"
import { getFeaturedProducts } from "@/lib/api/ProductsApi"
import type { IListing } from "@/lib/type"

export default function FeaturedListings() {
  const [listings, setListings] = useState<IListing[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Featured AND approved listings, straight from the API.
  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const res = await getFeaturedProducts()
      if (cancelled) return
      if (res.ok) {
        setListings(res.data.slice(0, 6))
        setError(null)
      } else {
        setError(res.message ?? "could not load listings")
      }
      setLoading(false)
    })()
    return () => {
      cancelled = true
    }
  }, [])

  // Nothing featured — hide the section instead of showing an empty grid.
  if (!loading && !error && listings.length === 0) return null

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:py-16">
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        Featured listings
      </h2>

      {loading ? (
        <p className="mt-6 text-sm text-muted-foreground">Loading listings…</p>
      ) : error ? (
        <p className="mt-6 text-sm text-destructive">{error}</p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((listing) => (
            <ProductCard key={String(listing._id)} listing={listing} />
          ))}
        </div>
      )}
    </section>
  )
}
