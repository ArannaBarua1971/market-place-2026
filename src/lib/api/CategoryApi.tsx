import { ICategory } from "../type";

const createCategory = async (data: ICategory) => {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_DATABASE_URL}/category/create`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        })
        return res.json();
    } catch (err) {
        return {
            ok: false,
            message: "something went wrong"
        }
    }
}
const getCategory = async () => {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_DATABASE_URL}/category`)
        return res.json();
    } catch (err) {
        return {
            ok: false,
            data: []
        }
    }
}

export default {
    createCategory, getCategory
}
