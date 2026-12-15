import Image from "next/image";
import Link from "next/link";
import {Brand} from "../../../types/productType";

export default function BrandsCards({brands} : {brands: Brand[] | null}) {
  return (
    <section className="bg-[#fafbfc] px-5 sm:px-8 py-12">

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">

        {brands?.map((brand) => (
          <Link
            href={`/brands/${brand._id}`}
            key={brand.slug}
            className="bg-white border border-slate-200 rounded-[22px] p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col items-center"
          >
            <div className="w-full aspect-square max-h-59.5 rounded-2xl bg-gray-50 flex items-center justify-center p-5">
              <div className="relative w-full h-full bg-white flex items-center justify-center">
                <Image
                  src={brand.image}
                  alt={brand.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-contain p-3"
                />
              </div>

            </div>

            <h2 className="text-base sm:text-lg font-semibold text-slate-900 mt-4 text-center">
              {brand.name}
            </h2>

          </Link>
        ))}

      </div>
    </section>
  );
}
