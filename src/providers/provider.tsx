"use client"

import ApiProvider from "@/providers/api-provider"
import AuthProvider from "@/providers/auth-provider"
import AuthenticationModal from "@/providers/authenticate-modal"
import SignInProvider from "@/providers/signin-provider"
import SignUpProvider from "@/providers/signup-provider"


// import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import { ChevronDown } from "lucide-react"
import { SessionProvider } from "next-auth/react"
import { AppProgressBar as ProgressBar } from "next-nprogress-bar"
import type { FC } from "react"
import StoreProvider from "./StoreProvider"

interface ProviderProps {
  children: React.ReactNode
}



const Provider: FC<ProviderProps> = ({ children }) => {
  return (
    <StoreProvider>

    <ApiProvider>
      <SessionProvider>
            <AuthenticationModal>
                  <SignUpProvider>
                    <SignInProvider>
                     
                      {children}
                      {/* <ReactQueryDevtools /> */}
                      <ProgressBar
                        color='#f50057'
                        options={{
                          showSpinner: false,
                        }}
                      />
                    </SignInProvider>
                  </SignUpProvider>
            </AuthenticationModal>
      </SessionProvider>
    </ApiProvider>
    </StoreProvider>
  )
}
export default Provider
