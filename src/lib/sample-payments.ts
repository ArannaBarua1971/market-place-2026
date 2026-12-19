import type { ObjectId } from "mongodb"
import type { IPayment } from "@/lib/type"

const asId = (value: string) => value as unknown as ObjectId

// One transaction per sample order (ORD-1046 has a failed attempt plus a
// retry). Revenue is the sum of the "paid" transactions.

export const payments: IPayment[] = [
  {
    _id: asId("pay-1"),
    orderId: asId("ORD-1048"),
    transactionId: "TXN-8801",
    amount: 42500,
    method: "bKash",
    status: "paid",
    createdAt: new Date("2026-12-15"),
  },
  {
    _id: asId("pay-2"),
    orderId: asId("ORD-1047"),
    transactionId: "TXN-8802",
    amount: 1250,
    method: "Nagad",
    status: "paid",
    createdAt: new Date("2026-12-12"),
  },
  {
    _id: asId("pay-3"),
    orderId: asId("ORD-1046"),
    transactionId: "TXN-8803",
    amount: 8900,
    method: "bKash",
    status: "failed",
    createdAt: new Date("2026-12-10"),
  },
  {
    _id: asId("pay-4"),
    orderId: asId("ORD-1046"),
    transactionId: "TXN-8804",
    amount: 8900,
    method: "bKash",
    status: "pending",
    createdAt: new Date("2026-12-12"),
  },
  {
    _id: asId("pay-5"),
    orderId: asId("ORD-1045"),
    transactionId: "TXN-8805",
    amount: 15300,
    method: "Card",
    status: "refunded",
    createdAt: new Date("2026-12-06"),
  },
  {
    _id: asId("pay-6"),
    orderId: asId("ORD-1044"),
    transactionId: "TXN-8806",
    amount: 6750,
    method: "Rocket",
    status: "paid",
    createdAt: new Date("2026-12-02"),
  },
  {
    _id: asId("pay-7"),
    orderId: asId("ORD-3001"),
    transactionId: "TXN-8807",
    amount: 95000,
    method: "bKash",
    status: "paid",
    createdAt: new Date("2026-12-17"),
  },
  {
    _id: asId("pay-8"),
    orderId: asId("ORD-3002"),
    transactionId: "TXN-8808",
    amount: 32000,
    method: "Nagad",
    status: "paid",
    createdAt: new Date("2026-12-16"),
  },
  {
    _id: asId("pay-9"),
    orderId: asId("ORD-3003"),
    transactionId: "TXN-8809",
    amount: 12500,
    method: "Card",
    status: "paid",
    createdAt: new Date("2026-12-14"),
  },
  {
    _id: asId("pay-10"),
    orderId: asId("ORD-3004"),
    transactionId: "TXN-8810",
    amount: 42500,
    method: "bKash",
    status: "paid",
    createdAt: new Date("2026-12-10"),
  },
]
