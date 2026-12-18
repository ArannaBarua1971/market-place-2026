import { OrderStatus } from "../type";

export const statusStyles: Record<OrderStatus, string> = {
  pending: "text-muted-foreground",
  confirmed: "bg-muted text-muted-foreground",
  shipped: "bg-muted text-foreground",
  delivered: "bg-primary text-primary-foreground",
  cancelled: "bg-destructive/10 text-destructive",
  refunded: "bg-destructive/10 text-destructive",
}