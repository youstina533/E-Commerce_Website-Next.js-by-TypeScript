// api hayb2a server action wa al form deh hatb2a client

import {
  FaEnvelope,
  FaLeaf,
  FaTruck,
  FaTag,
  FaApple,
  FaGooglePlay,
  FaArrowRight,
} from "react-icons/fa";

export default function HomeConnectFormByEmail() {
  return (
    <section className="px-4 md:px-8 py-12">

      <div className="bg-linear-to-br from-emerald-50 via-white to-emerald-50 border border-emerald-100 rounded-[40px] p-6 sm:p-10 lg:p-16">

        <div className="grid grid-cols-1 lg:grid-cols-[1.7fr_1fr] gap-10 lg:gap-12 items-center">

          {/* Left Side - Newsletter */}
          <div className="lg:border-r lg:border-emerald-100 lg:pr-10">

            {/* Newsletter Header */}
            <div className="flex items-center gap-5">

              <div className="size-16 sm:size-17.5 rounded-2xl bg-linear-to-br from-emerald-400 to-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <FaEnvelope className="text-2xl" />
              </div>

              <div>
                <h3 className="text-emerald-600 font-semibold">
                  NEWSLETTER
                </h3>

                <p className="text-sm text-slate-500">
                  50,000+ subscribers
                </p>
              </div>

            </div>

            {/* Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mt-8 leading-tight">
              Get the Freshest Updates{" "}
              <span className="text-emerald-600">
                Delivered Free
              </span>
            </h2>

            <p className="text-base sm:text-lg text-slate-500 mt-5">
              Weekly recipes, seasonal offers & exclusive member perks.
            </p>

            {/* Benefits */}
            <div className="flex flex-wrap gap-3 mt-8">

              <div className="flex items-center gap-3 bg-white border border-emerald-100 rounded-full px-4 py-3 shadow-sm">
                <span className="size-9 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <FaLeaf />
                </span>
                <span className="text-sm text-slate-700">
                  Fresh Picks Weekly
                </span>
              </div>

              <div className="flex items-center gap-3 bg-white border border-emerald-100 rounded-full px-4 py-3 shadow-sm">
                <span className="size-9 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <FaTruck />
                </span>
                <span className="text-sm text-slate-700">
                  Free Delivery Codes
                </span>
              </div>

              <div className="flex items-center gap-3 bg-white border border-emerald-100 rounded-full px-4 py-3 shadow-sm">
                <span className="size-9 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <FaTag />
                </span>
                <span className="text-sm text-slate-700">
                  Members-Only Deals
                </span>
              </div>

            </div>

            {/* Subscribe Form */}
            <form className="flex flex-col sm:flex-row gap-3 mt-10">

              <input
                type="email"
                placeholder="you@example.com"
                required
                className="flex-1 min-w-0 bg-white border-2 border-slate-200 rounded-2xl px-6 py-5 text-base text-slate-700 outline-none focus:border-emerald-500 transition shadow-sm"
              />

              <button
                type="button"
                className="flex items-center justify-center gap-3 bg-linear-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white rounded-2xl px-8 py-5 font-bold shadow-lg shadow-emerald-500/20 transition duration-300"
              >
                Subscribe
                <FaArrowRight />
              </button>

            </form>

            <p className="text-sm text-slate-400 mt-4">
              ✨ Unsubscribe anytime. No spam, ever.
            </p>

          </div>

          {/* Right Side - Mobile App */}
          <div className="bg-linear-to-br from-[#111827] to-[#1e293b] rounded-[30px] p-7 sm:p-10 text-white relative overflow-hidden">

            {/* Background Decoration */}
            <div className="absolute -top-20 -right-20 size-60 rounded-full bg-emerald-500/10 blur-3xl" />

            <div className="relative z-10">

              {/* App Badge */}
              <span className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded-full px-4 py-2 text-sm font-semibold">
                📱 MOBILE APP
              </span>

              <h3 className="text-2xl sm:text-3xl font-extrabold mt-7">
                Shop Faster on Our App
              </h3>

              <p className="text-slate-400 leading-relaxed mt-6">
                Get app-exclusive deals & 15% off your first order.
              </p>

              {/* App Store */}
              <a
                href="#"
                className="flex items-center gap-5 bg-white/10 hover:bg-white/15 border border-white/10 rounded-2xl p-5 mt-8 transition"
              >

                <FaApple className="text-3xl" />

                <div>
                  <p className="text-xs text-slate-400">
                    DOWNLOAD ON
                  </p>

                  <p className="font-bold text-lg">
                    App Store
                  </p>
                </div>

              </a>

              {/* Google Play */}
              <a
                href="#"
                className="flex items-center gap-5 bg-white/10 hover:bg-white/15 border border-white/10 rounded-2xl p-5 mt-4 transition"
              >

                <FaGooglePlay className="text-3xl" />

                <div>
                  <p className="text-xs text-slate-400">
                    GET IT ON
                  </p>

                  <p className="font-bold text-lg">
                    Google Play
                  </p>
                </div>

              </a>

              {/* Rating */}
              <div className="flex flex-wrap items-center gap-3 mt-8">

                <div className="flex text-yellow-400 gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star}>★</span>
                  ))}
                </div>

                <span className="text-slate-400 text-sm">
                  4.9 · 100K+ downloads
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
