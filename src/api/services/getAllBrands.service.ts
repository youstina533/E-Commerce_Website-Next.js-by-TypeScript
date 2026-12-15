import { Brand } from './../../types/productType';

export default async function getAllBrands(): Promise<Brand[] |null>{
    try{
        const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands`);
        const data = await res.json();
        return data.data;
    }
    catch(err){
     console.log(err);
     return null
    }
}