import { Select, SelectProps } from "@mantine/core"
import { useState, type FC } from "react"
import { Control } from "react-hook-form"
import FieldContainer from "./field-container"

interface FieldComboboxProps extends SelectProps {
  label?: string
  name: string
  control: Control<any>
  placeholder?: string
  items: {
    label: string
    value: any
  }[]
  triggerClassName?: string
}

const FieldCombobox: FC<FieldComboboxProps> = ({
  label,
  name,
  control,
  placeholder,
  triggerClassName,
  items,
  withAsterisk,
  ...props
}) => {
  const [open, setOpen] = useState(false)
  return (
    <FieldContainer
      label={label}
      control={control}
      name={name}
      withAsterisk={withAsterisk}
      render={({ field }) => (
        <Select
          onChange={field.onChange}
          defaultValue={`${field.value}`}
          value={`${field.value}`}
          data={items}
          searchable
          comboboxProps={{
            withinPortal: false,
          }}
          {...props}
        />
      )}
    />
  )
}
export default FieldCombobox
