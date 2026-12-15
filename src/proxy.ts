// gate betweeen client wa server
//lazm asm al file yeb2a keda

import { NextRequest, NextResponse } from "next/server"
import {getToken} from "next-auth/jwt"

export async function proxy(request: NextRequest){ //request dah lma user bydos 3la link masln 34an yero7 ay page, wa byb2a 3obara 3n object

    const protectedRoutes = ["/cart", "/checkout", "/wishlist", "/profile", "/profile/address", "/orderconfirmation", "/payment", "/orderhistory" ,"/orders"]
    const authRoutes = ["/login","/register"] // FIX 2: was "/regiter" (missing s)

    //1- get path name in URL
    const urlPath = request.nextUrl.pathname;

    // 2- must get the token if there is 
    const userToken = await getToken({
        req : request,
        secret: process.env.NEXTAUTH_SECRET, // 34an ye3ml decrypt l encrypted token
        secureCookie: process.env.NODE_ENV === "production" // dah by2olna hat4ta8lo 3la server feh environment eh
    });

    // FIX 1: the jwt callback in authOptions saves it as `routeToken`, not `accessToken`
    const routeToken = userToken?.routeToken;

    // lw howa ma3ho4 token wa 3ayz yero7 l paths aly m4 masmo7a 34an howa m4 3aml login
    if(!routeToken && protectedRoutes.some((path)=> urlPath.startsWith(path) )){ // 3aml some function deh 34an lw URL path feh dynamic path ye3adeh tmam al mohm yebda2 b paths mn al feh ProutectedRoute array
        return NextResponse.redirect(new URL("/login", request.url)); // ana hena ba7tlo al path aly 3ayza aro7o plus base url aly howa zy localhost:3000, bs 34an dah byt8yr fah ba3tlo request.nextUrl
    }

     // howa m3ah oken wa 3ayz yero7 l login or register
     if(routeToken && authRoutes.some((path)=> urlPath.startsWith(path) )){ 
        return NextResponse.redirect(new URL("/", request.url)); // 
    }

   return NextResponse.next(); // deh 34an howa lw mad5l4 feh ay if mn dol yero7 l page aly 3ayzha 3latol


}


// if user make request to go to any page, so it make request to server, config will determine it will go to proxy before  going to server or not
// without config , it will go to proxy at every request before going server
export const config = {
    // hena ba7t al hagat aly ba2olo lw la2etha 3ady 3la al proxy al 2awl
    matcher: [
        // * ==> means any number of segments (/) ya3ny ay 3dd mn dynamic paths ba3d al path al 2asly aly katbah
        "/cart/:path*",
        "/checkout/:path*", 
        "/wishlist/:path*",
        "/profile/:path*", 
        "/profile/address/:path*", 
        "/orderconfirmation/:path*",
        "/payment/:path*", 
        "/orderhistory/:path*",
        "/orders/:path*",
        "/login",
        "/register",
    ]
}