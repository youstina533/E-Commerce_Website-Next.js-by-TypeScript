import { FiClipboard, FiArrowLeft } from "react-icons/fi";
import Link from "next/link";

export default function CheckoutHeader() {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <div className="flex items-center gap-3">
          <div className="bg-green-100 text-green-600 p-3 rounded-lg">
            <FiClipboard size={23} />
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Complete Your Order
          </h1>
        </div>

        <p className="text-sm text-slate-500 mt-1">
          Review your items and complete your purchase
        </p>
      </div>

      <Link
        href="/cart"
        className="flex items-center gap-2 text-green-600 hover:text-green-700 text-sm font-medium"
      >
        <FiArrowLeft />
        Back to Cart
      </Link>
    </div>
  );
}
