"use server"

import { type AddressSchemaType } from './../schemas/account.schema';
import { getUserToken } from "@/utilities";

export default async function AddAddressSubmission(data:AddressSchemaType){

    const accessToken = await getUserToken();

    if (!accessToken) {
        return { status: "error", message: "Please log in first" };   // was: throw new Error(...)
    }

    try{
        const res = await fetch(`https://ecommerce.routemisr.com/api/v1/addresses`, {
        method: "POST",
        body: JSON.stringify({   
            "name": data.name,
            "details":data.address ,
            "phone": data.phone,
            "city": data.city,
            }),
        headers:{
            token: accessToken as string,
            "content-type": "application/json"
        },
        });
        const result = await res.json(); 

     return { ok: res.ok, message: result.message } 
    }
    catch(err){
     console.log(err);
     return { ok: false, message: err }
    }
  }