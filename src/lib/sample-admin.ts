import type { ObjectId } from "mongodb"
import type { IListing } from "@/lib/type"

const asId = (value: string) => value as unknown as ObjectId

// Listings that only exist in the admin moderation queue
// (pending approval / rejected) — kept separate from sample-listings
// so they never appear on the public browse page.

export const reviewListings: IListing[] = [
  {
    _id: asId("listing-9"),
    title: "JBL Flip 6 portable speaker",
    description: "Waterproof Bluetooth speaker, barely used, with box.",
    images: ["https://picsum.photos/seed/jblflip6/640/480"],
    price: 14500,
    categoryId: asId("cat-audio"),
    condition: "like-new",
    location: "Dhaka",
    sellerId: asId("seller-9"),
    status: "pending",
    isFeatured: false,
    views: 0,
    createdAt: new Date("2026-12-18"),
    updatedAt: new Date("2026-12-18"),
  },
  {
    _id: asId("listing-10"),
    title: "Ergonomic leather office chair",
    description: "Black leather chair with lumbar support, 1 year old.",
    images: ["https://picsum.photos/seed/officechair/640/480"],
    price: 18750,
    categoryId: asId("cat-furniture"),
    condition: "used",
    location: "Chattogram",
    sellerId: asId("seller-10"),
    status: "pending",
    isFeatured: false,
    views: 0,
    createdAt: new Date("2026-12-17"),
    updatedAt: new Date("2026-12-17"),
  },
  {
    _id: asId("listing-11"),
    title: "Mountain bike without ownership papers",
    description: "Rides fine but no papers — removed by moderators.",
    images: ["https://picsum.photos/seed/bikenopapers/640/480"],
    price: 8500,
    categoryId: asId("cat-bikes"),
    condition: "used",
    location: "Sylhet",
    sellerId: asId("seller-11"),
    status: "rejected",
    isFeatured: false,
    views: 0,
    createdAt: new Date("2026-12-14"),
    updatedAt: new Date("2026-12-15"),
  },
]

// Monthly totals for the admin overview trends chart.
// December matches the current totals (11 listings, 9 orders).

export const monthlyTrends = [
  { month: "Jul", listings: 14, orders: 9 },
  { month: "Aug", listings: 19, orders: 12 },
  { month: "Sep", listings: 16, orders: 10 },
  { month: "Oct", listings: 23, orders: 15 },
  { month: "Nov", listings: 18, orders: 13 },
  { month: "Dec", listings: 11, orders: 9 },
]
