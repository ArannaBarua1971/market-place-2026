import { Eye, Plus } from "lucide-react"
import { Button } from "@/components/common/Button"
import { StatusBadge } from "@/components/common/StatusBadge"
import { sellerListings } from "@/lib/sample-seller"

const sortedListings = [...sellerListings].sort(
  (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
)

export default function SellerListingsPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between">
      <h1 className="text-lg font-semibold tracking-tight">My Listings</h1>
      <Button href="/dashboard/seller/listings/create">Create <Plus/></Button>
      </div>

      <ul className="flex flex-col gap-3">
        {sortedListings.map((listing) => (
          <li
            key={listing._id?.toString()}
            className="rounded-xl border bg-background p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex min-w-0 gap-3">
                <img
                  src={listing.images[0]}
                  alt=""
                  className="size-14 shrink-0 rounded-lg border bg-muted object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium sm:text-base">
                    {listing.title}
                  </p>
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Eye className="size-3.5" />
                      {listing.views.toLocaleString("en-US")} views
                    </span>
                    <span>
                      Created{" "}
                      {listing.createdAt.toLocaleDateString("en-US", {
                        timeZone: "UTC",
                      })}
                    </span>
                  </p>
                  <div className="mt-2">
                    <StatusBadge status={listing.status} />
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start gap-2 sm:items-end">
                <p className="text-base font-semibold">
                  ৳{listing.price.toLocaleString("en-US")}
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    href={`/dashboard/seller/listings/${listing._id?.toString()}/edit`}
                    variant="outline"
                    size="sm"
                  >
                    Edit
                  </Button>
                  <Button variant="destructive" size="sm">
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
