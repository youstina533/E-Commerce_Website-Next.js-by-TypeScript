import getProductDetails from "@/api/services/getProductDeatils.service"
import ProductGallery from "../../_components/ProductGallery/ProductGallery"
import ProductInfo from "@/app/_components/ProductInfo/ProductInfo";
import ProductTabs from "@/app/_components/ProductTabs/ProductTabs";
import WebsiteFeatures from "@/app/_components/WebsiteFeatures/WebsiteFeatures";
import Link from "next/link"
import { notFound } from "next/navigation";
import MayLikeProducts from "@/app/_components/MayLikeProducts/MayLikeProducts";


export default async function page(props :{params: Promise<{id:string}>}) {

  const params = await props.params;
  const productId = params.id
  const productDetails = await getProductDetails( productId );
  if (!productDetails) notFound();

  return (
    <>
    <div className="mx-auto w-[95%] py-6">
      <nav className="mb-6 flex items-center gap-2 text-sm text-slate-500">
        <Link className="hover:text-green-600" href="/">Home</Link> / <Link className="hover:text-green-600" href="/categories/womensfashion">{productDetails?.category.name}</Link> /{" "}
        <span className="font-medium text-slate-800">{productDetails?.title}</span>
      </nav>

      <div className="grid gap-6 lg:grid-cols-3">
        <ProductGallery product={productDetails} />
        <div className="lg:col-span-2">
          <ProductInfo product={productDetails} />
        </div>
      </div>
      <ProductTabs product={productDetails} />
    </div>
    <MayLikeProducts/>
    <WebsiteFeatures/>
    </>
  )
}
