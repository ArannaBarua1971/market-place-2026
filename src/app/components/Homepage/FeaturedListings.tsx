import { ProductCard } from "@/components/common/ProductCard"
import { listings } from "@/lib/sample-listings"

const featured = listings.slice(0, 6)

export default function FeaturedListings() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:py-16">
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        Featured listings
      </h2>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((listing) => (
          <ProductCard key={String(listing._id)} listing={listing} />
        ))}
      </div>
    </section>
  )
}
