"use client"

import { useMemo, useState } from "react"
import { Input } from "@/components/common/Input"
import { ProductCard } from "@/components/common/ProductCard"
import { listings } from "@/lib/sample-listings"
import type { ListingCondition } from "@/lib/type"

const conditions: { value: ListingCondition; label: string }[] = [
  { value: "new", label: "New" },
  { value: "like-new", label: "Like new" },
  { value: "used", label: "Used" },
  { value: "refurbished", label: "Refurbished" },
]

const sortOptions = [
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
  const [sort, setSort] = useState("newest")

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const loc = location.trim().toLowerCase()
    const min = minPrice === "" ? null : Number(minPrice)
    const max = maxPrice === "" ? null : Number(maxPrice)

    const filtered = listings.filter((listing) => {
      if (
        q &&
        !`${listing.title} ${listing.description}`.toLowerCase().includes(q)
      ) {
        return false
      }
      if (loc && !listing.location.toLowerCase().includes(loc)) return false
      if (condition && listing.condition !== condition) return false
      if (min !== null && !Number.isNaN(min) && listing.price < min)
        return false
      if (max !== null && !Number.isNaN(max) && listing.price > max)
        return false
      return true
    })

    switch (sort) {
      case "price-asc":
        return filtered.sort((a, b) => a.price - b.price)
      case "price-desc":
        return filtered.sort((a, b) => b.price - a.price)
      case "popular":
        return filtered.sort((a, b) => b.views - a.views)
      default:
        return filtered.sort(
          (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
        )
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
              onChange={(event) => setSort(event.target.value)}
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

        {/* Results */}
        {results.length > 0 ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {results.map((listing) => (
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
