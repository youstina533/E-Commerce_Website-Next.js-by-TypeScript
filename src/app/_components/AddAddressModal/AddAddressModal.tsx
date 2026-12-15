"use client";

import { FiX, FiPlus } from "react-icons/fi";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { AddressSchema, type AddressSchemaType } from "@/schemas/account.schema";
import { AddAddressModalProps } from "./../../../types/productType";
import AddAddressSubmission from "../../../actions/addauseraddress.action";
import { toast } from "@/components/ui/toast"

export default function AddAddressModal({ isOpen, onClose}: AddAddressModalProps) {
  
  const {control,handleSubmit,reset, formState: { isSubmitting },} = useForm<AddressSchemaType>({
    defaultValues: { name: "", address: "", phone: "", city: "" },
    resolver: zodResolver(AddressSchema),
  });

  if (!isOpen) return null;

  const inputClass =
    "h-auto rounded-2xl border-gray-200 px-5 py-4 text-base md:text-base shadow-none " +
    "focus-visible:border-green-500 focus-visible:ring-1 focus-visible:ring-green-500";

  const labelClass = "mb-3 block font-medium text-gray-700";

  function handleClose() {
    reset();
    onClose();
  }

 async function saveAddress(data:AddressSchemaType) {
    const response = await AddAddressSubmission(data); 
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
      onClose();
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
  }


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">

      <div className="w-full max-w-160 rounded-[30px] bg-white p-7 shadow-2xl md:p-10">

        <div className="mb-7 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            Add New Address
          </h2>

          <button
            type="button"
            onClick={handleClose}
            className="rounded-xl bg-gray-100 p-3 text-gray-600 transition hover:bg-gray-200"
          >
            <FiX size={23} />
          </button>
        </div>

        <form onSubmit={handleSubmit(saveAddress)} className="space-y-6">

          <Controller
            name="name"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="address-name-input" className={labelClass}>
                  Address Name
                </FieldLabel>
                <Input
                  {...field}
                  id="address-name-input"
                  type="text"
                  aria-invalid={fieldState.invalid}
                  placeholder="e.g. Home, Office"
                  className={inputClass}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} className="text-red-600" />
                )}
              </Field>
            )}
          />

          <Controller
            name="address"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="address-input" className={labelClass}>
                  Full Address
                </FieldLabel>
                {/* shadcn Input is a single-line <input>, so the multi-line field stays a textarea */}
                <textarea
                  {...field}
                  id="address-input"
                  aria-invalid={fieldState.invalid}
                  placeholder="Street, building, apartment..."
                  rows={3}
                  className="w-full resize-none rounded-2xl border border-gray-200 px-5 py-4 outline-none transition focus:border-green-500 aria-invalid:border-red-500"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} className="text-red-600" />
                )}
              </Field>
            )}
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            <Controller
              name="phone"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="address-phone-input" className={labelClass}>
                    Phone Number
                  </FieldLabel>
                  <Input
                    {...field}
                    id="address-phone-input"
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

            <Controller
              name="city"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="address-city-input" className={labelClass}>
                    City
                  </FieldLabel>
                  <Input
                    {...field}
                    id="address-city-input"
                    type="text"
                    aria-invalid={fieldState.invalid}
                    placeholder="Cairo"
                    className={inputClass}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} className="text-red-600" />
                  )}
                </Field>
              )}
            />

          </div>

          <div className="grid grid-cols-2 gap-4 pt-3">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-xl bg-gray-100 py-4 font-semibold text-gray-700 transition hover:bg-gray-200"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center justify-center gap-2 rounded-xl bg-green-600 py-4 font-semibold text-white shadow-lg shadow-green-100 transition hover:bg-green-700 disabled:opacity-70"
            >
              <FiPlus size={20} />
              Add Address
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}