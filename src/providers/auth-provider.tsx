"use client"

import { Button } from "@/components/ui/button"
import { User, UserDetails } from "@/types/user"
import api from "@/utils/api"
// import { User, UserDetails } from "@/lib/types"

import {
  UseMutationResult,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"
import { AxiosResponse } from "axios"
import { signOut, useSession } from "next-auth/react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { createContext, useContext, type FC } from "react"

type AuthContextType = {
  token: string | null
  user: User | null
  isLoading: boolean
  details: UserDetails | null
  logout: UseMutationResult<
    AxiosResponse<any, any>,
    Error,
    void,
    unknown
  > | null
  unseenMessageCount: number
}

// const routes = {
//   privateRoutes: ["^/dashboard/(.+)$", "^/chat/(.+)$"],
//   authRoutes: [
//     "/login",
//     "/forgot-password",
//     "/signup",
//     "/user/email/verify",
//     "/verify",
//     "^/reset-password/(.+)$",
//   ],
// }

const AuthContext = createContext<AuthContextType>({
  token: null,
  user: null,
  details: null,
  isLoading: false,
  logout: null,
  unseenMessageCount: 0,
})

interface AuthProviderProps {
  children: React.ReactNode
}

const AuthProvider: FC<AuthProviderProps> = ({ children }) => {
  const { data: session } = useSession()

  const { data, isLoading } = useQuery({
    queryKey: ["user"],
    queryFn: async () => await api.get("/api/auth/me"),
    enabled: !!session?.accessToken,
    refetchIntervalInBackground: false,
    refetchOnReconnect: false,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  })

  const queryClient = useQueryClient()
  const pathname = usePathname()
  const router = useRouter()

  const logout = useMutation({
    mutationFn: async () => await api.post("/api/auth/logout"),
    onSuccess: async () => {
      queryClient.resetQueries({
        queryKey: ["user"],
      })

      await signOut()

    //   toast({
    //     title: "Logout successful",
    //     description: "You have successfully logged out.",
    //     variant: "success",
    //   })

      router.push("/")

      // if (checkPattern(pathname, routes.privateRoutes)) {
      //   router.push("/")
      // }
    },
    onError: (error) => {
      const errorData = error
      console.error(errorData)
      const errorMessage =
        (errorData as { message?: string }).message ||
        "An error occurred while logging out."

    //   toast({
    //     title: "Logout failed",
    //     description: errorMessage,
    //     variant: "destructive",
    //   })
    },
  })

  return (
    <AuthContext.Provider
      value={{
        token: session?.accessToken || null,
        user: data?.data.data.user,
        details: data?.data.data.details,
        unseenMessageCount: data?.data.data.unseen_message_count,
        logout: logout,
        isLoading,
      }}
    >
      {data && data?.data?.data?.user && data?.data?.data?.user.blocked_at ? (
        <div className='fixed z-[10000] inset-0 bg-gray-100 '>
          <div className='flex justify-center items-center h-screen'>
            <div className='text-center'>
              <h3 className='text-xl font-bold'>
                Your account has been blocked
              </h3>
              <p className='text-sm'>
                Please &nbsp;
                <Link href='/contact' className='text-primary'>
                  contact support
                </Link>
                &nbsp; to unblock your account
              </p>
              <Button className='mt-5 w-full' onClick={() => logout.mutate()}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

export default AuthProvider
