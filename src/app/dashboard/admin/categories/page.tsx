"use client"

import { useEffect, useMemo, useState, type FormEvent } from "react"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import type { ICategory } from "@/lib/type"
import CategoryApi from "@/lib/api/CategoryApi"
const fieldClasses =
  "w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"


export default function AdminCategoriesPage() {
  const [editing, setEditing] = useState<
    { mode: "create" } | { mode: "edit"; category: ICategory } | null
  >(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [categories, setCategories] = useState<ICategory[]>([])


  const allCategories = async () => {
    const res = await CategoryApi.getCategory()
    setCategories(res.data)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice(
      editing?.mode === "create" ? "Category created." : "Category updated.",
    )
    const formData = new FormData(event.currentTarget)
    const data = Object.fromEntries(formData.entries())
    const payload = {
      ...data,
      name: data.name as string,
      image: data.image as File,
      isActive: data.isActive == "on"
    }
    let res;
    if (editing?.mode == "create") {
      res = await CategoryApi.createCategory(payload)
    } else {
      res=await CategoryApi.editCategory(String(editing?.category._id),payload)        
    }
    if (res.ok) {
      allCategories()
    }
    setEditing(null)
  }

  useEffect(() => {
    allCategories()
  }, [])

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-lg font-semibold tracking-tight">
          Manage Categories
        </h1>
        <Button
          onClick={() => {
            setNotice(null)
            setEditing({ mode: "create" })
          }}
        >
          Create Category
        </Button>
      </div>

      {notice && (
        <p className="rounded-xl border bg-muted px-4 py-3 text-sm">
          {notice}
        </p>
      )}

      {editing && (
        <form
          key={editing.mode === "edit" ? editing.category._id?.toString() : "create"}
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 rounded-xl border bg-background p-4 sm:p-6"
        >
          <h2 className="text-sm font-semibold">
            {editing.mode === "create" ? "New Category" : "Edit Category"}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <Input
                id="name"
                name="name"
                required
                defaultValue={
                  editing.mode === "edit" ? editing.category.name : ""
                }
                placeholder="e.g. Cameras"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="image" className="text-sm font-medium">
                Image
              </label>
              <Input
                id="image"
                name="image"
                type="file"
                accept="image/*"
                defaultValue={undefined}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="description" className="text-sm font-medium">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={2}
              defaultValue={
                editing.mode === "edit" ? editing.category.description ?? "" : ""
              }
              placeholder="Short category description…"
              className={`${fieldClasses} min-h-16 resize-y`}
            />
          </div>

          <label
            htmlFor="isActive"
            className="flex w-fit items-center gap-2 text-sm font-medium"
          >
            <input
              id="isActive"
              name="isActive"
              type="checkbox"
              defaultChecked={editing.mode === "edit" ? editing.category.isActive : true}
              className="size-4"
            />
            Active
          </label>

          <div className="flex gap-2">
            <Button type="submit">Save</Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setEditing(null)}
            >
              Cancel
            </Button>
          </div>
        </form>
      )}

      <ul className="flex flex-col gap-3">
        {categories.map((category) => {
          return (
            <li key={category._id?.toString()} className="rounded-xl border bg-background p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 gap-3">
                  <img
                    src={category.image}
                    alt=""
                    className="size-12 shrink-0 rounded-lg border bg-muted object-cover"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-medium sm:text-base">
                        {category.name}
                      </p>
                      <span
                        className={
                          category.isActive
                            ? "rounded-full border bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground"
                            : "rounded-full border px-2 py-0.5 text-xs font-medium text-muted-foreground"
                        }
                      >
                        {category.isActive ? "active" : "inactive"}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {category.description ?? "No description"}
                    </p>
                    {/* <p className="mt-1 text-xs text-muted-foreground">
                      {count} {count === 1 ? "listing" : "listings"}
                    </p> */}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setNotice(null)
                      setEditing({ mode: "edit", category })
                    }}
                  >
                    Edit
                  </Button>
                  {/* {count > 0 ? (
                    <>
                      <Button variant="destructive" size="sm" disabled>
                        Delete
                      </Button>
                      <span className="text-xs text-muted-foreground">
                        {count} listings attached
                      </span>
                    </>
                  ) : (
                    <Button variant="destructive" size="sm">
                      Delete
                    </Button>
                  )} */}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
