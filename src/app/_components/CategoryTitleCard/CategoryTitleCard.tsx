import {Category, Subcategory} from "../../../types/productType"
import Image from "next/image";
import Link from "next/link";

export default function CategoryTitleCard({ category }: { category?: Category | Subcategory | undefined }) {
  return (
    <section className="bg-linear-to-r from-green-600 to-green-400 text-white px-5 sm:px-8 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto">
        <nav className="flex items-center flex-wrap gap-3 text-sm sm:text-base mb-8">
          <Link href="/" className="hover:text-green-100 transition">
            Home
          </Link>
          <span className="text-white/60">/</span>
          <Link href="/categories" className="hover:text-green-100 transition">
            Categories
          </Link>
          <span className="text-white/60">/</span>
          <span className="font-semibold">
            {category?.name ? category.name : ""}
          </span>

        </nav>

        <div className="flex items-center gap-5">
          {category?.image &&
            <div className="size-20 sm:size-20.5 shrink-0 rounded-2xl bg-white/20 border border-white/20 p-2 shadow-lg flex items-center justify-center">
              <div className="relative w-full h-full rounded-lg overflow-hidden">
                <Image
                  src={category?.image}
                  alt="Beauty and Health"
                  fill
                  className="object-cover"/>
              </div> 
            </div>
          } 
        <div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">
              {category?.name ? category.name : "All Categories" }
            </h1>

            <p className="text-base sm:text-lg mt-2 text-white/90">
              Choose a subcategory to browse products
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}
