
import Link from "next/link";
import { FaTags } from "react-icons/fa";

export default function BrandTitleCard() {
  return (
    <section className="bg-linear-to-r from-purple-600 to-purple-400 text-white px-5 sm:px-8 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-3 text-sm sm:text-base mb-8">
          <Link href="/" className="hover:text-purple-100 transition">
            Home
          </Link>

          <span className="text-white/60">/</span>

          <span className="font-semibold">Brands</span>
        </nav>

        {/* Header Content */}
        <div className="flex items-center gap-5">

          <div className="size-20 sm:size-20.5 rounded-2xl bg-white/20 border border-white/20 flex items-center justify-center shadow-lg">
            <FaTags className="text-4xl" />
          </div>

          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">
              Top Brands
            </h1>

            <p className="text-base sm:text-lg mt-2 text-white/90">
              Shop from your favorite brands
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
