import { FiMapPin, FiPhone, FiTrash2 } from "react-icons/fi";
import { Address } from "./../../../types/productType";

export default function AddressCard({address, removeaddress}: {address:Address, removeaddress:(id:string)=> void}) {
    
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">

      <div className="flex flex-wrap items-start justify-between gap-4">

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
            <FiMapPin size={23} />
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900">
              {address.name}
            </h3>
            <span className="text-sm text-green-600">
              Delivery Address
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          <button onClick={() => removeaddress(address._id)} className="rounded-lg bg-gray-100 p-3 text-gray-600 transition hover:bg-red-50 hover:text-red-500">
            <FiTrash2 size={18} />
          </button>
        </div>

      </div>

      <div className="mt-6 space-y-3 border-t border-gray-100 pt-5">
        <p className="text-gray-600">
          <span className="font-semibold text-gray-900">City: </span>
          {address.city}
        </p>

        <p className="text-gray-600">
          <span className="font-semibold text-gray-900">Address: </span>
          {address.address}
        </p>

        <div className="flex items-center gap-2 text-gray-600">
          <FiPhone size={17} />
          {address.phone}
        </div>
      </div>

    </div>
  );
}
