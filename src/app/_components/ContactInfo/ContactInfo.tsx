
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const contactDetails = [
  {
    icon: FaPhone,
    title: "Phone",
    content: (
      <>
        <p>Mon-Fri from 8am to 6pm</p>
        <a href="tel:+18001234567" className="text-green-600 font-medium">
          +1 (800) 123-4567
        </a>
      </>
    ),
  },
  {
    icon: FaEnvelope,
    title: "Email",
    content: (
      <>
        <p>We will respond within 24 hours</p>
        <a
          href="mailto:support@freshcart.com"
          className="text-green-600 font-medium"
        >
          support@freshcart.com
        </a>
      </>
    ),
  },
  {
    icon: FaMapMarkerAlt,
    title: "Office",
    content: (
      <p>
        123 Commerce Street
        <br />
        New York, NY 10001
        <br />
        United States
      </p>
    ),
  },
  {
    icon: FaClock,
    title: "Business Hours",
    content: (
      <p>
        Monday - Friday: 8am - 6pm
        <br />
        Saturday: 9am - 4pm
        <br />
        Sunday: Closed
      </p>
    ),
  },
];

const socialLinks = [
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaTwitter, href: "#", label: "Twitter" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
];

export default function ContactInfo() {
  return (
    <div className="flex flex-col gap-4">

      {/* Contact Information Cards */}
      {contactDetails.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex items-start gap-3 p-5 bg-white border border-slate-200 rounded-2xl shadow-sm"
          >
            <div className="size-10 min-w-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
              <Icon className="text-base" />
            </div>

            <div className="flex flex-col gap-1 text-xs text-slate-500">
              <h3 className="text-sm font-semibold text-slate-900">
                {item.title}
              </h3>

              <div className="leading-relaxed">
                {item.content}
              </div>
            </div>
          </div>
        );
      })}

      {/* Social Media */}
      <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm">
        <h3 className="text-sm font-semibold text-slate-900 mb-4">
          Follow Us
        </h3>

        <div className="flex items-center gap-3">
          {socialLinks.map((social) => {
            const Icon = social.icon;

            return (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="size-10 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center hover:bg-green-100 hover:text-green-600 transition"
              >
                <Icon />
              </a>
            );
          })}
        </div>
      </div>

    </div>
  );
}
