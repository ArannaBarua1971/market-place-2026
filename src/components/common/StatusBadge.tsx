import type {
  ListingStatus,
  OrderStatus,
  PaymentStatus,
  SellerStatus,
  TransactionStatus,
} from "@/lib/type"
import { cn } from "@/lib/utils"

type StatusBadgeProps = {
  status:
    | OrderStatus
    | PaymentStatus
    | SellerStatus
    | ListingStatus
    | TransactionStatus
  className?: string
}

const styles: Record<
  | OrderStatus
  | PaymentStatus
  | SellerStatus
  | ListingStatus
  | TransactionStatus,
  string
> = {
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
  active: "bg-muted text-foreground",
  sold: "bg-primary text-primary-foreground",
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
