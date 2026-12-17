"use client"

import {RegisterSchema, type RegisterSchemaType} from "../../../schemas/auth.schema"
import Link from "next/link";
import {
  FaGoogle,
  FaFacebookF,
  FaUserPlus,
} from "react-icons/fa";
import { Input} from "@/components/ui/input";
import {
  Field,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import {useForm, Controller} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod"
import { RegisterSubmition } from "@/actions/register.action";
import { toast } from "@/components/ui/toast"
import {useRouter} from "next/navigation"
import { useState } from "react";


export default function RegisterForm() {

  const router = useRouter();
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const inputClass =
  "h-auto rounded-lg border-slate-200 px-3 py-2 text-base md:text-base shadow-none " +
  "focus-visible:border-green-500 focus-visible:ring-1 focus-visible:ring-green-500";

  const form = useForm<RegisterSchemaType>({
    defaultValues:{
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    resolver: zodResolver(RegisterSchema)
  })

  const {control, handleSubmit, watch, formState: {isSubmitting}} = form;
  const password = watch("password");

  const passwordStrength = password.length === 0
    ? null
    : password.length >= 8 &&
      /[a-z]/.test(password) &&
      /[A-Z]/.test(password) &&
      /\d/.test(password) &&
      /[^A-Za-z0-9]/.test(password)
      ? "Strong"
      : password.length >= 8
        ? "Medium"
        : "Weak";

  async function RegisterUser(data:RegisterSchemaType){
    if (!agreedToTerms) {
      toast.add({
        type: "error",
        description: "Please agree to the Terms of Service and Privacy Policy.",
        timeout: 5000,
      });
      return;
    }

    const response = await RegisterSubmition(data);
      if(response.ok){
        toast.add({
          type: "success",
          description: response.message,
          timeout: 3000,
          data: {
            className: "bg-emerald-700 text-white border-emerald-800 font-bold",
            descriptionClassName: "text-white", 
          },
        })
        setTimeout(()=>{
          router.push("/login")
        },3000)

     }
     else{
       toast.add({
          type: "error",
          description: response.message ,
          timeout: 5000,
          data: {
            className: "bg-red-600 text-white border-red-700 font-bold",
            descriptionClassName: "text-white",
            },
        })
     }
  }



  return (
    <section className="w-full bg-white rounded-xl shadow-lg border border-slate-100 p-8 sm:p-8 mb-3 ">

      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-slate-700">
          Create Your Account
        </h2>

        <p className="text-md text-slate-500 mt-1">
          Start your fresh journey with us today
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">

        <button
          type="button"
          className="flex items-center justify-center gap-2 border border-slate-200 rounded-lg py-2 text-md font-semibold text-slate-600 hover:bg-slate-50 transition"
        >
          <FaGoogle className="text-red-500" />
          Google
        </button>

        <button
          type="button"
          className="flex items-center justify-center gap-2 border border-slate-200 rounded-lg py-2 text-md font-semibold text-slate-600 hover:bg-slate-50 transition"
        >
          <FaFacebookF className="text-blue-600" />
          Facebook
        </button>

      </div>

      <div className="flex items-center gap-3 my-5">
        <div className="flex-1 h-px bg-slate-200" />
        <span className="text-md text-slate-400">OR CONTINUE WITH EMAIL</span>
        <div className="flex-1 h-px bg-slate-200" />
      </div>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit(RegisterUser)}>

        <div>
          <Controller
            name="name"
            control={control}
            render={({ field, fieldState})=>{
              return (
                <>
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="name-input" className="block text-md font-medium text-slate-700 mb-2">
                      Name*
                    </FieldLabel>
                    <Input
                      {...field}
                      id="name-input"
                      type="text"
                      aria-invalid={fieldState.invalid}
                      placeholder="Ali"
                      autoComplete="off"
                      className={inputClass}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} className="text-red-600" />  //lw feh error feh input dah hay3rd al error msg aly hena
                    )}
                  </Field>
               </>
            )
            }}/>
        </div>
        <div>
          <Controller
            name="email"
            control={control}
            render={({ field, fieldState})=>{
              return (
                <>
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="email-input" className="block text-md font-medium text-slate-700 mb-2">
                      Email*
                    </FieldLabel>
                    <Input
                      {...field}
                      id="email-input"
                      type="email"
                      aria-invalid={fieldState.invalid}
                      placeholder="ali@example.com"
                      autoComplete="off"
                      className={inputClass}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} className="text-red-600" />
                    )}
                  </Field>
               </>
            )
            }}/>
        </div>
        <div>
          <Controller
            name="password"
            control={control}
            render={({ field, fieldState})=>{
              return (
                <>
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="password-input" className="block text-md font-medium text-slate-700 mb-2">
                      Password*
                    </FieldLabel>
                    <Input
                      {...field}
                      id="password-input"
                      type="password"
                      aria-invalid={fieldState.invalid}
                      placeholder="create a strong password"
                      autoComplete="new-password"
                      className={inputClass}
                    />

                    {passwordStrength && (
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex-1 h-1 bg-slate-200 rounded-full">
                          <div
                            className={`h-full rounded-full ${
                              passwordStrength === "Strong"
                                ? "w-full bg-emerald-500"
                                : passwordStrength === "Medium"
                                  ? "w-2/3 bg-yellow-400"
                                  : "w-1/3 bg-red-400"
                            }`}
                          />
                        </div>
                        <span className="text-[10px] text-slate-500">
                          {passwordStrength}
                        </span>
                      </div>
                    )}

                    <p className="text-[10px] text-slate-400 mt-1">
                      Must be at least 8 characters with numbers and symbols.
                    </p>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} className="text-red-600" />
                    )}
                  </Field>
               </>
            )
            }}/>
        </div>
        <div>
          <Controller
            name="rePassword"
            control={control}
            render={({ field, fieldState})=>{
              return (
                <>
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="rePassword-input" className="block text-md font-medium text-slate-700 mb-2">
                      Confirm Password*
                    </FieldLabel>
                    <Input
                      {...field}
                      id="rePassword-input"
                      type="password"
                      aria-invalid={fieldState.invalid}
                      placeholder="confirm your password"
                      autoComplete="new-password"
                      className={inputClass}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} className="text-red-600" />
                    )}
                  </Field>
               </>
            )
            }}/>
        </div>
        <div>
          <Controller
            name="phone"
            control={control}
            render={({ field, fieldState})=>{
              return (
                <>
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="phone-input" className="block text-md font-medium text-slate-700 mb-2">
                      Phone Number*
                    </FieldLabel>
                    <Input
                      {...field}
                      id="phone-input"
                      type="tel"
                      aria-invalid={fieldState.invalid}
                      placeholder="01012345678"
                      autoComplete="tel"
                      className={inputClass}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} className="text-red-600"/>
                    )}
                  </Field>
               </>
            )
            }}/>
        </div>

        <div className="flex items-start gap-2">
          <input
            type="checkbox"
            id="terms"
            className="mt-0.5 accent-green-600"
            checked={agreedToTerms}
            onChange={(event) => setAgreedToTerms(event.target.checked)}
            required
          />

          <label
            htmlFor="terms"
            className="text-md text-slate-600"
          >
            I agree to the{" "}
            <Link href="/terms" className="text-green-600 hover:underline">
              Terms of Service
            </Link>
            {" "}and{" "}
            <Link href="/privacypolicy" className="text-green-600 hover:underline">
              Privacy Policy
            </Link>
            *
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-70 text-white rounded-lg py-3 text-md font-bold transition duration-300"
        >
          <FaUserPlus />
          {isSubmitting ? "Creating Account..." : "Create My Account"}
        </button>

      </form>

      <p className="text-center text-md text-slate-500 mt-7">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-green-600 font-semibold hover:underline"
        >
          Sign In
        </Link>
      </p>

    </section>
  );
}