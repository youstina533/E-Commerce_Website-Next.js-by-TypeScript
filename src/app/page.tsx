import WebsiteFeatures from "@/app/_components/WebsiteFeatures/WebsiteFeatures";
import Slider from './_components/Slider/Slider';
import heroImage1 from "../assets/images/home-slider1.png"
import heroImage2 from "../assets/images/home-slider2.png"
import heroImage3 from "../assets/images/home-slider3.png"
import WebsiteFeaturesSecondDesign from"./_components/WebsiteFeaturesSecondDesign/WebsiteFeaturesSecondDesign"
import { lazy, Suspense } from 'react';
import Loading from "./loading"
import HomeAdCards from "@/app/_components/HomeAdCards/HomeAdCards"
import HomeConnectFormByEmail from "@/app/_components/HomeConnectFormByEmail/HomeConnectFormByEmail"

const LazyFeaturedProducts = lazy(()=>import("./_components/FeaturedProducts/FeaturedProducts"));
const LazyCategoriesCards = lazy(()=> import("./_components/CategoriesCards/CategoriesCards"))


const slides = [
  {
    image: heroImage1.src,
    title: "Fresh Products Delivered to your Door",
    text: "Get 20% off your first order",
    primaryLabel: "Shop Now", primaryHref: "/shop",
    secondaryLabel: "View Deals", secondaryHref: "/shippinginfo",
  },
  {
    image: heroImage2.src,
    title: "Premium Quality Guaranteed",
    text: "Fresh from farm to your table",
    primaryLabel: "Shop Now", primaryHref: "/shop",
    secondaryLabel: "Learn More", secondaryHref: "/shippinginfo",
  },
  {
    image: heroImage3.src,
    title: "Fast & Free Delivery",
    text: "Same day delivery available",
    primaryLabel: "Order Now", primaryHref: "/cart",
    secondaryLabel: "Delivery Now", secondaryHref: "/shippinginfo",
  },
];



export default function Home() {
  return (
    <>
      <Slider slides={slides} spaceBetween={0} slidePreview={1} />
      <WebsiteFeaturesSecondDesign/>
      <Suspense fallback={<Loading/>}>
        <LazyCategoriesCards/>
      </Suspense>
      <HomeAdCards/>
      <Suspense fallback={<Loading/>}>
        <LazyFeaturedProducts />
      </Suspense>
      <HomeConnectFormByEmail/>
      <WebsiteFeatures/>
    </>
  );
}
