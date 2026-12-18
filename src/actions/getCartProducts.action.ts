"use server"

import { getUserToken } from "@/utilities";

export default async function getCartProducts(){

    const accessToken = await getUserToken();

    if (!accessToken) {
        return { status: "error", message: "Please log in first" };   // was: throw new Error(...)
    }

    const response = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`,{
        method: "GET",
        headers:{
            token:accessToken as string,
            "content-type": "application/json"
        },
    })
    const data = await response.json()

    return data;

}