import FeaturedProducts from "../../../_components/FeaturedProducts/FeaturedProducts"
import CategoryTitleCard from "../../../_components/CategoryTitleCard/CategoryTitleCard"
import getProductsOfCategory from "@/api/services/getProductsOfCategory.service";
import NoProductCard from  "../../../_components/NoProductCard/NoProductCard"
import {notFound} from "next/navigation"

export default async function page(props :{params: Promise<{id:string}>}) {
    const params = await props.params;
    const categoryId = params.id;
    const categoryProducts = await getProductsOfCategory(categoryId);
    if (!categoryProducts) notFound();

  return (
    <>
    {categoryProducts?.length > 0? 
    <>
      <CategoryTitleCard category={categoryProducts[0]?.category}/>
      <FeaturedProducts allProducts={categoryProducts} />
    </> : <NoProductCard/>}
    </>
  )
}
