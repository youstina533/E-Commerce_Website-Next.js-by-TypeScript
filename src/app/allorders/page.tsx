"use client";

import Link from "next/link";
import { Package, ShoppingBag } from "lucide-react";
import OrderCard from "../_components/OrderCard/OrderCard";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import { FiPlus } from "react-icons/fi";
import { Order } from "../../types/productType";
import { useState, useEffect } from "react";
import getuserorders from "@/actions/getuserorders";
import { useSession } from "next-auth/react";
import { BounceLoader } from "react-spinners";


export default function MyOrdersPage() {
  const [orders, setorders] = useState<Order[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { data: session, status } = useSession();
  const userId = session?.userId;

  useEffect(() => {
    if (status === "loading") return;
    console.log(userId);

    if (!userId) return;

    async function getUserOrders(id: string) {
      try {
        const result = await getuserorders(id);
        console.log("Ordeeers", result);
        setorders(Array.isArray(result) ? result : []);
      } catch (err) {
        console.log(err);
        setorders([]);
      } finally {
        setIsLoading(false);
      }
    }

    getUserOrders(userId);
  }, [status, userId]);

  if (!orders) {
    return (
      <div className="flex h-screen items-center justify-center">
        <BounceLoader color="#31d83c" size={120} speedMultiplier={0.95} />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-5 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
              <Package size={24} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>

              <p className="text-sm text-gray-500">
                Track and manage your {orders?.length ?? 0} orders
              </p>
            </div>
          </div>

          <Link
            href="/shop"
            className="text-sm text-green-600 hover:text-green-700 flex items-center gap-2"
          >
            <ShoppingBag size={16} />
            Continue Shopping
          </Link>
        </div>

        {/* Orders */}

        <div className="space-y-5">
          {orders && orders.length > 0 ? (
            <>
              {orders.map((order) => (
                <OrderCard key={order._id} order={order} />
              ))}
            </>
          ) : (
            <>
              <div className="flex min-h-110 flex-col items-center justify-center rounded-3xl border border-gray-100 bg-white px-5 text-center">
                <div className="mb-7 flex h-28 w-28 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                  <MdOutlineProductionQuantityLimits size={35} />
                </div>

                <h2 className="mb-3 text-2xl font-bold text-gray-900">
                  No Orders Yet
                </h2>

                <p className="mb-8 max-w-md text-lg leading-relaxed text-gray-500">
                  Add your first Order to see it!
                </p>

                <Link
                  href="/shop"
                  className="flex items-center gap-3 rounded-xl bg-green-600 px-8 py-4 font-semibold text-white shadow-lg shadow-green-100 transition hover:bg-green-700"
                >
                  <FiPlus size={23} />
                  Add Your First Order
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
