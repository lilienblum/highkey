import type { StyledProps } from "@/lib/utils"
import * as React from "react"
import { cn } from "@/lib/utils"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"
import * as Primitive from "@ui-sdk/react/dialog"

import { Button } from "@/components/ui/button"

function Dialog({ ...props }: React.ComponentProps<typeof Primitive.Dialog>) {
  return <Primitive.Dialog data-slot="dialog" {...props} />
}

function DialogTrigger({ ...props }: StyledProps<typeof Primitive.DialogTrigger>) {
  return <Primitive.DialogTrigger data-slot="dialog-trigger" {...props} />
}

function DialogClose({ ...props }: StyledProps<typeof Primitive.DialogClose>) {
  return <Primitive.DialogClose data-slot="dialog-close" {...props} />
}

function DialogOverlay({ className, ...props }: StyledProps<typeof Primitive.DialogBackdrop>) {
  return (
    <Primitive.DialogBackdrop
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-black/50 data-closed:animate-out data-closed:fade-out-0 data-open:animate-in data-open:fade-in-0",
        className,
      )}
      {...props}
    />
  )
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: StyledProps<typeof Primitive.DialogContent> & {
  showCloseButton?: boolean
}) {
  return (
    <>
      <DialogOverlay />
      <Primitive.DialogContent
        data-slot="dialog-content"
        className={cn(
          "fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-5 rounded-xl bg-background p-6 shadow-dialog duration-200 outline-none data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 sm:max-w-lg",
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <Primitive.DialogClose
            data-slot="dialog-close"
            className="absolute top-4 right-4 rounded-md text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none data-open:bg-accent data-open:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
          >
            <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} aria-hidden="true" />
            <span className="sr-only">Close</span>
          </Primitive.DialogClose>
        )}
      </Primitive.DialogContent>
    </>
  )
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2 text-center sm:text-left", className)}
      {...props}
    />
  )
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    >
      {children}
      {showCloseButton && (
        <Primitive.DialogClose render={<Button variant="outline" />}>Close</Primitive.DialogClose>
      )}
    </div>
  )
}

function DialogTitle({ className, ...props }: StyledProps<typeof Primitive.DialogTitle>) {
  return (
    <Primitive.DialogTitle
      data-slot="dialog-title"
      className={cn("text-lg leading-none font-semibold", className)}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ...props
}: StyledProps<typeof Primitive.DialogDescription>) {
  return (
    <Primitive.DialogDescription
      data-slot="dialog-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogTitle,
  DialogTrigger,
}
