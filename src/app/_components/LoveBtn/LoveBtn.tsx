"use client"

import { AddToWishlist } from "@/actions/wishList.action";
import type { ReactNode } from "react";
import { toast } from "@/components/ui/toast"
import {FaRegHeart,} from "react-icons/fa";
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';


export default function AddBtn({classes, word, id}: {classes:string, word: ReactNode, id:string }) {
 
  const { status } = useSession();
  const router = useRouter();

  async function handleClick() {
  if (status !== "authenticated") {
    toast.add({
      type: "error",
      description: "Please log in to add items to your wishlist",
      timeout: 3000,
      data: { className: "bg-red-700 text-white border-red-800 font-bold", descriptionClassName: "text-white" },
    });
    router.push("/login");
    return;
    }
  }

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
      <button onClick={(e)=> {e.preventDefault(); AddProductToWishlist(); handleClick()}} aria-label="Add to Wishlist" className={classes}>
        {word}
      </button>
    </>
  )
}


