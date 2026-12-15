import Link from "next/link";
import {
  FaTruck,
  FaShoppingCart,
  FaCheckCircle,
  FaPhoneAlt,
  FaBoxOpen,
  FaHeadset,
  FaInfoCircle,
} from "react-icons/fa";

const deliverySteps = [
  {
    icon: FaShoppingCart,
    title: "Place Your Order",
    description:
      "Browse FreshCart, add your favorite products to your cart, and complete the checkout process.",
  },
  {
    icon: FaCheckCircle,
    title: "Order Confirmation",
    description:
      "Once you complete checkout and payment, your order is confirmed.",
  },
  {
    icon: FaPhoneAlt,
    title: "Delivery Person Calls You",
    description:
      "Before delivering your order, the delivery person will call your phone number to confirm the delivery.",
  },
  {
    icon: FaBoxOpen,
    title: "Receive Your Order",
    description:
      "Make sure you're available to receive your products at the agreed delivery time.",
  },
];

export default function TrackOrder() {
  return (
    <main className="min-h-screen bg-[#fafbfc]">
      <section className="bg-linear-to-r from-green-600 to-green-400 text-white px-5 py-10">
        <div className="max-w-6xl mx-auto">

          <div className="text-xs mb-5">
            <Link href="/">Home</Link> / Track Order
          </div>

          <div className="flex items-center gap-4">
            <div className="size-14 rounded-2xl bg-white/20 flex items-center justify-center">
              <FaTruck className="text-2xl" />
            </div>

            <div>
              <h1 className="text-3xl font-extrabold">
                Track Your Order
              </h1>
              <p className="text-sm mt-1">
                Here iss how you will receive your FreshCart order.
              </p>
            </div>
          </div>

        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-10">

        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 sm:p-8 text-center">

          <div className="size-20 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-5">
            <FaTruck className="text-3xl" />
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Your Order Is in Good Hands!
          </h2>

          <p className="text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto mt-3">
            Once you complete checkout and payment, your order will be
            prepared for delivery. Our delivery person will call you
            before arriving to confirm your availability and delivery details.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 bg-white border border-green-200 rounded-xl px-4 py-3 text-sm text-green-700 font-semibold">
            <FaPhoneAlt />
            Keep your phone available!
          </div>

        </div>

        <div className="mt-10">

          <h2 className="text-xl font-bold text-slate-900">
            How Your Delivery Works
          </h2>

          <p className="text-sm text-slate-500 mt-1 mb-6">
            Follow these simple steps after placing your order.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {deliverySteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <article
                  key={index}
                  className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">

                    <div className="size-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                      <Icon className="text-xl" />
                    </div>

                    <span className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
                      STEP {index + 1}
                    </span>

                  </div>

                  <h3 className="font-bold text-slate-900 mb-2">
                    {step.title}
                  </h3>

                  <p className="text-sm text-slate-500 leading-relaxed">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>

        </div>

        <div className="mt-8 flex items-start gap-4 bg-white border border-slate-200 rounded-2xl p-6">

          <div className="size-11 min-w-11 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center">
            <FaInfoCircle />
          </div>

          <div>
            <h3 className="font-bold text-slate-900 mb-2">
              A Quick Reminder
            </h3>

            <p className="text-sm text-slate-500 leading-relaxed">
              FreshCart currently does not provide live GPS tracking
              or online tracking numbers. Your delivery person will
              contact you directly by phone before delivering your order.
              Please make sure your registered phone number is correct.
            </p>
          </div>

        </div>

        <div className="mt-8 text-center bg-green-50 border border-green-100 rounded-2xl p-7">

          <div className="size-12 rounded-xl bg-white text-green-600 flex items-center justify-center mx-auto mb-3 shadow-sm">
            <FaHeadset className="text-xl" />
          </div>

          <h3 className="font-bold text-slate-900">
            Have Questions About Your Delivery?
          </h3>

          <p className="text-sm text-slate-500 mt-2">
            Our support team is here to help you.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 mt-4 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl text-sm font-semibold transition"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}
