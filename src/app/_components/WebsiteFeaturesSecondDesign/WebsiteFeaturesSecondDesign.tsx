
import {
  FaTruck,
  FaShieldAlt,
  FaUndoAlt,
  FaHeadset,
} from "react-icons/fa";
import { IconType } from "react-icons";

const services: {
  icon: IconType;
  title: string;
  description: string;
  iconColor: string;
  iconBg: string;
}[] = [
  {
    icon: FaTruck,
    title: "Free Shipping",
    description: "On orders over 500 EGP",
    iconColor: "text-blue-500",
    iconBg: "bg-blue-50",
  },
  {
    icon: FaShieldAlt,
    title: "Secure Payment",
    description: "100% secure transactions",
    iconColor: "text-emerald-500",
    iconBg: "bg-emerald-50",
  },
  {
    icon: FaUndoAlt,
    title: "Easy Returns",
    description: "14-day return policy",
    iconColor: "text-orange-500",
    iconBg: "bg-orange-50",
  },
  {
    icon: FaHeadset,
    title: "24/7 Support",
    description: "Dedicated support team",
    iconColor: "text-purple-500",
    iconBg: "bg-purple-50",
  },
];

export default function WebsiteFeaturesSecondDesign() {
  return (
    <section className="w-full bg-gray-50 py-8">
      <div className="max-w-[1800px] mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="flex items-center gap-5 bg-white border border-gray-100 rounded-2xl px-5 py-5 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                {/* Icon */}
                <div
                  className={`w-15 h-15 min-w-15 rounded-full flex items-center justify-center ${service.iconBg}`}
                >
                  <Icon
                    className={`text-2xl ${service.iconColor}`}
                  />
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-base font-semibold text-gray-900 mb-1">
                    {service.title}
                  </h3>

                  <p className="text-sm text-gray-500 whitespace-nowrap">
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
