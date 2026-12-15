import getAllCategories from "@/api/services/getAllCategories.service";
import Image from "next/image"
import Link  from 'next/link';


export default async function CategoriesCards() {

  const allCategories = await getAllCategories();
  return (
    <>
      <div className="w-[95%] mx-auto">
        <div className="my-6 w-[95%] mx-auto flex gap-3">
          <div className="w-2 h-9 rounded-2xl bg-linear-to-b from-[#00AD73] to-[#00845B]"></div>
          <h2 className="font-bold text-3xl">Shop by <span className="text-green-700">Category</span></h2>
        </div>
        <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {allCategories?.map((category)=>(
            <Link href={`/categories/${category._id}`} key={category._id} >
              <div className=" w-full p-4 rounded-lg shadow-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg flex-col flex items-center justify-center">
                <div className= "size-22">
                  <Image className="w-full h-full object-cover rounded-full" src={category.image} alt={category.name} width={50} height={50}/>
                </div>
                <span className="text-md mt-5 text-[#364153]">{category.name}</span>
              </div>
            </Link>
          ))}
        </div>  
      </div>
    </>
  )
}
