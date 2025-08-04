import {
    includesDigit,
    includesLowercase,
    includesSpecialCharacter,
    includesUppercase,
  } from "@/utils/password"
  import { z } from "zod"
  
  export const zodSecurePassword = (str: z.ZodString) => {
    return str
      .min(8, {
        message: "Password must be at least 8 characters",
      })
      .refine(includesUppercase, {
        message: "Password must have at least 1 uppercase letter",
      })
      .refine(includesLowercase, {
        message: "Password must have at least 1 lowercase letter",
      })
      .refine(includesDigit, {
        message: "Password must have at least 1 digit",
      })
      .refine(includesSpecialCharacter, {
        message: "Password must have at least 1 special character",
      })
  }
  
  export const changePasswordSchema = z
    .object({
      old_password: z.string().min(1, {
        message: "Old password is required",
      }),
      new_password: zodSecurePassword(
        z.string().min(1, {
          message: "New password is required",
        })
      ),
      confirmPassword: z.string().min(1, {
        message: "Confirm password is required",
      }),
    })
    .refine((data) => data.new_password === data.confirmPassword, {
      path: ["confirmPassword"],
      message: "Passwords do not match",
    })
  
  export type ChangePasswordInput = z.infer<typeof changePasswordSchema>
  