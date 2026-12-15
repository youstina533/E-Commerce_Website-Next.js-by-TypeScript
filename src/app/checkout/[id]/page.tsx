"use client";

import { useState, useEffect } from "react";
import CheckoutHeader from "../../_components/CheckoutHeader/CheckoutHeader";
import ShippingAddress from "../../_components/ShippingAddress/ShippingAddress"
import PaymentMethods from "../../_components/PaymentMethods/PaymentMethods";
import OrderSummaryInCheckout from "../../_components/OrderSummaryInCheckout/OrderSummaryInCheckout";
import type { ShippingAddressSchemaType } from "@/schemas/account.schema";
import {type PaymentMethod} from "../../../types/productType"
import {useParams} from "next/navigation";
import {CartProduct, Cart} from "../../../types/productType"
import getCartProducts from "../../../actions/getCartProducts.action"

export default function CheckoutPage() {
  
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>("cash");
  const [shippingData, setshippingData] = useState<ShippingAddressSchemaType | null>(null);
  const { id: cartId } = useParams<{ id: string }>();
  const [products, setProducts] = useState<CartProduct[] | null>(null);
  const [cart , setCart] = useState<Cart | null>(null);

  useEffect(() => {
    async function getUserCart() {
      const result = await getCartProducts();
      console.log("caaaarttt",result);
      if (result.status === "success") {
        setProducts(result.data.products);
        setCart(result.data);
      }
    }

    getUserCart();
  }, []);


  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 md:px-8">

      <div className="max-w-7xl mx-auto">

        <CheckoutHeader />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="lg:col-span-2">

            <ShippingAddress setshippingData={setshippingData} />

            <PaymentMethods
              setSelectedMethod={setSelectedPayment}
              selectedMethod={selectedPayment}
            />

          </div>

          <div className="lg:col-span-1">

            {/* Component 4 */}
            <div className="lg:sticky lg:top-5">
              <OrderSummaryInCheckout
                selectedPayment={selectedPayment}
                shippingData={shippingData}
                cartId={cartId}
                products={products}
                cart={cart}
              />
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}