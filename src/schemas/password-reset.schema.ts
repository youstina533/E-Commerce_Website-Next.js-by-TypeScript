import { z } from "zod";

export const ForgotPasswordSchema = z.object({
  email:  z.email("Please enter a valid email address"),
});


export type ForgotPasswordSchemaType = z.infer<typeof ForgotPasswordSchema>;



export const VerifyCodeSchema = z.object({
  code: z
    .string()
    .length(6, "Code must contain exactly 6 digits")
    .regex(/^\d{6}$/, "Code must contain only numbers"),
});



export type VerifyCodeSchemaType = z.infer<typeof VerifyCodeSchema>;




export const ResetPasswordSchema = z.object({
   password: z.string().nonempty("Password is required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,"At least 8 characters, 1 uppercase, 1 lowercase, 1 digit, and 1 special character"),
   confirmPassword: z
    .string()
    .nonempty("Please confirm your password"),

}).refine((object) => {
  return object.password === object.confirmPassword;
}, {
  error: "Password and confirm password should match",
  path: ["confirmPassword"],
});



export type ResetPasswordSchemaType = z.infer<typeof ResetPasswordSchema>;
