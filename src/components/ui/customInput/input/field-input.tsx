import { type FC } from "react"
import { Control } from "react-hook-form"

import FieldContainer from "./field-container"
import { Input, InputProps } from "../Inputs"

interface FieldInputProps extends InputProps {
  label?: string
  name: string
  withAsterisk?: boolean
  control: Control<any>
}

const FieldInput: FC<FieldInputProps> = ({
  label,
  name,
  control,
  withAsterisk,
  ...props
}) => {
  return (
    <FieldContainer
      label={label}
      control={control}
      name={name}
      withAsterisk={withAsterisk}
      render={({ field }) => <Input {...props} {...field} />}
    />
  )
}
export default FieldInput
