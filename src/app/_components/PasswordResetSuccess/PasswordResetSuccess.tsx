
import Link from "next/link";
import { FaCheck } from "react-icons/fa";

export default function PasswordResetSuccess() {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 sm:p-8 text-center">

      <h2 className="text-3xl font-extrabold mb-8">
        <span className="text-green-600">Fresh</span>
        <span className="text-slate-900">Cart</span>
      </h2>

      <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-5">
        <FaCheck className="text-green-600 text-3xl" />
      </div>

      <h3 className="text-xl font-bold text-slate-900">
        Password Reset!
      </h3>

      <p className="text-sm text-slate-500 mt-3 leading-relaxed">
        Your password has been successfully reset.
        You can now sign in with your new password.
      </p>

      <Link
        href="/login"
        className="block w-full bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg py-3 mt-7 shadow-md shadow-green-600/20 transition"
      >
        Back to Sign In
      </Link>

    </div>
  );
}
