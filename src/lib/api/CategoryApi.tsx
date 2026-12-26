import { uploadImage } from "../helper/uploadImage";
import { ICategory } from "../type";
import { authHeaders } from "./token";

interface CategoryInput extends Omit<ICategory, "image">{
    image:File
}

// All fields are optional on edit — anything left out keeps its current value.
type CategoryEditInput = Omit<Partial<CategoryInput>, "image"> & {
    image?: File | string
}

const createCategory = async (data: CategoryInput) => {
    try {
        const imgUrl=data.image?await uploadImage(data.image):""
        const payload={
            ...data,
            image:imgUrl
        }
        const res = await fetch(`${process.env.NEXT_PUBLIC_DATABASE_URL}/category/create`, {
            method: "POST",
            headers: { "Content-Type": "application/json", ...(await authHeaders()) },
            body: JSON.stringify(payload)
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

const editCategory = async (id: string, data: CategoryEditInput) => {
    try {
        const { image, ...rest } = data
        const payload: Record<string, unknown> = { ...rest }

        // A new File gets uploaded first; an existing url is sent as is;
        // nothing selected means the current image is left untouched.
        if (image instanceof File) {
            payload.image = await uploadImage(image)
        } else if (typeof image === "string" && image !== "") {
            payload.image = image
        }

        const res = await fetch(`${process.env.NEXT_PUBLIC_DATABASE_URL}/category/${id}/edit`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json", ...(await authHeaders()) },
            body: JSON.stringify(payload)
        })
        return res.json();
    } catch (err) {
        return {
            ok: false,
            message: "something went wrong"
        }
    }
}

export default {
    createCategory, getCategory, editCategory
}
