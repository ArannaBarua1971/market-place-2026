// Authorization header for API calls that require login. The token is fetched
// fresh per call (mutations are rare), so it always matches the current session.
export const authHeaders = async (): Promise<Record<string, string>> => {
    try {
        const res = await fetch("/api/jwt")
        if (!res.ok) return {}
        const { token } = (await res.json()) as { token: string }
        return { Authorization: `Bearer ${token}` }
    } catch {
        return {}
    }
}
