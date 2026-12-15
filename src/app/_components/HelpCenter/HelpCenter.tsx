import Link from "next/link";
import {
  FaQuestionCircle,
  FaShoppingBag,
  FaTruck,
  FaUndo,
  FaCreditCard,
  FaUser,
  FaEnvelope,
} from "react-icons/fa";

const faqs = [
  {
    icon: FaShoppingBag,
    question: "How can I place an order?",
    answer:
      "Browse our products, add your favorite items to the shopping cart, and proceed to checkout to complete your order.",
  },
  {
    icon: FaTruck,
    question: "How can I receive my order?",
    answer:
      "After completing checkout, our delivery person will contact you by phone before delivering your order.",
  },
  {
    icon: FaUndo,
    question: "Can I return a product?",
    answer:
      "Yes! Most products can be returned within 14 days of delivery, provided they are unused and in their original packaging.",
  },
  {
    icon: FaCreditCard,
    question: "What payment methods are available?",
    answer:
      "Available payment methods will be displayed during checkout.",
  },
  {
    icon: FaUser,
    question: "How can I create an account?",
    answer:
      "Click Sign Up, enter your information, and follow the registration steps to create your FreshCart account.",
  },
];

export default function HelpCenter() {
  return (
    <main className="min-h-screen bg-[#fafbfc]">
      <section className="bg-linear-to-r from-green-600 to-green-400 text-white px-5 py-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-xs mb-5">
            <Link href="/">Home</Link> / Help Center
          </div>

          <div className="flex items-center gap-4">
            <div className="size-14 rounded-2xl bg-white/20 flex items-center justify-center">
              <FaQuestionCircle className="text-2xl" />
            </div>

            <div>
              <h1 className="text-3xl font-extrabold">Help Center</h1>
              <p className="text-sm mt-1">
                Find answers to your questions and get the help you need.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="mb-7">
          <h2 className="text-xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Everything you need to know about shopping with FreshCart.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {faqs.map((faq, index) => {
            const Icon = faq.icon;
            return (
              <article
                key={index}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="size-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                    <Icon />
                  </div>

                  <h3 className="font-bold text-slate-900">
                    {faq.question}
                  </h3>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {faq.answer}
                </p>
              </article>
            );
          })}
        </div>

        {/* Contact Support */}
        <div className="mt-8 p-6 rounded-2xl bg-green-50 border border-green-100 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <h3 className="font-bold text-slate-900">
              Still need help?
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Our support team is happy to help you.
            </p>
          </div>

          <Link
            href="/contact"
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl text-sm font-semibold transition"
          >
            <FaEnvelope />
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}
