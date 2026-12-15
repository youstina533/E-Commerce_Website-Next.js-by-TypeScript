import { Subcategory } from './../../types/productType';

export default async function getSubCategoriesBasedonCategory( categoryId: string ): Promise< Subcategory[]| null> {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories/${categoryId}/subcategories`);
    const json: { data: Subcategory[] } = await res.json();
    return json.data;
  } 
  catch (err) {
    console.log(err);
    return null;
  }
}