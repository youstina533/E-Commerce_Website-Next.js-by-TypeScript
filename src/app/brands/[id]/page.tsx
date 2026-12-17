import getProductsByBrands from "../../../api/services/getProductsByBrands.service"
import BrandProductsTitleCard from "../../_components/BrandProductsTitleCard/BrandProductsTitleCard"
import FeaturedProducts from "../../_components/FeaturedProducts/FeaturedProducts"
import {notFound} from "next/navigation";
import NoProductCard from "../../_components/NoProductCard/NoProductCard"


export default async function page(props :{params: Promise<{id:string}>}){
    const params = await props.params;
    const brandId = params.id;
    const brandProducts = await getProductsByBrands(brandId);
    if(!brandProducts) notFound();
    console.log("yeeeessssssssssssssssssssssssss", brandProducts)

    return (
        <>
         {brandProducts.length > 0 ?
        <>
        <BrandProductsTitleCard brand={brandProducts[0].brand}/>
        </> :<NoProductCard/>}

        {brandProducts.length > 0 ?
        <>
         <FeaturedProducts allProducts={brandProducts}/>
        </> :<NoProductCard/>}
        </>
    )
}