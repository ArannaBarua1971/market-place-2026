import type { ObjectId } from "mongodb"
import type { IOrder } from "@/lib/type"

const asId = (value: string) => value as unknown as ObjectId

// Same orders as the dashboard overview page (dashboard/user/page.tsx)
// so the numbers stay consistent across pages.

export const orders: IOrder[] = [
  {
    _id: asId("ORD-1048"),
    buyerId: asId("user-1"),
    sellerId: asId("seller-1"),
    listingId: asId("listing-1"),
    amount: 42500,
    status: "delivered",
    paymentStatus: "paid",
    shippingAddress: "Dhanmondi, Dhaka",
    createdAt: new Date("2026-12-15"),
    updatedAt: new Date("2026-12-17"),
  },
  {
    _id: asId("ORD-1047"),
    buyerId: asId("user-1"),
    sellerId: asId("seller-2"),
    listingId: asId("listing-2"),
    amount: 1250,
    status: "shipped",
    paymentStatus: "paid",
    shippingAddress: "Uttara, Dhaka",
    createdAt: new Date("2026-12-12"),
    updatedAt: new Date("2026-12-13"),
  },
  {
    _id: asId("ORD-1046"),
    buyerId: asId("user-1"),
    sellerId: asId("seller-3"),
    listingId: asId("listing-3"),
    amount: 8900,
    status: "pending",
    paymentStatus: "unpaid",
    shippingAddress: "Mirpur, Dhaka",
    createdAt: new Date("2026-12-10"),
    updatedAt: new Date("2026-12-10"),
  },
  {
    _id: asId("ORD-1045"),
    buyerId: asId("user-1"),
    sellerId: asId("seller-4"),
    listingId: asId("listing-4"),
    amount: 15300,
    status: "cancelled",
    paymentStatus: "refunded",
    shippingAddress: "Banani, Dhaka",
    createdAt: new Date("2026-12-06"),
    updatedAt: new Date("2026-12-08"),
  },
  {
    _id: asId("ORD-1044"),
    buyerId: asId("user-1"),
    sellerId: asId("seller-7"),
    listingId: asId("listing-7"),
    amount: 6750,
    status: "delivered",
    paymentStatus: "paid",
    shippingAddress: "Gulshan, Dhaka",
    createdAt: new Date("2026-12-02"),
    updatedAt: new Date("2026-12-05"),
  },
]

export const sellers: { _id: ObjectId; name: string; email: string }[] = [
  { _id: asId("seller-1"), name: "Rahim Uddin", email: "rahim.uddin@example.com" },
  { _id: asId("seller-2"), name: "Fatema Akter", email: "fatema.akter@example.com" },
  { _id: asId("seller-3"), name: "Arif Hossain", email: "arif.hossain@example.com" },
  { _id: asId("seller-4"), name: "Sabina Yasmin", email: "sabina.yasmin@example.com" },
  { _id: asId("seller-7"), name: "Jahangir Alam", email: "jahangir.alam@example.com" },
]
