import { DateInput, DateInputProps } from "@mantine/dates"
import type { FC } from "react"
import { FormField, FormMessage } from "../form"

interface FieldDatePickerProps extends DateInputProps {
  name: string
  control: any
  label: string
}

const FieldDatePicker: FC<FieldDatePickerProps> = ({
  control,
  name,
  onChange,
  ...props
}) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <DateInput
          popoverProps={{
            withinPortal: false,
          }}
          error={
            <FormMessage
              className='
              leading-none
            '
            />
          }
          defaultValue={field.value}
          onChange={(value) => {
            field.onChange(value)
            onChange && onChange(value)
          }}
          classNames={{
            day: "text-slate-900 dark:text-slate-100",
            label:
              "text-sm mb-3 font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
            input:
              "flex text-gray-900 h-10 w-full rounded-md border border-slate-200 bg-white px-2 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-slate-950 focus-within:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300",
          }}
          {...props}
        />
      )}
    />
  )
}
export default FieldDatePicker
