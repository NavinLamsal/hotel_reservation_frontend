import type { FC } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog"

interface ModalProps {
  children: React.ReactNode
  title: string
  open: boolean
  onOpenChange: () => void
}

const Modal: FC<ModalProps> = ({ children, title, open, onOpenChange }) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-[425px]'>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  )
}
export default Modal
