"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { FaEnvelope, FaArrowLeft } from "react-icons/fa";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import {ForgotPasswordSchema,type ForgotPasswordSchemaType,} from "../../../schemas/password-reset.schema";
import { SendResetCode } from "@/actions/sendresetcode.action";
import { toast } from "@/components/ui/toast";



export default function ForgetPasswordForm() {
  const router = useRouter();

  const inputClass =
    "h-auto rounded-lg border-slate-200 px-3 py-3 text-base shadow-none focus-visible:border-green-500 focus-visible:ring-1 focus-visible:ring-green-500";

  const form = useForm<ForgotPasswordSchemaType>({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(ForgotPasswordSchema),
  });

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = form;

  async function SendCode(data: ForgotPasswordSchemaType) {
    const response = await SendResetCode(data);

    if (response.ok) {
      toast.add({
        type: "success",
        description: response.message,
        timeout: 2000,
        data: {
          className: "bg-emerald-700 text-white border-emerald-800 font-bold",
          descriptionClassName: "text-white",
        },
      });

      router.push(`/forgetpassword/verifycode?email=${encodeURIComponent(data.email)}`);
    } else {
      toast.add({
        type: "success",
        description: response.message,
        timeout: 2000,
        data: {
          className: "bg-red-700 text-white border-red-800 font-bold",
          descriptionClassName: "text-white",
        },
      });
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 sm:p-8">
      <div className="text-center mb-7">
        <h2 className="text-3xl font-extrabold">
          <span className="text-green-600">Fresh</span>
          <span className="text-slate-900">Cart</span>
        </h2>

        <h3 className="text-xl font-bold text-slate-900 mt-3">
          Forgot Password?
        </h3>

        <p className="text-sm text-slate-500 mt-2">
          No worries, we will send you a reset code.
        </p>
      </div>

      {/* Progress */}
      <div className="flex items-center justify-center gap-3 mb-7">
        <span className="w-9 h-9 rounded-full bg-green-600 text-white flex items-center justify-center">
          <FaEnvelope />
        </span>

        <span className="w-12 h-px bg-slate-200" />

        <span className="w-9 h-9 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center">
          2
        </span>

        <span className="w-12 h-px bg-slate-200" />

        <span className="w-9 h-9 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center">
          3
        </span>
      </div>

      <form onSubmit={handleSubmit(SendCode)} className="flex flex-col gap-5">
        <Controller
          name="email"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="reset-email">Email Address</FieldLabel>

              <div className="relative">
                <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

                <Input
                  {...field}
                  id="reset-email"
                  type="email"
                  placeholder="Enter your email address"
                  autoComplete="email"
                  aria-invalid={fieldState.invalid}
                  className={`${inputClass} pl-10`}
                />
              </div>

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-semibold rounded-lg py-3 shadow-md shadow-green-600/20 transition"
        >
          {isSubmitting ? "Sending..." : "Send Reset Code"}
        </button>
      </form>

      <div className="text-center mt-6">
        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-sm text-green-600 hover:text-green-700"
        >
          <FaArrowLeft />
          Back to Sign In
        </Link>
      </div>
    </div>
  );
}
