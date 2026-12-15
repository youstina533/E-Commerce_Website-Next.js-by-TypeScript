"use client"

import { Heart } from "lucide-react";
import WishlistProduct from "../_components/WishlistProduct/WishlistProduct";
import {WishlistProductType, Wishlist} from "../../types/productType";
import getWishlistProducts from "../../actions/getWishlistProducts.action";
import { useEffect, useState } from "react";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import Link  from 'next/link';
import { FiPlus } from "react-icons/fi";
import { BounceLoader } from "react-spinners";
import removeProductFromWishlist from "../../actions/removeProductFromWishlist.action";
import { toast } from "@/components/ui/toast";


export default function WishlistPage() {

  const [products, setProducts] = useState<WishlistProductType[] | null>(null);
  const [wishlist , setWishlist] = useState<Wishlist | null>(null);
  const [removeDisabled,setremoveDisabled] = useState(false);

  async function removeProduct(id: string){
    setremoveDisabled(true);
    const res =  await removeProductFromWishlist(id);
    console.log(res);
    
    if (res.status === "success"){
      toast.add({
          type: "success",
          description: res.message,
          timeout: 2000,
          data: {
            className: "bg-emerald-700 text-white border-emerald-800 font-bold",
            descriptionClassName: "text-white",
          },
        });
      setProducts((prev) => prev?.filter((p) => p.id !== id) ?? null);
      setremoveDisabled(false);
    }
    else{
      toast.add({
        type: "error",
        description: res.message,
        timeout: 2000,
        data: {
          className: "bg-red-700 text-white border-red-800 font-bold",
          descriptionClassName: "text-white",
        },
      });
      setremoveDisabled(false);
    }
  }

   useEffect(() => {
    async function getUserCart() {
      const result = await getWishlistProducts();
      console.log("Wishlisttttttttt",result);
      if (result.status === "success") {
        setProducts(result.data);
        setWishlist(result);
      }
    }

    getUserCart();
  }, []);

  if(!products){
    return (
    <div className="flex h-screen items-center justify-center">
      <BounceLoader color="#31d83c" size={120} speedMultiplier={0.95} />
    </div>
   );
  }
  
  return (
    <main className="min-h-screen bg-gray-50 p-5 md:p-8">
      <div className="max-w-7xl mx-auto">

        <p className="text-sm text-gray-500 mb-5">
          Home / Wishlist
        </p>

        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-red-50 text-red-500 flex items-center justify-center">
            <Heart size={23} fill="currentColor" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              My Wishlist
            </h1>
            <p className="text-sm text-gray-500">
             {products?.length ?? 0} items saved
            </p>
          </div>
        </div>

         {products && products.length > 0 ?
          <>
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
              <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1fr] gap-5 px-5 py-5 border-b text-sm text-gray-500">
                <span>Product</span>
                <span>Price</span>
                <span>Status</span>
                <span>Actions</span>
              </div>

              {products.map((product: WishlistProductType) => (
                <WishlistProduct removeProduct={removeProduct} removeDisabled={removeDisabled} key={product.id} product={product} />
              ))}
            </div>
          </> :
          <>
            <div className="flex min-h-110 flex-col items-center justify-center rounded-3xl border border-gray-100 bg-white px-5 text-center">
              <div className="mb-7 flex h-28 w-28 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                <MdOutlineProductionQuantityLimits size={35} />
              </div>
        
              <h2 className="mb-3 text-2xl font-bold text-gray-900">
                No Products Yet
              </h2>
        
              <p className="mb-8 max-w-md text-lg leading-relaxed text-gray-500">
                Add your first Product to Wishlist ! 
              </p>
        
              <Link
                href="/shop"
                className="flex items-center gap-3 rounded-xl bg-green-600 px-8 py-4 font-semibold text-white shadow-lg shadow-green-100 transition hover:bg-green-700"
              >
                <FiPlus size={23} />
                Add Your First Product
              </Link>
            </div>
          </>
        }

        <Link href="/shop" className="inline-block mt-7 text-sm text-green-600 hover:underline">
          ← Continue Shopping
        </Link>

      </div>
    </main>
  );
}
