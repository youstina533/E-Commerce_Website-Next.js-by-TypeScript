"use server"

import { type ForgotPasswordSchemaType } from "../schemas/password-reset.schema";

export async function SendResetCode(data: ForgotPasswordSchemaType) {
  try{
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords`,{
      method: "POST",
      headers:{ "content-type": "application/json"},
      body : JSON.stringify({
        "email": data.email,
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