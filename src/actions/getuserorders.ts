"use server"

import { getUserToken } from "@/utilities";

export default async function getuserorders(userId:string){

    const accessToken = await getUserToken();

    if(!accessToken){
        throw new Error("please Log in First")
    }
    
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`,{
        method: "GET",
        headers:{
            token:accessToken as string,
            "content-type": "application/json"
        },
    })
    const data = await response.json()

    return data;

}