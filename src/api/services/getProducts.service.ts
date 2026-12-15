import { ProductsResponse, Product } from "../../types/productType";

export default async function getAllProducts(): Promise<Product[] | null> {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products`);
    const data: ProductsResponse = await res.json();
    console.log(data.data);
    return data.data;
  } catch (err) {
    console.log(err);
    return null;
  }
}
