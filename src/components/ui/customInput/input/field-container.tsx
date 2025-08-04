import { JSX, type FC } from "react"
import { Control, ControllerRenderProps } from "react-hook-form"
import {  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage, } from "../../form"


export interface FieldContainerProps {
  withAsterisk?: boolean
  label?: string
  name: string
  control: Control<any>
  render: ({ field }: { field: ControllerRenderProps<any, any> }) => JSX.Element
}

const FieldContainer: FC<FieldContainerProps> = ({
  label,
  name,
  control,
  withAsterisk,
  render,
}) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        return (
          <FormItem>
            <FormLabel>
              {label}
              {withAsterisk && (
                <span className='text-red-500 inline-block ml-1'>*</span>
              )}
            </FormLabel>

            <FormControl>{render({ field })}</FormControl>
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
export default FieldContainer
