"use client"

import { Suspense } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, PackageCheck, Star } from "lucide-react"
import { Button } from "@/components/common/Button"
import { StatusBadge } from "@/components/common/StatusBadge"
import { conditionLabels } from "@/components/common/ProductCard"
import { listings } from "@/lib/sample-listings"
import { orders, sellers } from "@/lib/sample-orders"
import type { OrderStatus } from "@/lib/type"
import { cn } from "@/lib/utils"

export default function OrderDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col gap-4">
          <BackLink />
          <p className="text-sm text-muted-foreground">Loading order…</p>
        </div>
      }
    >
      <OrderDetail />
    </Suspense>
  )
}

function BackLink() {
  return (
    <Link
      href="/dashboard/user/orders"
      className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      <ArrowLeft className="size-4" />
      Back to orders
    </Link>
  )
}

const statusIndex: Record<OrderStatus, number> = {
  pending: 0,
  confirmed: 1,
  shipped: 2,
  delivered: 3,
  cancelled: 1,
  refunded: 1,
}

const formatDate = (date: Date) =>
  date.toLocaleDateString("en-US", { timeZone: "UTC" })

function OrderDetail() {
  const params = useParams<{ id: string }>()
  const order = orders.find((item) => item._id?.toString() === params?.id)

  if (!order) {
    return (
      <div className="flex flex-col gap-4">
        <BackLink />
        <p className="text-sm text-muted-foreground">Order not found.</p>
      </div>
    )
  }

  const listing = listings.find(
    (item) => item._id?.toString() === order.listingId.toString(),
  )
  const seller = sellers.find(
    (item) => item._id.toString() === order.sellerId.toString(),
  )

  const terminal = order.status === "cancelled" || order.status === "refunded"
  const current = statusIndex[order.status]
  const steps = (
    terminal
      ? [
          { label: "Order placed" },
          { label: order.status === "cancelled" ? "Cancelled" : "Refunded" },
        ]
      : [
          { label: "Order placed" },
          { label: "Order confirmed" },
          { label: "Shipped" },
          { label: "Delivered" },
        ]
  ).map((step, index) => ({
    ...step,
    date:
      index === 0
        ? order.createdAt
        : index === current
          ? order.updatedAt
          : null,
  }))

  return (
    <div className="flex flex-col gap-5">
      <BackLink />

      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-lg font-semibold tracking-tight sm:text-xl">
          {order._id?.toString()}
        </h1>
        <StatusBadge status={order.status} />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Listing details */}
        <section className="flex flex-col gap-3 lg:col-span-7">
          <h2 className="text-sm font-semibold">Listing details</h2>
          <div className="rounded-xl border bg-background p-4">
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-lg border bg-muted sm:aspect-auto sm:size-40">
                <img
                  src={listing?.images[0]}
                  alt={listing?.title ?? ""}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-base font-medium">{listing?.title}</p>
                <div className="mt-2 flex flex-wrap gap-2 text-xs">
                  {listing && (
                    <span className="rounded-full bg-muted px-2.5 py-1 font-medium">
                      {conditionLabels[listing.condition]}
                    </span>
                  )}
                  <span className="rounded-full bg-muted px-2.5 py-1 font-medium">
                    {listing?.location}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {listing?.description}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Summary, seller, timeline */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <section className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold">Order summary</h2>
            <div className="rounded-xl border bg-background p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-muted-foreground">Amount</span>
                <span className="text-xl font-semibold">
                  ৳{order.amount.toLocaleString("en-US")}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="text-sm text-muted-foreground">
                  Payment status
                </span>
                <StatusBadge status={order.paymentStatus} />
              </div>

              {(order.status === "shipped" || order.status === "delivered") && (
                <div className="mt-4 flex flex-wrap gap-2 border-t pt-4">
                  {order.status === "shipped" && (
                    <Button>
                      <PackageCheck />
                      Mark as Delivered
                    </Button>
                  )}
                  {order.status === "delivered" && (
                    <Button>
                      <Star />
                      Leave a Review
                    </Button>
                  )}
                </div>
              )}
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold">Seller info</h2>
            <div className="rounded-xl border bg-background p-4">
              <p className="text-sm font-medium">
                {seller?.name ?? order.sellerId.toString()}
              </p>
              {seller?.email && (
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {seller.email}
                </p>
              )}
              <p className="mt-2 text-xs text-muted-foreground">
                Seller ID: {order.sellerId.toString()}
              </p>
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold">Order timeline</h2>
            <div className="rounded-xl border bg-background p-4">
              <ol>
                {steps.map((step, index) => (
                  <li
                    key={step.label}
                    className="relative flex gap-3 pb-4 last:pb-0"
                  >
                    {index < steps.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute left-1 top-3.5 h-full w-px bg-border"
                      />
                    )}
                    <span
                      className={cn(
                        "mt-1 size-2 shrink-0 rounded-full",
                        terminal
                          ? index === current
                            ? "bg-destructive"
                            : "bg-foreground"
                          : index < current
                            ? "bg-foreground"
                            : index === current
                              ? "bg-primary"
                              : "bg-border",
                      )}
                    />
                    <div className="flex flex-1 items-baseline justify-between gap-2">
                      <span
                        className={cn(
                          "text-sm",
                          index <= current
                            ? "text-foreground"
                            : "text-muted-foreground",
                        )}
                      >
                        {step.label}
                      </span>
                      {step.date && (
                        <time
                          className="shrink-0 text-xs text-muted-foreground"
                          dateTime={step.date.toISOString()}
                        >
                          {formatDate(step.date)}
                        </time>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
