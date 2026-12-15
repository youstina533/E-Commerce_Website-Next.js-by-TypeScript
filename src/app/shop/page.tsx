import Link from "next/link"
import { FaBoxOpen } from "react-icons/fa";
import  WebsiteFeatures  from '@/app/_components/WebsiteFeatures/WebsiteFeatures';
import FeaturedProducts from "@/app/_components/FeaturedProducts/FeaturedProducts"

export default function page() {
  return (
    <>
      <main className="bg-[#fafbfc]">
        <section className="bg-linear-to-r from-green-600 to-green-400 text-white px-5 py-10">
          <div className="max-w-350 mx-auto">
            <div className="flex items-center gap-2 text-xs mb-5">
              <Link href="/">Home</Link>
              <span>/</span>
              <span className="font-semibold">Contact Us</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="size-14 rounded-2xl bg-white/20 flex items-center justify-center">
                <FaBoxOpen className="text-2xl" />
              </div>
              <div>
                <h1 className="text-3xl font-extrabold">
                  All Products
                </h1>
                <p className="text-sm mt-1 text-white/90">
                  Explore our complete product collection
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <FeaturedProducts/>
      <WebsiteFeatures/>
    </>
  )
}
