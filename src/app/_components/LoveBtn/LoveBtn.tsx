"use client"

import { AddToWishlist } from "@/actions/wishList.action";
import type { ReactNode } from "react";
import { toast } from "@/components/ui/toast"
import {FaRegHeart,} from "react-icons/fa";


export default function AddBtn({classes, word, id}: {classes:string, word: ReactNode, id:string }) {

  async function AddProductToWishlist(){
    const response = await AddToWishlist(id);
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
      <button onClick={(e)=> {e.preventDefault(); AddProductToWishlist()}} aria-label="Add to Wishlist" className={classes}>
        {word}
      </button>
    </>
  )
}




