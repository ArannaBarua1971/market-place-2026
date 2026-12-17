import Link from "next/link"
import { Menu, Plus, Search } from "lucide-react"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { Logo } from "@/components/common/Logo"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const isAuthenticated = false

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

export default function Navbar() {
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

        {/* Guest actions */}
        {!isAuthenticated && (
          <div className="hidden items-center gap-2 xl:flex">
            <Button variant="ghost" href="/login">
              Login
            </Button>
            <Button href="/register">Register</Button>
          </div>
        )}

        {/* Mobile / tablet menu */}
        <div className="ml-auto flex items-center gap-2 md:ml-0 xl:hidden">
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

              {!isAuthenticated && (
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
