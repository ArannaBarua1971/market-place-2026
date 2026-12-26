"use client";

import { useEffect, useState } from "react";
import { ReviewCard } from "@/components/common/ReviewCard";
import { getReviewsByReviewerId } from "@/lib/api/ReviewApi";
import { IReview } from "@/lib/type";
import { authClient } from "@/lib/auth-client";

export default function Reviews() {
  const { data: session, isPending } = authClient.useSession();

  const [reviews, setReviews] = useState<IReview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isPending) return;

    if (!session?.user.id) {
      setLoading(false);
      return;
    }

    const fetchReviews = async () => {
      try {
        const res = await getReviewsByReviewerId(session.user.id);
        setReviews(res?.data ?? []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [session?.user.id, isPending]);

  if (isPending || loading) {
    return <p className="text-sm text-muted-foreground">Loading reviews...</p>;
  }

  if (!session) {
    return <p>Please sign in to view your reviews.</p>;
  }

  return (
    <section className="flex flex-col gap-4">
      <div>
        <h2 className="text-lg font-semibold">My Reviews</h2>
        <p className="text-sm text-muted-foreground">
          All reviews written by you for delivered products.
        </p>
      </div>

      {reviews.length === 0 ? (
        <div className="rounded-xl border border-dashed p-10 text-center">
          <h3 className="font-medium">No reviews yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Your reviews will appear here.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={String(review._id)} review={review} />
          ))}
        </div>
      )}
    </section>
  );
}