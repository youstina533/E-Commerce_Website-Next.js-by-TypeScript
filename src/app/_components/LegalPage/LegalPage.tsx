
import Link from "next/link";
import {
  FaFileAlt,
  FaShieldAlt,
  FaHandshake,
  FaUserCheck,
  FaIdCard,
  FaCreditCard,
  FaTruck,
  FaUndoAlt,
  FaBalanceScale,
  FaEnvelope,
  FaDatabase,
  FaUserShield,
  FaLock,
  FaShareAlt,
  FaCookieBite,
  FaClock,
} from "react-icons/fa";
import { IconType } from "react-icons";

type Article = {
  title: string;
  icon: IconType;
  items?: {
    text: string;
    bold?: string;
  }[];
  description?: string;
};

const termsArticles: Article[] = [
  {
    title: "Acceptance of Terms",
    icon: FaHandshake,
    items: [
      { text: "By accessing or using the Service, you acknowledge that you have read, understood, and agree to be bound by these Terms." },
      { text: "If you do not agree to these Terms, you must not access or use the Service." },
      { text: "We reserve the right to modify these Terms at any time, and such modifications shall be effective immediately upon posting." },
    ],
  },
  {
    title: "User Eligibility",
    icon: FaUserCheck,
    items: [
      { text: "The Service is intended for users who are at least eighteen (18) years of age." },
      { text: "By using the Service, you represent and warrant that you are of legal age to form a binding contract." },
      { text: "If you are accessing the Service on behalf of a legal entity, you represent that you have the authority to bind such entity." },
    ],
  },
  {
    title: "Account Registration",
    icon: FaIdCard,
    items: [
      { text: "You may be required to create an account to access certain features of the Service." },
      { text: "You agree to provide accurate, current, and complete information during registration." },
      { text: "You are solely responsible for maintaining the confidentiality of your account credentials." },
      { text: "You agree to notify us immediately of any unauthorized use of your account." },
    ],
  },
  {
    title: "Orders and Payments",
    icon: FaCreditCard,
    items: [
      { text: "All orders placed through the Service are subject to acceptance and availability." },
      { text: "Prices are subject to change without notice prior to order confirmation." },
      { text: "Payment must be made in full at the time of purchase through approved payment methods." },
      { text: "We reserve the right to refuse or cancel any order at our sole discretion." },
    ],
  },
  {
    title: "Shipping and Delivery",
    icon: FaTruck,
    items: [
      { text: "Shipping times are estimates only and are not guaranteed." },
      { text: "Risk of loss and title for items purchased pass to you upon delivery to the carrier." },
      { text: "We are not responsible for delays caused by carriers, customs, or other factors beyond our control." },
    ],
  },
  {
    title: "Returns and Refunds",
    icon: FaUndoAlt,
    items: [
      { text: "Our return policy allows returns within 14 days of delivery for most items." },
      { text: "Products must be unused and in original packaging." },
      { text: "Refunds will be processed within 5-7 business days after receiving the returned item." },
    ],
  },
  {
    title: "Limitation of Liability",
    icon: FaBalanceScale,
    description:
      "To the maximum extent permitted by applicable law, FreshCart shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly.",
  },
  {
    title: "Contact Us",
    icon: FaEnvelope,
    description:
      "If you have any questions about these Terms, please contact us at support@freshcart.com",
  },
];

const privacyArticles: Article[] = [
  {
    title: "Information We Collect",
    icon: FaDatabase,
    items: [
      { bold: "Personal Data:", text: "Name, email address, phone number, and shipping address." },
      { bold: "Payment Data:", text: "Credit card information processed securely through our payment providers." },
      { bold: "Technical Data:", text: "IP address, browser type, device information, and access times." },
      { bold: "Usage Data:", text: "Pages viewed, products browsed, and actions taken within our platform." },
    ],
  },
  {
    title: "How We Use Your Information",
    icon: FaUserShield,
    items: [
      { text: "To process and fulfill your orders." },
      { text: "To send order confirmations and shipping updates." },
      { text: "To provide customer support and respond to inquiries." },
      { text: "To improve our products, services, and user experience." },
      { text: "To send promotional communications (with your consent)." },
    ],
  },
  {
    title: "Data Protection",
    icon: FaLock,
    items: [
      { text: "We implement industry-standard encryption (SSL/TLS) for all data transfers." },
      { text: "Payment information is processed by PCI-compliant payment providers." },
      { text: "We conduct regular security audits and vulnerability assessments." },
      { text: "Access to personal data is restricted to authorized personnel only." },
    ],
  },
  {
    title: "Information Sharing",
    icon: FaShareAlt,
    items: [
      { text: "We do not sell, trade, or rent your personal information to third parties." },
      { text: "We may share data with trusted service providers who assist in our operations." },
      { text: "We may disclose information when required by law or to protect our rights." },
    ],
  },
  {
    title: "Your Rights",
    icon: FaUserCheck,
    items: [
      { bold: "Access:", text: "Request a copy of your personal data." },
      { bold: "Rectification:", text: "Request correction of inaccurate data." },
      { bold: "Erasure:", text: "Request deletion of your personal data." },
      { bold: "Portability:", text: "Request your data in a portable format." },
      { bold: "Opt-out:", text: "Unsubscribe from marketing communications at any time." },
    ],
  },
  {
    title: "Cookies",
    icon: FaCookieBite,
    items: [
      { text: "We use cookies to enhance your browsing experience and remember preferences." },
      { text: "You can control cookie settings through your browser preferences." },
      { text: "Disabling cookies may affect the functionality of certain features." },
    ],
  },
  {
    title: "Data Retention",
    icon: FaClock,
    description:
      "We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, or as required by law. Account data is deleted within 30 days of account closure upon request.",
  },
  {
    title: "Contact Us",
    icon: FaEnvelope,
    description:
      "For questions about this Privacy Policy or to exercise your rights, contact our Data Protection Officer at privacy@freshcart.com",
  },
];

