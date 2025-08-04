"use client"

import { Button } from "@/components/ui/button"
import { Form } from "@/components/ui/form"

import { useSignInContext } from "@/providers/signin-provider"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { signIn } from "next-auth/react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { LoginInput, loginSchema } from "./schema/login-schema"
import FieldInput from "@/components/ui/customInput/input/field-input"


const LoginForm = () => {
  const queryClient = useQueryClient()
  const { open, setOpen, redirect } = useSignInContext()
  const router = useRouter()
  const loginMutation = useMutation({
    mutationFn: (data: LoginInput) =>
      signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      }),
    onSuccess: (res: any) => {
      console.log(res)
      if (res.error) {
        console.log("Error: ", res.error)
        form.setError("email", {
          message: res.error,
          type: "manual",
        })
      } else {
        // toast({
        //   title: "Login successful",
        //   description: "You have successfully logged in.",
        //   variant: "success",
        // })
        queryClient.refetchQueries({
          queryKey: ["user"],
        })
        redirect && router.push("/dashboard")
      }
      // if (res.status === 200) {
      //   const { token } = res.data.data

      //   toast({
      //     title: "Login successful",
      //     description: "You have successfully logged in.",
      //     variant: "success",
      //   })
      //   queryClient.refetchQueries({
      //     queryKey: ["user"],
      //   })
      //   redirect && router.push("/dashboard")
      // }
    },
    onError: (error: any) => {
      console.log("Auth Error: ", error)
      if (error.error) {
        console.log("Error: ", error.error)
        form.setError("email", {
          message: error.error,
          type: "manual",
        })
      }
      // if (error.response?.data) {
      //   if ((error.response.data as any).message) {
      //     console.log("Error: ", error.response.data)
      //     form.setError("email", {
      //       message: (error.response.data as any).message,
      //       type: "manual",
      //     })
      //   }
      // }
    },
  })
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const onSubmit = async (data: LoginInput) => {
    loginMutation.mutate(data)
  }

  return (
    <div className='bg-white'>
      <div className='grid gap-4'>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className=''>
            <div className=''>
              <div className='grid grid-cols-1 gap-y-5'>
                {/* Email */}
                <FieldInput
                  type='email'
                  label='Email'
                  withAsterisk
                  name='email'
                  control={form.control}
                />
                {/* Password */}
                <div>
                  <FieldInput
                    type='password'
                    withAsterisk
                    label='Password'
                    name='password'
                    control={form.control}
                  />
                  <Link
                    onClick={() => {
                      setOpen(false)
                    }}
                    href='/forgot-password'
                    className='text-sm text-right ml-auto inline-block text-primary underline  '
                  >
                    Forgot Password?
                  </Link>
                </div>

                <Button
                  type='submit'
                  variant='secondary'
                  // loading={loginMutation.isPending}
                  // className=' bg-secondary lg:absolute lg:right-0 w-full'
                >
                  Log In
                </Button>
              </div>{" "}
            </div>
          </form>
        </Form>
        <Link
          onClick={() => {
            setOpen(false)
          }}
          href='/signup'
        >
          <span className='text-center flex items-center justify-center text-sm'>
            Don&apos;t have an account?{" "}
            <span className='text-secondary ml-2'>Register</span>
          </span>
        </Link>
      </div>
    </div>
  )
}

export default LoginForm
