import {
  FiLock,
  FiShoppingBag,
  FiTruck,
  FiShield,
} from "react-icons/fi";

import { useRouter } from "next/navigation";
import {type ShippingAddressSchemaType} from "@/schemas/account.schema";
import checkoutOnlinePayment from "../../../actions/onlinecheckout.action";
import {CartProduct, Cart} from "../../../types/productType";
import { BounceLoader } from "react-spinners";
import checkoutCashPayment from "../../../actions/cashcheckout.action"

export default function OrderSummary({shippingData, selectedPayment, cartId, products, cart}:
  {shippingData:ShippingAddressSchemaType | null, selectedPayment:string, cartId:string, products:CartProduct[] | null, cart:Cart | null}) {

  const router = useRouter();

  if (!cart || !products) {
    return (
      <div className="flex h-screen items-center justify-center">
        <BounceLoader color="#31d83c" size={120} speedMultiplier={0.95} />
      </div>
    );
}

  const shipping = cart.totalCartPrice > 500 ? 0 : 50;

  async function checkoutFunction(){

    if (selectedPayment === "cash") {
      const res = await checkoutCashPayment(cartId,shippingData);
      router.push("/allorders")
    } 
    else {

     const res = await checkoutOnlinePayment(cartId,"",shippingData);
     console.log(res);

     if(res.status === "success"){
        window.location.href = res.session.url;
     }
    }

  }
  
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      
      <div className="bg-green-700 text-white p-4">
        <h2 className="font-semibold flex items-center gap-2">
          <FiShoppingBag />
          Order Summary
        </h2>

        <p className="text-xs text-green-100 mt-1">
          {products?.length} items in your cart
        </p>
      </div>

      <div className="p-5">

        {/* Products */}
        <div className="space-y-4 mb-5">
          {products?.map((product) => (
            <div
              key={product._id}
              className="flex justify-between items-center"
            >
              <div className="flex items-center gap-3">

                <div className="size-12 bg-slate-100 rounded-lg flex items-center justify-center">
                  <FiShoppingBag className="text-slate-500" />
                </div>

                <div>
                  <h3 className="text-sm font-medium">
                    {product.product.title}
                  </h3>

                  <p className="text-xs text-slate-500">
                    {product.price} EGP × {product.count}
                  </p>
                </div>

              </div>

              <span className="text-sm font-semibold">
                {product.price * product.count} EGP
              </span>

            </div>
          ))}
        </div>

        <hr className="border-slate-200 mb-4" />

        {/* Price Details */}
        <div className="space-y-3 text-sm">

          <div className="flex justify-between text-slate-600">
            <span>Subtotal</span>
            <span>{cart?.totalCartPrice} EGP</span>
          </div>

          <div className="flex justify-between text-slate-600">
            <span className="flex items-center gap-2">
              <FiTruck />
              Shipping
            </span>
            <span>{shipping} EGP</span>
          </div>

          <hr className="border-slate-200" />

          <div className="flex justify-between items-center font-bold text-base">
            <span>Total</span>
            <span className="text-green-600">
              {cart?.totalCartPrice + shipping} EGP
            </span>
          </div>

        </div>

        {/* Checkout Button */}
        <button
          type="submit"
          onClick={() => checkoutFunction()}
          className="w-full mt-5 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-sm disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <FiLock />

          {selectedPayment === "cash"
            ? "Place Order"
            : "Proceed to Payment"}
        </button>

        {/* Payment Benefits */}
        <div className="flex justify-center flex-wrap gap-3 mt-4 text-xs text-slate-500">

          <span className="flex items-center gap-1">
            <FiShield className="text-green-600" />
            Secure
          </span>

          <span className="flex items-center gap-1">
            <FiTruck className="text-blue-500" />
            Fast Delivery
          </span>

          <span className="flex items-center gap-1">
            <FiLock className="text-orange-500" />
            Easy Returns
          </span>

        </div>

      </div>
    </div>

  );
}