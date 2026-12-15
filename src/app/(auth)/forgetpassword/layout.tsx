import type { ReactNode } from "react";
import ResetPasswordInfo from "../../_components/ResetPasswordInfo/ResetPaaswordInfo";

export default function PasswordResetLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-white border-t border-slate-100 flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">

        {/* Fixed Left Side */}
        <ResetPasswordInfo />

        {/* Changing Right Side */}
        <div className="w-full max-w-md mx-auto">
          {children}
        </div>

      </div>
    </main>
  );
}
