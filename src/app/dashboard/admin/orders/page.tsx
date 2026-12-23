"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { StatusBadge } from "@/components/common/StatusBadge"
import { listings } from "@/lib/sample-listings"

import { users } from "@/lib/sample-users"
import { IOrder, type OrderStatus, type PaymentStatus } from "@/lib/type"
import { getAllOrders } from "@/lib/api/OrderApi"

const fieldClasses =
  "w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"


const statusOptions: Array<"all" | OrderStatus> = [
  "all",
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
  "refunded",
]

const paymentOptions: Array<"all" | PaymentStatus> = [
  "all",
  "unpaid",
  "paid",
  "failed",
  "refunded",
]

type DateRange = "any" | "7" | "30"

const dateOptions: Array<{ value: DateRange; label: string }> = [
  { value: "any", label: "Any date" },
  { value: "7", label: "Last 7 days" },
  { value: "30", label: "Last 30 days" },
]

// function formatDate(date: Date) {
//   return date.toLocaleDateString("en-US", { timeZone: "UTC" })
// }

export default function AdminOrdersPage() {
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState<OrderStatus | undefined>(undefined)
  const [payment, setPayment] = useState<PaymentStatus | undefined>(undefined)
  const [orders,setOrders]=useState<IOrder[]>([])
  // const [dateRange, setDateRange] = useState<DateRange>("any")

  const getAllOrderData=async ()=>{
    const Query={
      search:query,
      status:status,
      paymentStatus:payment
    }
    console.log(Query)
    const res=await getAllOrders(Query)
    if(res.ok)setOrders(res.data)
    else setOrders([])
  }

  useEffect(()=>{
    getAllOrderData()
  },[query,status,payment])
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-lg font-semibold tracking-tight">Manage Orders</h1>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Input
          type="search"
          placeholder="Search by order ID or buyer…"
          aria-label="Search orders"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <select
          aria-label="Filter by order status"
          className={fieldClasses}
          value={status}
          onChange={(event) =>
            setStatus(event.target.value as undefined | OrderStatus)
          }
        >
          {statusOptions.map((option) => (
            <option key={option} value={option=="all"? "" :option}>
              {option === "all" ? "All order statuses" : option}
            </option>
          ))}
        </select>
        <select
          aria-label="Filter by payment status"
          className={fieldClasses}
          value={payment}
          onChange={(event) =>
            setPayment(event.target.value as undefined | PaymentStatus)
          }
        >
          {paymentOptions.map((option) => (
            <option key={option} value={option=="all"?"":option}>
              {option ==="all" ? "All payment statuses" : option}
            </option>
          ))}
        </select>
        {/* <select
          aria-label="Filter by date"
          className={fieldClasses}
          value={dateRange}
          onChange={(event) => setDateRange(event.target.value as DateRange)}
        >
          {dateOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select> */}
      </div>

      {orders.length === 0 ? (
        <p className="rounded-xl border bg-background p-4 text-sm text-muted-foreground">
          No orders match your filters.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {orders.map((order) => {
            const listing = listings.find(
              (item) => item._id?.toString() === order.listingId.toString(),
            )
            const buyer = users.find(
              (user) => user._id?.toString() === order.buyerId.toString(),
            )
            const seller = users.find(
              (user) => user._id?.toString() === order.sellerId.toString(),
            )

            return (
              <li key={order._id?.toString()} className="rounded-xl border bg-background p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 gap-3">
                    <img
                      src={listing?.images[0]}
                      alt={listing?.title ?? ""}
                      className="size-14 shrink-0 rounded-lg border bg-muted object-cover"
                    />
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">
                        {/* {order._id?.toString()} · {formatDate(order.createdAt)} */}
                      </p>
                      <p className="mt-0.5 truncate text-sm font-medium sm:text-base">
                        {listing?.title ?? order.listingId.toString()}
                      </p>
                      <p className="mt-1 truncate text-xs text-muted-foreground">
                        Buyer: {buyer?.name ?? order.buyerId.toString()} ·
                        Seller: {seller?.name ?? order.sellerId.toString()}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <StatusBadge status={order.paymentStatus} />
                        <StatusBadge status={order.status} />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    <p className="text-base font-semibold">
                      ৳{order.amount.toLocaleString("en-US")}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        href={`/dashboard/admin/orders/${order._id?.toString()}`}
                        variant="outline"
                        size="sm"
                      >
                        View Details
                      </Button>
                      {order.paymentStatus === "paid" && (
                        <Button variant="destructive" size="sm">
                          Issue Refund
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
