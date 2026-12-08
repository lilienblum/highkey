import { Input as InputPrimitive } from "@ui-sdk/react/input"
import * as React from "react"
import { cn } from "@/lib/utils"

function Input({ className, value, defaultValue, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      value={value === undefined ? undefined : String(value)}
      defaultValue={defaultValue === undefined ? undefined : String(defaultValue)}
      data-slot="input"
      className={cn(
        "h-9 w-full min-w-0 rounded-md border border-input bg-surface-inset px-3 py-1 text-base text-foreground outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className,
      )}
      {...props}
    />
  )
}

export { Input }
