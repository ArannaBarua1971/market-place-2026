import { SignJWT } from "jose"
import { auth } from "@/lib/auth"

// Issues a short-lived HS256 JWT for the signed-in better-auth session so the
// Express API can verify the caller without seeing the session itself.
export async function GET(request: Request) {
    const session = await auth.api
        .getSession({ headers: request.headers })
        .catch(() => null)

    if (!session?.user) {
        return Response.json({ message: "unauthorized" }, { status: 401 })
    }

    const role = (session.user as { role?: string }).role ?? "user"
    const token = await new SignJWT({ role })
        .setProtectedHeader({ alg: "HS256" })
        .setSubject(session.user.id)
        .setIssuedAt()
        .setExpirationTime("7d")
        .sign(new TextEncoder().encode(process.env.JWT_SECRET as string))

    return Response.json({ token })
}
