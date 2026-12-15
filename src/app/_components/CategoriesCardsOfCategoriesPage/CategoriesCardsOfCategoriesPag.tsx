import getAllCategories from "@/api/services/getAllCategories.service";
import Image from "next/image"
import Link  from 'next/link';


export default async function CategoriesCardsOfCategoriesPage() {

  const allCategories = await getAllCategories();
  return (
    <>
      <section className="bg-[#fafbfc] py-8 px-4 sm:px-6">

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {allCategories?.map((category) => (
          <Link
            href={`/categories/${category._id}`}
            key={category.slug}
            className="bg-white border border-slate-200 rounded-[22px] p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col items-center"
          >

            {/* Category Image */}
            <div className="relative w-full aspect-square max-h-71.5 overflow-hidden rounded-2xl bg-gray-100">

              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />

            </div>

            <h2 className="text-xl font-bold text-slate-900 mt-5 text-center">
              {category.name}
            </h2>

          </Link>
        ))}

      </div>

    </section>
    </>
  )
}
