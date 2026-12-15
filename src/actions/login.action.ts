import { type LoginSchemaType } from './../schemas/auth.schema';
import {cookies} from "next/headers"

export async function LoginSubmition (data:LoginSchemaType){

    try{
        const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin`, {
        method: "POST",
        body: JSON.stringify(data),
        headers: {"content-type": "application/json"}
        });
        const result = await res.json(); //return object contains token | object contains error message

        if(res.ok){
            const cookie = await cookies();
            cookie.set("userToken",result.token,
                {
                httpOnly:true,
                }
            )
        }


     return { ok: res.ok, message: result.message }// keda ha-return boolean value fah ay had hayft7 console ye4of network tab m4 hayfhm eh boolean value aly rag3a leha 3elaka b eh 
    }
        //  return result // keda 8alt 34an keda hayrg3 feh return beta3 al function in client component wa hayzhr feh al console of browser fah keda ma7mt4 haga
    catch(err){
     console.log(err);
     return { ok: false, message: err }
    }
  }