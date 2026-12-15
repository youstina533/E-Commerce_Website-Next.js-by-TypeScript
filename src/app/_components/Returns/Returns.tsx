import Link from "next/link";
import {
  FaUndo,
  FaBoxOpen,
  FaCheckCircle,
  FaClock,
  FaExclamationCircle,
  FaEnvelope,
} from "react-icons/fa";

const returnSteps = [
  {
    icon: FaEnvelope,
    title: "Contact Our Team",
    description:
      "Contact our support team and explain why you want to return your product.",
  },
  {
    icon: FaBoxOpen,
    title: "Prepare Your Product",
    description:
      "Make sure the product is unused and packed in its original packaging.",
  },
  {
    icon: FaUndo,
    title: "Return Request",
    description:
      "Our team will guide you through the return process and next steps.",
  },
  {
    icon: FaCheckCircle,
    title: "Refund Processing",
    description:
      "Eligible refunds are processed within 5-7 business days after receiving the returned item.",
  },
];

export default function Returns() {
  return (
    <main className="min-h-screen bg-[#fafbfc]">
      <section className="bg-gradient-to-r from-green-600 to-green-400 text-white px-5 py-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-xs mb-5">
            <Link href="/">Home</Link> / Returns & Refunds
          </div>

          <div className="flex items-center gap-4">
            <div className="size-14 rounded-2xl bg-white/20 flex items-center justify-center">
              <FaUndo className="text-2xl" />
            </div>

            <div>
              <h1 className="text-3xl font-extrabold">
                Returns & Refunds
              </h1>
              <p className="text-sm mt-1">
                Your satisfaction is important to us.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 flex items-center gap-4 mb-8">
          <div className="size-12 min-w-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
            <FaUndo className="text-xl" />
          </div>

          <div>
            <h2 className="font-bold text-green-800">
              14-Day Return Policy
            </h2>
            <p className="text-sm text-green-700 mt-1">
              Most products can be returned within 14 days of delivery,
              subject to our return conditions.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-4">
              <FaCheckCircle className="text-green-600" />
              Eligible for Return
            </h3>

            <ul className="space-y-3 text-sm text-slate-600">
              <li>• The request is made within 14 days of delivery.</li>
              <li>• The product is unused and in its original condition.</li>
              <li>• Original packaging and included accessories are available.</li>
              <li>• Proof of purchase is provided when requested.</li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-4">
              <FaExclamationCircle className="text-orange-500" />
              Important Conditions
            </h3>

            <ul className="space-y-3 text-sm text-slate-600">
              <li>• Used or damaged products may not qualify for return.</li>
              <li>• Products must be returned with their original packaging.</li>
              <li>• Some products may have additional return restrictions.</li>
              <li>• Return requests must be reviewed by our support team.</li>
            </ul>
          </div>

        </div>

        <h2 className="text-xl font-bold text-slate-900 mb-2">
          How to Return a Product
        </h2>

        <p className="text-sm text-slate-500 mb-6">
          Follow these steps to request a return or refund.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {returnSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <article
                key={index}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
              >
                <div className="size-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center mb-4">
                  <Icon className="text-xl" />
                </div>

                <span className="text-xs font-bold text-green-600">
                  STEP {index + 1}
                </span>

                <h3 className="font-bold text-slate-900 mt-2 mb-2">
                  {step.title}
                </h3>

                <p className="text-sm text-slate-500 leading-relaxed">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
        <div className="mt-8 p-6 rounded-2xl bg-white border border-slate-200 flex items-start gap-4">
          <div className="size-11 min-w-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
            <FaClock />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">
              Refund Processing Time
            </h3>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed">
              Eligible refunds will be processed within 5-7 business days
              after we receive and review the returned product. The time
              it takes for the refund to appear may also depend on your
              payment provider.
            </p>
          </div>
        </div>
        <div className="text-center mt-8">
          <p className="text-sm text-slate-500">
            Need help with a return?
          </p>
          <Link
            href="/contact"
            className="inline-block mt-3 text-green-600 font-semibold text-sm hover:underline"
          >
            Contact Support →
          </Link>
        </div>
      </section>
    </main>
  );
}
