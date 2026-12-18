"use server"

import { getUserToken } from "@/utilities";

export default async function getUserAddress(){

    const accessToken = await getUserToken();

    if (!accessToken) {
        return { status: "error", message: "Please log in first" };   
    }

    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/addresses`,{
        method: "GET",
        headers:{
            token:accessToken as string,
            "content-type": "application/json"
        },
    })
    const data = await response.json()

    return data;

}