import { Heart, Package, Receipt } from "lucide-react"
import type { ObjectId } from "mongodb"
import { ReviewCard } from "@/components/common/ReviewCard"
import { StatCard } from "@/components/common/StatCard"
import { reviews } from "@/lib/sample-reviews"
import type { IOrder, OrderStatus } from "@/lib/type"
import { cn } from "@/lib/utils"
import { statusStyles } from "@/lib/css/stateStyle"

const asId = (value: string) => value as unknown as ObjectId

const orders: IOrder[] = [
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

const wishlist: ObjectId[] = [
  asId("listing-1"),
  asId("listing-2"),
  asId("listing-3"),
  asId("listing-4"),
  asId("listing-5"),
  asId("listing-6"),
  asId("listing-7"),
  asId("listing-8"),
]



const recentOrders = [...orders].sort(
  (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
)

const recentReviews = [...reviews]
  .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
  .slice(0, 3)

const totalOrders = orders.length
const totalSpent = orders
  .filter((order) => order.paymentStatus === "paid")
  .reduce((sum, order) => sum + order.amount, 0)
const wishlistCount = wishlist.length

export default function DashboardUserPage() {
  return (
    <div className="flex flex-col gap-6">
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Total Orders placed"
          value={String(totalOrders)}
          icon={Package}
        />
        <StatCard
          label="Total Amount Spent"
          value={`৳${totalSpent.toLocaleString("en-US")}`}
          icon={Receipt}
        />
        <StatCard label="Wishlist Count" value={String(wishlistCount)} icon={Heart} />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold">Recent Orders</h2>
        <div className="rounded-xl border bg-background">
          <ul>
            {recentOrders.map((order) => (
              <li
                key={String(order._id)}
                className="flex items-center justify-between gap-3 border-b px-4 py-3 last:border-b-0"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    {order._id?.toString()}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {order.createdAt.toLocaleDateString("en-US", {
                      timeZone: "UTC",
                    })}{" "}
                    · {order.paymentStatus}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span
                    className={cn(
                      "rounded-full border px-2 py-0.5 text-xs font-medium",
                      statusStyles[order.status],
                    )}
                  >
                    {order.status}
                  </span>
                  <span className="text-sm font-semibold">
                    ৳{order.amount.toLocaleString("en-US")}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold">Recent Reviews</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recentReviews.map((review) => (
            <ReviewCard key={String(review._id)} review={review} />
          ))}
        </div>
      </section>
    </div>
  )
}
