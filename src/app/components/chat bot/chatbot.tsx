"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { MessageCircleIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function ChatButton() {
  // Hide the button on the chat page itself
  if (usePathname() === "/chatbot") return null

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