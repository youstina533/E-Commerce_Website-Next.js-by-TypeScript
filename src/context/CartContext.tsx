"use client"
// hena ana bageb al items kolha aly feh al cart wa ab3tha l website kolo, wa lw user m4 3aml login hay3ml error bs hal72o
import { createContext} from "react";
import getCartProducts from "../actions/getCartProducts.action";
import {useEffect, useState, type Dispatch, type SetStateAction } from "react";
import {CartProduct} from "../types/productType";
import { useSession } from "next-auth/react";    

type CartContextType = {
  numberOfCartItems: number;
  setnumberOfCartItems: Dispatch<SetStateAction<number>>;
};

export const CartContext = createContext<CartContextType>({
  numberOfCartItems: 0,
  setnumberOfCartItems: () => {},
});

export default function CartContextProvider({children}: {children: React.ReactNode}){

  const [numberOfCartItems,setnumberOfCartItems] = useState(0);
  const { status } = useSession();  

    useEffect(() => {
      if (status !== "authenticated") return; 
      let ignore = false;  

      async function getUserCart() {
        try{
          const result = await getCartProducts();
          if (ignore || result.status !== "success") return;    
          console.log("context from cart",result);
          const products : CartProduct[] = result.data.products;
          let sum = 0;
          products.forEach((product) =>{
            sum += product.count;
          });

          console.log(sum);
          setnumberOfCartItems(sum);
        }
        catch(err){ // ana hena 3amlt cash l error 2abl ma error yewa2f al website
        console.log(err)
        }
      }
      
      getUserCart();
      return () => { ignore = true; };                                
    }, [status]);          

    return <CartContext.Provider value={{numberOfCartItems: status === "authenticated" ? numberOfCartItems : 0, setnumberOfCartItems}}>
        {children}
    </CartContext.Provider>
}