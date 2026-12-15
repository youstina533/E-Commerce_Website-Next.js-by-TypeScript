import {Brand} from "../../../types/productType"
import Image from "next/image";
import Link from "next/link";

export default function BrandProductsTitleCards({brand}:{brand:Brand | null}) {
  return (
    <section className="bg-linear-to-r from-green-600 to-green-400 text-white px-5 sm:px-8 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-3 text-sm sm:text-base mb-8">
          <Link href="/" className="hover:text-green-100 transition">
            Home
          </Link>

          <span className="text-white/60">/</span>

          <Link href="/brands" className="hover:text-green-100 transition">
            Brands
          </Link>

          <span className="text-white/60">/</span>

          <span className="font-semibold">SONY</span>
        </nav>

        {/* Brand Information */}
        <div className="flex items-center gap-5">

          {/* Brand Logo */}
          <div className="size-20 sm:size-20.5 shrink-0 rounded-2xl bg-white/20 border border-white/20 p-2 shadow-lg flex items-center justify-center">

            <div className="relative w-full h-full bg-white flex items-center justify-center">
              <Image
                src={brand?.image}
                alt="SONY"
                fill
                className="object-contain p-2"
              />
            </div>
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">
              {brand?.name}
            </h1>

            <p className="text-base sm:text-lg mt-2 text-white/90">
              Shop SONY products
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
