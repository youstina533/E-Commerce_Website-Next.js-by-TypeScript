import Image from "next/image";
import { Product } from "../../../types/productType";

export default function ProductGallery({ product }: { product: Product }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
      <div className="relative h-150 w-full overflow-hidden bg-slate-100">
        <Image
          src={product.images[0] ?? product.imageCover}
          alt={product.title}
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-contain"
          priority
        />
      </div>

      <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
        {product.images.map((src, i) => (
          <button
            key={src}
            className={`relative h-30 w-22.5 shrink-0 overflow-hidden bg-slate-100 border-2 transition ${
              i === 0 ? "border-blue-600" : "border-transparent hover:border-slate-300"
            }`}
          >
            <Image
              src={src}
              alt={`${product.title} ${i + 1}`}
              fill
              sizes="90px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
