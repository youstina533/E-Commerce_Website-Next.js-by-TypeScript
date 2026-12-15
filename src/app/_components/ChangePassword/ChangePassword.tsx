"use client";

import { useState } from "react";
import { FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {ChangePasswordSchema,type ChangePasswordSchemaType,} from "@/schemas/account.schema";
import ChangPasswordSubmission from "../../../actions/changepassword.action";
import { toast } from "@/components/ui/toast"


const fields = [
  { name: "currentPassword", label: "Current Password" },
  { name: "newPassword", label: "New Password" },
  { name: "confirmPassword", label: "Confirm New Password" },
] as const;

export default function ChangePassword() {

  const [visible, setVisible] = useState<Record<string, boolean>>({});

  const form = useForm<ChangePasswordSchemaType>({
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
    resolver: zodResolver(ChangePasswordSchema),
  });

  const {control,handleSubmit,reset,formState: { isSubmitting },} = form;

  const inputClass =
    "h-auto rounded-xl border-gray-200 p-3 pr-12 text-base md:text-base shadow-none " +
    "focus-visible:border-green-500 focus-visible:ring-1 focus-visible:ring-green-500";

  async function changePassword(data: ChangePasswordSchemaType) {
    const response= await ChangPasswordSubmission(data); 
    
    if (response.ok) {
      toast.add({
        type: "success",
        description: "Your Password changed Successfully",
        timeout: 6000,
        data: {
          className: "bg-emerald-700 text-white border-emerald-800 font-bold",
          descriptionClassName: "text-white",
        },
      });
    } else {
      toast.add({
        type: "error",
        description: response.message,
        timeout: 6000,
        data: {
          className: "bg-red-600 text-white border-red-700 font-bold",
          descriptionClassName: "text-white",
        },
      });
    }
    console.log(data);
    reset();
  }

  return (
    <section className="bg-white border border-gray-200 rounded-3xl p-6 md:p-7">

      <div className="flex items-center gap-4 mb-7">
        <div className="p-4 bg-yellow-100 text-yellow-600 rounded-2xl">
          <FiLock size={25} />
        </div>

        <div>
          <h2 className="font-bold text-lg">Change Password</h2>
          <p className="text-sm text-gray-500">
            Update your account password
          </p>
        </div>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit(changePassword)}>

        {fields.map(({ name, label }) => (
          <Controller
            key={name}
            name={name}
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`${name}-input`} className="block text-sm mb-2">
                  {label}
                </FieldLabel>

                <div className="relative">
                  <Input
                    {...field}
                    id={`${name}-input`}
                    type={visible[name] ? "text" : "password"}
                    aria-invalid={fieldState.invalid}
                    placeholder={`Enter your ${label.toLowerCase()}`}
                    autoComplete={name === "currentPassword" ? "current-password" : "new-password"}
                    className={inputClass}
                  />

                  <button
                    type="button"
                    onClick={() => setVisible((prev) => ({ ...prev, [name]: !prev[name] }))}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-green-600"
                    aria-label={visible[name] ? "Hide password" : "Show password"}
                  >
                    {visible[name] ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                  </button>
                </div>

                {name === "newPassword" && !fieldState.invalid && (
                  <p className="text-xs text-gray-500 mt-2">
                    Must be at least 15 characters
                  </p>
                )}

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} className="text-red-600" />
                )}
              </Field>
            )}
          />
        ))}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-orange-100 disabled:opacity-70"
        >
          <FiLock size={17} />
          Change Password
        </button>

      </form>
    </section>
  );
}