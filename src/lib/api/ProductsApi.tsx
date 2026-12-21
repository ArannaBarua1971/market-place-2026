"use server"
import { IListing } from "../type";

export const createProduct=async(data:IListing)=>{
    
    try{
        const res= await fetch(`${process.env.NEXT_PUBLIC_DATABASE_URL}/products/create`,{
            method:"POST",
           headers: { "Content-Type": "application/json" },
            body:JSON.stringify(data)
        })
        return res.json();
    }catch(err){
        return {
            ok:false,
            message:"something went wrong"
        }
    }
}


