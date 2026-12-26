import { ObjectId } from "mongodb";
import { authHeaders } from "./token";

const url = process.env.NEXT_PUBLIC_DATABASE_URL

export const allUser = async (query?: string) => {
    try {
        const params = new URLSearchParams()
        if (query?.trim()) {
            params.set("search", query.trim());
        }
        const res = await fetch(`${url}/users?${params.toString()}`,
            {
                headers: { ...(await authHeaders()) }
            })
        const data = await res.json().catch(() => null)
        return {
            ok: res.ok,
            message: data?.message,
            data: res.ok ? data?.data : [],
        }
    } catch (err) {
        return {
            ok: false,
            message: "something went wrong",
            data: [],
        }
    }
}
export const banSpecificUser = async (id: ObjectId | undefined, isBanned: boolean) => {
    try {
        const res = await fetch(`${url}/users/${id}/ban`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                ...(await authHeaders()),
            },
            body: JSON.stringify({ isBanned }),
        })
        const data = await res.json().catch(() => null)
        return {
            ok: res.ok,
            message: data?.message,
            data: data?.data,
        }
    } catch (err) {
        return {
            ok: false,
            message: "something went wrong",
            data: undefined,
        }
    }
}
export const promoteSpecificUser = async (id: ObjectId | undefined) => {
    try {
        const res = await fetch(`${url}/users/${id}/promote`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                ...(await authHeaders()),
            },
        })
        const data = await res.json().catch(() => null)
        return {
            ok: res.ok,
            message: data?.message,
            data: data?.data,
        }
    } catch (err) {
        return {
            ok: false,
            message: "something went wrong",
            data: undefined,
        }
    }
}

export type SellerInfo = {
    userId: string
    businessName: string
    businessDescription: string
    nidOrDocument: string
}

// Sends the seller application (business name, description, NID) to the backend.
export const sendSellerInfo = async (info: SellerInfo) => {
    try {
        const res = await fetch(`${url}/seller-applications`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                ...(await authHeaders()),
            },
            body: JSON.stringify(info),
        })
        const data = await res.json().catch(() => null)
        return {
            ok: res.ok,
            message: data?.message,
            data: data?.data,
        }
    } catch (err) {
        return {
            ok: false,
            message: "something went wrong",
            data: undefined,
        }
    }
}