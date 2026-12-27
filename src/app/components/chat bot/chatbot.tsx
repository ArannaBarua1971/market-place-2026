
import Link from "next/link"
import { MessageCircleIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function ChatButton() {


  return (
    <Link
      href="/chatbot"
      aria-label="Open chatbot"
      className={cn(buttonVariants({ size: "icon" }), "fixed right-6 bottom-6 z-50 size-14 rounded-full shadow-lg")}
    >
      <MessageCircleIcon className="size-6" />
    </Link>
  )
}