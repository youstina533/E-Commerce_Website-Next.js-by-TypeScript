"use client";

import Image from "next/image";
import {
  FaMinus,
  FaPlus,
  FaTrash,
  FaCheck,
} from "react-icons/fa";

import {CartProduct} from "../../../types/productType"
import Link  from 'next/link';
import { FiPlus } from "react-icons/fi";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import { ImSpinner2 } from "react-icons/im";

export default function CartItems({products, updateProduct , removeDisabled, removeProductFromCart, isDisplayedUpdate, isUpdateLoading, currentProductId} 
  : {products:CartProduct[] | null, 
    updateProduct:(id: string, newCount: number, sign :string) => void,
    removeProductFromCart:(id: string, count: number) => void, 
    isDisplayedUpdate:boolean, 
    isUpdateLoading:boolean,
    removeDisabled : boolean,
    currentProductId : string | null}) 
{
      
  return (
    <div className="flex flex-col gap-4">

      {products && products.length > 0  ?
       <>
        {products?.map((product) => (
          <div
            key={product.product.id}
            className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row gap-4 sm:gap-5"
          >

            {/* Product Image */}
            <div className="relative w-full sm:w-28 h-28 shrink-0 rounded-xl bg-slate-50 overflow-hidden">
              <Image
                src={product.product.imageCover}
                alt={product.product.title}
                fill
                sizes="112px"
                className="object-contain p-2"
              />
            </div>

            {/* Product Information */}
            <div className="flex-1 flex flex-col justify-between gap-3">

              <div>
                <h3 className="font-bold text-slate-900 text-base">
                  {product.product.title}
                </h3>

                <div className="flex flex-wrap items-center gap-2 mt-2 text-xs text-slate-500">
                  <span className="text-green-600 font-medium">
                    {product.product.category.name}
                  </span>
                </div>

                <div className="mt-3">
                  <span className="text-green-600 font-bold">
                    {product.price} EGP
                  </span>
                  <span className="text-xs text-slate-400 ml-2">
                    per unit
                  </span>
                </div>
              </div>

              {/* Quantity Controls */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => updateProduct(product.product.id, product.count - 1,"-")}
                    disabled={( isDisplayedUpdate &&  product.product.id == currentProductId ) || product.count <= 1 }
                    className="p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-40 disabled:bg-slate-700 disabled:cursor-not-allowed"
                    aria-label="Decrease quantity"
                  >
                    <FaMinus className="text-xs" />
                  </button>

                  {/* fixed-width slot: the same size for the number and the spinner */}
                  <span className="flex w-12 items-center justify-center text-sm font-semibold">
                    {isUpdateLoading  && product.product.id == currentProductId? (
                      <ImSpinner2 className="animate-spin text-sm" />
                    ) : (
                      product.count
                    )}
                  </span>

                  <button
                    disabled={isDisplayedUpdate && product.product.id == currentProductId }
                    onClick={() => updateProduct(product.product.id, product.count + 1, "+")}
                    className="p-2 bg-green-600 text-white hover:bg-green-700 disabled:bg-slate-700 disabled:cursor-not-allowed"
                    aria-label="Increase quantity"
                  >
                    <FaPlus className="text-xs" />
                  </button>

                </div>

                  <span className="flex items-center gap-1 text-xs text-green-600">
                    <FaCheck className="text-[10px]" />
                    In Stock
                  </span>

                </div>
            </div>

            {/* Total and Remove */}
            <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4 border-t sm:border-0 pt-3 sm:pt-0">

              <div className="text-right">
                <p className="text-xs text-slate-400">Total</p>
                <p className="font-bold text-slate-800">
                  {product.price * product.count}
                  <span className="text-xs font-normal text-slate-400 ml-1">
                    EGP
                  </span>
                </p>
              </div>

              <button
                onClick={()=>removeProductFromCart(product.product.id, product.count)}
                disabled ={removeDisabled}
                className="p-3 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition disabled:bg-slate-500 disabled:text-white disabled:cursor-not-allowed"
                aria-label={`Remove ${product.product.title}`}
              >
                <FaTrash className="text-sm" />
              </button>

            </div>

          </div>
          
        ))}
       </>:
       <>
        <div className="flex min-h-110 flex-col items-center justify-center rounded-3xl border border-gray-100 bg-white px-5 text-center">
          <div className="mb-7 flex h-28 w-28 items-center justify-center rounded-full bg-gray-100 text-gray-400">
            <MdOutlineProductionQuantityLimits size={35} />
          </div>
    
          <h2 className="mb-3 text-2xl font-bold text-gray-900">
            No Products Yet
          </h2>
    
          <p className="mb-8 max-w-md text-lg leading-relaxed text-gray-500">
            Add your first Product to make checkout ! 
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

    </div>
  );
}
