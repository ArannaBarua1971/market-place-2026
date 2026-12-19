import { Banknote, PackageOpen, Receipt, Store, Users } from "lucide-react"
import { StatCard } from "@/components/common/StatCard"
import { listings } from "@/lib/sample-listings"
import { orders } from "@/lib/sample-orders"
import { receivedOrders } from "@/lib/sample-seller"
import { payments } from "@/lib/sample-payments"
import { users } from "@/lib/sample-users"
import { reviewListings, monthlyTrends } from "@/lib/sample-admin"

const allListings = [...listings, ...reviewListings]
const allOrders = [...orders, ...receivedOrders]

const userAccounts = users.filter((user) => user.role === "user")
const bannedUsers = userAccounts.filter((user) => user.isBanned).length

const sellerAccounts = users.filter((user) => user.role === "seller")
const approvedSellers = sellerAccounts.filter(
  (user) => user.sellerStatus === "approved",
).length
const pendingSellers = sellerAccounts.filter(
  (user) => user.sellerStatus === "pending",
).length

const activeListings = allListings.filter((l) => l.status === "active").length
const pendingListings = allListings.filter((l) => l.status === "pending").length
const soldListings = allListings.filter((l) => l.status === "sold").length

const paidPayments = payments.filter((payment) => payment.status === "paid")
const revenue = paidPayments.reduce((sum, payment) => sum + payment.amount, 0)

const unpaidOrders = allOrders.filter(
  (order) => order.paymentStatus === "unpaid",
).length
const refundedOrders = allOrders.filter(
  (order) => order.paymentStatus === "refunded",
).length

const listingHint = [
  activeListings > 0 && `${activeListings} active`,
  pendingListings > 0 && `${pendingListings} pending`,
  soldListings > 0 && `${soldListings} sold`,
]
  .filter(Boolean)
  .join(" · ")

const trendMax = Math.max(
  ...monthlyTrends.flatMap((month) => [month.listings, month.orders]),
)

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-lg font-semibold tracking-tight">Admin Dashboard</h1>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard
          label="Total Users"
          value={String(userAccounts.length)}
          hint={`${bannedUsers} banned`}
          icon={Users}
        />
        <StatCard
          label="Total Sellers"
          value={String(approvedSellers + pendingSellers)}
          hint={`${approvedSellers} approved · ${pendingSellers} pending`}
          icon={Store}
        />
        <StatCard
          label="Total Listings"
          value={String(allListings.length)}
          hint={listingHint}
          icon={PackageOpen}
        />
        <StatCard
          label="Total Orders"
          value={String(allOrders.length)}
          hint={`${allOrders.length - unpaidOrders - refundedOrders} paid · ${unpaidOrders} unpaid · ${refundedOrders} refunded`}
          icon={Receipt}
        />
        <StatCard
          label="Total Revenue"
          value={`৳${revenue.toLocaleString("en-US")}`}
          hint={`${paidPayments.length} paid transactions`}
          icon={Banknote}
        />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold">Monthly Trends</h2>
        <div className="rounded-xl border bg-background p-4">
          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm bg-muted-foreground/30" />
              Listings
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm bg-primary" />
              Orders
            </span>
          </div>

          <div className="mt-4 flex h-44 items-end gap-2 sm:gap-4">
            {monthlyTrends.map((month) => (
              <div
                key={month.month}
                className="flex h-full flex-1 flex-col items-center gap-2"
              >
                <div className="flex h-full w-full items-end justify-center gap-1">
                  <div
                    style={{ height: `${(month.listings / trendMax) * 100}%` }}
                    className="w-3 rounded-t bg-muted-foreground/30 sm:w-5"
                    title={`${month.listings} listings`}
                  />
                  <div
                    style={{ height: `${(month.orders / trendMax) * 100}%` }}
                    className="w-3 rounded-t bg-primary sm:w-5"
                    title={`${month.orders} orders`}
                  />
                </div>
                <span className="text-xs text-muted-foreground">
                  {month.month}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
