import {
  FaStar,
  FaRegStar,
  FaShoppingCart,
  FaRegHeart,
  FaShareAlt,
  FaTruck,
  FaUndo,
  FaShieldAlt,
} from "react-icons/fa";

import { Product } from "../../../types/productType";
import AddBtn from "../AddBtn/AddBtn";
import LoveBtn from "../LoveBtn/LoveBtn";

const perks = [
  { Icon: FaTruck, title: "Free Delivery", text: "Orders over $50" },
  { Icon: FaUndo, title: "30 Days Return", text: "Money back" },
  { Icon: FaShieldAlt, title: "Secure Payment", text: "100% Protected" },
];

export default function ProductInfo({ product }: { product: Product }) {

  const price = product.priceAfterDiscount ?? product.price;

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-green-50 px-3 py-1 text-xs text-green-700">
          {product.category.name}
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">
          {product.brand.name}
        </span>
      </div>

      <h1 className="mt-4 text-3xl font-bold text-slate-900">{product.title}</h1>

      <div className="mt-3 flex items-center gap-2">
        <div className="flex gap-0.5 text-yellow-400">
          {[1, 2, 3, 4, 5].map((n) =>
            n <= Math.round(product.ratingsAverage) ? (
              <FaStar key={n} size={16} />
            ) : (
              <FaRegStar key={n} size={16} />
            )
          )}
        </div>
        <span className="text-sm text-slate-600">
          {product.ratingsAverage} ({product.ratingsQuantity} reviews)
        </span>
      </div>

      <div className="mt-5 flex items-baseline gap-3">
        <span className="text-3xl font-bold text-slate-900">{price} EGP</span>
        {product.priceAfterDiscount && (
          <span className="text-lg text-slate-400 line-through">{product.price} EGP</span>
        )}
      </div>

      <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-sm text-green-700">
        <span className="h-2 w-2 rounded-full bg-green-500" />
        In Stock
      </span>

      <hr className="my-6 border-slate-100" />

      <p className="text-slate-600">{product.description}</p>

      <div className="mt-6 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-5">
        <span className="text-slate-700">Total Price:</span>
        <span className="text-2xl font-bold text-green-600">{price.toFixed(2)} EGP</span>
      </div>

      <div className="mt-4 flex gap-3">
        <AddBtn id={product.id} word={<><FaShoppingCart size={15}/> Add to Cart</>} classes="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 py-4 font-medium text-white shadow-lg shadow-green-600/30 transition hover:bg-green-700"/>
      </div>

      <div className="mt-4 flex gap-3">
          <LoveBtn id={product.id} word={<><FaRegHeart size={15} /> Add to Wishlist</>} classes="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 py-3.5 text-slate-700 transition hover:border-green-600 hover:text-green-600"/>
        <button
          aria-label="Share"
          className="flex h-13 w-13 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:border-green-600 hover:text-green-600"
        >
          <FaShareAlt size={15} />
        </button>
      </div>

      <hr className="my-6 border-slate-100" />

      <div className="grid gap-5 sm:grid-cols-3">
        {perks.map(({ Icon, title, text }) => (
          <div key={title} className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
              <Icon size={16} />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-medium text-slate-800">{title}</p>
              <p className="text-xs text-slate-500">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
