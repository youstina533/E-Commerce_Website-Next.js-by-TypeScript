"use client";

import Link from "next/link";
import {
  FaShoppingCart,
  FaHome,
  FaArrowLeft,
  FaAppleAlt,
  FaCarrot,
  FaLeaf,
  FaSeedling,
} from "react-icons/fa";

export default function NotFound() {
  return (
    <section className="relative min-h-162.5 overflow-hidden bg-[#f8fafb] flex items-center justify-center px-4 py-16">

      {/* Background Decorations */}
      <FaAppleAlt className="absolute top-[10%] left-[5.5%] text-green-200 text-3xl" />
      <FaCarrot className="absolute top-[20%] right-[10%] text-green-100 text-2xl rotate-45" />
      <FaAppleAlt className="absolute top-[48%] left-[15%] text-green-100 text-lg" />
      <FaCarrot className="absolute top-[38%] right-[5%] text-green-100 text-xl rotate-45" />
      <FaLeaf className="absolute bottom-[24%] left-[8%] text-green-200 text-2xl" />
      <FaSeedling className="absolute bottom-[15%] right-[15%] text-green-200 text-3xl" />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center text-center">

        {/* 404 Illustration */}
        <div className="relative mb-7">

          <div className="w-48 h-36 rounded-[22px] bg-linear-to-br from-white to-green-50 shadow-[0_15px_35px_rgba(0,0,0,0.06)] flex items-center justify-center">
            <FaShoppingCart className="text-[#62df94] text-6xl" />
          </div>

          {/* 404 Badge */}
          <div className="absolute -top-5 -right-6 w-20 h-20 rounded-full bg-[#16b354] border-[6px] border-white shadow-lg flex items-center justify-center">
            <span className="text-white text-xl font-extrabold">
              404
            </span>
          </div>
        </div>

        {/* Decorative Dots */}
        <div className="flex items-center gap-4 mb-6">
          <span className="w-2 h-2 rounded-full bg-[#4ade80]" />
          <span className="w-6 h-3 border-b border-green-400 rounded-full" />
          <span className="w-2 h-2 rounded-full bg-[#4ade80]" />
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mb-3">
          Oops! Nothing Here
        </h1>

        <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-md">Looks like this page went out of stock! Do not worry, there is plenty more fresh content to explore.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mt-9">

          <Link
            href="/"
            className="flex items-center gap-3 px-7 py-4 rounded-xl bg-[#16a34a] text-white font-bold text-sm shadow-lg shadow-green-200 hover:bg-green-700 hover:-translate-y-1 transition-all duration-300"
          >
            <FaHome className="text-lg" />
            Go to Homepage
          </Link>

          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-3 px-7 py-4 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm shadow-sm hover:bg-slate-50 hover:-translate-y-1 transition-all duration-300"
          >
            <FaArrowLeft className="text-lg" />
            Go Back
          </button>

        </div>

        {/* Popular Destinations */}
        <div className="mt-10 w-full max-w-117.5 bg-white border border-slate-200 rounded-[22px] shadow-sm px-5 py-5">

          <p className="text-xs text-slate-400 uppercase tracking-wide mb-4">
            Popular Destinations
          </p>

          <div className="flex flex-wrap justify-center gap-2">

            <Link
              href="/"
              className="px-4 py-2.5 rounded-xl bg-green-50 text-green-700 text-xs font-semibold hover:bg-green-100 transition-colors"
            >
              All Products
            </Link>

            <Link
              href="/categories"
              className="px-4 py-2.5 rounded-xl bg-gray-100 text-slate-700 text-xs font-semibold hover:bg-green-50 hover:text-green-700 transition-colors"
            >
              Categories
            </Link>

            <Link
              href="/contact"
              className="px-4 py-2.5 rounded-xl bg-gray-100 text-slate-700 text-xs font-semibold hover:bg-green-50 hover:text-green-700 transition-colors"
            >
              Contact Us
            </Link>

          </div>
        </div>

      </div>
    </section>
  );
}
