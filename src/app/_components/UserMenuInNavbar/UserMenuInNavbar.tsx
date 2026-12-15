"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import type { IconType } from "react-icons";
import {
  FaRegUserCircle,
  FaRegUser,
  FaBoxOpen,
  FaRegHeart,
  FaRegAddressBook,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

type MenuItem = { label: string; href: string; icon: IconType };

const menuItems: MenuItem[] = [
  { label: "My Profile", href: "/profile", icon: FaRegUser },
  { label: "My Orders", href: "/allorders", icon: FaBoxOpen },
  { label: "My Wishlist", href: "/wishlist", icon: FaRegHeart },
  { label: "Addresses", href: "/profile/addresses", icon: FaRegAddressBook },
  { label: "Settings", href: "/profile", icon: FaCog }, // change to your settings route
];

export default function UserMenuInNavbar() {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // close on outside click + Escape (only while the menu is open)
  useEffect(() => {
    if (!open) return;

    function handleClick(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const name = session?.user?.name ?? "User";
  const email = session?.user?.email ?? "";

  return (
    <div ref={wrapperRef} className="relative">

      {/* Icon button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-green-600 transition hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
      >
        <FaRegUserCircle size={22} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-3 w-72 rounded-2xl border border-gray-100 bg-white shadow-xl sm:w-80"
        >

          <div className="flex items-center gap-3 border-b border-gray-100 p-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
              <FaRegUserCircle size={24} />
            </div>

            <div className="min-w-0">
              <p className="truncate font-semibold text-gray-900">{name}</p>
              <p className="truncate text-xs text-gray-400">{email}</p>
            </div>
          </div>

          {/* Links */}
          <nav className="p-2">
            {menuItems.map(({ label, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex items-center gap-4 rounded-xl px-3 py-3 text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
              >
                <Icon size={17} className="shrink-0 text-gray-400" />
                {label}
              </Link>
            ))}
          </nav>

          <div className="border-t border-gray-100 p-2">
            <button
              type="button"
              role="menuitem"
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="flex w-full items-center gap-4 rounded-xl px-3 py-3 text-red-500 transition hover:bg-red-50"
            >
              <FaSignOutAlt size={17} className="shrink-0" />
              Sign Out
            </button>
          </div>

        </div>
      )}
    </div>
  );
}