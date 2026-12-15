// tab2rebn hatb2a client 34an hatsta5dmy useForm wa zod, wa al Api hayb2a server action 34an yeb2a api server action 34an te7my al end point
import Link from "next/link";
import {
  FaHeadset,
  FaPaperPlane,
  FaQuestionCircle,
} from "react-icons/fa";

export default function ContactForm() {
  return (
    <div className="flex flex-col gap-4">

      {/* Contact Form Card */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-6">

        {/* Heading */}
        <div className="flex items-center gap-3 mb-6">

          <div className="size-10 min-w-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
            <FaHeadset className="text-lg" />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Send us a Message
            </h2>

            <p className="text-xs text-slate-500">
              Fill out the form and we will get back to you
            </p>
          </div>

        </div>

        {/* Form */}
        <form className="flex flex-col gap-4">

          {/* Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">
                Full Name
              </label>

              <input
                type="text"
                placeholder="John Doe"
                className="w-full border border-slate-200 rounded-xl px-3 py-3 text-sm outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="john@example.com"
                className="w-full border border-slate-200 rounded-xl px-3 py-3 text-sm outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition"
              />
            </div>

          </div>

          {/* Subject */}
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-2">
              Subject
            </label>

            <select
              defaultValue=""
              className="w-full border border-slate-200 rounded-xl px-3 py-3 text-sm text-slate-700 outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition"
            >
              <option value="" disabled>
                Select a subject
              </option>

              <option value="order">Order Inquiry</option>
              <option value="shipping">Shipping Question</option>
              <option value="returns">Returns & Refunds</option>
              <option value="payment">Payment Issue</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Message */}
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-2">
              Message
            </label>

            <textarea
              rows={5}
              placeholder="How can we help you?"
              className="w-full resize-none border border-slate-200 rounded-xl px-3 py-3 text-sm outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-fit flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold text-sm px-6 py-3 rounded-xl transition duration-300"
          >
            <FaPaperPlane />
            Send Message
          </button>

        </form>
      </div>

      {/* Quick Answers */}
      <div className="flex items-start gap-3 bg-green-50 border border-green-100 rounded-2xl p-5">

        <div className="size-10 min-w-10 rounded-xl bg-white text-green-600 flex items-center justify-center shadow-sm">
          <FaQuestionCircle className="text-lg" />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-900 mb-1">
            Looking for quick answers?
          </h3>

          <p className="text-xs text-slate-600 leading-relaxed">
            Check out our Help Center for frequently asked questions
            about orders, shipping, returns, and more.
          </p>

          <Link
            href="/helpcenter"
            className="inline-block text-xs font-medium text-green-600 hover:underline mt-3"
          >
            Visit Help Center →
          </Link>
        </div>

      </div>

    </div>
  );
}
