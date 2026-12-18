import type { OrderStatus, PaymentStatus, SellerStatus } from "@/lib/type"
import { cn } from "@/lib/utils"

type StatusBadgeProps = {
  status: OrderStatus | PaymentStatus | SellerStatus
  className?: string
}

const styles: Record<OrderStatus | PaymentStatus | SellerStatus, string> = {
  pending: "text-muted-foreground",
  confirmed: "bg-muted text-muted-foreground",
  shipped: "bg-muted text-foreground",
  delivered: "bg-primary text-primary-foreground",
  cancelled: "bg-destructive/10 text-destructive",
  refunded: "bg-destructive/10 text-destructive",
  unpaid: "text-muted-foreground",
  paid: "bg-muted text-foreground",
  failed: "bg-destructive/10 text-destructive",
  approved: "bg-primary text-primary-foreground",
  rejected: "bg-destructive/10 text-destructive",
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "rounded-full border px-2 py-0.5 text-xs font-medium",
        styles[status],
        className,
      )}
    >
      {status}
    </span>
  )
}
