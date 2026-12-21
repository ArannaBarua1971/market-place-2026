"use client"

import { Suspense, type ReactNode } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { authClient } from "@/lib/auth-client"
import BecomeSellerPage from "@/app/dashboard/user/become-seller/page"

type SessionUser = {
  role?: string;
  sellerStatus?: string;
  businessName?: string;
  businessDescription?: string;
  nid?: string;
}

const menuItems: {
  user: {
    name: string;
    href: string;
  }[];
  admin: {
    name: string;
    href: string;
  }[];
  seller: {
    name: string;
    href: string;
  }[];
} = {
  user: [
    { name: "Overview", href: "/dashboard/user" },
    { name: "My Orders", href: "/dashboard/user/orders" },
    { name: "Reviews", href: "/dashboard/user/reviews" },
    { name: "Become Seller", href: "/dashboard/user/become-seller" },
    { name: "Profile Settings", href: "/dashboard/profile" },
  ],
  seller: [
    { name: "Overview", href: "/dashboard/seller" },
    { name: "My Listings", href: "/dashboard/seller/listings" },
    { name: "Purchases", href: "/dashboard/seller/purchases" },
    { name: "Sales", href: "/dashboard/seller/sales" },
    { name: "Profile Settings", href: "/dashboard/profile" },
  ],
  admin: [
    { name: "Overview", href: "/dashboard/admin" },
    { name: "Users", href: "/dashboard/admin/users" },
    { name: "Sellers", href: "/dashboard/admin/sellers" },
    { name: "Listings", href: "/dashboard/admin/listings" },
    { name: "Categories", href: "/dashboard/admin/categories" },
    { name: "Orders", href: "/dashboard/admin/orders" },
    { name: "Transactions", href: "/dashboard/admin/transactions" },
    { name: "Reviews", href: "/dashboard/admin/reviews" },
    { name: "Profile Settings", href: "/dashboard/profile" },
  ]
}

function Links({ pathname, links }: { pathname: string | null, links: { name: string, href: string }[] }) {
  return (
    <>
      {links.map((link) => {
        const active = pathname === link.href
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


export default function DashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  const { data: session } = authClient.useSession()
  const user = session?.user as SessionUser | undefined
  const role = user?.role ?? "user"
  const links = menuItems[role as keyof typeof menuItems] ?? menuItems.user

  // A seller whose application info is incomplete sees nothing but the
  // become-seller form until business name, description and NID are given.
  const needsApplicationInfo =
    user?.sellerStatus === "pending" &&
    (!user.businessName?.trim() ||
      !user.businessDescription?.trim() ||
      !user.nid?.trim())

  if (needsApplicationInfo) {
    return (
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 lg:py-8">
        <main className="min-w-0 flex-1">
          <BecomeSellerPage heading="Complete the info to do application as a seller" />
        </main>
      </div>
    )
  } else if (user?.sellerStatus === "pending") {
    return <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 lg:py-8">
      <main className="min-w-0 flex-1">
        wait for the admin approval
      </main>
    </div>
  }



  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 lg:flex-row lg:gap-8 lg:py-8">
      <aside className="lg:w-64 lg:shrink-0">
        <nav className="flex gap-1 overflow-x-auto rounded-xl border bg-background p-1 lg:sticky lg:top-20 lg:flex-col lg:overflow-x-visible">
          <Links pathname={null} links={links} />
        </nav>
      </aside>

      <main className="min-w-0 flex-1">{children}</main>
    </div>
  )
}
