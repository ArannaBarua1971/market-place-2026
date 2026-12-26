import { ObjectId } from "mongodb";
import { authHeaders } from "./token";

const url = process.env.NEXT_PUBLIC_DATABASE_URL


export const checkout = async (id: string) => {
    console.log(id)
    try {
        const res = await fetch(`${url}/payment/checkout-verify`, {
            method: "POST",
            headers: { "Content-Type": "application/json", ...(await authHeaders()) },
            body: JSON.stringify({session_id:id})
        })
        return res.json();
    } catch (err) {
        return {
            ok: false,
            message: "something went wrong"
        }
    }

}