type LegalPageProps = {
  type: "terms" | "privacy";
};

export default function LegalPage({ type }: LegalPageProps) {
  const isTerms = type === "terms";

  const title = isTerms ? "Terms of Service" : "Privacy Policy";
  const articles = isTerms ? termsArticles : privacyArticles;
  const HeaderIcon = isTerms ? FaFileAlt : FaShieldAlt;

  return (
    <main className="w-full bg-[#fafbfc]">

      {/* Green Header */}
      <section className="bg-linear-to-r from-[#16a34a] to-[#3edb7b] text-white px-5 sm:px-8 py-10">

        <div className="max-w-350 mx-auto">

          <div className="flex items-center gap-2 text-xs mb-6">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <span className="font-semibold">{title}</span>
          </div>

          <div className="flex items-center gap-4">

            <div className="size-14 rounded-2xl bg-white/20 flex items-center justify-center">
              <HeaderIcon className="text-2xl" />
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold">
                {title}
              </h1>

              <p className="text-sm mt-1 text-white/90">
                Last updated: February 2026
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-350 mx-auto px-4 sm:px-6 py-8 sm:py-10">

        {/* Notice */}
        <div
          className={`flex items-start gap-3 p-5 sm:p-6 rounded-2xl border mb-8 ${
            isTerms
              ? "bg-amber-50 border-amber-200 text-amber-900"
              : "bg-green-50 border-green-200 text-green-900"
          }`}
        >

          <div
            className={`size-9 min-w-9 rounded-xl flex items-center justify-center shadow-sm ${
              isTerms ? "bg-amber-500" : "bg-green-500"
            }`}
          >
            {isTerms ? (
              <FaFileAlt className="text-white" />
            ) : (
              <FaShieldAlt className="text-white" />
            )}
          </div>

          <div>
            <h3 className="font-bold text-sm mb-2">
              {isTerms ? "Important Notice" : "Your Privacy Matters"}
            </h3>

            <p className="text-xs sm:text-sm leading-relaxed">
              {isTerms
                ? "By accessing and using FreshCart, you accept and agree to be bound by the terms and provisions of this agreement. Please read these terms carefully before using our services."
                : "This Privacy Policy describes how FreshCart collects, uses, and protects your personal information when you use our services. We are committed to ensuring that your privacy is protected."}
            </p>
          </div>

        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {articles.map((article, index) => {
            const Icon = article.icon;

            return (
              <article
                key={article.title}
                className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              >

                {/* Article Header */}
                <div className="flex items-center gap-3 mb-4">

                  <div className="size-11 min-w-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                    <Icon className="text-lg" />
                  </div>

                  <div>
                    <span className="block text-[10px] uppercase tracking-wide font-bold text-green-600 mb-0.5">
                      Article {index + 1}
                    </span>

                    <h2 className="text-base font-bold text-slate-900">
                      {article.title}
                    </h2>
                  </div>

                </div>

                {/* Article Content */}
                {article.items ? (
                  <div className="flex flex-col gap-2.5">

                    {article.items.map((item, itemIndex) => (
                      <div
                        key={itemIndex}
                        className="flex items-start gap-2"
                      >

                        <span className="text-[10px] font-bold text-green-600 bg-green-50 rounded px-1.5 py-0.5 mt-0.5 shrink-0">
                          {index + 1}.{itemIndex + 1}
                        </span>

                        <p className="text-xs text-slate-600 leading-relaxed">
                          {item.bold && (
                            <strong className="text-slate-800">
                              {item.bold}{" "}
                            </strong>
                          )}
                          {item.text}
                        </p>

                      </div>
                    ))}

                  </div>
                ) : (
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {article.description}
                    {article.title === "Contact Us" && (
                      <a
                        href={`mailto:${isTerms ? "support@freshcart.com" : "privacy@freshcart.com"}`}
                        className="text-green-600 font-bold hover:underline"
                      >
                        {" "}{isTerms ? "support@freshcart.com" : "privacy@freshcart.com"}
                      </a>
                    )}
                  </p>
                )}

              </article>
            );
          })}

        </div>

        {/* Bottom Navigation */}
        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">

          <Link
            href="/"
            className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-slate-700 text-xs font-semibold px-4 py-3 rounded-lg transition-colors"
          >
            <span>←</span>
            Back to Home
          </Link>

          <Link
            href={isTerms ? "/privacypolicy" : "/terms"}
            className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-xs font-bold px-5 py-3 rounded-xl shadow-lg shadow-green-100 transition-all hover:-translate-y-0.5"
          >
            {isTerms ? "View Privacy Policy" : "View Terms of Service"}
            <span>→</span>
          </Link>

        </div>

      </div>
    </main>
  );
}
