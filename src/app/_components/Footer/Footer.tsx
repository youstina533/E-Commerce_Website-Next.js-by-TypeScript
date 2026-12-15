import Link from "next/link";
import Image from "next/image";
import footerImage from "../../../../public/footerImage.png"
import {Category} from "../../../types/productType"
import getAllCategories from "../../../api/services/getAllCategories.service";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaCreditCard,
} from "react-icons/fa";


export default async function Footer() {
  
  const allCategories: Category[] | null= await getAllCategories();

  const columns = [
  {
    title: "Shop",
    links: ["All Products", "Categories", "Brands", "Electronics", "Men's Fashion", "Women's Fashion"],
    path:[`/`,`categories`,`brands`,`/categories/products/${allCategories?.[9]?._id}`,`/categories/products/${allCategories?.[1]?._id}`,`/categories/products/${allCategories?.[2]?._id}`]
  },
  {
    title: "Account",
    links: ["My Account", "Order History", "Wishlist", "Shopping Cart", "Sign In", "Create Account"],
    path:[`profile`,`orderhistory`,`wishlist`,`cart`,`login`,`register`]
  },
  {
    title: "Support",
    links: ["Contact Us", "Help Center", "Shipping Info", "Returns & Refunds", "Track Order"],
    path:[`contact`,`/helpcenter`,`/shippinginfo`,`/returns`,`/trackorder`]
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
    path:[`privacypolicy`,`/terms`,`/cookie`]
  },
 ];

  const socials = [FaFacebookF, FaTwitter, FaInstagram, FaYoutube];
  const payments = ["Visa", "Mastercard", "PayPal"];

  return (
    <footer className="bg-[#0f172a] text-slate-300 inset-s-0 inset-e-0">
      <div className="px-5 pt-14">
        {/* Main grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
          {/* Brand column */}
          <div className="max-w-135">
            <Link
              href="/"
              className="inline-flex h-15 items-center rounded-lg bg-white px-5"
            >
              <Image src={footerImage} alt="FreshCart" width={200} height={40} />
            </Link>

            <p className="mt-9 text-base leading-7 text-slate-400">
              FreshCart is your one-stop destination for quality products. From
              fashion to electronics, we bring you the best brands at
              competitive prices with a seamless shopping experience.
            </p>

            <ul className="mt-8 space-y-4 text-[15px]">
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-green-500" />
                <span>+1 (800) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-green-500" />
                <span>support@freshcart.com</span>
              </li>
              <li className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-green-500" />
                <span>123 Commerce Street, New York, NY 10001</span>
              </li>
            </ul>

            <div className="mt-8 flex gap-4">
              {socials.map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-12.5 w-12.5 items-center justify-center rounded-full bg-slate-800 text-slate-300 transition hover:bg-green-500 hover:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-6 text-xl font-semibold text-white">{col.title}</h3>
              <ul className="space-y-5.5">
                {col.links.map((label,i) => (
                  <li key={label}>
                    <Link
                      href={col.path[i]}
                      className="text-base text-slate-400 transition hover:text-green-500"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-800 py-8 sm:flex-row">
          <p className="text-base text-slate-500">
            © 2026 FreshCart. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-slate-500">
            {payments.map((name) => (
              <span key={name} className="flex items-center gap-2">
                <FaCreditCard />
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}