import type { ObjectId } from "mongodb"
import type { IReview } from "@/lib/type"

const asId = (value: string) => value as unknown as ObjectId

export const reviews: IReview[] = [
  {
    _id: asId("review-1"),
    orderId: asId("order-1"),
    reviewerId: asId("user-1"),
    sellerId: asId("seller-1"),
    listingId: asId("listing-1"),
    rating: 5,
    comment:
      "Exactly as described, battery health matched and the seller delivered the same day.",
    createdAt: new Date("2026-12-14"),
  },
  {
    _id: asId("review-2"),
    orderId: asId("order-2"),
    reviewerId: asId("user-2"),
    sellerId: asId("seller-1"),
    listingId: asId("listing-1"),
    rating: 4,
    comment: "Good phone overall, small scratch on the back that wasn't in the photos.",
    createdAt: new Date("2026-12-09"),
  },
  {
    _id: asId("review-3"),
    orderId: asId("order-3"),
    reviewerId: asId("user-3"),
    sellerId: asId("seller-3"),
    listingId: asId("listing-3"),
    rating: 5,
    comment: "Sealed box, invoice included. Best price I found in Dhaka.",
    createdAt: new Date("2026-12-16"),
  },
  {
    _id: asId("review-4"),
    orderId: asId("order-4"),
    reviewerId: asId("user-4"),
    sellerId: asId("seller-4"),
    listingId: asId("listing-4"),
    rating: 4,
    comment: "Car is in solid condition, service records were complete.",
    createdAt: new Date("2026-12-11"),
  },
  {
    _id: asId("review-5"),
    orderId: asId("order-5"),
    reviewerId: asId("user-5"),
    sellerId: asId("seller-4"),
    listingId: asId("listing-4"),
    rating: 3,
    comment: "Fair deal, but pickup took longer than expected.",
    createdAt: new Date("2026-12-05"),
  },
  {
    _id: asId("review-6"),
    orderId: asId("order-6"),
    reviewerId: asId("user-6"),
    sellerId: asId("seller-7"),
    listingId: asId("listing-7"),
    rating: 5,
    comment: "Headphones came with the case and sound perfect.",
    createdAt: new Date("2026-12-13"),
  },
]
