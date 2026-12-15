"use client";

import { FiUser, FiSave } from "react-icons/fi";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { ProfileSchema, type ProfileSchemaType } from "@/schemas/account.schema";
import { toast } from "@/components/ui/toast"
import UpdateProfileInformationSubmission from "../../../actions/changeprofileinformation.action";

export default function ProfileInformation() {
  const form = useForm<ProfileSchemaType>({
    defaultValues: { name: "", email: "", phone: "" },
    resolver: zodResolver(ProfileSchema),
  });

  const {control,handleSubmit,formState: { isSubmitting },} = form;

  const inputClass =
    "h-auto rounded-xl border-gray-200 p-3 text-base md:text-base shadow-none " +
    "focus-visible:border-green-500 focus-visible:ring-1 focus-visible:ring-green-500";

  async function saveProfile(data: ProfileSchemaType) {

    const response = await UpdateProfileInformationSubmission(data);

    if (response.ok) {
      toast.add({
        type: "success",
        description: "Your Information changed Successfully",
        timeout: 2000,
        data: {
          className: "bg-emerald-700 text-white border-emerald-800 font-bold",
          descriptionClassName: "text-white",
        },
      });
    } else {
      toast.add({
        type: "error",
        description: response.message,
        timeout: 5000,
        data: {
          className: "bg-red-600 text-white border-red-700 font-bold",
          descriptionClassName: "text-white",
        },
      });
    }
    console.log(data);
    console.log(response.message)
  }
  
  return (
    <section className="bg-white border border-gray-200 rounded-3xl overflow-hidden">

      <div className="p-6 md:p-7">

        <div className="flex items-center gap-4 mb-7">
          <div className="p-4 bg-green-100 text-green-600 rounded-2xl">
            <FiUser size={25} />
          </div>

          <div>
            <h2 className="font-bold text-lg">Profile Information</h2>
            <p className="text-sm text-gray-500">
              Update your personal details
            </p>
          </div>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit(saveProfile)}>

          <Controller
            name="name"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="profile-name-input" className="block text-sm mb-2">
                  Full Name
                </FieldLabel>
                <Input
                  {...field}
                  id="profile-name-input"
                  type="text"
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter your name"
                  autoComplete="name"
                  className={inputClass}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} className="text-red-600" />
                )}
              </Field>
            )}
          />

          <Controller
            name="email"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="profile-email-input" className="block text-sm mb-2">
                  Email Address
                </FieldLabel>
                <Input
                  {...field}
                  id="profile-email-input"
                  type="email"
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter your email"
                  autoComplete="email"
                  className={inputClass}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} className="text-red-600" />
                )}
              </Field>
            )}
          />

          <Controller
            name="phone"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="profile-phone-input" className="block text-sm mb-2">
                  Phone Number
                </FieldLabel>
                <Input
                  {...field}
                  id="profile-phone-input"
                  type="tel"
                  aria-invalid={fieldState.invalid}
                  placeholder="01xxxxxxxxx"
                  autoComplete="tel"
                  className={inputClass}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} className="text-red-600" />
                )}
              </Field>
            )}
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-green-100 disabled:opacity-70"
          >
            <FiSave size={17} />
            Save Changes
          </button>

        </form>
      </div>

      <div className="bg-gray-50 border-t border-gray-100 p-7">
        <h3 className="font-semibold mb-5">Account Information</h3>

        <div className="flex justify-between text-sm mb-5">
          <span className="text-gray-500">User ID</span>
          <span className="text-gray-500">—</span>
        </div>

        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-500">Role</span>
          <span className="bg-green-100 text-green-700 px-4 py-1.5 rounded-lg">
            User
          </span>
        </div>
      </div>

    </section>
  );
}