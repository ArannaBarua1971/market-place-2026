import { Package, PackageOpen, Receipt, Truck } from "lucide-react"
import { StatCard } from "@/components/common/StatCard"
import { StatusBadge } from "@/components/common/StatusBadge"
import { receivedOrders, sellerListings } from "@/lib/sample-seller"

const recentOrders = [...receivedOrders].sort(
  (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
)

const countStatus = (status: string) =>
  sellerListings.filter((item) => item.status === status).length

const totalOrders = receivedOrders.length
const revenue = receivedOrders
  .filter((order) => order.paymentStatus === "paid")
  .reduce((sum, order) => sum + order.amount, 0)
const pendingShipments = receivedOrders.filter(
  (order) => order.status === "pending" || order.status === "confirmed",
).length

export default function SellerDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-lg font-semibold tracking-tight">Seller Dashboard</h1>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Listings"
          value={String(sellerListings.length)}
          hint={`${countStatus("active")} active · ${countStatus("pending")} pending · ${countStatus("sold")} sold`}
          icon={PackageOpen}
        />
        <StatCard
          label="Total Orders Received"
          value={String(totalOrders)}
          icon={Package}
        />
        <StatCard
          label="Total Sales Revenue"
          value={`৳${revenue.toLocaleString("en-US")}`}
          icon={Receipt}
        />
        <StatCard
          label="Pending Shipments"
          value={String(pendingShipments)}
          icon={Truck}
        />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold">Recent Orders</h2>
        <div className="rounded-xl border bg-background">
          <ul>
            {recentOrders.map((order) => (
              <li
                key={order._id?.toString()}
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
                  <StatusBadge status={order.status} />
                  <span className="text-sm font-semibold">
                    ৳{order.amount.toLocaleString("en-US")}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
