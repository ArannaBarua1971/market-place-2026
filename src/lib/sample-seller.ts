import type { ObjectId } from "mongodb"
import type { IListing, IOrder } from "@/lib/type"
import { listings } from "@/lib/sample-listings"

const asId = (value: string) => value as unknown as ObjectId

// The demo seller's own listings — copies of marketplace listings
// (same ids, titles, prices) scoped to this seller with varied statuses.

const ownListing = (
  id: string,
  status: IListing["status"],
  createdAt: string,
): IListing => {
  const base = listings.find((item:any) => item._id?.toString() === id)
  if (!base) throw new Error(`sample listing ${id} not found`)

  return {
    ...base,
    sellerId: asId("seller-9"),
    status,
    createdAt: new Date(createdAt),
    updatedAt: new Date(createdAt),
  }
}

export const sellerListings: IListing[] = [
  ownListing("listing-1", "sold", "2026-11-28"),
  ownListing("listing-3", "active", "2026-12-01"),
  ownListing("listing-5", "sold", "2026-12-03"),
  ownListing("listing-6", "sold", "2026-12-05"),
  ownListing("listing-8", "pending", "2026-12-08"),
  ownListing("listing-2", "active", "2026-12-12"),
]

// Orders received by this seller (paid → counted as sales revenue).

export const receivedOrders: IOrder[] = [
  {
    _id: asId("ORD-3001"),
    buyerId: asId("user-2"),
    sellerId: asId("seller-9"),
    listingId: asId("listing-3"),
    amount: 95000,
    status: "confirmed",
    paymentStatus: "paid",
    shippingAddress: "Mohammadpur, Dhaka",
    createdAt: new Date("2026-12-17"),
    updatedAt: new Date("2026-12-17"),
  },
  {
    _id: asId("ORD-3002"),
    buyerId: asId("user-3"),
    sellerId: asId("seller-9"),
    listingId: asId("listing-6"),
    amount: 32000,
    status: "confirmed",
    paymentStatus: "paid",
    shippingAddress: "Banasree, Dhaka",
    createdAt: new Date("2026-12-16"),
    updatedAt: new Date("2026-12-16"),
  },
  {
    _id: asId("ORD-3003"),
    buyerId: asId("user-4"),
    sellerId: asId("seller-9"),
    listingId: asId("listing-5"),
    amount: 12500,
    status: "shipped",
    paymentStatus: "paid",
    shippingAddress: "Paltan, Dhaka",
    createdAt: new Date("2026-12-14"),
    updatedAt: new Date("2026-12-15"),
  },
  {
    _id: asId("ORD-3004"),
    buyerId: asId("user-5"),
    sellerId: asId("seller-9"),
    listingId: asId("listing-1"),
    amount: 42500,
    status: "delivered",
    paymentStatus: "paid",
    shippingAddress: "Motijheel, Dhaka",
    createdAt: new Date("2026-12-10"),
    updatedAt: new Date("2026-12-12"),
  },
]

export const buyers: { _id: ObjectId; name: string; email: string }[] = [
  { _id: asId("user-2"), name: "Mehedi Hasan", email: "mehedi.hasan@example.com" },
  { _id: asId("user-3"), name: "Tania Karim", email: "tania.karim@example.com" },
  { _id: asId("user-4"), name: "Imran Kabir", email: "imran.kabir@example.com" },
  { _id: asId("user-5"), name: "Rafiul Islam", email: "rafiul.islam@example.com" },
]

export const categoryOptions = [
  { value: "cat-phones", label: "Phones" },
  { value: "cat-laptops", label: "Laptops" },
  { value: "cat-cars", label: "Cars" },
  { value: "cat-furniture", label: "Furniture" },
  { value: "cat-bikes", label: "Bikes" },
  { value: "cat-audio", label: "Audio" },
  { value: "cat-tv", label: "TVs" },
]
