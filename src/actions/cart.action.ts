"use server"

import { getUserToken } from "@/utilities";

export async function AddToCart(productId: string){

    try{
        const accessToken = await getUserToken();

        if(!accessToken){
            throw new Error("please Log in First")
        }
        const response = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`,{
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
    catch(err){
      return err
    }

}