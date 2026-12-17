import * as zod from "zod"

export const RegisterSchema =zod.object({
  name: zod.string("Name must be Text").trim().min(1, "Name is required").min(3, "Minimum number of characters is 3").max(15, "Maximum number of characters is 15"),
  email: zod.email("Invalid email address").trim().min(1, "Email is required"),
  password: zod.string().nonempty("Password is required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,"At least 8 characters, 1 uppercase, 1 lowercase, 1 digit, and 1 special character"),
  rePassword: zod.string().min(1, "Confirm password is required"),
  phone: zod.string().nonempty("Phone number is required").regex(/^01[0125][0-9]{8}$/,"invalid Phone Number"),
}).refine((object)=>{
  return object.password === object.rePassword
},{
  error:"Password and confirm password should match",
  path:["rePassword"]
})


export type RegisterSchemaType = zod.infer<typeof RegisterSchema>





export const LoginSchema =zod.object({
  email: zod.string().nonempty("Email is required"),
  password: zod.string().nonempty("Password is required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,"At least 8 characters, 1 uppercase, 1 lowercase, 1 digit, and 1 special character"),
})

export type LoginSchemaType = zod.infer<typeof LoginSchema>
