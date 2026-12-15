import Image from "next/image";
import { FaPlus} from "react-icons/fa";
import {
  FaRegHeart,
  FaRegEye,
  FaStar,
  FaRegStar,
} from "react-icons/fa";

import { FiRefreshCw } from "react-icons/fi";
import { Product } from "@/types/productType";
import AddBtn from "../AddBtn/AddBtn";
import LoveBtn from "../LoveBtn/LoveBtn"

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group relative flex h-full flex-col rounded-lg border border-slate-200 bg-white py-5 px-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="absolute right-4 top-4 z-10 flex flex-col gap-3">
        <LoveBtn id={product.id} word={<> <FaRegHeart size={16} /> </>} classes="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-md transition hover:bg-green-600 hover:text-white"  />
        {[FiRefreshCw, FaRegEye].map((Icon, i) => (
          <button
            key={i}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-md transition hover:bg-green-600 hover:text-white"
          >
            <Icon size={17} />
          </button>
        ))}
      </div>

      <div className="relative block h-64 w-full">
        <Image
          src={product.imageCover}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-contain"
        />
        {product?.priceAfterDiscount && (
          <span className="bg-red-600 text-white rounded-md w-13 h-10 p-1 relative z-11">
            {Math.round(
              (product.priceAfterDiscount / product.price) * 100
            )}%
          </span>
        )}
      </div>

      <div className="mt-6 flex flex-1 flex-col">
        <p className="text-sm text-slate-500">{product.category.name}</p>

        <h3 className="mt-1 line-clamp-1 text-lg font-medium text-slate-900">
          {product.title}
        </h3>

        <div className="mt-2 flex items-center gap-2">
          <div className="flex gap-0.5 text-yellow-400">
            {[1, 2, 3, 4, 5].map((n) =>
              n <= Math.round(product.ratingsAverage) ? (
                <FaStar key={n} size={18} />
              ) : (
                <FaRegStar key={n} size={18} />
              ),
            )}
          </div>
          <span className="text-sm text-slate-500">
            {product.ratingsAverage} ({product.ratingsQuantity})
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-5">
          <div className="product-price">
            {product.priceAfterDiscount ? (
              <div className="gap-2 flex">
                <span className="text-green-600 text-xl font-bold">
                  {product.priceAfterDiscount} EGP
                </span>
                <span className="text-gray-500 line-through mt-0.5 font-medium">
                  {product.price} EGP
                </span>
              </div>
            ) : (
              <span className="text-xl font-bold">{product.price}</span>
            )}
          </div>
          <AddBtn id={product.id} word={<> <FaPlus size={16} /> </>} classes="flex h-12 w-12 items-center hover:cursor-pointer justify-center rounded-full bg-green-600 text-white transition hover:bg-green-700"/>
        </div>
      </div>
    </div>
  );
}
