"use client"
import { Button } from "@/components/ui/button"
import { Form } from "@/components/ui/form"
// import FieldInput from "@/components/ui/input/field-input"
// import FieldPhone from "@/components/ui/input/field-phone"
import { useSignUpContext } from "@/providers/signup-provider"
// import axiosInstance from "@/utils/axios"
// import { populateLaravelError } from "@/utils/populate-errors"
import { zodResolver } from "@hookform/resolvers/zod"
import { AxiosError } from "axios"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, type FC } from "react"
import { useForm } from "react-hook-form"
import { useLocalStorage } from "usehooks-ts"
import { SignUpInput, signUpSchema } from "./schema/signup-schema"
import FieldInput from "@/components/ui/customInput/input/field-input"
import FieldPhone from "@/components/ui/customInput/input/field-phone"
import api from "@/utils/api"

const countriesOnTop = ["NP", "US", "AU", "IN"]

interface SignUpFormProps {}

const SignUpForm: FC<SignUpFormProps> = ({}) => {
  const { open, setOpen } = useSignUpContext()
  const [isProfileCompleted, setIsProfileCompleted] = useLocalStorage(
    "isProfileCompleted",
    false
  )
  const [loading, setLoading] = useState(false)
  const [currentEmail, setCurrentEmail] = useLocalStorage("currentEmail", "")
  const router = useRouter()
  const form = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      fullname: "",
      email: "",
      password: "",
      cpassword: "",
      phone_number: "",
    },
  })

  console.log(form.formState.errors)

  const onSubmit = async (data: SignUpInput) => {
    setLoading(true)
    const payload = {
      ...data,
    }
    try {
      const response = await api.post("api/auth/register", payload)
      console.log(response)
      if (response.status === 200) {
        const result = response.data
        setCurrentEmail(data.email)
        router.push("/verify")
        setOpen(false)

        // toast({
        //   title: "Registration successful",
        //   description: "New User Registered Successfully! Please Verify Email",
        //   variant: "success",
        // })
      } else {
        const errorData = response.data
        console.error(errorData)
        // toast({
        //   title: "Registration failed",
        //   description:
        //     errorData.message || "An error occurred during registration.",
        //   variant: "destructive",
        // })
      }
    } catch (error) {
      let e = error as AxiosError
      if (e.response?.data) {
        let errors = e.response.data as any
        // populateLaravelError(errors, form)
      }
      console.error("An error occurred during registration:", error)
      // toast({
      //   title: "Registration failed",
      //   description: "An error occurred while registering.",
      //   variant: "destructive",
      // })
    }
    setLoading(false)
  }
  return (
    <div>
      <div className='w-full mt-6 mr-0 mb-0 md:mb-4 ml-0 relative'>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className=''>
            <div className='grid grid-cols-1 gap-3'>
              <FieldInput
                withAsterisk
                name='fullname'
                label='Full Name'
                placeholder='Enter Your Name'
                control={form.control}
              />
              {/* Email */}
              <FieldInput
                type='email'
                withAsterisk
                label='Email'
                name='email'
                control={form.control}
              />
              {/* <Group className='flex '>
                <Select
                  data={countries
                    .sort((a, b) =>
                      countriesOnTop.includes(a.countryCode)
                        ? -1
                        : countriesOnTop.includes(b.countryCode)
                        ? 1
                        : 0
                    )
                    .map((country) => ({
                      value: `+${country.countryCallingCode}-${country.countryCode}`,
                      label: `${country.flag} (${country.countryCallingCode})`,
                    }))}
                  classNames={{
                    input: "!w-[9.5rem]",
                  }}
                  allowDeselect
                  comboboxProps={{ withinPortal: false }}
                  searchable
                  label='Country'
                  name='dial_code'
                  withAsterisk
                  control={form.control}
                />
                <TextInput
                  className='flex-1'
                  label='Phone Number'
                  name='phone_number'
                  withAsterisk
                  control={form.control}
                />
              </Group> */}
              <FieldPhone
                label='Phone Number'
                name='phone_number'
                withAsterisk
                control={form.control}
              />
              {/* Password */}
              <FieldInput
                type='password'
                label='Password'
                name='password'
                withAsterisk
                control={form.control}
              />
              {/* Confirm Password */}
              <FieldInput
                type='password'
                withAsterisk
                label='Confirm Password'
                name='cpassword'
                control={form.control}
              />

              <div className='flex w-full gap-4 justify-between items-center'>
                <Link
                  onClick={() => {
                    setOpen(false)
                  }}
                  href='/login'
                  className='order-2 lg:order-1'
                >
                  <span className='text-center text-primary mt-2 text-sm'>
                    Already have an account? Login!!
                  </span>
                </Link>
                <Button
                  // loading={loading}
                  type='submit'
                  className='order-1 lg:order-2'
                >
                  Submit
                </Button>
              </div>
            </div>
          </form>
        </Form>
      </div>
    </div>
  )
}
export default SignUpForm
