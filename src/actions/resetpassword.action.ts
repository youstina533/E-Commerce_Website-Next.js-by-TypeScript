"use server"

import { type ResetPasswordSchemaType } from './../schemas/password-reset.schema';
  
  export default async function ResetPassword(data:ResetPasswordSchemaType, email:string){
    try{
        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/resetPassword`,{
          method: "PUT",
          headers:{ "content-type": "application/json"},
          body : JSON.stringify({
            "email": email,
            "newPassword": data.confirmPassword ,
          }),
      })
      const result = await response.json(); 

     return { ok: response.ok, message: result.message }
    }
    catch(err){
     console.log(err);
     return { ok: false, message: err }
    }
  
  }