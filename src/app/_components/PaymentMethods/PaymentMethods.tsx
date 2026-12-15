"use client";

import { FiCreditCard, FiDollarSign, FiShield } from "react-icons/fi";
import {type PaymentMethod} from "../../../types/productType"


export default function PaymentMethods({setSelectedMethod,selectedMethod}:{setSelectedMethod:(method:PaymentMethod)=> void, selectedMethod:string}) {
  
  
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden mt-5">

      {/* Header */}
      <div className="bg-green-600 text-white p-4">
        <h2 className="font-semibold flex items-center gap-2">
          <FiCreditCard />
          Payment Method
        </h2>

        <p className="text-xs text-green-100 mt-1">
          Choose how you would like to pay
        </p>
      </div>

      <div className="p-5 space-y-3">

        {/* Cash on Delivery */}
        <button
          type="button"
          onClick={() => setSelectedMethod("cash")}
          className={`w-full flex items-center justify-between p-4 rounded-lg border transition-all text-left ${
            selectedMethod === "cash"
              ? "border-green-500 bg-green-50"
              : "border-slate-200 hover:border-green-300"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="bg-green-100 text-green-600 p-3 rounded-lg">
              <FiDollarSign size={22} />
            </div>

            <div>
              <h3 className="font-semibold text-sm text-slate-800">
                Cash on Delivery
              </h3>

              <p className="text-xs text-slate-500 mt-1">
                Pay when your order arrives at your doorstep.
              </p>
            </div>
          </div>

          <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
            selectedMethod === "cash"
              ? "bg-green-600 border-green-600"
              : "border-slate-300"
          }`}>
            {selectedMethod === "cash" && (
              <span className="text-white text-xs">✓</span>
            )}
          </div>
        </button>

        {/* Pay Online */}
        <button
          type="button"
          onClick={() => setSelectedMethod("online")}
          className={`w-full flex items-center justify-between p-4 rounded-lg border transition-all text-left ${
            selectedMethod === "online"
              ? "border-green-500 bg-green-50"
              : "border-slate-200 hover:border-green-300"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="bg-slate-100 text-slate-600 p-3 rounded-lg">
              <FiCreditCard size={22} />
            </div>

            <div>
              <h3 className="font-semibold text-sm text-slate-800">
                Pay Online
              </h3>

              <p className="text-xs text-slate-500 mt-1">
                Secure payment with Credit/Debit Card via Stripe.
              </p>

              <div className="flex gap-2 mt-2 text-xs text-slate-500">
                <span>💳 Visa</span>
                <span>💳 Mastercard</span>
              </div>
            </div>
          </div>

          <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
            selectedMethod === "online"
              ? "bg-green-600 border-green-600"
              : "border-slate-300"
          }`}>
            {selectedMethod === "online" && (
              <span className="text-white text-xs">✓</span>
            )}
          </div>
        </button>

        {/* Security Information */}
        <div className="bg-green-50 p-3 rounded-lg flex items-center gap-3">
          <FiShield  className="text-green-600 text-xl shrink-0" />

          <div>
            <p className="text-sm font-semibold text-green-800">
              Secure & Encrypted
            </p>

            <p className="text-xs text-green-700">
              Your payment information is protected.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
