import { SwitchProps } from "@radix-ui/react-switch"
import { type FC } from "react"
import { Control } from "react-hook-form"
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../form"
import { Switch } from "../switch"

interface FieldSwitchProps extends SwitchProps {
  label?: string
  name: string
  control: Control<any>
}

const FieldSwitch: FC<FieldSwitchProps> = ({ label, name, control }) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        return (
          <FormItem>
            <FormControl>
              <div className='flex items-center gap-2'>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
                <FormLabel>{label}</FormLabel>
              </div>
            </FormControl>
            <FormMessage
              className='
                leading-none
              '
            />
          </FormItem>
        )
      }}
    />
  )
}

export default FieldSwitch
