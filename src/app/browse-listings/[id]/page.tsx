"use client"

import { Suspense, useEffect, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, Eye, MapPin } from "lucide-react"
import { conditionLabels } from "@/components/common/ProductCard"
import { ReviewCard } from "@/components/common/ReviewCard"
import { cn } from "@/lib/utils"
import { IListing, IReview } from "@/lib/type"
import { getProductsDetails } from "@/lib/api/ProductsApi"
import PaymentBox from "@/app/components/payment/PaymentBox"
import PlaceOrderSection from "@/app/components/order/PlaceOrderSection"

export default function ListingDetailPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Suspense
        fallback={
          <div className="mx-auto w-full max-w-7xl px-4 py-8">
            <BackLink />
            <p className="mt-10 text-center text-sm text-muted-foreground">
              Loading listing…
            </p>
          </div>
        }
      >
        <ListingDetail />
      </Suspense>
    </main>
  )
}

function BackLink() {
  return (
    <Link
      href="/browse-listings"
      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      <ArrowLeft className="size-4" />
      Back to listings
    </Link>
  )
}

function ListingDetail() {
  const params = useParams<{ id: string }>()
  const [listing, setListing] = useState<IListing>()
  const [activeImage, setActiveImage] = useState(0)
  const [listingReviews, setListingReviews] = useState<IReview[]>([])

  const getProductData = async () => {
    const res = await getProductsDetails(params.id)
    setListing(res.data[0])
  }
  useEffect(() => {
    getProductData()
  }, [])

  if (!listing) {
    return (
      <section className="mx-auto w-full max-w-7xl px-4 py-8">
        <BackLink />
        <p className="mt-10 text-center text-sm text-muted-foreground">
          Listing not found.
        </p>
      </section>
    )
  }


  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8">
      <BackLink />

      <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:gap-10">
        {/* Images */}
        <div className="lg:col-span-7">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border bg-muted">
            <img
              src={listing.images[activeImage]}
              alt={listing.title}
              className="h-full w-full object-cover"
            />
          </div>

          {listing.images.length > 1 && (
            <div className="mt-2 flex gap-2">
              {listing.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  aria-label={`View image ${index + 1}`}
                  onClick={() => setActiveImage(index)}
                  className={cn(
                    "size-16 overflow-hidden rounded-lg border sm:size-20",
                    index === activeImage && "ring-2 ring-ring ring-offset-2",
                  )}
                >
                  <img
                    src={image}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="lg:col-span-5">
          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
            {listing.title}
          </h1>

          <p className="mt-2 text-2xl font-bold sm:text-3xl">
            ৳{listing.price.toLocaleString("en-US")}
          </p>

          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-muted px-2.5 py-1 font-medium">
              {conditionLabels[listing.condition]}
            </span>
            <span className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 font-medium">
              <MapPin className="size-3.5" />
              {listing.location}
            </span>
            <span className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 font-medium">
              <Eye className="size-3.5" />
              {listing.views.toLocaleString("en-US")} views
            </span>
          </div>

          <div className="mt-5">
            <h2 className="text-sm font-medium">Description</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {listing.description}
            </p>
          </div>
        </div>
      </div>
      <div className="flex justify-between">

        {/* Reviews */}
        <div className="mt-8">
          <h2 className="text-base font-semibold">Reviews</h2>
          {listingReviews.length > 0 ? (
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {listingReviews.map((review) => (
                <ReviewCard key={String(review._id)} review={review} />
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">No reviews yet.</p>
          )}
        </div>

        {/* placed order */}
        <PlaceOrderSection listing={listing} />

      </div>
    </section>
  )
}
