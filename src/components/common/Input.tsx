import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"
import { Input as UiInput } from "@/components/ui/input"

type InputProps = ComponentProps<typeof UiInput>

export function Input({ className, ...props }: InputProps) {
  return <UiInput className={cn("min-h-9 md:min-h-0", className)} {...props} />
}
