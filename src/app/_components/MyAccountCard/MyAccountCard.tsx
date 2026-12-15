"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMapPin, FiSettings, FiChevronRight } from "react-icons/fi";

export default function MyAccountCard() {
  const pathname = usePathname();

  const isAddressActive = pathname === "/profile/addresses";
  const isSettingsActive = pathname === "/profile";

  return (
    <aside className="h-fit w-full rounded-2xl border border-gray-200 bg-white p-3 shadow-sm lg:w-90">
      <h2 className="border-b border-gray-100 px-3 py-4 text-xl font-bold text-gray-900">
        My Account
      </h2>

      <div className="space-y-2 pt-3">
        <Link
          href="/profile/addresses"
          className={`flex items-center justify-between rounded-xl p-4 transition-all ${
            isAddressActive
              ? "bg-green-50 text-green-700"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          <div className="flex items-center gap-3">
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                isAddressActive
                  ? "bg-green-500 text-white"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              <FiMapPin size={22} />
            </span>

            <span className="text-lg font-medium">My Addresses</span>
          </div>

          <FiChevronRight size={22} />
        </Link>

        <Link
          href="/profile"
          className={`flex items-center justify-between rounded-xl p-4 transition-all ${
            isSettingsActive
              ? "bg-green-50 text-green-700"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          <div className="flex items-center gap-3">
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                isSettingsActive
                  ? "bg-green-500 text-white"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              <FiSettings size={22} />
            </span>

            <span className="text-lg font-medium">Settings</span>
          </div>

          <FiChevronRight size={22} />
        </Link>
      </div>
    </aside>
  );
}
