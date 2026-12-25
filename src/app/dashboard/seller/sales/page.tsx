"use client"
import { PackageCheck, Truck } from "lucide-react"
import { Button } from "@/components/common/Button"
import { StatusBadge } from "@/components/common/StatusBadge"
import { useEffect, useState } from "react"
import { IListing, IOrder } from "@/lib/type"
import { authClient } from "@/lib/auth-client"
import { getSellerOrders, orderDelivered, orderShipped } from "@/lib/api/OrderApi"
import { usePathname, useRouter } from "next/navigation"


interface OrderType extends IOrder {
  productDetails: IListing,
  buyerDetails: any
}

export default function SellerSalesPage() {
  const pathname = usePathname()
  const router = useRouter()
  console.log(pathname)
  const [orders, setOrders] = useState<OrderType[]>([])
  const [loading, setLoading] = useState(true)

  const { data: session, isPending } = authClient.useSession()

  const updateOrderStatus = async (status: string, id: string) => {
    const res =
      status === "shipped"
        ? await orderShipped(id)
        : await orderDelivered(id);

    if (res.ok && session?.user.id) {
      const updatedOrders = await getSellerOrders(session.user.id);

      if (updatedOrders.ok) {
        setOrders(updatedOrders.data ?? []);
      }
    }
  }

  useEffect(() => {
    if (isPending) return

    if (!session?.user.id) {
      setLoading(false)
      return
    }
    const getAllOrderData = async () => {
      try {
        const res = await getSellerOrders(session.user.id)

        if (res.ok) {
          setOrders(res.data ?? [])
        }
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }


    getAllOrderData()
  }, [session?.user.id, isPending])

  if (isPending || loading) {
    return <p>Loading orders...</p>
  }
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-lg font-semibold tracking-tight">My Sales</h1>

      <ul className="flex flex-col gap-3">
        {orders.map((order) => {
          return (
            <li
              key={order._id?.toString()}
              className="rounded-xl border bg-background p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 gap-3">
                  <img
                    src={order.productDetails?.images[0]}
                    alt={order.productDetails?.title ?? ""}
                    className="size-14 shrink-0 rounded-lg border bg-muted object-cover"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">
                      {order._id?.toString()}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-medium sm:text-base">
                      {order.productDetails?.title}
                    </p>
                    <p className="mt-1 truncate text-xs text-muted-foreground">
                      Buyer: {order.buyerDetails?.name ?? order.buyerDetails.Id.toString()}
                      {order.buyerDetails?.email && ` · ${order.buyerDetails.email}`}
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
                    {order.status === "confirmed" && (
                      <Button size="sm" onClick={() => updateOrderStatus("shipped", String(order._id))}>
                        <Truck />
                        Mark as Shipped
                      </Button>
                    )}
                    {order.status === "shipped" && (
                      <Button size="sm" onClick={() => updateOrderStatus("delivered", String(order._id))}>
                        <PackageCheck />
                        Mark as Delivered
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}