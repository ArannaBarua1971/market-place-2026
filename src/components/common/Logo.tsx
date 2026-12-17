import Link from "next/link"
import { cn } from "@/lib/utils"

type LogoProps = {
  className?: string
}

export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("flex shrink-0 items-center gap-2", className)}
      aria-label="Bechedaw.com home"
    >
      <iframe
        src="https://lottie.host/embed/b1ea766f-30fc-4c34-84bb-2acc04c2a3c9/MoVUkj3C5L.lottie"
        title="Bechedaw.com logo"
        aria-hidden="true"
        tabIndex={-1}
        loading="eager"
        className="size-8 shrink-0 rounded-lg border-0 bg-transparent p-0 pointer-events-none sm:size-9"
      />
      <span className="flex flex-col leading-tight">
        <span className="text-base font-semibold tracking-tight sm:text-lg">
          Bechedaw<span className="text-primary">.com</span>
        </span>
        <span className="hidden text-[11px] font-medium text-muted-foreground sm:block">
          Buy &amp; Sell
        </span>
      </span>
    </Link>
  )
}
