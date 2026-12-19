"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Menu, Plus, Search } from "lucide-react"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { Logo } from "@/components/common/Logo"
import { authClient } from "@/lib/auth-client"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const extraItems:{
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
}= {
  user: [
    { name: "Dashboard", href: "/dashboard/user" },
    { name: "My Orders", href: "/dashboard/user/orders" },
    { name: "Profile Settings", href: "/dashboard/profile" },
  ],
  admin: [
    { name: "Dashboard", href: "/dashboard/admin" },
    { name: "Profile Settings", href: "/dashboard/profile" },
  ],
  seller: [
    { name: "Dashboard", href: "/dashboard/seller" },
    { name: "My Orders", href: "/dashboard/seller/purchases" },
    { name: "Profile Settings", href: "/dashboard/profile" },
  ]
}

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Browse Listings", href: "/browse-listings" },
  { name: "Categories", href: "/categories" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
]

function SearchBar({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="relative w-full max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          name="q"
          aria-label="Search listings"
          placeholder="Search cars, phones, furniture..."
          className="h-9 pl-9 sm:h-10"
        />
      </div>
    </div>
  )
}

function UserMenu({ menuItems }: { menuItems: { name: string; href: string }[] }) {
  const router = useRouter()
  const { data: session } = authClient.useSession()
  const user = session?.user

  if (!user) return null

  async function onLogout() {
    await authClient.signOut()
    router.push("/")
    router.refresh()
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="gap-2 px-2">
          {user.image ? (
            <img
              src={user.image}
              alt=""
              className="size-7 shrink-0 rounded-full object-cover"
            />
          ) : (
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold uppercase">
              {user.name?.charAt(0) || "U"}
            </span>
          )}
          <span className="max-w-[6rem] truncate sm:max-w-[10rem]">
            {user.name}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-44">
        {menuItems.map((item) => (
          <DropdownMenuItem key={item.name} asChild>
            <Link href={item.href}>{item.name}</Link>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onSelect={onLogout}>
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default function Navbar() {
  const { data: session, isPending } = authClient.useSession()
  const role = (session?.user as { role?: string } | undefined)?.role ?? "user"
  const menuItems =
    extraItems[role as keyof typeof extraItems] ?? extraItems.user

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="mx-auto  h-14 max-w-7xl items-center gap-3 px-4 sm:h-16 sm:gap-5 flex justify-between">
        <Logo />



        {/* Primary navigation — shown once there is enough room */}
        <nav className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-2 xl:flex">
          {!isPending && (session ? (
            <UserMenu menuItems={menuItems} />
          ) : (
            <>
              <Button variant="ghost" href="/login">
                Login
              </Button>
              <Button href="/register">Register</Button>
            </>
          ))}
        </div>

        {/* Mobile / tablet menu */}
        <div className="ml-auto flex items-center gap-2 md:ml-0 xl:hidden">
          {session && <UserMenu menuItems={menuItems} />}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full! sm:max-w-sm"
              showCloseButton
            >
              <SheetHeader>
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <Logo />
              </SheetHeader>

              <SearchBar className="px-4" />

              <nav className="flex flex-col gap-1 px-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>

              {!session && (
                <div className="mt-auto flex flex-col gap-2 px-4 pb-4">
                  <Button variant="ghost" href="/login" className="w-full">
                    Login
                  </Button>
                  <Button href="/register" className="w-full">
                    Register
                  </Button>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
