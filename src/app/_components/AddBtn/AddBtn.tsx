"use client"

import { AddToCart } from "@/actions/cart.action";
import type { ReactNode } from "react";
import { toast } from "@/components/ui/toast";
import { CartContext } from "../../../context/CartContext"; 
import {useContext} from "react"

export default function AddBtn({classes, word, id}: {classes:string, word: ReactNode, id:string }) {

  const {numberOfCartItems, setnumberOfCartItems} = useContext(CartContext);

  async function AddProductToCart(){
    const response = await AddToCart(id);
    if(response.status === "success"){
      toast.add({
      type: "success",
      description: response.message,
      timeout: 2000,
      data: {
        className: "bg-emerald-700 text-white border-emerald-800 font-bold",
        descriptionClassName: "text-white",
      },
      });
      setnumberOfCartItems(numberOfCartItems + 1);
    }
    else{
      toast.add({
      type: "error",
      description: response.message,
      timeout: 2000,
      data: {
        className: "bg-red-700 text-white border-red-800 font-bold",
        descriptionClassName: "text-white",
      },
      });
    }
  }

  return (
    <>
      <button onClick={(e)=> {e.preventDefault(); AddProductToCart()}} aria-label="Add to cart" className={classes}>
        {word}
      </button>
    </>
  )
}




