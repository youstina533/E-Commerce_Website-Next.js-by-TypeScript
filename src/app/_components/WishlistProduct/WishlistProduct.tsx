import { ShoppingCart, Trash2} from "lucide-react";
import Image from "next/image"
import {WishlistProductType} from "../../../types/productType";
import AddBtn from "../AddBtn/AddBtn";


export default function WishlistProduct({product, removeDisabled, removeProduct} : {product:WishlistProductType, removeDisabled:boolean, removeProduct:(id : string) => void}) {

  return (
    <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] items-center gap-5 p-5 border-b border-gray-100 last:border-0">

      <div className="flex items-center gap-5">
        <div className="w-24 h-24 bg-gray-50 rounded-xl overflow-hidden shrink-0">
          <Image src={product.imageCover} alt={product.title} width={300} height={300} className="w-full h-full object-contain" />
        </div>

        <div>
          <h3 className="font-semibold text-gray-900">{product.title}</h3>
          <p className="text-sm text-gray-500 mt-1">{product.category.name}</p>
        </div>
      </div>

      <p className="font-semibold text-gray-900">{product.price} EGP</p>
      {product.quantity > 0 ?
        <>
          <span className="w-fit text-xs text-green-700 bg-green-50 px-3 py-1.5 rounded-full">
            ● In Stock
          </span>
        </> :
        <>
          <span className="w-fit text-xs text-red-700 bg-red-50 px-3 py-1.5 rounded-full">
            ● Out of Stock
          </span>
        </>
      }

      <div className="flex items-center gap-3">
        {product.quantity > 0 ? 
          <>
            <AddBtn id={product.id} word={<> <ShoppingCart size={16} /> Add to Cart</>} classes="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700"/>
          </>
        : 
          <>
            <span className="flex items-center gap-2 bg-red-100 text-gray-700 px-4 py-2 rounded-lg text-sm">
              Not Available
            </span>
          </>
        }

        <button disabled={removeDisabled} onClick={() => removeProduct(product.id)} className="text-gray-400 hover:text-red-500 disabled:text-slate-900 disabled:cursor-not-allowed">
          <Trash2 size={19} />
        </button>
      </div>

    </div>
  );
}
