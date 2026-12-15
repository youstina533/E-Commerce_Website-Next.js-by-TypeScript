"use client";

import {useSession, signOut} from "next-auth/react";
import { useState, useContext, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import footerImage from "../../../../public/footerImage.png";
import {Category} from "../../../types/productType";
import UserMenuInNavbar from "../UserMenuInNavbar/UserMenuInNavbar";
import { CartContext } from "../../../context/CartContext"; 

import {
  FaSearch,
  FaChevronDown,
  FaHeadset,
  FaRegHeart,
  FaShoppingCart,
  FaRegUser,
  FaBars,
  FaTimes,
  FaTruck,
  FaGift,
  FaPhoneAlt,
  FaEnvelope,
  FaUserPlus,
} from "react-icons/fa";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";


const links = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories", hasMenu: true },
  { label: "Brands", href: "/brands" },
];

const mobilelinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories", hasMenu: true },
  { label: "Brands", href: "/brands" },
  { label: "Profile", href: "/profile" },
  { label: "Orders", href: "/allorders" },
  { label: "Settings", href: "/profile" },
  { label: "Address", href: "/profile/addresses" },
];

const emptySubscribe = () => () => {};

export default function Navbar({allCategories} : {allCategories: Category[] | null}) {

  const {numberOfCartItems, setnumberOfCartItems} = useContext(CartContext);

  const categories = [
    { label: "All Categories", href: "/categories" },
    { label: `${allCategories?.[9]?.name}`, href: `/categories/products/${allCategories?.[9]?._id}` },
    { label: `${allCategories?.[2]?.name}`, href: `/categories/products/${allCategories?.[2]?._id}` },
    { label: `${allCategories?.[1]?.name}`, href: `/categories/products/${allCategories?.[1]?._id}` },
    { label: `${allCategories?.[7]?.name}`, href: `/categories/products/${allCategories?.[7]?._id}` },
  ];
    
  const [open, setOpen] = useState(false);
  const mySession = useSession();
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const { status: sessionStatus } = useSession();
  const status = isClient ? sessionStatus : "loading";

  console.log(mySession);

  function handleLogout(){
    // al mafrod ams7 al session, cookie, aro7 3la login
    signOut({redirect:true,callbackUrl:"/login"});
  }

  const cartCount = numberOfCartItems;

  return (
    <header className="border-t border-slate-100 bg-white sticky top-0 z-50 border-b shadow-sm mb-10">
      {/* Top bar */}
        {status === "unauthenticated" &&
          <div className="hidden border-b border-slate-100 md:block">
            <div className="flex items-center justify-between px-4 py-2.5 text-sm text-slate-600">
              <div className="flex items-center gap-8">
                <span className="flex items-center gap-2">
                  <FaTruck className="text-green-600" />
                  Free Shipping on Orders 500 EGP
                </span>
                <span className="flex items-center gap-2">
                  <FaGift className="text-green-600" />
                  New Arrivals Daily
                </span>
              </div>

              <div className="flex items-center gap-6">
                <a
                  href="tel:+18001234567"
                  className="hidden items-center gap-2 transition hover:text-green-600 lg:flex"
                >
                  <FaPhoneAlt size={13} className="text-slate-500" />
                  +1 (800) 123-4567
                </a>
                <a
                  href="mailto:support@freshcart.com"
                  className="hidden items-center gap-2 transition hover:text-green-600 lg:flex"
                >
                  <FaEnvelope size={13} className="text-slate-500" />
                  support@freshcart.com
                </a>

                <div className="flex items-center gap-5 md:border-l md:border-slate-200 md:pl-6">
                  <Link href="/login" className="flex items-center gap-2 transition hover:text-green-600">
                    <FaRegUser size={13} className="text-slate-500" />
                    Sign In
                  </Link>
                  <Link href="/register" className="flex items-center gap-2 transition hover:text-green-600">
                    <FaUserPlus size={14} className="text-slate-500" />
                    Sign Up
                  </Link>
                </div>
              </div>
            </div>
          </div>
        }

      {/* Main nav */}
      <nav className="flex items-center gap-3 px-4 py-5 sm:gap-6">
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <Image
            src={footerImage}
            alt="FreshCart"
            width={100}
            height={40}
            className="h-auto w-32.5 sm:w-50"
          />
        </Link>

        {/* Search (desktop) */}
        <div className="hidden max-w-178.75 flex-1 items-center rounded-full border border-slate-200 bg-slate-50 py-1.5 pl-6 pr-1.5 lg:flex">
          <input
            type="text"
            placeholder="Search for products, brands and more..."
            className="w-full bg-transparent text-[15px] text-slate-700 outline-none placeholder:text-slate-400"
          />
          <Link href="/search" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-600 text-white transition hover:bg-green-700">
            <FaSearch size={15} />
          </Link>
        </div>

        {/* Links (desktop) */}
        <ul className="ml-auto hidden items-center gap-8 xl:flex">
          {links.map(({ label, href, hasMenu }) => (
            <li key={label} className="group relative">
              <Link
                href={href}
                className="flex items-center gap-2 text-[17px] text-slate-800 transition group-hover:text-green-600"
              >
                {label}
                {hasMenu && (
                  <FaChevronDown
                    size={11}
                    className="transition-transform duration-200 group-hover:rotate-180"
                  />
                )}
              </Link>

              {/* Categories dropdown */}
              {hasMenu && (
                <div className="invisible absolute left-0 top-full z-50 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                  <ul className="w-62.5 rounded-2xl border border-slate-100 bg-white py-3 shadow-xl">
                    {categories.map((cat) => (
                      <li key={cat.label}>
                        <Link
                          href={cat.href}
                          className="block px-5 py-2.5 text-base text-slate-600 transition hover:bg-green-50 hover:text-green-600"
                        >
                          {cat.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Support (desktop) */}
        <Link
          href="/contact"
          className="hidden items-center gap-3 border-r border-slate-200 pr-5 xl:flex"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-600">
            <FaHeadset size={18} />
          </span>
          <div className="text-sm leading-tight">
            <p className="text-slate-400">Support</p>
            <p className="font-semibold text-slate-700">24/7 Help</p>
          </div>
        </Link>

        {/* Actions */}
        <div className="ml-auto flex items-center gap-4 sm:gap-6 xl:ml-0">
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="text-slate-600 transition hover:text-green-600"
          >
            <FaRegHeart size={24} />
          </Link>

          <Link
            href="/cart"
            aria-label="Cart"
            className="relative text-slate-600 transition hover:text-green-600"
          >
            <FaShoppingCart size={24} />
            {status === "authenticated" && numberOfCartItems > 0 ?
            <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-green-600 text-xs font-semibold text-white">
             {numberOfCartItems}
            </span>: ""
            }
          </Link>

          {/* Sign In (desktop only, mobile uses the drawer) */}
           {status === "unauthenticated" ?
           <>
            <Link
              href="/login"
              className="hidden items-center gap-2 rounded-full bg-green-600 px-7 py-3 font-semibold text-white transition hover:bg-green-700 xl:flex"
            >
              <FaRegUser size={14} />
              Sign In
            </Link>
           </> :
           <>
             <UserMenuInNavbar/>
             <button
              onClick ={handleLogout}
              className="hidden items-center gap-2 rounded-full bg-green-600 px-7 py-3 font-semibold text-white transition hover:bg-red-700 xl:flex"
              >
              <FaRegUser size={14} />
              LogOut
             </button>
           </>
    }


          {/* Mobile / tablet drawer (shadcn Sheet) */}
          <Sheet open={open} onOpenChange={setOpen}>
           <SheetTrigger
              aria-label="Menu"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white transition hover:bg-green-700 xl:hidden"
            >
              <FaBars size={20} />
          </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[85%] gap-0 p-0 sm:max-w-sm [&>button]:hidden"
            >
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>

              <div className="flex h-full flex-col overflow-y-auto bg-white">
                {/* Header: logo + close */}
                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
                  <Link href="/" onClick={() => setOpen(false)}>
                    <Image
                      src={footerImage}
                      alt="FreshCart"
                      width={100}
                      height={40}
                      className="h-auto w-32.5"
                    />
                  </Link>
                 <SheetClose
                    aria-label="Close menu"
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
                  >
                    <FaTimes size={18} />
                  </SheetClose>
                </div>

                {/* Search */}
                <div className="border-b border-slate-100 p-4">
                  <div className="flex items-center rounded-full border border-slate-200 bg-slate-50 py-1.5 pl-5 pr-1.5">
                    <input
                      type="text"
                      placeholder="Search products..."
                      className="w-full bg-transparent text-[15px] text-slate-700 outline-none placeholder:text-slate-400"
                    />
                    <Link href="/search"
                      aria-label="Search"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-600 text-white"
                    >
                      <FaSearch size={14} />
                    </Link>
                  </div>
                </div>

                {/* Links */}
                <ul className="px-6 py-3">
                  {mobilelinks.map(({ label, href }) => (
                    <li key={label}>
                      <Link
                        href={href}
                        onClick={() => setOpen(false)}
                        className="block py-4 text-lg text-slate-800 transition hover:text-green-600"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>

                {/* Wishlist + Cart */}
                <div className="border-t border-slate-100 px-6 py-3">
                  <Link
                    href="/wishlist"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-4 py-3 text-lg text-slate-800"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-500">
                      <FaRegHeart size={18} />
                    </span>
                    Wishlist
                  </Link>
                  <Link
                    href="/cart"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-4 py-3 text-lg text-slate-800"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-green-50 text-green-600">
                      <FaShoppingCart size={18} />
                    </span>
                    Cart
                    <span className="ml-auto flex h-7 w-7 items-center justify-center rounded-full bg-green-600 text-sm font-semibold text-white">
                      {cartCount}
                    </span>
                  </Link>
                </div>

                {/* Auth buttons + help */}
                <div className="space-y-4 border-t border-slate-100 p-6">

                  {status === "unauthenticated" ?
                    <>
                      <div className="grid grid-cols-2 gap-3">
                        <Link
                          href="/login"
                          onClick={() => setOpen(false)}
                          className="rounded-xl bg-green-600 py-3.5 text-center font-semibold text-white transition hover:bg-green-700"
                        >
                          Sign In
                        </Link>
                        <Link
                          href="/register"
                          onClick={() => setOpen(false)}
                          className="rounded-xl border-2 border-green-600 py-3.5 text-center font-semibold text-green-600 transition hover:bg-green-50"
                        >
                          Sign Up
                        </Link>
                      </div>
                    </> :
                    <>
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-3.5 font-semibold text-white transition hover:bg-red-700"
                      >
                        <FaRegUser size={14} />
                        LogOut
                      </button>
                    </>
                  }

                  <Link
                    href="/contact"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                      <FaHeadset size={18} />
                    </span>
                    <div className="leading-tight">
                      <p className="font-semibold text-slate-800">Need Help?</p>
                      <p className="text-green-600">Contact Support</p>
                    </div>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}