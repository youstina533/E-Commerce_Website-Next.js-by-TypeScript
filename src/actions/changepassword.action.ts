"use server"

import { type ChangePasswordSchemaType } from './../schemas/account.schema';
import { getUserToken } from "@/utilities";

export default async function ChangPasswordSubmission (data:ChangePasswordSchemaType){

    const accessToken = await getUserToken();
    
    if (!accessToken) {
        return { status: "error", message: "Please log in first" };   // was: throw new Error(...)
    }

    try{
        const res = await fetch(`https://ecommerce.routemisr.com/api/v1/users/changeMyPassword`, {
        method: "PUT",
        body: JSON.stringify({
            "currentPassword":data.currentPassword,
            "password":data.newPassword,
            "rePassword":data.confirmPassword
        }),
        headers:{
            token:accessToken as string,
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