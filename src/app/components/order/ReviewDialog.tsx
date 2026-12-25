"use client"

import { useState } from "react"
import { Star } from "lucide-react"

import { Button } from "@/components/common/Button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { submitReview } from "@/lib/api/ReviewApi"
import { cn } from "@/lib/utils"
import { authClient } from "@/lib/auth-client"

export function ReviewDialog({ orderId }: { orderId: string }) {
    const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(5)
    const [comment, setComment] = useState("")
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const { data: session, isPending } = authClient.useSession()

    if (isPending) {
        return <p>wait a moment...</p>
    }
    const handleSubmit = async () => {
        if (!orderId) return

        try {
            setLoading(true)
            if (!session?.user.id) return
            const payload = {
                orderId,
                reviewerId: session.user.id,
                rating,
                comment,
            }

            const res = await submitReview(payload)

            if (res.ok) {
                setOpen(false)
                setRating(5)
                setComment("")
            }
        } catch (error) {
            console.error("Review submission failed:", error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger>
                <Button variant="outline">Leave Review</Button>
            </DialogTrigger>

            <DialogContent className="p-6 max-w-sm bg-background">
                <DialogHeader>
                    <DialogTitle>Leave a Review</DialogTitle>
                    <DialogDescription>
                        Rate this order and leave a comment.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                    <div>
                        <p className="text-sm text-muted-foreground mb-3">
                            Rate this order
                        </p>

                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                    key={star}
                                    className={cn(
                                        "size-6 cursor-pointer",
                                        star <= rating
                                            ? "fill-yellow-500 text-yellow-500"
                                            : "text-muted-foreground"
                                    )}
                                    onClick={() => setRating(star as 1 | 2 | 3 | 4 | 5)}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="review-comment">Comment</Label>
                        <Input
                            id="review-comment"
                            placeholder="Write a comment..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                        />
                    </div>
                </div>

                <DialogFooter>
                    <DialogClose>
                        <Button variant="outline" disabled={loading}>
                            Cancel
                        </Button>
                    </DialogClose>

                    <Button onClick={handleSubmit} disabled={loading}>
                        {loading ? "Submitting..." : "Submit Review"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}