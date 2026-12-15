import { Category } from './../../types/productType';
import { cacheLife } from "next/cache";

export default async function getAllCategories(): Promise<Category[] |null>{
    "use cache";            // first line inside the function
    cacheLife("hours");

    try{
        const res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories`);
        const data = await res.json();
        return data.data;
    }
    catch(err){
     console.log(err);
     return null
    }
}