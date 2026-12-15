import { z } from "zod";

const phoneRegex = /^01[0125]\d{8}$/;
const phoneMessage = "Enter a valid phone number (01xxxxxxxxx)";


export const AddressSchema = z.object({
  name: z.string().min(1, "Address name is required"),
  address: z.string().min(5, "Please enter the full address"),
  phone: z.string().regex(phoneRegex, phoneMessage),
  city: z.string().min(1, "City is required"),
});


export type AddressSchemaType = z.infer<typeof AddressSchema>;



export const ProfileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email("Please enter a valid email address"),
  // optional: empty string is allowed, otherwise must match the regex
  phone: z.string().regex(phoneRegex, phoneMessage).or(z.literal("")),
});


export type ProfileSchemaType = z.infer<typeof ProfileSchema>;




export const ChangePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword:z.string().nonempty("Password is required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,"At least 8 characters, 1 uppercase, 1 lowercase, 1 digit, and 1 special character"),
    confirmPassword: z.string().min(1, "Please confirm your new password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });


export type ChangePasswordSchemaType = z.infer<typeof ChangePasswordSchema>;



export const ShippingAddressSchema = z.object({
  city: z.string().min(1, "City is required"),
  address: z.string().min(5, "Please enter your street address"),
  phone: z.string().regex(phoneRegex, phoneMessage),
});


export type ShippingAddressSchemaType = z.infer<typeof ShippingAddressSchema>;