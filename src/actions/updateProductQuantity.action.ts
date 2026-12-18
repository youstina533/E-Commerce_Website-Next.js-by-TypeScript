"use server"

import { getUserToken } from "@/utilities";

export default async function updateProductQuantity(productId:string, count :number){

    const accessToken = await getUserToken();

    if(!accessToken){
        throw new Error("please Log in First")
    }
    
    const response = await fetch(`https://ecommerce.routemisr.com/api/v2/cart/${productId}`,{
        method: "PUT",
        headers:{
            token:accessToken as string,
            "content-type": "application/json"
        },
        body : JSON.stringify({
            count: count
        })
    })
    const data = await response.json()

    return data;

}