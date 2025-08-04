import { Autocomplete, AutocompleteProps } from "@mantine/core"
import { type FC } from "react"
import { Control } from "react-hook-form"
import FieldContainer from "./field-container"

interface FieldAutoCompleteProps extends AutocompleteProps {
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

const FieldAutoComplete: FC<FieldAutoCompleteProps> = ({
  label,
  name,
  control,
  placeholder,
  triggerClassName,
  items,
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
        <Autocomplete
          onChange={field.onChange}
          defaultValue={`${field.value}`}
          value={`${field.value}`}
          data={items}
          comboboxProps={{
            withinPortal: false,
          }}
          {...props}
        />
      )}
    />
  )
}
export default FieldAutoComplete
