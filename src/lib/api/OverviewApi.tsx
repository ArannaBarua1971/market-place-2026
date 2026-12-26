const url = process.env.NEXT_PUBLIC_DATABASE_URL

// GET /overview/userOverview?userId=<id> — order / review stats for the dashboard overview.
export const getUserOverview = async (userId: string | undefined) => {
    try {
        const res = await fetch(`${url}/overview/userOverview?userId=${userId}`)
        const body = await res.json().catch(() => null)
        return { ok: res.ok, message: body?.message, data: body?.data }
    } catch {
        return { ok: false, message: "something went wrong", data: undefined }
    }
}
