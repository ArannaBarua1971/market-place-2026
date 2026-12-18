"use client"

import { Suspense, type ReactNode } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const links = [
  { name: "Overview", href: "/dashboard/user" },
  { name: "My Orders", href: "/dashboard/user/orders" },
  { name: "Reviews", href: "/dashboard/user/reviews" },
  { name: "Become Seller", href: "/dashboard/user/become-seller" },
  { name: "Profile Settings", href: "/dashboard/profile" },
]

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false
  if (href === "/dashboard") return pathname === href
  return pathname === href || pathname.startsWith(`${href}/`)
}

function Links({ pathname }: { pathname: string | null }) {
  return (
    <>
      {links.map((link) => {
        const active = isActive(pathname, link.href)
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {link.name}
          </Link>
        )
      })}
    </>
  )
}

function ActiveLinks() {
  const pathname = usePathname()
  return <Links pathname={pathname} />
}

export default function DashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 lg:flex-row lg:gap-8 lg:py-8">
      <aside className="lg:w-64 lg:shrink-0">
        <nav className="flex gap-1 overflow-x-auto rounded-xl border bg-background p-1 lg:sticky lg:top-20 lg:flex-col lg:overflow-x-visible">
          <Suspense fallback={<Links pathname={null} />}>
            <ActiveLinks />
          </Suspense>
        </nav>
      </aside>

      <main className="min-w-0 flex-1">{children}</main>
    </div>
  )
}
