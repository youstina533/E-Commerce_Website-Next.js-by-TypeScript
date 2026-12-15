"use client"

import {SessionProvider} from "next-auth/react"

export default function Provider({children}: {children:React.ReactNode}) {

  return (
    <>
      {/* ay haga server hatfdl server 34an mab3ota as props m4 b import */}
        <SessionProvider>
          {children}  
        </SessionProvider>
    </>
  )
}
