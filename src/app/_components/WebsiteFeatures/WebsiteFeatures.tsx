import {
  FaTruck,
  FaUndoAlt,
  FaShieldAlt,
  FaHeadset,
} from "react-icons/fa";
import { IconType } from "react-icons";

const services: {
  icon: IconType;
  title: string;
  description: string;
}[] = [
  {
    icon: FaTruck,
    title: "Free Shipping",
    description: "On orders over 500 EGP",
  },
  {
    icon: FaUndoAlt,
    title: "Easy Returns",
    description: "14-day return policy",
  },
  {
    icon: FaShieldAlt,
    title: "Secure Payment",
    description: "100% secure checkout",
  },
  {
    icon: FaHeadset,
    title: "24/7 Support",
    description: "Contact us anytime",
  },
];

export default function ServiceFeatures() {
  return (
    <section className="w-full bg-[#effbf3] border-y border-[#d9f5e3] py-6">
      <div className="max-w-350 mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="flex items-center justify-center gap-3"
              >
                {/* Icon */}
                <div className="w-11 h-11 min-w-11 rounded-xl bg-[#dcfce7] flex items-center justify-center">
                  <Icon className="text-[#16a34a] text-lg" />
                </div>

                {/* Text */}
                <div className="flex flex-col gap-0.5">
                  <h3 className="text-sm font-semibold text-gray-900">
                    {service.title}
                  </h3>

                  <p className="text-[11px] text-gray-500 whitespace-nowrap">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
