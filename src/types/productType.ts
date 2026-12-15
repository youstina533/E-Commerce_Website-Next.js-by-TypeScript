export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

export interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

export interface Subcategory {
  _id: string;
  name: string;
  slug: string;
  category: string; // parent category id
  image?:string
}

export interface Product {
  _id: string;
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  quantity: number;
  sold: number;
  imageCover: string;
  images: string[];
  availableColors?: string[];
  priceAfterDiscount?: number;
  ratingsAverage: number;
  ratingsQuantity: number;
  category: Category;
  brand: Brand;
  subcategory: Subcategory[];
  createdAt: string;
  updatedAt: string;
}

// Wrapper the API returns for lists: { results, metadata, data }
export interface ProductsResponse {
  results: number;
  metadata: {
    currentPage: number;
    numberOfPages: number;
    limit: number;
    nextPage?: number;
  };
  data: Product[];
}



import { ReactNode } from "react";


export interface Address {
  name: string;
  address: string;
  phone: string;
  city: string;
  _id: string;
}

export interface EmptyAddressesProps {
  onAddAddress: () => void;
}


export interface AddressCardProps {
  address: Address;
}

export interface AddAddressModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface Wishlist{
  count: number;
  data: WishlistProductType[];
}


export interface WishlistProductType {
 brand: Pick<Brand, "_id" | "name" | "slug" | "image">;
  category: Pick<Category, "_id" | "name" | "slug" | "image">;
  createdAt: string;
  description: string;
  id: string;
  imageCover: string;
  images: string[];
  price: number;
  quantity: number;          // stock available
  ratingsAverage: number;
  ratingsQuantity: number;
  slug: string;

  // the remaining ones, from the second screenshot
  sold: number;
  subcategory: Subcategory[];
  title: string;
  updatedAt: string;
  __v: number;
  _id: string;
  }


export interface OrderCartItem {
  _id: string;
  count: number;
  price: number;
  product: {
    _id: string;
    id: string;
    title: string;
    imageCover: string;
    ratingsAverage: number;
    ratingsQuantity: number;
    brand: Pick<Brand, "_id" | "name" | "slug" | "image">;
    category: Pick<Category, "_id" | "name" | "slug" | "image">;
    subcategory: Subcategory[];
  };
}

export interface OrderShippingAddress {
  details: string;
  phone: string;
  city: string;
}

export interface Order {
  _id: string;
  id: number;
  createdAt: string;
  updatedAt: string;
  isDelivered: boolean;
  isPaid: boolean;
  paymentMethodType: string;          
  shippingAddress?: OrderShippingAddress;
  shippingPrice: number;
  taxPrice: number;
  totalOrderPrice: number;
  cartItems: OrderCartItem[];
  user: { _id: string; name: string; email: string; phone?: string };
  __v: number;
}

export interface OrderCardProps {
  order: Order;
}


export type PaymentMethod = "cash" | "online";

export interface PaymentMethodsProps {
  selectedMethod: PaymentMethod;
  setSelectedMethod: (method: PaymentMethod) => void;
}



export interface ShippingAddressProps {
  address: Address;
  onAddressChange?: (address: Address) => void;
}

export interface OrderSummaryProps {
  selectedPayment: "cash" | "online";   
  subtotal: number;
  shipping: number;
  isSubmitting?: boolean;               
}



export interface PageTitleProps {
  title: string;
  description?: string;
  icon?: ReactNode;
}

export interface Cart{
  cartOwner: string;
  createAt: string;
  products: CartProduct[];
  totalCartPrice: number ;
  _id: string
}

export interface CartProduct {
  _id: string;            // the cart line's own id
  count: number;          // quantity the user chose
  price: number;          // unit price when added
  product: {
    _id: string;
    id: string;
    title: string;
    slug: string;
    imageCover: string;
    quantity: number;     // stock available, NOT the cart quantity
    ratingsAverage: number;
    brand: Pick<Brand, "_id" | "name" | "slug" | "image">;
    category: Pick<Category, "_id" | "name" | "slug" | "image">;
    subcategory: Subcategory[];
  };
}