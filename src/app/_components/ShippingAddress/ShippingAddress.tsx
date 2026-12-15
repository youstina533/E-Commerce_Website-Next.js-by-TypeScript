"use client";

import { FiHome, FiMapPin, FiPhone, FiInfo } from "react-icons/fi";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {ShippingAddressSchema,type ShippingAddressSchemaType} from "@/schemas/account.schema";


export default function ShippingAddress({setshippingData}:{setshippingData:(data: ShippingAddressSchemaType)=> void}) {

  const form = useForm<ShippingAddressSchemaType>({
    defaultValues: { city: "", address: "", phone: "" },
    resolver: zodResolver(ShippingAddressSchema),
  });

  const { control, handleSubmit } = form;

  const inputClass =
    "h-auto rounded-lg border-slate-200 p-3 text-sm md:text-sm shadow-none " +
    "focus-visible:border-green-500 focus-visible:ring-2 focus-visible:ring-green-100";

  const labelClass = "block text-sm font-medium mb-2";

  function onSubmit (data: ShippingAddressSchemaType){
    setshippingData(data);
  }

  return (
    <form
      id="shipping-address-form"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden"
    >
      {/* Header */}
      <div className="bg-green-600 text-white p-4">
        <h2 className="font-semibold flex items-center gap-2">
          <FiHome />
          Shipping Address
        </h2>

        <p className="text-xs text-green-100 mt-1">
          Where should we deliver your order?
        </p>
      </div>

      <div className="p-5 space-y-4">
        {/* Information */}
        <div className="bg-blue-50 text-blue-700 p-3 rounded-lg flex gap-3">
          <FiInfo className="mt-1 shrink-0" />

          <div>
            <p className="text-sm font-semibold">
              Delivery Information
            </p>
            <p className="text-xs mt-1">
              Please ensure your address is accurate for smooth delivery.
            </p>
          </div>
        </div>

        {/* City */}
        <Controller
          name="city"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="shipping-city-input" className={labelClass}>
                City
              </FieldLabel>
              <Input
                {...field}
                id="shipping-city-input"
                type="text"
                aria-invalid={fieldState.invalid}
                placeholder="e.g. Cairo, Alexandria, Giza"
                className={inputClass}
              />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} className="text-red-600" />
              )}
            </Field>
          )}
        />

        {/* Street Address */}
        <Controller
          name="address"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="shipping-address-input" className={labelClass}>
                Street Address
              </FieldLabel>

              <div className="relative">
                <FiMapPin className="absolute left-3 top-4 text-slate-400" />

                {/* shadcn Input is single-line, so the multi-line field stays a textarea */}
                <textarea
                  {...field}
                  id="shipping-address-input"
                  aria-invalid={fieldState.invalid}
                  placeholder="Street name, building number, floor, apartment..."
                  rows={3}
                  className="w-full border border-slate-200 rounded-lg p-3 pl-10 text-sm outline-none resize-none focus:border-green-500 focus:ring-2 focus:ring-green-100 aria-invalid:border-red-500"
                />
              </div>

              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} className="text-red-600" />
              )}
            </Field>
          )}
        />

        {/* Phone */}
        <Controller
          name="phone"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="shipping-phone-input" className={labelClass}>
                Phone Number
              </FieldLabel>

              <div className="relative">
                <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

                <Input
                  {...field}
                  id="shipping-phone-input"
                  type="tel"
                  aria-invalid={fieldState.invalid}
                  placeholder="01xxxxxxxxx"
                  autoComplete="tel"
                  className={`${inputClass} pl-10`}
                />
              </div>

              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} className="text-red-600" />
              )}
            </Field>
          )}
        />
      </div>
    </form>
  );
}