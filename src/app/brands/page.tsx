import getAllBrands from '@/api/services/getAllBrands.service';
import BrandTitleCard from './../_components/BrandTitleCard/BrandTitleCard';
import WebsiteFeatures  from '@/app/_components/WebsiteFeatures/WebsiteFeatures';
import BrandsCards from "../_components/BrandsCards/BrandsCards"

export default async function page() {
  const brands = await getAllBrands();
  return (
    <>
      <BrandTitleCard/>
      <BrandsCards brands={brands}/>
      <WebsiteFeatures/>
    </>
  )
}
