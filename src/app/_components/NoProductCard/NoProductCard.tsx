
import Link from "next/link";
import { FaBoxOpen } from "react-icons/fa";

export default function NoProductCard() {
  return (
    <section className="min-h-125 w-full bg-[#fafbfc] flex items-center justify-center px-4">

      <div className="flex flex-col items-center justify-center text-center">

        <div className="size-25 rounded-full bg-gray-100 flex items-center justify-center mb-7">
          <FaBoxOpen className="text-gray-400 text-4xl" />
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
          No Products Found
        </h2>

        <p className="text-base sm:text-xl text-slate-500 mb-8">
          No products match your current filters.
        </p>

        <Link
          href="/shop"
          className="bg-green-600 hover:bg-green-700 text-white font-semibold text-lg px-8 py-4 rounded-2xl transition duration-300"
        >
          View All Products
        </Link>

      </div>

    </section>
  );
}
