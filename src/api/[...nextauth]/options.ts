
import { toDateTime } from "@/lib/date"
import { jwtDecode } from "jwt-decode"
import { AuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Username", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const res = await fetch(
          process.env.NEXT_PUBLIC_API_URL + "/auth/login",
          {
            method: "POST",
            body: JSON.stringify(credentials),
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
          }
        )

        if (res.status === 200) {
          const user = await res.json()

          // Any object returned will be saved in `user` property of the JWT
          return user
        } else {
          console.log(res)
          const errorResponse = await res.json()

          console.log(errorResponse)

          return Promise.reject(new Error(errorResponse.message))
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.data.token
        const data = jwtDecode(user.data.token)
        token.exp = data.exp as number
      }

      if (token.exp && toDateTime(token.exp) < new Date()) {
        token.accessToken = null
      }

      return token
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken as string

      return session
    },
  },

  secret: process.env.NEXTAUTH_SECRET,

  // pages: {
  //   signIn: "/login",
  // },
}
