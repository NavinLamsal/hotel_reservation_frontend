import "next-auth"
declare module "next-auth" {
  interface Session {
    accessToken: string
  }

  interface User {
    data: {
      token: string
    }
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken: string | null
    exp: number
  }
}
