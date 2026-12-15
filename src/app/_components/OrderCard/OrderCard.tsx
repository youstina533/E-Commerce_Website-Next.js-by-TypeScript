import {
  FiPackage,
  FiCalendar,
  FiMapPin,
  FiShoppingBag,
  FiCamera,
  FiTruck,
  FiCreditCard,
  FiChevronDown,
} from "react-icons/fi";
import Image from "next/image"
import { OrderCardProps } from './../../../types/productType';


export default function OrderCard({ order }: OrderCardProps) {

  const address = order.shippingAddress;
  const status = order.isDelivered ? "Delivered" : "Processing";
  const date = new Date(order.createdAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const subtotal = order.cartItems.reduce((sum, item) => sum + item.price * item.count, 0);

  return (
    <details className="group bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">

      {/* Order Header */}

      <summary className="list-none cursor-pointer flex flex-col md:flex-row justify-between gap-5 p-5">

        <div className="flex items-center gap-4">

          <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center text-green-600">
            <FiPackage size={28} />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-3 mb-2">

              <h3 className="font-bold text-gray-900">
                Order #{order.id}
              </h3>

              <span
                className={`text-xs px-3 py-1 rounded-full ${
                  order.isDelivered
                    ? "text-green-700 bg-green-50"
                    : "text-yellow-700 bg-yellow-50"
                }`}
              >
                ● {status}
              </span>

            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">

              <span className="flex items-center gap-1">
                <FiCalendar size={14} />
                {date}
              </span>

              <span>•</span>

              <span className="flex items-center gap-1">
                <FiShoppingBag size={14} />
                {order.cartItems.length} Items
              </span>

              <span>•</span>

              <span className="flex items-center gap-1">
                <FiMapPin size={14} />
                {address?.city ?? "No address"}
              </span>

            </div>

            <p className="font-bold text-lg mt-3">
              {order.totalOrderPrice.toLocaleString()}{" "}
              <span className="text-xs font-normal text-gray-500">
                EGP
              </span>
            </p>

          </div>

        </div>

        <div className="flex justify-between md:flex-col md:items-end gap-3">

          <div className="flex items-center gap-2 text-gray-400">
            <FiCamera size={17} />
          </div>

          <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-lg text-sm text-gray-700">
            Details

            <FiChevronDown
              size={16}
              className="transition-transform duration-200 group-open:rotate-180"
            />
          </div>

        </div>

      </summary>

      {/* Expanded Order Details */}

      <div className="hidden group-open:block border-t border-gray-100 p-5">

        <h4 className="font-semibold text-sm mb-4 flex items-center gap-2">
          <FiShoppingBag size={17} className="text-green-600" />
          Order Items
        </h4>

        {/* Products */}

        <div className="space-y-3">

          {order.cartItems.map((item) => (
            <div
              key={item._id}
              className="flex items-center justify-between bg-gray-50 rounded-xl p-4"
            >

              <div className="flex items-center gap-4">

                <div className="w-14 h-14 bg-white rounded-lg overflow-hidden">
                  <Image
                    src={item.product.imageCover}
                    alt={item.product.title}
                    width={300}
                    height={300}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div>
                  <h5 className="font-medium text-sm">
                    {item.product.title}
                  </h5>

                  <p className="text-xs text-gray-500 mt-1">
                    {item.count} × {item.price} EGP
                  </p>
                </div>

              </div>

              {/* line total = unit price × quantity */}
              <p className="font-semibold text-sm">
                {item.price * item.count}{" "}
                <span className="text-xs text-gray-500">EGP</span>
              </p>

            </div>
          ))}

        </div>

        {/* Delivery Address & Order Summary */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">

          {/* Delivery Address */}

          <div className="bg-white border border-gray-100 rounded-xl p-5">

            <h4 className="font-semibold flex items-center gap-2 mb-4">
              <FiMapPin size={17} className="text-green-600" />
              Delivery Address
            </h4>

            <p className="text-sm text-gray-600 mb-2">
              <span className="text-sm text-gray-600 mb-2">{address?.city ?? "No address saved"}</span>
            </p>

            {address && (
              <>
                <p className="text-sm text-gray-500 mb-2">{address.details}</p>
                <p className="text-sm text-gray-500">Phone: {address.phone}</p>
              </>
            )}
          </div>

          {/* Order Summary */}

          <div className="bg-yellow-50 rounded-xl p-5">

            <h4 className="font-semibold flex items-center gap-2 mb-4">
              <FiCreditCard size={17} className="text-yellow-600" />
              Order Summary
            </h4>

            <div className="flex justify-between text-sm mb-3">
              <span className="text-gray-600">
                Subtotal
              </span>

              <span>{subtotal} EGP</span>
            </div>

            <div className="flex justify-between text-sm mb-4">
              <span className="text-gray-600 flex items-center gap-2">
                <FiTruck size={15} />
                Shipping
              </span>

              <span>{subtotal < 500 ? `${order.shippingPrice} EGP` : "Free"}</span>
            </div>

            <div className="border-t border-yellow-200 pt-3 flex justify-between font-bold">
              <span>Total</span>

              <span>{order.totalOrderPrice} EGP</span>
            </div>

          </div>

        </div>

      </div>

    </details>
  );
}