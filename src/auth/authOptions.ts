//configration of Next Auth

import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import {jwtDecode} from "jwt-decode"

export const authOptions : NextAuthOptions = {
    providers: [
        //way to login with email and password
      Credentials({
         // button name 
        name: "Sign In",
        // inputs to login 
        credentials: {
          email:{label: "Email Address", type:"email", placeholder: "Enter Your Email"},
          password:{label :"Enter Your Password", type:"password", placeholder:"Enter Your Paswword"}, 
        },
        // function will excute to call API, when I click on sign in button, get form values to call api,
        // if the request is succes authorize function will return object gowa user data, if not , return null, or false or error message
        async authorize(credentials){
          try{
            const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin`, 
            {
              method: "POST",
              body: JSON.stringify(
              {
                email: credentials?.email,
                password: credentials?.password,
              }),
              headers: {"content-type": "application/json"}
            });

            const result = await res.json();
            console.log(result);

            // if res.ok ==> save token ==> cookie automatic

            if(!res.ok){
              throw new Error(result.message);
            }

            // will return that data and go /
            const jwt:{id:string} = jwtDecode(result.token);

            return {
              id:jwt.id, // token dah m4 feh cookies l2 dah (access token) // token that came from data base and NextAuth will use it and the all properties in this object to encrypt token by secret key to put it in cookies
              name: result.user.name,
              email: result.user.email,
              accessToken:result.token,
            }

          }

          catch(err){
            console.log(err);
            // return null // byzhr error feh al form by2ol ank matnf34 te3ml login
            throw new Error((err as Error).message) // catch error from Api and send it to client UI
          }
        },
      })
    ],

    //callback will be execute after successfull login or user refresh the page or getsession 
    callbacks:{
      //jwt is a function that receive in param the user object & the token and session that came or returend from authorize function from Providers 
      //param.token ==> is an object that NextAuth save it in cookies (encrypted tooken)
      //param.user ==> is an object that returnd from authorize function in provider (this object contains access token)

      jwt(param){

        if(param.user){ //34an lma user ye3ml refresh m4 haykon feh param.user 34an dah byegy mn authorize() lma bados 3la button login, fah lma a3ml refresh m4 hados 3la login button fah authorize m4 hat4t8l m4 hatrg haga
          param.token.routeToken = param.user.accessToken;
          param.token.userId = param.user.id;
        }
        console.log(param)

        return param.token;  // will be encrypted and add to cookie;
      },

      session({session, token}){
        //param.token ==>this is the saame object that we return from callback function (encrypted token object with the properties we add in callback function)
        //param.session ==> object aly user haysta5dmo feh client (browser) //ya3ny este7ala a7t feha al token property ya3ny maynf34 a3ml param.session.token = ...
        session.userId = token.userId
        
       return session // will go to client (browser)
     },
    },



  pages : {
    signIn: "/login"
  }
}