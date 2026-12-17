import Link from "next/link"
import { Eye, MapPin } from "lucide-react"
import { cn } from "@/lib/utils"
import type { IListing, ListingCondition } from "@/lib/type"

export const conditionLabels: Record<ListingCondition, string> = {
  new: "New",
  "like-new": "Like new",
  used: "Used",
  refurbished: "Refurbished",
}

type ProductCardProps = {
  listing: IListing
  className?: string
}

export function ProductCard({ listing, className }: ProductCardProps) {
  return (
    <Link
      href={`/browse-listings/${listing._id}`}
      className={cn(
        "group block overflow-hidden rounded-xl border bg-background transition-shadow hover:shadow-md",
        className,
      )}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
        <img
          src={listing.images[0]}
          alt={listing.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-2 top-2 rounded-full bg-background/90 px-2 py-0.5 text-xs font-medium">
          {conditionLabels[listing.condition]}
        </span>
      </div>

      <div className="p-3 sm:p-4">
        <h2 className="line-clamp-2 text-sm font-medium sm:text-base">
          {listing.title}
        </h2>
        <p className="mt-1 text-lg font-semibold">
          ৳{listing.price.toLocaleString("en-US")}
        </p>

        <div className="mt-2 flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="flex min-w-0 items-center gap-1">
            <MapPin className="size-3.5 shrink-0" />
            <span className="truncate">{listing.location}</span>
          </span>
          <span className="flex shrink-0 items-center gap-1">
            <Eye className="size-3.5" />
            {listing.views.toLocaleString("en-US")}
          </span>
        </div>
      </div>
    </Link>
  )
}
