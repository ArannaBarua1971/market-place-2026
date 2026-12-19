import { Banknote, Receipt } from "lucide-react"
import { StatCard } from "@/components/common/StatCard"
import { StatusBadge } from "@/components/common/StatusBadge"
import { payments } from "@/lib/sample-payments"
import { orders } from "@/lib/sample-orders"
import { receivedOrders } from "@/lib/sample-seller"
import { users } from "@/lib/sample-users"

const allOrders = [...orders, ...receivedOrders]

const sortedPayments = [...payments].sort(
  (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
)

const paidPayments = payments.filter((payment) => payment.status === "paid")
const revenue = paidPayments.reduce((sum, payment) => sum + payment.amount, 0)

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", { timeZone: "UTC" })
}

export default function AdminTransactionsPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-lg font-semibold tracking-tight">
        Manage Transactions
      </h1>

      <section className="grid gap-4 sm:grid-cols-2">
        <StatCard
          label="Platform Revenue"
          value={`৳${revenue.toLocaleString("en-US")}`}
          hint={`${paidPayments.length} paid transactions`}
          icon={Banknote}
        />
        <StatCard
          label="Total Transactions"
          value={String(payments.length)}
          hint={`across ${allOrders.length} orders`}
          icon={Receipt}
        />
      </section>

      <div className="overflow-x-auto rounded-xl border bg-background">
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="border-b text-left text-xs text-muted-foreground">
              <th className="px-4 py-3 font-medium">Transaction</th>
              <th className="px-4 py-3 font-medium">Order</th>
              <th className="px-4 py-3 font-medium">Buyer</th>
              <th className="px-4 py-3 font-medium">Seller</th>
              <th className="px-4 py-3 font-medium">Amount</th>
              <th className="px-4 py-3 font-medium">Method</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {sortedPayments.map((payment) => {
              const order = allOrders.find(
                (item) =>
                  item._id?.toString() === payment.orderId.toString(),
              )
              const buyer = order
                ? users.find(
                    (user) =>
                      user._id?.toString() === order.buyerId.toString(),
                  )
                : undefined
              const seller = order
                ? users.find(
                    (user) =>
                      user._id?.toString() === order.sellerId.toString(),
                  )
                : undefined

              return (
                <tr
                  key={payment._id?.toString()}
                  className="border-b last:border-b-0"
                >
                  <td className="px-4 py-3 font-mono text-xs">
                    {payment.transactionId}
                    <span className="mt-0.5 block text-[11px] text-muted-foreground">
                      {formatDate(payment.createdAt)}
                    </span>
                  </td>
                  <td className="px-4 py-3">{payment.orderId.toString()}</td>
                  <td className="px-4 py-3">{buyer?.name ?? "—"}</td>
                  <td className="px-4 py-3">{seller?.name ?? "—"}</td>
                  <td className="px-4 py-3 font-semibold">
                    ৳{payment.amount.toLocaleString("en-US")}
                  </td>
                  <td className="px-4 py-3">{payment.method}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={payment.status} />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
