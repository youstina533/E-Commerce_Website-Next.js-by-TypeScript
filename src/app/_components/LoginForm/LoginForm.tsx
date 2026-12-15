//Login Form wuth NextAuth Library (the best way, better than login with useForm amd fetch by server action)
"use client";

import {LoginSchema, type LoginSchemaType} from "../../../schemas/auth.schema"
import Link from "next/link";
import { useState } from "react";
import {
  FaGoogle,
  FaFacebook,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaShieldAlt,
  FaStar,
} from "react-icons/fa";

import { Input} from "@/components/ui/input";
import {
  Field,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import {useForm, Controller} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod"
import { toast } from "@/components/ui/toast"
import {useRouter} from "next/navigation"
import { signIn } from "next-auth/react";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const inputClass =
    "h-auto rounded-lg border-slate-200 px-3 py-3 text-base md:text-base shadow-none " +
    "focus-visible:border-green-500 focus-visible:ring-1 focus-visible:ring-green-500";

  const form = useForm<LoginSchemaType>({
    defaultValues: { email: "", password: ""},
    resolver: zodResolver(LoginSchema),
  });

  const {control, handleSubmit ,formState: { isSubmitting }} = form;

  async function LoginUser(data: LoginSchemaType) {

    const response = await signIn("credentials", { ...data, redirect:false,callbackUrl: "/"})

    if (response?.ok) {
      toast.add({
        type: "success",
        description: "Login Successfully",
        timeout: 2000,
        data: {
          className: "bg-emerald-700 text-white border-emerald-800 font-bold",
          descriptionClassName: "text-white",
        },
      });
      setTimeout(() => {
        router.push("/");
        router.refresh();
      }, 2000);
    } else {
      toast.add({
        type: "error",
        description: response?.error,
        timeout: 5000,
        data: {
          className: "bg-red-600 text-white border-red-700 font-bold",
          descriptionClassName: "text-white",
        },
      });
    }
}

  return (
    <section className="w-full mx-auto">

      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 sm:p-8">

        <div className="text-center mb-6">

          <h2 className="text-3xl font-extrabold">
            <span className="text-green-600">Fresh</span>
            <span className="text-slate-900">Cart</span>
          </h2>

          <h3 className="text-2xl font-bold text-slate-900 mt-2">
            Welcome Back!
          </h3>

          <p className="text-md text-slate-500 mt-1">
            Sign in to continue your fresh shopping experience
          </p>

        </div>

        <div className="flex flex-col gap-3">

          <button
            type="button"
            className="w-full border border-slate-200 rounded-lg py-2.5 flex items-center justify-center gap-3 text-md text-slate-700 hover:bg-slate-50 transition"
          >
            <FaGoogle className="text-red-500" />
            Continue with Google
          </button>

          <button
            type="button"
            className="w-full border border-slate-200 rounded-lg py-2.5 flex items-center justify-center gap-3 text-md text-slate-700 hover:bg-slate-50 transition"
          >
            <FaFacebook className="text-blue-600" />
            Continue with Facebook
          </button>

        </div>

        <div className="flex items-center gap-3 my-5">
          <div className="h-px bg-slate-200 flex-1" />

          <span className="text-[10px] text-slate-400">
            OR CONTINUE WITH EMAIL
          </span>

          <div className="h-px bg-slate-200 flex-1" />
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit(LoginUser)}>

          <Controller
            name="email"
            control={control}
            render={({field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="email-input" className="block text-md font-medium text-slate-700 mb-2">
                  Email Address
                </FieldLabel>
                <div className="relative">
                  <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-md" />
                  <Input
                    {...field}
                    id="email-input"
                    type="email"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your email"
                    autoComplete="email"
                    className={`${inputClass} pl-9`}
                  />
                </div>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} className="text-red-600" />
                )}
              </Field>
            )}
          />
          <Link href="/forgetpassword" className="text-md text-green-600 hover:text-green-700 font-medium self-end">
            Forget Password ?
          </Link>
          <Controller
            name="password"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="password-input" className="block text-md font-medium text-slate-700 mb-2">
                  Password
                </FieldLabel>
                <div className="relative">
                  <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-md" />
                  <Input
                    {...field}
                    id="password-input"
                    type={showPassword ? "text" : "password"}
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className={`${inputClass} pl-9 pr-10`}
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
                  <FieldError errors={[fieldState.error]} className="text-red-600" />
                )}
              </Field>
            )}
          />
          <div className="flex items-center">
            <label className="flex items-center gap-2 text-md text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                className="accent-green-600"
              />
              Keep me signed in
            </label>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="disabled:opacity-70 w-full bg-green-600 hover:bg-green-700 text-white font-semibold text-lg rounded-lg py-3 shadow-md shadow-green-600/20 transition duration-300"
          >
            Sign In
          </button>

        </form>

        <div className="border-t border-slate-100 mt-6 pt-5 text-center">

          <p className="text-md text-slate-500">
            New to FreshCart?{" "}
            <Link
              href="/register"
              className="text-green-600 font-semibold hover:underline"
            >
              Create an account
            </Link>
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-5">

            <span className="flex items-center gap-1 text-[9px] text-slate-500">
              <FaLock />
              SSL Secured
            </span>

            <span className="flex items-center gap-1 text-[9px] text-slate-500">
              <FaShieldAlt />
              100% Secure
            </span>

            <span className="flex items-center gap-1 text-[9px] text-slate-500">
              <FaStar />
              4.9 Rating
            </span>

          </div>

        </div>

      </div>

    </section>
  );
}
