import getProductsOfSubcategory from '../../../../api/services/getProductsOfSubcategory.service';
import { notFound } from "next/navigation";
import CategoryTitleCard from "./../../../_components/CategoryTitleCard/CategoryTitleCard";
import FeaturedProducts from "./../../../_components/FeaturedProducts/FeaturedProducts"
import NoProductCard from './../../../_components/NoProductCard/NoProductCard';

export default async function page(props :{params: Promise<{id:string}>}) {

  const params = await props.params;
  const subcategoryId = params.id
  const subcategoryProducts = await getProductsOfSubcategory(subcategoryId);
  if (!subcategoryProducts) notFound();

  const subcategory = subcategoryProducts[0]?.subcategory.find(
  (s) => s._id === subcategoryId
);

  return (
  <>
    {subcategoryProducts.length > 0 ? 
      <>
        <CategoryTitleCard category={subcategory} />
        <FeaturedProducts allProducts={subcategoryProducts} />
      </>
     : (
      <NoProductCard />
    )}
  </>
  )
}