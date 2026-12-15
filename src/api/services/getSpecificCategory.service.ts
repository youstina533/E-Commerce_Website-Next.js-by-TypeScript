import { Category } from './../../types/productType';

export default async function getSpecificCategory( categoryId: string ): Promise<Category | null> {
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