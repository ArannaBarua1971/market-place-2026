import type { ISellerApplication, IUser } from "@/lib/type"
import { authHeaders } from "../token"

const url = process.env.NEXT_PUBLIC_DATABASE_URL

export type SellerStatusFilter = "pending" | "approved" | "rejected"
export type ReviewAction = "approve" | "reject"

export type SellerApiResult<T> = {
    ok: boolean
    message?: string
    data?: T
}

// Shared fetch wrapper for /seller-applications — every call answers with
// { ok, message, data } so pages can show a notice on failure.
const request = async <T>(
    path: string,
    init?: RequestInit,
): Promise<SellerApiResult<T>> => {
    try {
        const res = await fetch(`${url}/seller-applications${path}`, {
            ...init,
            headers: {
                "Content-Type": "application/json",
                ...(await authHeaders()),
                ...init?.headers,
            },
        })
        const body = await res.json().catch(() => null)
        return {
            ok: res.ok,
            message: body?.message,
            data: res.ok ? body?.data : undefined,
        }
    } catch {
        return {
            ok: false,
            message: "something went wrong",
        }
    }
}

// Dates arrive as ISO strings — turn them back into Date objects.
const withDates = <T extends { createdAt?: string; updatedAt?: string }>(
    item: T,
) => ({
    ...item,
    createdAt: item.createdAt ? new Date(item.createdAt) : item.createdAt,
    updatedAt: item.updatedAt ? new Date(item.updatedAt) : item.updatedAt,
})

// GET /seller-applications — all seller accounts, optional ?status= filter.
export const getAllSellers = async (
    status?: SellerStatusFilter,
): Promise<SellerApiResult<IUser[]>> => {
    const query = status ? `?status=${status}` : ""
    const res = await request<Record<string, unknown>[]>(query)
    const data = Array.isArray(res.data)
        ? (res.data.map(withDates) as unknown as IUser[])
        : undefined
    return { ...res, data }
}

// GET /seller-applications/:userId — one application.
export const getSellerApplication = async (
    userId: string,
): Promise<SellerApiResult<ISellerApplication>> => {
    const res = await request<Record<string, unknown>>(`/${userId}`)
    return { ...res, data: res.data ? (withDates(res.data) as unknown as ISellerApplication) : undefined }
}

// PATCH /seller-applications/:userId/review — approve or reject a pending
// application.
export const reviewSellerApplication = async (
    userId: string,
    action: ReviewAction,
): Promise<SellerApiResult<ISellerApplication>> => {
    const res = await request<Record<string, unknown>>(`/${userId}/review`, {
        method: "PATCH",
        body: JSON.stringify({ action }),
    })
    return { ...res, data: res.data ? (withDates(res.data) as unknown as ISellerApplication) : undefined }
}

// PATCH /seller-applications/:userId/suspend — suspend or resume an approved
// seller (explicit boolean, so retries are idempotent).
export const suspendSeller = async (
    userId: string,
    suspended: boolean,
): Promise<SellerApiResult<IUser>> => {
    const res = await request<Record<string, unknown>>(`/${userId}/suspend`, {
        method: "PATCH",
        body: JSON.stringify({ suspended }),
    })
    return { ...res, data: res.data ? (withDates(res.data) as unknown as IUser) : undefined }
}

// PATCH /seller-applications/:userId/ban — ban or unban an approved seller.
export const banSeller = async (
    userId: string,
    isBanned: boolean,
): Promise<SellerApiResult<IUser>> => {
    const res = await request<Record<string, unknown>>(`/${userId}/ban`, {
        method: "PATCH",
        body: JSON.stringify({ isBanned }),
    })
    return { ...res, data: res.data ? (withDates(res.data) as unknown as IUser) : undefined }
}
