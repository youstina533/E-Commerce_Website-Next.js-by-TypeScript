
"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import {
  FaLock,
  FaEye,
  FaEyeSlash,
  FaCheck,
} from "react-icons/fa";
import { Input } from "@/components/ui/input";
import {Field,FieldLabel,FieldError,} from "@/components/ui/field";
import {ResetPasswordSchema,type ResetPasswordSchemaType,} from "@/schemas/password-reset.schema";
import  ResetPassword  from "../../../actions/resetpassword.action";
import { toast } from "@/components/ui/toast";


export default function CreateNewPasswordForm() {

  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const inputClass =
    "h-auto rounded-lg border-slate-200 px-3 py-3 text-base shadow-none focus-visible:border-green-500 focus-visible:ring-1 focus-visible:ring-green-500";

  const form = useForm<ResetPasswordSchemaType>({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    resolver: zodResolver(ResetPasswordSchema),
  });

  const {control,handleSubmit,formState: { isSubmitting },} = form;

  async function UpdatePassword(data: ResetPasswordSchemaType) {
    
    const response = await ResetPassword(data, email);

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

      router.push("/forgetpassword/success");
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
          Create New Password
        </h3>

        <p className="text-sm text-slate-500 mt-2">
          Your new password must be different from previous passwords.
        </p>

      </div>

      {/* Progress */}
      <div className="flex items-center justify-center gap-3 mb-7">

        <span className="w-9 h-9 rounded-full bg-green-600 text-white flex items-center justify-center">
          <FaCheck />
        </span>

        <span className="w-12 h-px bg-green-500" />

        <span className="w-9 h-9 rounded-full bg-green-600 text-white flex items-center justify-center">
          <FaCheck />
        </span>

        <span className="w-12 h-px bg-green-500" />

        <span className="w-9 h-9 rounded-full bg-green-600 text-white flex items-center justify-center">
          <FaLock />
        </span>

      </div>

      <form
        onSubmit={handleSubmit(UpdatePassword)}
        className="flex flex-col gap-5"
      >

        {/* New Password */}
        <Controller
          name="password"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>

              <FieldLabel htmlFor="new-password">
                New Password
              </FieldLabel>

              <div className="relative">

                <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

                <Input
                  {...field}
                  id="new-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  autoComplete="new-password"
                  aria-invalid={fieldState.invalid}
                  className={`${inputClass} pl-10 pr-11`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-green-600"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>

              </div>

              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}

            </Field>
          )}
        />

        {/* Confirm Password */}
        <Controller
          name="confirmPassword"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>

              <FieldLabel htmlFor="confirm-password">
                Confirm Password
              </FieldLabel>

              <div className="relative">

                <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

                <Input
                  {...field}
                  id="confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm new password"
                  autoComplete="new-password"
                  aria-invalid={fieldState.invalid}
                  className={`${inputClass} pl-10 pr-11`}
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-green-600"
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>

              </div>

              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}

            </Field>
          )}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-semibold rounded-lg py-3 shadow-md shadow-green-600/20 transition"
        >
          {isSubmitting ? "Resetting..." : "Reset Password"}
        </button>

      </form>

    </div>
  );
}
