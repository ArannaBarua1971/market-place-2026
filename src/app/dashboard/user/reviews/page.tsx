import { ReviewCard } from '@/components/common/ReviewCard'
import { reviews } from '@/lib/sample-reviews'

function Reviews() {
    return (
        <section className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold">All reviews for delivered products by you</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {reviews.map((review) => (
                    <ReviewCard key={String(review._id)} review={review} />
                ))}
            </div>
        </section>
    )
}

export default Reviews
