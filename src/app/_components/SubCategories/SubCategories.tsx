import {Subcategory} from "../../../types/productType"
import Link from "next/link";
import { FaArrowLeft, FaFolder } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";

export default function Subcategories({subcategories}:{subcategories: Subcategory[]}) {
  return (
    <section className="bg-[#fafbfc] min-h-100 px-5 sm:px-8 py-10">

      <div className="max-w-7xl mx-auto">
        <Link
          href="/categories"
          className="inline-flex items-center gap-3 text-slate-600 hover:text-green-600 transition text-lg"
        >
          <FaArrowLeft />
          Back to Categories
        </Link>

        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-8 mb-8">
          All the subcategories in this category
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">

          {subcategories.map((subcategory:Subcategory) => (
            <Link
              href={`/categories/subcategory/${subcategory._id}`}
              key={subcategory._id}
              className="bg-white border border-slate-200 rounded-2xl p-7 sm:p-8 min-h-55 shadow-sm hover:shadow-md hover:-translate-y-1 transition duration-300 group"
            >

              {/* Folder Icon */}
              <div className="size-17.5 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center group-hover:bg-green-100 transition">
                <FaFolder className="text-3xl" />
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-6 group-hover:text-green-600 transition">
                {subcategory.name}
              </h3>
              <p className="text-green-500 mt-3 text-md">
                Browse Products
                <FaArrowRight className="inline-block ms-3"/>
              </p>

            </Link>
          ))}

        </div>

      </div>

    </section>
  );
}
