import { z } from "zod"
import { zodSecurePassword } from "./changePasswordSchema"


export const loginSchema = z.object({
  email: z.string().email({
    message: "Invalid email address.",
  }),
  password: zodSecurePassword(z.string()),
})

export type LoginInput = z.infer<typeof loginSchema>
