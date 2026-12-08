import { Checkbox as Primitive, CheckboxIndicator } from "@ui-sdk/react/checkbox"
import { HugeiconsIcon } from "@hugeicons/react"
import { Tick02Icon } from "@hugeicons/core-free-icons"
import type { StyledProps } from "@/lib/utils"

export function Checkbox(props: StyledProps<typeof Primitive>) {
  return (
    <Primitive
      data-slot="checkbox"
      className="grid size-4 place-items-center rounded-sm border border-input data-checked:bg-primary data-checked:text-primary-foreground"
      {...props}
    >
      <CheckboxIndicator>
        <HugeiconsIcon icon={Tick02Icon} className="size-3" aria-hidden="true" />
      </CheckboxIndicator>
    </Primitive>
  )
}
