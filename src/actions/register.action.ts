"use server"

import { type RegisterSchemaType } from './../schemas/auth.schema';

export async function RegisterSubmition (data:RegisterSchemaType){
    try{
     const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signup`, {
      method: "POST",
      body: JSON.stringify(data),
      headers: {"content-type": "application/json"}
     });
     const result = await res.json();  //return object contains token | object contains error message
     return { ok: res.ok, message: result.message }// keda ha-return boolean value fah ay had hayft7 console ye4of network tab m4 hayfhm eh boolean value aly rag3a leha 3elaka b eh 
    }
        //  return result // keda 8alt 34an keda hayrg3 feh return beta3 al function in client component wa hayzhr feh al console of browser fah keda ma7mt4 haga
    catch(err){
       console.error("Registration request failed:", err);
       return { ok: false, message: "Unable to create your account. Please try again." }
    }
  }