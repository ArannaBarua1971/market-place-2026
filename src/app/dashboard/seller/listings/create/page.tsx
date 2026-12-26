"use client"

import { useEffect, useState, type FormEvent } from "react"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import Link from "next/link"
import { conditionLabels } from "@/components/common/ProductCard"
import { createProduct } from "@/lib/api/ProductsApi"
import { ICategory, IListing, ListingCondition, ListingStatus } from "@/lib/type"
import CategoryApi from "@/lib/api/CategoryApi"
import { authClient } from "@/lib/auth-client"
import { ArrowLeft } from "lucide-react"
const fieldClasses =
  "w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"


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
export default function CreateListingPage() {
  const [submitted, setSubmitted] = useState(false)
  const { data: session } = authClient.useSession()
  const [categories, setCategories] = useState([])

  const allCategories = async () => {
    const res = await CategoryApi.getCategory()
    setCategories(res.data)
  }
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    const formData = new FormData(event.currentTarget)
    const data = Object.fromEntries(formData.entries())

    const payload = {
      title: data.title as string,
      description: data.title as string,
      images: [data.images] as File[],
      price: Number(data.price) as number,
      categoryId: data.category as string,
      condition: data.conditon as ListingCondition,
      location: data.location as string,
      sellerId: session?.user.id as string,
      status: "pending" as ListingStatus,
      isFeatured: true,
      views: 0 as number
    }
    const res = await createProduct(payload)


    if (res.ok) {
    }
    setSubmitted(false)
  }

  useEffect(() => {
    allCategories()
  }, [])


  return (
    <div className="flex flex-col gap-4">
      <BackLink/>
      <h1 className="text-lg font-semibold tracking-tight">Create Listing</h1>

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
            placeholder="e.g. iPhone 13 Pro 256GB"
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
            placeholder="Condition, accessories, reason for selling…"
            className={`${fieldClasses} min-h-24 resize-y`}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {categories.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="category" className="text-sm font-medium">
                Category
              </label>

              <select
                id="category"
                name="category"
                className={fieldClasses}
              >
                {categories.map((option: ICategory) => (
                  <option key={option._id?.toString()} value={option._id?.toString()}>
                    {option.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="condition" className="text-sm font-medium">
              Condition
            </label>
            <select
              id="condition"
              name="condition"
              className={fieldClasses}
              defaultValue="used"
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
              placeholder="e.g. 45000"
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
              placeholder="e.g. Dhaka"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="images" className="text-sm font-medium">
            Images
          </label>
          <Input
            id="images"
            name="images"
            type="file"
            multiple
            accept="image/*"
          />
        </div>

        <div>
          <Button type="submit" disabled={submitted}>{!submitted ? "Save Listing" : "saved....."}</Button>
          <p className="mt-2 text-xs text-muted-foreground">
            Listings are saved as pending until reviewed by an admin.
          </p>
        </div>
      </form>
    </div>
  )
}
