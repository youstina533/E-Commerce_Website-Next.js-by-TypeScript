"use server"

import { getUserToken } from "@/utilities";
import {type ShippingAddressSchemaType} from "@/schemas/account.schema";

export default async function checkoutOnlinePayment(
     cartId: string,
     url : string = process.env.NEXTAUTH_URL!,
     shippingData:ShippingAddressSchemaType | null){

    const accessToken = await getUserToken();

        if(!accessToken){
            throw new Error("please Log in First")
        }
  
   try{
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}/?url=${url}`,{
        method:"POST",
        headers:{
                token:accessToken as string,
                "content-type": "application/json"
            },
            body: JSON.stringify({ 
               "shippingAddress": {
                "details": shippingData?.address,
                "phone": shippingData?.phone ,
                "city": shippingData?.city ,
            }
            })
        })

        const data = await response.json()

        return data;
   }
    catch(err){
      return err
    }

}