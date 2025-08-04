// import SignUpForm from "@/forms/signup/signup-form"
import { useSignUpContext } from "@/providers/signup-provider"
import { type FC } from "react"
import { Button } from "../ui/button"
import Modal from "../ui/modal"
import SignUpForm from "../Forms/auth/signupForm"

interface SignUpModalProps {}

const SignUpModal: FC<SignUpModalProps> = () => {
  const { open, setOpen } = useSignUpContext()
  return (
    <Modal title='SignUp' open={open} onOpenChange={() => setOpen(!open)}>
      <SignUpForm />
    </Modal>
  )
}

export const SignUpButton = () => {
  const { open, setOpen } = useSignUpContext()

  return (
    <>
      <Button
        variant='secondary'
        onClick={() => {
          console.log("Clicked")
          setOpen(true)
          console.log(open)
        }}
      >
        Sign Up
      </Button>
      <SignUpModal />
    </>
  )
}

export default SignUpModal
