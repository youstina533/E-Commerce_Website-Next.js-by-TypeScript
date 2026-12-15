import getProductsByLimit from '@/api/services/getProductsByLimit.service';
import ProductCard from './../ProductCard/ProductCard';
import Link from "next/link"

export default async function MayLikeProducts(){

   
  const allProducts = await getProductsByLimit()

  return (
    <>
      <div className="my-6 w-[95%] mx-auto flex gap-3">
        <div className="w-2 h-9 rounded-2xl bg-linear-to-b from-[#00AD73] to-[#00845B]"></div>
        <h2 className="font-bold text-3xl">Featured <span className="text-green-700">Products</span></h2>
      </div>
      <div className="w-[95%] mx-auto my-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
        {allProducts?.map((product) => (
          <Link
            key={product._id}
            href={`/productdetails/${product._id}`}
          >
            <ProductCard  product={product} />
          </Link>

      ))}
      </div>
    </>
  )
}

