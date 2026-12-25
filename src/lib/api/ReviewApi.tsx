const url = process.env.NEXT_PUBLIC_DATABASE_URL

export type ReviewInput = {
    reviewerId: string
    orderId: string
    rating:1 | 2 | 3 | 4 | 5;
    comment:string
}

export const submitReview = async (data: ReviewInput) => {
    try {
        const res = await fetch(`${url}/reviews/submit`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        })
        const body = await res.json().catch(() => null)
        return { ok: res.ok, message: body?.message, data: body?.data }
    } catch {
        return { ok: false, message: "something went wrong", data: undefined }
    }
}