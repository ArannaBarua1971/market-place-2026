// Authorization header for API calls that require login. The token is fetched
// fresh per call (mutations are rare), so it always matches the current session.
// Server components pass the incoming request's cookie string, because a
// relative URL and the browser's session cookie don't exist on the server.
export const authHeaders = async (
    cookie?: string,
): Promise<Record<string, string>> => {
    try {
        const res = await fetch(
            cookie ? `${process.env.BETTER_AUTH_URL ?? ""}/api/jwt` : "/api/jwt",
            {
                headers: cookie ? { cookie } : {},
                cache: "no-store",
            },
        )
        if (!res.ok) return {}
        const { token } = (await res.json()) as { token: string }
        return { Authorization: `Bearer ${token}` }
    } catch {
        return {}
    }
}
