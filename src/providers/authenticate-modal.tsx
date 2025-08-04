"use client"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

import { DialogDescription } from "@radix-ui/react-dialog"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Dispatch,
  JSX,
  SetStateAction,
  createContext,
  useContext,
  useState,
  type FC,
} from "react"

interface AuthenticationModalContextType {
  open: boolean
  setOpen: Dispatch<SetStateAction<boolean>>
}

const AuthenticationModalContext =
  createContext<AuthenticationModalContextType>({
    open: false,
    setOpen: () => {},
  })

interface AuthenticationModalProps {
  children: JSX.Element
}

const AuthenticationModal: FC<AuthenticationModalProps> = ({ children }) => {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  return (
    <AuthenticationModalContext.Provider
      value={{
        open,
        setOpen,
      }}
    >
      {children}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className='sm:max-w-[425px]'>
          <DialogHeader>
            <DialogTitle>Login</DialogTitle>
            <DialogDescription>You need to login to continue</DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <DialogClose>
              <Button variant='outline'>Cancel</Button>
            </DialogClose>
            
            <Button
              asChild
              onClick={() => {setOpen(false); router.push("/login")}}
              className='w-full'
              type='submit'
            >
              Login
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AuthenticationModalContext.Provider>
  )
}

export const useAuthenticationModal = () => {
  const context = useContext(AuthenticationModalContext)

  if (context === undefined) {
    throw new Error("useUpgradeModal must be used within a UpgradeProvider")
  }
  return context
}

export default AuthenticationModal
