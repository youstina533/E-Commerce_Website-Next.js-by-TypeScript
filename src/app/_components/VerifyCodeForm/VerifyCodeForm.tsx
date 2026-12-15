"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { FaCheck, FaKey, FaLock } from "react-icons/fa";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import {VerifyCodeSchema,type VerifyCodeSchemaType} from "@/schemas/password-reset.schema";
import { VerifyResetCode } from "../../../actions/VerifyResetCode.action";
import { toast } from "@/components/ui/toast";


export default function VerifyCodeForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";

  const form = useForm<VerifyCodeSchemaType>({
    defaultValues: {
      code: "",
    },
    resolver: zodResolver(VerifyCodeSchema),
  });

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = form;

  async function VerifyCode(data: VerifyCodeSchemaType) {
    const response = await VerifyResetCode({code: data.code,});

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

      router.push(`/forgetpassword/createnewpassword?email=${encodeURIComponent(email)}`);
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

        <h3 className="text-xl font-bold mt-3 text-slate-900">
          Check Your Email
        </h3>

        <p className="text-sm text-slate-500 mt-2">
          Enter the 6-digit code sent to
        </p>

        <p className="text-sm font-semibold text-slate-700 mt-1 break-all">
          {email}
        </p>
      </div>

      {/* Progress */}
      <div className="flex items-center justify-center gap-3 mb-7">
        <span className="w-9 h-9 rounded-full bg-green-600 text-white flex items-center justify-center">
          <FaCheck />
        </span>

        <span className="w-12 h-px bg-green-500" />

        <span className="w-9 h-9 rounded-full bg-green-600 text-white flex items-center justify-center">
          <FaKey />
        </span>

        <span className="w-12 h-px bg-slate-200" />

        <span className="w-9 h-9 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center">
          <FaLock />
        </span>
      </div>

      <form onSubmit={handleSubmit(VerifyCode)} className="flex flex-col gap-5">
        <Controller
          name="code"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="verification-code">
                Verification Code
              </FieldLabel>

              <Input
                {...field}
                id="verification-code"
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="Enter your 6-digit code"
                aria-invalid={fieldState.invalid}
                className="h-12 text-center text-xl tracking-[0.7em] font-semibold rounded-lg border-slate-200 focus-visible:border-green-500 focus-visible:ring-1 focus-visible:ring-green-500"
              />

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <p className="text-xs text-center text-slate-500">
          Did not receive the code?{" "}
          <button
            type="button"
            className="text-green-600 font-semibold hover:underline"
          >
            Resend Code
          </button>
        </p>

        <button
          type="submit"
          disabled={isSubmitting || !email}
          className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-semibold rounded-lg py-3 shadow-md shadow-green-600/20 transition"
        >
          {isSubmitting ? "Verifying..." : "Verify Code"}
        </button>
      </form>

      <div className="text-center mt-5">
        <button
          type="button"
          onClick={() => router.push("/forgot-password")}
          className="text-sm text-slate-500 hover:text-green-600"
        >
          ← Change email address
        </button>
      </div>
    </div>
  );
}
