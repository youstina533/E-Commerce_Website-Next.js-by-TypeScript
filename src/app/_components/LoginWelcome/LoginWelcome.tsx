import Image from "next/image"
import LoginImage from "../../../assets/images/LoginImage.png";
import {
  FaTruck,
  FaShieldAlt,
  FaHeadset,
} from "react-icons/fa";

export default function LoginWelcome() {
  return (
    <section className="flex flex-col items-center text-center">

      <div className="relative w-full max-w-132.5 h-80 sm:h-70 rounded-xl overflow-hidden shadow-md">
        <Image
          src={LoginImage}
          alt="FreshCart grocery shopping"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* Welcome Text */}
      <div className="w-full mt-5">
        <h1 className="text-3xl sm:text-3xl font-extrabold text-slate-900">
          FreshCart - Your One-Stop Shop for Fresh Products
        </h1>

        <p className="text-lg text-slate-500 mt-3 leading-relaxed">
          Join thousands of happy customers who trust FreshCart
          for their daily grocery needs.
        </p>
      </div>

      {/* Features */}
      <div className="flex flex-wrap justify-center items-center gap-5 mt-6">

        <div className="flex items-center gap-2 text-md text-slate-600">
          <FaTruck className="text-green-600" />
          Free Delivery
        </div>

        <div className="flex items-center gap-2 text-md text-slate-600">
          <FaShieldAlt className="text-green-600" />
          Secure Payment
        </div>

        <div className="flex items-center gap-2 text-md text-slate-600">
          <FaHeadset className="text-green-600" />
          24/7 Support
        </div>

      </div>

    </section>
  );
}
