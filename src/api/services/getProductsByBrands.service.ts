import { ProductsResponse, Product } from "../../types/productType";
import { cacheLife } from "next/cache";

export default async function getProductsByBrands(brandId:string): Promise<Product[] | null> {
  "use cache";            // first line inside the function
  cacheLife("hours");
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products?brand=${brandId}`);
    const data: ProductsResponse = await res.json();
    console.log(data.data);
    return data.data;
  } catch (err) {
    console.log(err);
    return null;
  }
}