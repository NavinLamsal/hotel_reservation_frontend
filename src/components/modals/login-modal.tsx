import { useSignInContext } from "@/providers/signin-provider"
import { type FC } from "react"
import { Button } from "../ui/button"
import Modal from "../ui/modal"
import LoginForm from "../Forms/auth/login-form"

interface LoginModalProps {}

const LoginModal: FC<LoginModalProps> = () => {
  const { open, setOpen } = useSignInContext()
  return (
    <Modal title='Login' open={open} onOpenChange={() => setOpen(!open)}>
      <LoginForm />
    </Modal>
  )
}

export const LoginButton = () => {
  const { open, setOpen } = useSignInContext()
  return (
    <>
      <Button
        className='text-primary text-sm md:text-base bg-transparent px-2 md:px-3 py-2 rounded-lg border-2 border-primary hover:text-white hover:bg-primary transition-all duration-300 w-full'
        variant='default'
        onClick={() => setOpen(true)}
      >
        Login
      </Button>
      <LoginModal />
    </>
  )
}

export default LoginModal
