"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FaLock,
  FaTag,
  FaShieldAlt,
  FaTruck,
  FaArrowLeft,
} from "react-icons/fa";

export default function OrderSummary({totalCardPrice, cartId}:{totalCardPrice:number, cartId:string}) {
  console.log(cartId)
  const [promoCode, setPromoCode] = useState("");
  const freeShippingLimit = 500;
  const remaining = Math.max(0, freeShippingLimit - totalCardPrice );
  const progress = Math.min(
    ( totalCardPrice / freeShippingLimit) * 100,
    100
  );

  const shipping = 0;

  // if(progress === 100){
  //   shipping = 0;
  // }
  // else{
  //   shipping = 50;
  // }

  const total = shipping + totalCardPrice


  return (
    <aside className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden h-fit">

      {/* Header */}
      <div className="bg-linear-to-r from-green-700 to-green-600 text-white p-5">

        <h2 className="font-bold text-lg flex items-center gap-2">
          <FaLock />
          Order Summary
        </h2>

      </div>

      <div className="p-5 space-y-5">

        {/* Free Shipping Progress */}
        <div className="bg-orange-50 rounded-xl p-4">

          <div className="flex items-center gap-2 text-sm text-slate-700 mb-3">
            <FaTruck className="text-orange-500" />

            {remaining > 0 ? (
              <span>
                Add <strong>{remaining} EGP</strong> for free shipping
              </span>
            ) : (
              <span className="text-green-600 font-semibold">
                You have unlocked free shipping!
              </span>
            )}

          </div>

          <div className="w-full h-2 bg-orange-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-orange-400 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

        </div>

        {/* Price Details */}
        <div className="space-y-4">

          <div className="flex justify-between text-sm text-slate-600">
            <span>Subtotal</span>
            <span>{totalCardPrice} EGP</span>
          </div>

          <div className="flex justify-between text-sm text-slate-600">
            <span>Shipping</span>
            <span>{shipping} EGP</span>
          </div>

          <div className="border-t border-slate-200 pt-4 flex justify-between items-center">
            <span className="font-bold text-slate-800">
              Total
            </span>

            <span className="text-xl font-extrabold text-slate-900">
              {total}
              <span className="text-xs font-normal text-slate-400 ml-1">
                EGP
              </span>
            </span>
          </div>

        </div>

        {/* Promo Code */}
        <div className="space-y-3">

          <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-3">
            <FaTag className="text-slate-400" />

            <input
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder="Enter Promo Code"
              className="flex-1 outline-none text-sm min-w-0"
            />

          </div>

          <button
            type="button"
            onClick={() => alert("Promo codes are not available yet.")}
            className="w-full border border-slate-200 rounded-xl py-3 text-sm font-medium text-slate-600 hover:bg-slate-50 transition"
          >
            Apply Promo Code
          </button>

        </div>

        {/* Checkout */}
        <Link
          href={`/checkout/${cartId}`}
          className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl transition shadow-md"
        >
          <FaLock />
          Secure Checkout
        </Link>

        {/* Payment Benefits */}
        <div className="flex justify-center flex-wrap gap-4 text-xs text-slate-500">

          <span className="flex items-center gap-1">
            <FaShieldAlt className="text-green-500" />
            Secure Payment
          </span>

          <span className="flex items-center gap-1">
            <FaTruck className="text-blue-500" />
            Fast Delivery
          </span>

        </div>

        {/* Continue Shopping */}
        <Link
          href="/shops"
          className="flex justify-center items-center gap-2 text-sm text-green-600 hover:text-green-700 font-medium"
        >
          <FaArrowLeft className="text-xs" />
          Continue Shopping
        </Link>

      </div>
    </aside>
  );
}
