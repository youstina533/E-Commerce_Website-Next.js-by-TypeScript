import { Category } from './../../types/productType';

export default async function getAllCategories(): Promise<Category[] |null>{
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