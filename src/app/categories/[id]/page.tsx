import getSpecificCategory from "../../../api/services/getSpecificCategory.service"
import SubCategories from "../../_components/SubCategories/SubCategories"
import { notFound } from "next/navigation";
import CategoryTitleCard from "../../_components/CategoryTitleCard/CategoryTitleCard"
import getSubCategoriesBasedonCategory from "@/api/services/getSubCategoriesBasedonCategory.service";

export default async function page(props :{params: Promise<{id:string}>}) {

  const params = await props.params;
  const categoryId = params.id
  const categoryDetails = await getSpecificCategory(categoryId);
  const subCategories = await getSubCategoriesBasedonCategory(categoryId)
  if (!categoryDetails) notFound();
  if(!subCategories) notFound();

  return(
    <>
      <CategoryTitleCard category={categoryDetails}/>
      <SubCategories subcategories={subCategories}/>
    </>
  )
}