import type { ObjectId } from "mongodb"
import type { ICategory } from "@/lib/type"

const asId = (value: string) => value as unknown as ObjectId

// Same categories as the categoryOptions used by the listing forms.
// cat-watches has no listings yet, so it can be deleted.

export const categories: ICategory[] = [
  {
    _id: asId("cat-phones"),
    name: "Phones",
    description: "Smartphones and feature phones",
    image: "https://picsum.photos/seed/cat-phones/640/480",
    isActive: true,
    createdAt: new Date("2026-07-01"),
    updatedAt: new Date("2026-07-01"),
  },
  {
    _id: asId("cat-laptops"),
    name: "Laptops",
    description: "Laptops, ultrabooks and notebooks",
    image: "https://picsum.photos/seed/cat-laptops/640/480",
    isActive: true,
    createdAt: new Date("2026-07-01"),
    updatedAt: new Date("2026-07-01"),
  },
  {
    _id: asId("cat-cars"),
    name: "Cars",
    description: "Sedans, SUVs and commercial vehicles",
    image: "https://picsum.photos/seed/cat-cars/640/480",
    isActive: true,
    createdAt: new Date("2026-07-01"),
    updatedAt: new Date("2026-07-01"),
  },
  {
    _id: asId("cat-furniture"),
    name: "Furniture",
    description: "Home and office furniture",
    image: "https://picsum.photos/seed/cat-furniture/640/480",
    isActive: true,
    createdAt: new Date("2026-07-01"),
    updatedAt: new Date("2026-07-01"),
  },
  {
    _id: asId("cat-bikes"),
    name: "Bikes",
    description: "Bicycles and motorbikes",
    image: "https://picsum.photos/seed/cat-bikes/640/480",
    isActive: true,
    createdAt: new Date("2026-07-01"),
    updatedAt: new Date("2026-07-01"),
  },
  {
    _id: asId("cat-audio"),
    name: "Audio",
    description: "Headphones, speakers and audio gear",
    image: "https://picsum.photos/seed/cat-audio/640/480",
    isActive: true,
    createdAt: new Date("2026-07-01"),
    updatedAt: new Date("2026-07-01"),
  },
  {
    _id: asId("cat-tv"),
    name: "TVs",
    description: "Televisions and projectors",
    image: "https://picsum.photos/seed/cat-tv/640/480",
    isActive: false,
    createdAt: new Date("2026-07-01"),
    updatedAt: new Date("2026-12-09"),
  },
  {
    _id: asId("cat-watches"),
    name: "Watches",
    description: "Wrist watches and smartwatches",
    image: "https://picsum.photos/seed/cat-watches/640/480",
    isActive: true,
    createdAt: new Date("2026-11-05"),
    updatedAt: new Date("2026-11-05"),
  },
]
