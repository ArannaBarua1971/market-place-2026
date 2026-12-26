import { Star } from "lucide-react"
import { cn } from "@/lib/utils"
import type { IReview } from "@/lib/type"

type ReviewCardProps = {
  review: IReview
  className?: string
}

export function ReviewCard({ review, className }: ReviewCardProps) {
  return (
    <article className={cn("rounded-xl border bg-background p-4", className)}>
      <div className="flex items-center justify-between gap-2">
        <div
          className="flex gap-0.5"
          aria-label={`${review.rating} out of 5 stars`}
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={cn(
                "size-4",
                star <= review.rating
                  ? "fill-foreground text-foreground"
                  : "text-muted-foreground/40",
              )}
            />
          ))}
        </div>
        <time
          className="shrink-0 text-xs text-muted-foreground"
          dateTime={String(review.createdAt)}
        >
          {new Date(review.createdAt).toLocaleDateString("en-US", {
            timeZone: "UTC",
          })}
        </time>
      </div>

      {review.comment && (
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {review.comment}
        </p>
      )}
    </article>
  )
}
