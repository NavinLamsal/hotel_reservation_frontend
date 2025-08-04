import { E164Number } from "libphonenumber-js/core"
import { type FC } from "react"
import { Control } from "react-hook-form"
import PhoneInput from "react-phone-number-input"
import "react-phone-number-input/style.css"
import { InputProps } from "../Inputs"
import FieldContainer from "./field-container"

interface FieldPhoneProps extends InputProps {
  label?: string
  name: string
  withAsterisk?: boolean
  control: Control<any>
}

const FieldPhone: FC<FieldPhoneProps> = ({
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
      render={({ field }) => (
        <PhoneInput
          {...props}
          value={field.value as E164Number}
          defaultCountry='NP'
          international
          className='input-phone'
          withCountryCallingCode
          onChange={(value) => {
            field.onChange(value)
          }}
        />
      )}
    />
  )
}
export default FieldPhone
