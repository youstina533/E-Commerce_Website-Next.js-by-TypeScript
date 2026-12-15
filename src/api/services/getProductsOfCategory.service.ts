import { Product } from './../../types/productType';

export default async function getProductsOfCategory(categoryId: string ): Promise< Product[]| null> {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products?category[in]=${categoryId}`);
    const json: { data: Product[] } = await res.json();
    return json.data;
  } 
  catch (err) {
    console.log(err);
    return null;
  }
}