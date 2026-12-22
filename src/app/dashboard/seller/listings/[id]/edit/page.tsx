"use client"

import { Suspense, useEffect, useState, type FormEvent } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { StatusBadge } from "@/components/common/StatusBadge"
import { conditionLabels } from "@/components/common/ProductCard"
import { authClient } from "@/lib/auth-client"
import CategoryApi from "@/lib/api/CategoryApi"
import { getSellerProducts, updateProduct } from "@/lib/api/ProductsApi"
import type { ICategory, IListing, ListingCondition } from "@/lib/type"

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

// Reads picked image files as data URLs so they can be stored as strings.
const toDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })

function EditListing() {
  const params = useParams<{ id: string }>()
  const { data: session, isPending } = authClient.useSession()
  const sellerId = session?.user.id

  const [listing, setListing] = useState<IListing | null>(null)
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  const [categories, setCategories] = useState<ICategory[]>([])

  // Categories for the dropdown.
  useEffect(() => {
    ;(async () => {
      const res = await CategoryApi.getCategory()
      if (res.data) setCategories(res.data)
    })()
  }, [])

  // Load the listing from the API (one of the seller's own listings).
  useEffect(() => {
    if (!sellerId) return
    let cancelled = false
    ;(async () => {
      setLoading(true)
      const res = await getSellerProducts(sellerId)
      if (cancelled) return
      if (res.ok) {
        const found =
          (res.data as IListing[] | undefined)?.find(
            (item) => item._id?.toString() === params?.id,
          ) ?? null
        setListing(found)
        setNotice(found ? null : "Listing not found.")
      } else {
        setNotice(res.message ?? "could not load listing")
      }
      setLoading(false)
    })()
    return () => {
      cancelled = true
    }
  }, [sellerId, isPending, params?.id])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!listing) return
    const id = listing._id?.toString()
    if (!id) return

    const formData = new FormData(event.currentTarget)

    // New images become data URLs; with no new file the current images stay.
    let images = listing.images
    const files = formData
      .getAll("images")
      .filter((entry): entry is File => entry instanceof File && entry.size > 0)
    if (files.length > 0) {
      try {
        images = await Promise.all(files.map(toDataUrl))
      } catch {
        setNotice("could not read the selected images")
        return
      }
    }

    const payload: Partial<IListing> = {
      title: String(formData.get("title") ?? ""),
      description: String(formData.get("description") ?? ""),
      categoryId: String(formData.get("category") ?? ""),
      condition: String(formData.get("condition") ?? "") as ListingCondition,
      price: Number(formData.get("price")),
      location: String(formData.get("location") ?? ""),
      images,
    }

    const res = await updateProduct(id, payload)
    if (!res.ok) {
      setNotice(res.message ?? "something went wrong")
      return
    }
    setListing((res.data as IListing | undefined) ?? listing)
    setNotice(null)
    setSaved(true)
  }

  if (isPending) {
    return (
      <div className="flex flex-col gap-4">
        <BackLink />
        <p className="text-sm text-muted-foreground">Loading listing…</p>
      </div>
    )
  }

  if (!sellerId) {
    return (
      <div className="flex flex-col gap-4">
        <BackLink />
        <p className="text-sm text-muted-foreground">
          Sign in to edit your listing.
        </p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        <BackLink />
        <p className="text-sm text-muted-foreground">Loading listing…</p>
      </div>
    )
  }

  if (!listing) {
    return (
      <div className="flex flex-col gap-4">
        <BackLink />
        <p className="text-sm text-muted-foreground">
          {notice ?? "Listing not found."}
        </p>
      </div>
    )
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

      {notice && (
        <p className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
          {notice}
        </p>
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
              defaultValue={listing.categoryId}
            >
              {categories.map((option) => (
                <option key={option._id?.toString()} value={option._id?.toString()}>
                  {option.name}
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
          <p className="text-xs text-muted-foreground">
            Pick new images to replace the current ones, or leave empty to keep
            them.
          </p>
        </div>

        <div>
          <Button type="submit">Save Changes</Button>
        </div>
      </form>
    </div>
  )
}
