import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Local styled parts accept a CSS class and ordinary React children. */
export type StyledProps<T extends React.ElementType> = Omit<
  React.ComponentProps<T>,
  "className" | "children"
> & { className?: string; children?: React.ReactNode };
