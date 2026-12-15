import Link from "next/link";
import {
  FaTruck,
  FaBox,
  FaMapMarkerAlt,
  FaGift,
  FaPhone,
  FaCheckCircle,
} from "react-icons/fa";

const shippingFeatures = [
  {
    icon: FaGift,
    title: "Free Shipping",
    description: "Enjoy free shipping on orders over 500 EGP.",
  },
  {
    icon: FaBox,
    title: "Order Processing",
    description: "Your order is prepared and packaged after checkout.",
  },
  {
    icon: FaPhone,
    title: "Delivery Confirmation",
    description: "Our delivery person will call you before delivering your order.",
  },
  {
    icon: FaMapMarkerAlt,
    title: "Delivery Address",
    description: "Make sure your shipping address and phone number are correct.",
  },
];

export default function ShippingInfo() {
  return (
    <main className="min-h-screen bg-[#fafbfc]">
      <section className="bg-linear-to-r from-green-600 to-green-400 text-white px-5 py-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-xs mb-5">
            <Link href="/">Home</Link> / Shipping Info
          </div>

          <div className="flex items-center gap-4">
            <div className="size-14 rounded-2xl bg-white/20 flex items-center justify-center">
              <FaTruck className="text-2xl" />
            </div>

            <div>
              <h1 className="text-3xl font-extrabold">Shipping Info</h1>
              <p className="text-sm mt-1">
                Everything you need to know about our delivery process.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 flex items-center gap-4 mb-8">
          <div className="size-12 min-w-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
            <FaGift className="text-xl" />
          </div>

          <div>
            <h2 className="font-bold text-green-800">
              Free Shipping on Orders Over 500 EGP
            </h2>
            <p className="text-sm text-green-700 mt-1">
              Shop your favorite products and enjoy free shipping when your
              order exceeds 500 EGP.
            </p>
          </div>
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">
          How Does Delivery Work?
        </h2>

        <p className="text-sm text-slate-500 mb-6">
          Follow these simple steps to receive your FreshCart order.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {shippingFeatures.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={index}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="size-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                    <Icon className="text-xl" />
                  </div>

                  <span className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                    STEP {index + 1}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-500 leading-relaxed">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
        <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-6">
          <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-4">
            <FaCheckCircle className="text-green-600" />
            Important Shipping Information
          </h3>
          <ul className="space-y-3 text-sm text-slate-600">
            <li>• Double-check your delivery address before placing an order.</li>
            <li>• Provide an active phone number so the delivery person can reach you.</li>
            <li>• Keep your phone available around the expected delivery time.</li>
            <li>• Delivery details can be discussed with our support team.</li>
          </ul>
        </div>
        <div className="text-center mt-8">
          <p className="text-sm text-slate-500">
            Have questions about your delivery?
          </p>
          <Link
            href="/contact"
            className="inline-block mt-3 text-green-600 font-semibold text-sm hover:underline"
          >
            Contact Our Team →
          </Link>
        </div>
      </section>
    </main>
  );
}
