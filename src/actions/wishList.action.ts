"use server"

import { getUserToken } from "@/utilities";

export async function AddToWishlist(productId: string){

    const accessToken = await getUserToken();

    if(!accessToken){
        throw new Error("please Log in First")
    }
    
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist`,{
        method: "POST",
        headers:{
            token:accessToken as string,
            "content-type": "application/json"
        },
        body: JSON.stringify({ productId: productId})
    })
    const data = await response.json()

    return data;

}