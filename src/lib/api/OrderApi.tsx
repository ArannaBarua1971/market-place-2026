import { OrderStatus, PaymentStatus } from "../type"
import { authHeaders } from "./token"

const url = process.env.NEXT_PUBLIC_DATABASE_URL

export type OrderInput = {
    buyerId: string
    sellerId: string
    listingId: string
    amount: number
    shippingAddress: string
}

interface OrderQuery {
    search?:string
    status?: OrderStatus|undefined;
    paymentStatus?: PaymentStatus|undefined;

}
const buildQuery = (query?: OrderQuery) => {
    if (!query) return ""
    const params = new URLSearchParams()
    if (query.search) params.set("search", query.search)
    if (query.status) params.set("status", query.status)
    if (query.paymentStatus) params.set("paymentStatus", query.paymentStatus)

    const qs = params.toString()
    return qs ? `?${qs}` : ""
}


// POST /orders/create — the order starts as pending + unpaid on the server.
export const createOrder = async (data: OrderInput) => {
    try {
        const res = await fetch(`${url}/orders/create`, {
            method: "POST",
            headers: { "Content-Type": "application/json", ...(await authHeaders()) },
            body: JSON.stringify(data),
        })
        const body = await res.json().catch(() => null)
        return { ok: res.ok, message: body?.message, data: body?.data }
    } catch {
        return { ok: false, message: "something went wrong", data: undefined }
    }
}
export const getAllOrders = async (query?:OrderQuery) => {
    try {
        const res = await fetch(`${url}/orders${buildQuery(query)}`,{
            headers: { ...(await authHeaders()) }
        })
        const body = await res.json().catch(() => null)
        return { ok: res.ok, message: body?.message, data: body?.data }
    } catch {
        return { ok: false, message: "something went wrong", data: undefined }
    }
}
export const getUserOrders = async (id:string |undefined) => {
    try {
        const res = await fetch(`${url}/orders/${id}/buyer`,{
            headers: { ...(await authHeaders()) }
        })
        const body = await res.json().catch(() => null)
        return { ok: res.ok, message: body?.message, data: body?.data }
    } catch {
        return { ok: false, message: "something went wrong", data: undefined }
    }
}
export const getSellerOrders = async (id:string |undefined) => {
    try {
        const res = await fetch(`${url}/orders/${id}/seller`,{
            headers: { ...(await authHeaders()) }
        })
        const body = await res.json().catch(() => null)
        return { ok: res.ok, message: body?.message, data: body?.data }
    } catch {
        return { ok: false, message: "something went wrong", data: undefined }
    }
}
export const orderShipped = async (id:string |undefined) => {
    try {
        const res = await fetch(`${url}/orders/${id}/orderStatus`,{
            method:"PATCH",
            headers: { "Content-Type": "application/json", ...(await authHeaders()) },
            body:JSON.stringify({
                status:"shipped"
            })
        })
        const body = await res.json().catch(() => null)
        return { ok: res.ok, message: body?.message, data: body?.data }
    } catch {
        return { ok: false, message: "something went wrong", data: undefined }
    }
}
export const orderDelivered = async (id:string |undefined) => {
    try {
        const res = await fetch(`${url}/orders/${id}/orderStatus`,{
            method:"PATCH",
            headers: { "Content-Type": "application/json", ...(await authHeaders()) },
            body:JSON.stringify({
                status:"delivered"
            })
        })
        const body = await res.json().catch(() => null)
        return { ok: res.ok, message: body?.message, data: body?.data }
    } catch {
        return { ok: false, message: "something went wrong", data: undefined }
    }
}
export const getSpecificOrder = async (id:string |undefined) => {
    try {
        const res = await fetch(`${url}/orders/${id}`,
            {
            headers: { ...(await authHeaders()) }
        }
        )
        const body = await res.json().catch(() => null)
        return { ok: res.ok, message: body?.message, data: body?.data }
    } catch {
        return { ok: false, message: "something went wrong", data: undefined }
    }
}
