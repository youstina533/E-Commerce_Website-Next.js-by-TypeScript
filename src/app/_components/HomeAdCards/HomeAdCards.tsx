
import Link from "next/link";
import { FaFire, FaArrowRight } from "react-icons/fa";
import { FaWandMagicSparkles } from "react-icons/fa6";

export default function HomeAdCards() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-4 md:px-8 py-8">

      <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-emerald-500 to-emerald-700 p-8 sm:p-10 text-white">

        <div className="absolute -top-20 -right-20 size-44 rounded-full bg-white/10" />
        <div className="absolute -bottom-20 -left-20 size-40 rounded-full bg-white/10" />

        <div className="relative z-10">

          <span className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 text-sm font-semibold">
            <FaFire className="text-orange-300" />
            Deal of the Day
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold mt-5">
            Fresh Organic Fruits
          </h2>

          <p className="text-base sm:text-lg mt-3">
            Get up to 40% off on selected organic fruits
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-5">

            <span className="text-3xl sm:text-4xl font-extrabold">
              40% OFF
            </span>

            <p className="text-sm">
              Use code: <strong>ORGANIC40</strong>
            </p>

          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-3 mt-8 bg-white text-emerald-600 hover:bg-emerald-50 rounded-full px-8 py-4 font-semibold transition duration-300"
          >
            Shop Now
            <FaArrowRight />
          </Link>

        </div>
      </div>

      {/* New Arrivals */}
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-orange-500 to-rose-500 p-8 sm:p-10 text-white">

        {/* Decorative Circles */}
        <div className="absolute -top-20 -right-20 size-44 rounded-full bg-white/10" />
        <div className="absolute -bottom-20 -left-20 size-40 rounded-full bg-white/10" />

        <div className="relative z-10">

          <span className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 text-sm font-semibold">
            <FaWandMagicSparkles className="text-yellow-200" />
            New Arrivals
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold mt-5">
            Exotic Vegetables
          </h2>

          <p className="text-base sm:text-lg mt-3">
            Discover our latest collection of premium vegetables
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-5">

            <span className="text-3xl sm:text-4xl font-extrabold">
              25% OFF
            </span>

            <p className="text-sm">
              Use code: <strong>FRESH25</strong>
            </p>

          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-3 mt-8 bg-white text-orange-600 hover:bg-orange-50 rounded-full px-8 py-4 font-semibold transition duration-300"
          >
            Explore Now
            <FaArrowRight />
          </Link>

        </div>
      </div>

    </section>
  );
}
