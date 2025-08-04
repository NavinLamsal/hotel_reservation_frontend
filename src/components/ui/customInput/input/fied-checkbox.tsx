import { type FC } from "react"
import { Control } from "react-hook-form"
import { FormControl, FormField, FormItem, FormLabel } from "../../form"
import { InputProps } from "../Inputs"
import { Checkbox } from "../../checkbox"

interface FieldCheckBoxProps extends InputProps {
  label?: string
  name: string
  control: Control<any>
}

const FieldCheckBox: FC<FieldCheckBoxProps> = ({
  label,
  name,
  control,
  ...props
}) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        return (
          <FormItem className='flex items-center space-x-2 space-y-0'>
            <FormControl>
              <Checkbox
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </FormControl>
            <FormLabel>{label}</FormLabel>
          </FormItem>
        )
      }}
    />
  )
}
export default FieldCheckBox
