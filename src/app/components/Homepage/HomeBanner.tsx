import { Archivo } from "next/font/google"
import Link from "next/link"
import { Search } from "lucide-react"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"

const display = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
})

const categories = [
  { name: "Cars & vans", slug: "cars" },
  { name: "Phones & tablets", slug: "phones" },
  { name: "Furniture", slug: "furniture" },
  { name: "Bikes", slug: "bikes" },
  { name: "Free stuff", slug: "free" },
]



export default function HomeBanner() {
  return (
    <section className="bg-muted">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:py-16 lg:grid-cols-12 lg:gap-14 lg:py-24">
        <div className="lg:col-span-7">
          <h1
            className={`${display.className} text-balance text-[2.5rem] leading-[0.95] font-extrabold tracking-[-0.03em] sm:text-[3.5rem] lg:text-[4rem]`}
            style={{ fontVariationSettings: '"wdth" 115' }}
          >
            Good stuff, close to home.
          </h1>

          <p className="mt-5 max-w-[46ch] text-base text-muted-foreground sm:text-lg">
            Buy from people down the road, sell what you no longer need. Free to
            list, no selling fees.
          </p>

          <form
            action="/browse-listings"
            className="mt-8 flex flex-col gap-2 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                name="q"
                aria-label="Search listings"
                placeholder={'Try "iPhone", "sofa" or "bike"'}
                className="h-12 border-background bg-background pl-11 pr-4 sm:h-14"
              />
            </div>
            <Button
              type="submit"
              className="h-12 px-6 sm:h-14 sm:px-8"
            >
              Search
            </Button>
          </form>

          <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/browse-listings?category=${category.slug}`}
                className="shrink-0 rounded-full border border-background bg-background px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
              >
                {category.name}
              </Link>
            ))}
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              variant="outline"
              href="/register"
              className="h-11 w-full px-5 sm:h-10 sm:w-auto"
            >
              Start selling
            </Button>
            <Button
              variant="outline"
              href="/browse-listings"
              className="h-11 w-full px-5 sm:h-10 sm:w-auto"
            >
              Explore Listings <i className="fa-solid fa-arrow-right"></i>
            </Button>
            <p className="text-sm text-muted-foreground">
              1,284 listings live today, most within 5 km.
            </p>
          </div>
        </div>

        <div className=" p-5 shadow-xs lg:col-span-5">
          <iframe title="Bechedaw.com animation" src="https://lottie.host/embed/745799d6-4c07-47b3-be13-6875f9b1f450/4TqtQLEgLy.lottie"
            className="block w-full aspect-[4/3] shrink-0 rounded-lg border-0 bg-transparent p-0 pointer-events-none "></iframe>
        </div>
      </div>
    </section>
  )
}
