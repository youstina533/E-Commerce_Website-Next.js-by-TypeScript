import WebsiteFeatures from "../_components/WebsiteFeatures/WebsiteFeatures"
import ContactInfo from "../_components/ContactInfo/ContactInfo";
import ContactForm from "../_components/ContactForm/ContactForm";
import { FaHeadset } from "react-icons/fa";
import Link from "next/link";

export default function page() {
  return (
    <>
      <main className="bg-[#fafbfc] min-h-screen">
        <section className="bg-linear-to-r from-green-600 to-green-400 text-white px-5 py-10">
          <div className="max-w-350 mx-auto">
            <div className="flex items-center gap-2 text-xs mb-5">
              <Link href="/">Home</Link>
              <span>/</span>
              <span className="font-semibold">Contact Us</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="size-14 rounded-2xl bg-white/20 flex items-center justify-center">
                <FaHeadset className="text-2xl" />
              </div>
              <div>
                <h1 className="text-3xl font-extrabold">
                  Contact Us
                </h1>
                <p className="text-sm mt-1 text-white/90">
                  We wouldd love to hear from you. Get in touch with our team.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="max-w-350 mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6">
            <ContactInfo />
            <ContactForm />
          </div>
        </section>
      </main>
      <WebsiteFeatures/>
    </>
  )
}


