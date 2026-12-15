import { Product } from './../../types/productType';
import { cacheLife } from "next/cache";

export default async function getProductsOfSubcategory( subcategoryId: string ): Promise< Product[]| null> {
  "use cache";            // first line inside the function
  cacheLife("hours");
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products?subcategory=${subcategoryId}`);
    const json: { data: Product[] } = await res.json();
    return json.data;
  } 
  catch (err) {
    console.log(err);
    return null;
  }
}