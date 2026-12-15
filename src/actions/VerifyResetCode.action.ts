import { type VerifyCodeSchemaType } from "../schemas/password-reset.schema";

export async function VerifyResetCode(data: VerifyCodeSchemaType) {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body : JSON.stringify({
        "resetCode":data.code
      }),
      },
    );
    const result = await res.json(); 
    return { ok: res.ok, message: result.message }; 
  } 
  catch (err) {
    console.log(err);
    return { ok: false, message: err };
  }
}
