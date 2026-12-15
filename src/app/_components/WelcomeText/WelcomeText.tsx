
import {
  FaStar,
  FaTruck,
  FaShieldAlt,
} from "react-icons/fa";

export default function WelcomeText() {
  return (
    <section className="w-full flex flex-col gap-5">

      {/* Welcome Heading */}
      <div>
        <h1 className="text-4xl font-bold text-slate-700">
          Welcome to <span className="text-green-600">FreshCart</span>
        </h1>

        <p className="text-lg text-slate-600 mt-1">
          Join thousands of happy customers who enjoy fresh groceries
          delivered right to their doorstep.
        </p>
      </div>

      {/* Features */}
      <div className="flex flex-col gap-4">

        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
            <FaStar />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-700">
              Premium Quality
            </h3>
            <p className="text-md text-slate-500">
              Premium quality products sourced from trusted suppliers.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
            <FaTruck />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-700">
              Fast Delivery
            </h3>
            <p className="text-md text-slate-500">
              Same-day delivery available in most areas.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
            <FaShieldAlt />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-700">
              Secure Shopping
            </h3>
            <p className="text-md text-slate-500">
              Your data and payments are completely secure.
            </p>
          </div>
        </div>

      </div>

      {/* Customer Review */}
      <div className="border border-slate-200 rounded-xl p-4 shadow-sm">

        <div className="flex items-center gap-3 mb-2">
          <div className="size-10 rounded-full bg-green-200 flex items-center justify-center text-green-700 font-bold">
            S
          </div>

          <div>
            <h4 className="text-lg font-semibold text-slate-700">
              Sarah Johnson
            </h4>

            <div className="flex text-yellow-400 text-xs gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar key={star} />
              ))}
            </div>
          </div>
        </div>

        <p className="text-md text-slate-500 italic leading-relaxed">FreshCart has transformed my shopping experience. The quality of the products is outstanding and the delivery is always on time. Highly recommended!
        </p>

      </div>

    </section>
  );
}
