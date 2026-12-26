import { uploadImage } from "../helper/uploadImage"
import type { IListing, ListingStatus } from "../type"
import { authHeaders } from "./token"

const url = process.env.NEXT_PUBLIC_DATABASE_URL

export type ListingQuery = {
    search?: string
    location?: string
    condition?: string
    status?: ListingStatus
    minPrice?: string
    maxPrice?: string
    sort?: string
}

interface ListingInput extends Omit<IListing, "images"> {
    images: File[]
}
const buildQuery = (query?: ListingQuery, includeStatus = true) => {
    if (!query) return ""
    const params = new URLSearchParams()
    if (query.search) params.set("search", query.search)
    if (query.location) params.set("location", query.location)
    if (query.condition) params.set("condition", query.condition)
    // approved/featured endpoints have a fixed status and reject ?status=
    if (includeStatus && query.status) params.set("status", query.status)
    if (query.minPrice) params.set("minPrice", query.minPrice)
    if (query.maxPrice) params.set("maxPrice", query.maxPrice)
    if (query.sort) params.set("sort", query.sort)
    const qs = params.toString()
    return qs ? `?${qs}` : ""
}

export const getAllProducts = async (query?: ListingQuery) => {
    try {
        const res = await fetch(`${url}/products${buildQuery(query)}`)
        const data = await res.json().catch(() => null)
        return {
            ok: res.ok,
            message: data?.message,
            data: res.ok ? data?.data : [],
        }
    } catch {
        return { ok: false, message: "something went wrong", data: [] }
    }
}

export const getApprovedProducts = async (query?: ListingQuery) => {
    try {
        const res = await fetch(
            `${url}/products/approvedProducts${buildQuery(query, false)}`,
        )
        const data = await res.json().catch(() => null)
        return {
            ok: res.ok,
            message: data?.message,
            data: res.ok ? data?.data : [],
        }
    } catch {
        return { ok: false, message: "something went wrong", data: [] }
    }
}
export const getProductsDetails = async (id: string) => {
    try {
        const res = await fetch(
            `${url}/products/${id}/details`,
        )
        const data = await res.json().catch(() => null)
        return {
            ok: res.ok,
            message: data?.message,
            data: res.ok ? data?.data : [],
        }
    } catch {
        return { ok: false, message: "something went wrong", data: [] }
    }
}

export const getFeaturedProducts = async (query?: ListingQuery) => {
    try {
        const res = await fetch(
            `${url}/products/featuredProducts${buildQuery(query, false)}`,
        )
        const data = await res.json().catch(() => null)
        return {
            ok: res.ok,
            message: data?.message,
            data: res.ok ? data?.data : [],
        }
    } catch {
        return { ok: false, message: "something went wrong", data: [] }
    }
}

export const getSellerProducts = async (sellerId: string, query?: ListingQuery) => {
    try {
        const res = await fetch(
            `${url}/products/${sellerId}${buildQuery(query)}/seller`,
            {
                headers: { ...(await authHeaders()) }
            }
        )
        const data = await res.json().catch(() => null)
        return {
            ok: res.ok,
            message: data?.message,
            data: res.ok ? data?.data : [],
        }
    } catch {
        return { ok: false, message: "something went wrong", data: [] }
    }
}

export const createProduct = async (data: ListingInput) => {
    try {
        const imgUrl = data.images[0] ? await uploadImage(data.images[0]) : ""
        const payload = {
            ...data,
            images: [imgUrl]
        }
        const res = await fetch(`${url}/products/create`, {
            method: "POST",
            headers: { "Content-Type": "application/json", ...(await authHeaders()) },
            body: JSON.stringify(payload),
        })
        const body = await res.json().catch(() => null)
        return { ok: res.ok, message: body?.message, data: body?.data }
    } catch {
        return { ok: false, message: "something went wrong", data: undefined }
    }
}

export const reviewProduct = async (
    listingId: string,
    action: "approve" | "reject",
) => {
    try {
        const res = await fetch(`${url}/products/${listingId}/review`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json", ...(await authHeaders()) },
            body: JSON.stringify({ action }),
        })
        const body = await res.json().catch(() => null)
        return { ok: res.ok, message: body?.message, data: body?.data }
    } catch {
        return { ok: false, message: "something went wrong", data: undefined }
    }
}

export const setProductFeatured = async (
    listingId: string,
    isFeatured: boolean,
) => {
    try {
        const res = await fetch(`${url}/products/${listingId}/feature`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json", ...(await authHeaders()) },
            body: JSON.stringify({ isFeatured }),
        })
        const body = await res.json().catch(() => null)
        return { ok: res.ok, message: body?.message, data: body?.data }
    } catch {
        return { ok: false, message: "something went wrong", data: undefined }
    }
}

export const updateProduct = async (listingId: string, data: Partial<IListing>) => {
    try {
        const res = await fetch(`${url}/products/${listingId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json", ...(await authHeaders()) },
            body: JSON.stringify(data),
        })
        const body = await res.json().catch(() => null)
        return { ok: res.ok, message: body?.message, data: body?.data }
    } catch {
        return { ok: false, message: "something went wrong", data: undefined }
    }
}

export const removeProduct = async (listingId: string) => {
    try {
        const res = await fetch(`${url}/products/${listingId}`, {
            method: "DELETE",
            headers: await authHeaders(),
        })
        const body = await res.json().catch(() => null)
        return { ok: res.ok, message: body?.message, data: body?.data }
    } catch {
        return { ok: false, message: "something went wrong", data: undefined }
    }
}
