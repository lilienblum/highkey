import { Radio, RadioGroup as Group, RadioIndicator } from "@ui-sdk/react/radio"
import type { StyledProps } from "@/lib/utils"

export const RadioGroup = Group

export function RadioGroupItem({ children, ...props }: StyledProps<typeof Radio>) {
  return (
    <Radio data-slot="radio-group-item" {...props}>
      <span
        aria-hidden="true"
        className="mt-1 grid size-4 row-span-2 place-items-center rounded-full border border-input"
      >
        <RadioIndicator className="size-2 rounded-full bg-primary" />
      </span>
      {children}
    </Radio>
  )
}
