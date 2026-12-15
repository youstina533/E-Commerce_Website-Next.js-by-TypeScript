import Link from "next/link";
import {
  FaCookieBite,
  FaShieldAlt,
  FaCog,
  FaChartBar,
  FaClock,
} from "react-icons/fa";

const cookieTypes = [
  {
    icon: FaShieldAlt,
    title: "Essential Cookies",
    description:
      "These cookies are necessary for the website to function properly. They help maintain basic features such as navigation, account sessions, and shopping cart functionality.",
    required: true,
  },
  {
    icon: FaCog,
    title: "Preference Cookies",
    description:
      "These cookies remember your preferences and settings to provide a more personalized browsing experience.",
    required: false,
  },
  {
    icon: FaChartBar,
    title: "Analytics Cookies",
    description:
      "These cookies may help understand how visitors interact with the website so that we can improve its performance and user experience.",
    required: false,
  },
];

export default function Cookie() {
  return (
    <main className="min-h-screen bg-[#fafbfc]">
      <section className="bg-linear-to-r from-green-600 to-green-400 text-white px-5 py-10">
        <div className="max-w-6xl mx-auto">

          <div className="text-xs mb-5">
            <Link href="/">Home</Link> / Cookie Policy
          </div>

          <div className="flex items-center gap-4">

            <div className="size-14 rounded-2xl bg-white/20 flex items-center justify-center">
              <FaCookieBite className="text-2xl" />
            </div>

            <div>
              <h1 className="text-3xl font-extrabold">
                Cookie Policy
              </h1>

              <p className="text-sm mt-1">
                Learn how FreshCart uses cookies to improve your experience.
              </p>
            </div>

          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10">

        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-8 flex items-start gap-4">

          <div className="size-12 min-w-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
            <FaCookieBite className="text-xl" />
          </div>

          <div>
            <h2 className="font-bold text-green-900 mb-2">
              Your Privacy Matters
            </h2>

            <p className="text-sm text-green-800 leading-relaxed">
              FreshCart may use cookies and similar technologies to
              improve website functionality, remember your preferences,
              and understand how visitors use our website. This page
              explains what cookies are and how you can manage them.
            </p>
          </div>

        </div>

        <article className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-6">

          <h2 className="font-bold text-slate-900 text-lg mb-3">
            What Are Cookies?
          </h2>

          <p className="text-sm text-slate-500 leading-relaxed">
            Cookies are small text files stored on your device when
            you visit a website. They help websites remember certain
            information about your visit, such as your preferences
            and browsing activity.
          </p>

        </article>

        <h2 className="text-xl font-bold text-slate-900 mb-2">
          Types of Cookies We May Use
        </h2>

        <p className="text-sm text-slate-500 mb-6">
          Different cookies serve different purposes.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {cookieTypes.map((cookie) => {
            const Icon = cookie.icon;

            return (
              <article
                key={cookie.title}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
              >

                <div className="flex items-center justify-between gap-3 mb-4">

                  <div className="size-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                    <Icon className="text-xl" />
                  </div>

                  {cookie.required ? (
                    <span className="text-[10px] font-bold text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
                      Required
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
                      Optional
                    </span>
                  )}

                </div>

                <h3 className="font-bold text-slate-900 mb-2">
                  {cookie.title}
                </h3>

                <p className="text-sm text-slate-500 leading-relaxed">
                  {cookie.description}
                </p>

              </article>
            );
          })}

        </div>

        <article className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

          <div className="flex items-center gap-3 mb-4">
            <div className="size-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
              <FaCog />
            </div>

            <h2 className="font-bold text-slate-900">
              How to Manage Cookies
            </h2>
          </div>

          <p className="text-sm text-slate-500 leading-relaxed">
            You can manage or delete cookies through your browser
            settings. Most browsers allow you to block cookies or
            receive a notification when cookies are being stored.
            Please note that disabling certain cookies may affect
            some website features.
          </p>

        </article>

        <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-6 flex items-start gap-4">

          <div className="size-11 min-w-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
            <FaClock />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              Changes to This Policy
            </h3>

            <p className="text-sm text-slate-500 mt-2 leading-relaxed">
              We may update this Cookie Policy from time to time.
              Any changes will be published on this page.
            </p>
          </div>

        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-slate-500">
            Have questions about our Cookie Policy?
          </p>

          <Link
            href="/contact"
            className="inline-block mt-3 text-green-600 font-semibold text-sm hover:underline"
          >
            Contact Us →
          </Link>
        </div>

      </section>
    </main>
  );
}
