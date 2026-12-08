import { Textarea as Primitive } from "@ui-sdk/react/textarea"

export function Textarea({
  value,
  defaultValue,
  ...props
}: Omit<React.ComponentProps<"textarea">, "onSubmit">) {
  return (
    <Primitive
      data-slot="textarea"
      {...props}
      value={value === undefined ? undefined : String(value)}
      defaultValue={defaultValue === undefined ? undefined : String(defaultValue)}
    />
  )
}
