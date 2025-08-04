"use client"
import * as React from "react"

import { cn } from "@/lib/utils"
import { EyeIcon, EyeOffIcon } from "lucide-react"
import { FieldError } from "react-hook-form"
import { Button } from "../button"


export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  rightElement?: React.ReactNode
  error?: FieldError
  inputClassName?: string
  transform?: {
    input: (value: any) => string
    output: (e: any) => any
  }
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    { className, type, rightElement, inputClassName, transform, ...props },
    ref
  ) => {
    const [showPassword, setShowPassword] = React.useState(
      !(type === "password")
    )
    return (
      <div
        className={cn(
          "flex h-10 w-full rounded-md border border-slate-200 bg-white px-2 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-slate-950 focus-within:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300",
          className
        )}
      >
        <input
          {...props}
          {...(transform && {
            onChange: (e) => {
              e.target.value = transform.output(e.target.value)
            },
            value: transform.input(props.value || props.defaultValue),
          })}
          ref={ref}
          type={showPassword && type === "password" ? "text" : type}
          className={cn(
            "w-full flex-1  placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
            inputClassName
          )}
        />
        {rightElement && type !== "password" && (
          <div className='flex items-center justify-center h-full'>
            {rightElement}
          </div>
        )}
        {type === "password" && (
          <div className='flex items-center justify-center h-full '>
            <Button
              tabIndex={-1}
              type='button'
              variant='ghost'
              onClick={() => setShowPassword((prev) => !prev)}
              size={"icon"}
            >
              {showPassword ? (
                <EyeOffIcon className='text-gray-400' size={20} />
              ) : (
                <EyeIcon size={20} className='text-gray-400' />
              )}
            </Button>
          </div>
        )}
      </div>
    )
  }
)
Input.displayName = "Input"

export { Input }
