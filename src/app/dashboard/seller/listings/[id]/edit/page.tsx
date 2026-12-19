"use client"

import { Suspense, useState, type FormEvent } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { StatusBadge } from "@/components/common/StatusBadge"
import { conditionLabels } from "@/components/common/ProductCard"
import { categoryOptions, receivedOrders, sellerListings } from "@/lib/sample-seller"

const fieldClasses =
  "w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"

export default function EditListingPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col gap-4">
          <BackLink />
          <p className="text-sm text-muted-foreground">Loading listing…</p>
        </div>
      }
    >
      <EditListing />
    </Suspense>
  )
}

function BackLink() {
  return (
    <Link
      href="/dashboard/seller/listings"
      className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      <ArrowLeft className="size-4" />
      Back to My Listings
    </Link>
  )
}

function EditListing() {
  const params = useParams<{ id: string }>()
  const listing = sellerListings.find(
    (item) => item._id?.toString() === params?.id,
  )
  const [saved, setSaved] = useState(false)

  if (!listing) {
    return (
      <div className="flex flex-col gap-4">
        <BackLink />
        <p className="text-sm text-muted-foreground">Listing not found.</p>
      </div>
    )
  }

  const confirmedOrders = receivedOrders.filter(
    (order) =>
      order.listingId.toString() === listing._id?.toString() &&
      order.status === "confirmed",
  ).length

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaved(true)
  }

  if (saved) {
    return (
      <div className="flex flex-col gap-4">
        <BackLink />
        <h1 className="text-lg font-semibold tracking-tight">Edit Listing</h1>
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold">Listing status</h2>
          <div className="rounded-xl border bg-background p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-base font-medium">Your changes have been saved.</p>
              <StatusBadge status={listing.status} />
            </div>
            <p className="mt-3 border-t pt-3 text-sm">
              {listing.status === "pending"
                ? "The updated listing is pending admin approval."
                : "The listing is updated."}
            </p>
            <Link
              href="/dashboard/seller/listings"
              className="mt-3 inline-flex w-fit text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Back to My Listings
            </Link>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <BackLink />
      <h1 className="text-lg font-semibold tracking-tight">Edit Listing</h1>

      {confirmedOrders > 0 && (
        <div className="rounded-xl border bg-muted p-3 text-sm leading-relaxed">
          This listing has {confirmedOrders} confirmed{" "}
          {confirmedOrders === 1 ? "order" : "orders"}. Updating it won&apos;t
          change orders that buyers have already placed.
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 rounded-xl border bg-background p-4 sm:p-6"
      >
        <div className="flex flex-col gap-1.5">
          <label htmlFor="title" className="text-sm font-medium">
            Title
          </label>
          <Input
            id="title"
            name="title"
            required
            defaultValue={listing.title}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="description" className="text-sm font-medium">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={5}
            defaultValue={listing.description}
            className={`${fieldClasses} min-h-24 resize-y`}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="category" className="text-sm font-medium">
              Category
            </label>
            <select
              id="category"
              name="category"
              className={fieldClasses}
              defaultValue={listing.categoryId.toString()}
            >
              {categoryOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="condition" className="text-sm font-medium">
              Condition
            </label>
            <select
              id="condition"
              name="condition"
              className={fieldClasses}
              defaultValue={listing.condition}
            >
              {Object.entries(conditionLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="price" className="text-sm font-medium">
              Price
            </label>
            <Input
              id="price"
              name="price"
              type="number"
              min={0}
              required
              defaultValue={listing.price}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="location" className="text-sm font-medium">
              Location
            </label>
            <Input
              id="location"
              name="location"
              required
              defaultValue={listing.location}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-medium">Images</span>
          <div className="flex flex-wrap gap-2">
            {listing.images.map((image) => (
              <img
                key={image}
                src={image}
                alt=""
                className="size-16 rounded-lg border bg-muted object-cover"
              />
            ))}
          </div>
          <Input
            id="images"
            name="images"
            type="file"
            multiple
            accept="image/*"
            className="mt-2"
          />
        </div>

        <div>
          <Button type="submit">Save Changes</Button>
        </div>
      </form>
    </div>
  )
}
