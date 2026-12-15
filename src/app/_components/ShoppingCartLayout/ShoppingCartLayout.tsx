"use client";

import Link from "next/link";
import { FaShoppingCart } from "react-icons/fa";
import CartItems from "../CartItems/CartItems";
import OrderSummary from "../OrderSummary/OrderSummary";
import { FaTrash } from "react-icons/fa";
import { useEffect, useState } from "react";
import {CartProduct, Cart} from "../../../types/productType"
import getCartProducts from "../../../actions/getCartProducts.action"
import updateProductQuantity from "../../../actions/updateProductQuantity.action";
import removeProductFromCart from "../../../actions/removeProductFromCart.action";
import removeAllCartProducts from "../../../actions/removeAllCartProducts.action";
import { toast } from "@/components/ui/toast";
import { BounceLoader } from "react-spinners";
import { CartContext } from "../../../context/CartContext"; 
import {useContext} from "react"

const countItems = (list: CartProduct[]) => list.reduce((sum, p) => sum + p.count, 0); // arrow function

export default function ShoppingCartLayout() {

  const [products, setProducts] = useState<CartProduct[] | null>(null);
  const [cart , setCart] = useState<Cart | null>(null);
  const [isDisplayedUpdate, setisDisplayedUpdate] = useState(false);
  const [isUpdateLoading , setisUpdateLoading] = useState(false);
  const [currentId, setCurrentId] = useState<string | null >(null);
  const [removeDisabled,setremoveDisabled] = useState(false);
  const {numberOfCartItems, setnumberOfCartItems} = useContext(CartContext);

  async function updateProduct(id: string, newCount: number, sign: string){
    setCurrentId(id);
    setisDisplayedUpdate(true);
    setisUpdateLoading(true);
    const res =  await updateProductQuantity(id,newCount);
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
      setProducts(res.data.products);
      setCart(res.data); 
      setisDisplayedUpdate(false);
      setisUpdateLoading(false);
      if(sign === "+"){
        setnumberOfCartItems(countItems(res.data.products));
      }
      else if(sign === "-"){
        setnumberOfCartItems(countItems(res.data.products));
      }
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
      setisDisplayedUpdate(false);
      setisUpdateLoading(false);
    }
  }

  async function removeProduct(id: string, count: number){
    setremoveDisabled(true);
    const res =  await removeProductFromCart(id);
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
      setProducts(res.data.products);
      setCart(res.data); 
      setremoveDisabled(false);
      setnumberOfCartItems(numberOfCartItems - count);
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

  async function removeAllProducts(){
    const res =  await removeAllCartProducts();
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
      setProducts(res.data.products);
      setCart(res.data); 
      setnumberOfCartItems(0);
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
    }
  }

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

  if(!products){
    return (
    <div className="flex h-screen items-center justify-center">
      <BounceLoader color="#31d83c" size={120} speedMultiplier={0.95} />
    </div>
   );
  }

  return (
    <main className="min-h-screen bg-[#fafbfc] px-4 sm:px-6 lg:px-8 py-8">

      <div className="max-w-7xl mx-auto">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-5">
          <Link href="/" className="hover:text-green-600">
            Home
          </Link>

          <span>/</span>

          <span className="text-slate-800 font-medium">
            Shopping Cart
          </span>
        </nav>

        {/* Page Heading */}
        <div className="flex items-center gap-3 mb-2">

          <div className="size-12 rounded-xl bg-green-600 text-white flex items-center justify-center">
            <FaShoppingCart className="text-xl" />
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Shopping Cart
          </h1>

        </div>

        <p className="text-sm text-slate-500 mb-7">
          You have{" "}
          <span className="text-green-600 font-semibold">
            {products?.length ?? 0} items
          </span>{" "}
          in your cart
        </p>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

          {/* Cart Products */}
          <div className="lg:col-span-2">

            <CartItems removeDisabled={removeDisabled} removeProductFromCart={removeProduct} currentProductId={currentId} products={products} updateProduct={updateProduct} isDisplayedUpdate={isDisplayedUpdate} isUpdateLoading={isUpdateLoading}/>

            { cart && products && products?.length > 0 && (

              <div className="flex justify-between items-center mt-6">

              <Link
                href="/shop"
                className="text-sm text-green-600 hover:text-green-700 font-medium"
              >
                ← Continue Shopping
              </Link>

              <button
                onClick={() => removeAllProducts() }
                className="text-sm text-slate-400 hover:text-red-500 transition"
              >
                <FaTrash className="inline-block me-2 text-slate-500"/>
                Clear all items
              </button>

            </div>
              
            )}

          </div>

          { cart && products && products?.length > 0 && (
            <div className="lg:col-span-1">
              <OrderSummary totalCardPrice={cart.totalCartPrice} cartId={cart._id} />
            </div>
          )}

        </div>

      </div>

    </main>
  );
}
