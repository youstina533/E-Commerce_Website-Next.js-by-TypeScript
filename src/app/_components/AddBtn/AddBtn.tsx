"use client"

import { AddToCart } from "@/actions/cart.action";
import type { ReactNode } from "react";
import { toast } from "@/components/ui/toast";
import { CartContext } from "../../../context/CartContext"; 
import {useContext} from "react"
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';


export default function AddBtn({classes, word, id}: {classes:string, word: ReactNode, id:string }) {

  const { status } = useSession();
  const router = useRouter();
  const { setnumberOfCartItems } = useContext(CartContext);

  async function handleClick() {
    if (status !== "authenticated") {
      toast.add({
        type: "error",
        description: "Please log in to add items to your cart",
        timeout: 3000,
        data: { className: "bg-red-700 text-white border-red-800 font-bold", descriptionClassName: "text-white" },
      });
      router.push("/login");
      return;                                   // now this really stops everything
    }

    const response = await AddToCart(id);       // only reached when logged in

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
      setnumberOfCartItems((n) => n + 1);       // uses the latest value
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
    <button
      onClick={(e) => { e.preventDefault(); handleClick(); }}
      aria-label="Add to cart"
      className={classes}
    >
      {word}
    </button>
  )
}