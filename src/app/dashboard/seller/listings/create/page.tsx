"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { StatusBadge } from "@/components/common/StatusBadge"
import { conditionLabels } from "@/components/common/ProductCard"
import { categoryOptions } from "@/lib/sample-seller"

const fieldClasses =
  "w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"

export default function CreateListingPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col gap-4">
        <h1 className="text-lg font-semibold tracking-tight">Create Listing</h1>
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold">Listing status</h2>
          <div className="rounded-xl border bg-background p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-base font-medium">
                Your listing has been submitted.
              </p>
              <StatusBadge status="pending" />
            </div>
            <p className="mt-3 border-t pt-3 text-sm">
              Listings are saved as pending and become visible after admin
              approval.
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
          <div className="flex flex-col gap-1.5">
            <label htmlFor="category" className="text-sm font-medium">
              Category
            </label>
            <select
              id="category"
              name="category"
              className={fieldClasses}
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
          <Button type="submit">Save Listing</Button>
          <p className="mt-2 text-xs text-muted-foreground">
            Listings are saved as pending until reviewed by an admin.
          </p>
        </div>
      </form>
    </div>
  )
}
