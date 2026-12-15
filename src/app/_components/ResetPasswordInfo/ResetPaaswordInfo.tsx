import {
  FaEnvelope,
  FaShieldAlt,
  FaLock,
} from "react-icons/fa";

export default function ResetPasswordInfo() {
  return (
    <section className="w-full flex flex-col items-center text-center">

      {/* Illustration Area */}
      <div className="w-full max-w-md h-64 bg-green-50 rounded-2xl shadow-md flex items-center justify-center relative overflow-hidden">

        <div className="absolute w-20 h-20 bg-green-100 rounded-full top-5 left-8" />
        <div className="absolute w-16 h-16 bg-green-100 rounded-full top-10 right-10" />
        <div className="absolute w-24 h-24 bg-green-100 rounded-full bottom-5 right-8" />

        <div className="relative flex items-center gap-3">

          <div className="bg-white p-4 rounded-xl shadow-md -rotate-12">
            <FaEnvelope className="text-green-600 text-2xl" />
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-lg">
            <div className="bg-green-100 p-5 rounded-xl">
              <FaLock className="text-green-600 text-4xl" />
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-md rotate-12">
            <FaShieldAlt className="text-green-600 text-2xl" />
          </div>

        </div>
      </div>

      {/* Information */}
      <h2 className="text-2xl font-bold text-slate-800 mt-5">
        Reset Your Password
      </h2>

      <p className="text-slate-500 text-sm mt-2 max-w-md leading-relaxed">
        Do not worry, it happens to the best of us. We will help you get
        back into your account in no time.
      </p>

      {/* Features */}
      <div className="flex flex-wrap justify-center gap-5 mt-6">

        <span className="flex items-center gap-2 text-xs text-slate-500">
          <FaEnvelope className="text-green-600" />
          Email Verification
        </span>

        <span className="flex items-center gap-2 text-xs text-slate-500">
          <FaShieldAlt className="text-green-600" />
          Secure Reset
        </span>

        <span className="flex items-center gap-2 text-xs text-slate-500">
          <FaLock className="text-green-600" />
          Encrypted
        </span>

      </div>

    </section>
  );
}
