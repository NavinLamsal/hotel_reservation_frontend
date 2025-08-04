import { SelectProps } from "@radix-ui/react-select"
import { type FC } from "react"
import { Control } from "react-hook-form"
import { FormControl } from "../form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select"
import FieldContainer from "./field-container"

interface FieldSelectProps extends SelectProps {
  label?: string
  name: string
  control: Control<any>
  placeholder?: string
  withAsterisk?: boolean
  items: {
    label: string
    value: any
  }[]
  triggerClassName?: string
}

const FieldSelect: FC<FieldSelectProps> = ({
  label,
  name,
  control,
  withAsterisk,
  placeholder,
  triggerClassName,
  ...props
}) => {
  return (
    <FieldContainer
      label={label}
      withAsterisk={withAsterisk}
      control={control}
      name={name}
      render={({ field }) => (
        <Select onValueChange={field.onChange} defaultValue={`${field.value}`}>
          <FormControl>
            <SelectTrigger className={triggerClassName}>
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
          </FormControl>
          <SelectContent className='w-full'>
            {props.items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    />
  )
}
export default FieldSelect
