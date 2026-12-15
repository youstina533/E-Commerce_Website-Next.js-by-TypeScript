
import { FiMapPin, FiPlus } from "react-icons/fi";
import { EmptyAddressesProps } from './../../../types/productType';


export default function EmptyAddress({ onAddAddress }:EmptyAddressesProps) {
  
  return (
    <div className="flex min-h-110 flex-col items-center justify-center rounded-3xl border border-gray-100 bg-white px-5 text-center">

      <div className="mb-7 flex h-28 w-28 items-center justify-center rounded-full bg-gray-100 text-gray-400">
        <FiMapPin size={35} />
      </div>

      <h2 className="mb-3 text-2xl font-bold text-gray-900">
        No Addresses Yet
      </h2>

      <p className="mb-8 max-w-md text-lg leading-relaxed text-gray-500">
        Add your first delivery address to make checkout
        faster and easier.
      </p>

      <button
        onClick={onAddAddress}
        className="flex items-center gap-3 rounded-xl bg-green-600 px-8 py-4 font-semibold text-white shadow-lg shadow-green-100 transition hover:bg-green-700"
      >
        <FiPlus size={23} />
        Add Your First Address
      </button>

    </div>
  );
}
