"use client"

import { useEffect, useState } from "react"
import { Input } from "@/components/common/Input"
import { ProductCard } from "@/components/common/ProductCard"
import { getApprovedProducts } from "@/lib/api/ProductsApi"
import type { IListing, ListingCondition } from "@/lib/type"

const conditions: { value: ListingCondition; label: string }[] = [
  { value: "new", label: "New" },
  { value: "like-new", label: "Like new" },
  { value: "used", label: "Used" },
  { value: "refurbished", label: "Refurbished" },
]

type BrowseSort = "newest" | "popular" | "price-asc" | "price-desc"

const sortOptions: { value: BrowseSort; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "popular", label: "Most popular (views)" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
]

const selectClasses =
  "mt-1.5 h-10 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:bg-input/30"

export default function BrowseListingsPage() {
  const [query, setQuery] = useState("")
  const [location, setLocation] = useState("")
  const [minPrice, setMinPrice] = useState("")
  const [maxPrice, setMaxPrice] = useState("")
  const [condition, setCondition] = useState<ListingCondition | "">("")
  const [sort, setSort] = useState<BrowseSort>("newest")

  // Only approved listings are shown here — the API does the searching,
  // filtering and sorting (refetched, debounced, whenever a filter changes).
  const [listings, setListings] = useState<IListing[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    const timer = setTimeout(async () => {
      setLoading(true)
      const res = await getApprovedProducts({
        search: query.trim() || undefined,
        location: location.trim() || undefined,
        condition: condition || undefined,
        minPrice: minPrice || undefined,
        maxPrice: maxPrice || undefined,
        // the API calls "most popular" sort "views"
        sort: sort === "popular" ? "views" : sort,
      })
      console.log(res)
      if (cancelled) return
      if (res.ok && res.data) {
        setListings(res.data)
        setError(null)
      } else {
        setError(res.message ?? "could not load listings")
      }
      setLoading(false)
    }, 300)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [query, location, minPrice, maxPrice, condition, sort])

  return (
    <main className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:py-10">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Browse listings
        </h1>

        {/* Filters */}
        <div className="mt-6 grid gap-3 rounded-xl border bg-background p-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="search" className="text-sm font-medium">
              Search
            </label>
            <Input
              id="search"
              type="search"
              placeholder="Search by title or description"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="mt-1.5 h-10"
            />
          </div>

          <div>
            <label htmlFor="location" className="text-sm font-medium">
              Location
            </label>
            <Input
              id="location"
              type="text"
              placeholder="Any location"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className="mt-1.5 h-10"
            />
          </div>

          <div>
            <label htmlFor="condition" className="text-sm font-medium">
              Condition
            </label>
            <select
              id="condition"
              value={condition}
              onChange={(event) =>
                setCondition(event.target.value as ListingCondition | "")
              }
              className={selectClasses}
            >
              <option value="">Any condition</option>
              {conditions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="min-price" className="text-sm font-medium">
              Min price
            </label>
            <Input
              id="min-price"
              type="number"
              min={0}
              placeholder="No min"
              value={minPrice}
              onChange={(event) => setMinPrice(event.target.value)}
              className="mt-1.5 h-10"
            />
          </div>

          <div>
            <label htmlFor="max-price" className="text-sm font-medium">
              Max price
            </label>
            <Input
              id="max-price"
              type="number"
              min={0}
              placeholder="No max"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
              className="mt-1.5 h-10"
            />
          </div>

          <div>
            <label htmlFor="sort" className="text-sm font-medium">
              Sort by
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as BrowseSort)}
              className={selectClasses}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <p className="mt-6 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
            {error}
          </p>
        )}

        {/* Results — approved listings only */}
        {loading && listings.length === 0 ? (
          <p className="mt-10 text-center text-sm text-muted-foreground">
            Loading listings…
          </p>
        ) : listings.length > 0 ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {listings.map((listing) => (
              <ProductCard key={String(listing._id)} listing={listing} />
            ))}
          </div>
        ) : (
          <p className="mt-10 text-center text-sm text-muted-foreground">
            No listings match your filters.
          </p>
        )}
      </section>
    </main>
  )
}
