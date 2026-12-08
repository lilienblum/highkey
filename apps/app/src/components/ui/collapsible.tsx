import type { StyledProps } from "@/lib/utils"
import * as Primitive from "@ui-sdk/react/collapsible"

function Collapsible({ ...props }: StyledProps<typeof Primitive.Collapsible>) {
  return <Primitive.Collapsible data-slot="collapsible" {...props} />
}

function CollapsibleTrigger({ ...props }: StyledProps<typeof Primitive.CollapsibleTrigger>) {
  return <Primitive.CollapsibleTrigger data-slot="collapsible-trigger" {...props} />
}

function CollapsibleContent({ ...props }: StyledProps<typeof Primitive.CollapsiblePanel>) {
  return <Primitive.CollapsiblePanel data-slot="collapsible-content" {...props} />
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
