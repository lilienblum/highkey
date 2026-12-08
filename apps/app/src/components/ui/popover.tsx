import type { StyledProps } from "@/lib/utils"
import * as React from "react"
import * as Primitive from "@ui-sdk/react/popover"
import { cn } from "@/lib/utils"

function Popover({ ...props }: React.ComponentProps<typeof Primitive.Popover>) {
  return <Primitive.Popover data-slot="popover" {...props} />
}

function PopoverTrigger({ ...props }: StyledProps<typeof Primitive.PopoverTrigger>) {
  return <Primitive.PopoverTrigger data-slot="popover-trigger" {...props} />
}

function PopoverContent({
  className,
  align = "center",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  anchor,
  ...props
}: StyledProps<typeof Primitive.PopoverContent>) {
  return (
    <Primitive.PopoverContent
      side={side}
      sideOffset={sideOffset}
      align={align}
      alignOffset={alignOffset}
      anchor={anchor}
      data-slot="popover-content"
      className={cn(
        "z-50 flex w-72 origin-(--transform-origin) flex-col gap-4 rounded-md bg-popover p-4 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
        className,
      )}
      {...props}
    />
  )
}

function PopoverHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="popover-header"
      className={cn("flex flex-col gap-1 text-sm", className)}
      {...props}
    />
  )
}

function PopoverTitle({ className, ...props }: StyledProps<typeof Primitive.PopoverTitle>) {
  return (
    <Primitive.PopoverTitle
      data-slot="popover-title"
      className={cn("font-medium", className)}
      {...props}
    />
  )
}

function PopoverDescription({
  className,
  ...props
}: StyledProps<typeof Primitive.PopoverDescription>) {
  return (
    <Primitive.PopoverDescription
      data-slot="popover-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  )
}

export { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger }
