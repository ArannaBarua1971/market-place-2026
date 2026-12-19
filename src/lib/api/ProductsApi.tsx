"user server"
import { IListing } from "../type";

const createProduct=async(data:IListing)=>{
    
    try{
        const res= await fetch(`${process.env.DATABASE_URL}/products/create`,{
            method:"POST",
            headers:{},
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


export default {
    createProduct
}