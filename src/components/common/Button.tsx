import Link from "next/link"
import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"
import { Button as UiButton } from "@/components/ui/button"

type ButtonProps = ComponentProps<typeof UiButton> & {
  href?: string
}

export function Button({ href, children, className, ...props }: ButtonProps) {
  const classes = cn("min-h-9 md:min-h-0", className)

  if (href) {
    return (
      <UiButton asChild className={classes} {...props}>
        <Link href={href}>{children}</Link>
      </UiButton>
    )
  }

  return (
    <UiButton className={classes} {...props}>
      {children}
    </UiButton>
  )
}
