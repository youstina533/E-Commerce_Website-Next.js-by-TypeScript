import { Category } from './../../types/productType';
import { cacheLife } from "next/cache";

export default async function getSpecificCategory( categoryId: string ): Promise<Category | null> {
  "use cache";            // first line inside the function
  cacheLife("hours");
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories/${categoryId}`);
    const json: { data: Category } = await res.json();
    return json.data;
  } 
  catch (err) {
    console.log(err);
    return null;
  }
}