import { Star, Trash2 } from "lucide-react"
import { Button } from "@/components/common/Button"
import { listings } from "@/lib/sample-listings"
import { reviews } from "@/lib/sample-reviews"
import { users } from "@/lib/sample-users"
import { cn } from "@/lib/utils"

const sortedReviews = [...reviews].sort(
  (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
)

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", { timeZone: "UTC" })
}

export default function AdminReviewsPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-lg font-semibold tracking-tight">
          Manage Reviews
        </h1>
        <p className="text-sm text-muted-foreground">
          {sortedReviews.length} reviews
        </p>
      </div>

      <ul className="flex flex-col gap-3">
        {sortedReviews.map((review) => {
          const reviewer = users.find(
            (user) => user._id?.toString() === review.reviewerId.toString(),
          )
          const listing = listings.find(
            (item:any) => item._id?.toString() === review.listingId.toString(),
          )

          return (
            <li key={review._id?.toString()} className="rounded-xl border bg-background p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold uppercase">
                    {(reviewer?.name ?? "?")
                      .split(" ")
                      .map((part) => part.charAt(0))
                      .join("")
                      .slice(0, 2)}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-medium">
                        {reviewer?.name ?? review.reviewerId.toString()}
                      </p>
                      <span className="flex gap-0.5" aria-label={`${review.rating} out of 5`}>
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={cn(
                              "size-3.5",
                              star <= review.rating
                                ? "fill-current text-foreground"
                                : "text-muted-foreground/30",
                            )}
                          />
                        ))}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(review.createdAt)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {listing?.title ?? review.listingId.toString()} ·{" "}
                      {review.orderId.toString()}
                    </p>
                    {review.comment && (
                      <p className="mt-2 text-sm leading-relaxed">
                        {review.comment}
                      </p>
                    )}
                  </div>
                </div>

                <Button variant="destructive" size="sm">
                  <Trash2 />
                  Remove
                </Button>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
