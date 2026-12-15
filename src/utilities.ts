import { decode } from "next-auth/jwt";
import { cookies } from "next/headers"

export async function getUserToken(){

    const cookie = await cookies() ;
    const userToken = cookie.get("next-auth.session-token")?.value; // dah al encrypted token wa e7na 3ayzen al access token
    const decodedToken = await decode({token: userToken, secret: process.env.NEXTAUTH_SECRET !});
    const accessToken  = decodedToken?.routeToken;
    
    return accessToken;
}