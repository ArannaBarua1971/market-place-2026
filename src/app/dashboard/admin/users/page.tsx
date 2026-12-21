"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { allUser, banSpecificUser, promoteSpecificUser } from "@/lib/api/UserApi"
import { IUser } from "@/lib/type"
import { ObjectId } from "mongodb"
import { useRouter } from "next/navigation"



function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase()
}


export default function AdminUsersPage() {
  const router=useRouter()
  const [query, setQuery] = useState("")
  const [userData,setUserData]=useState<IUser[]>([])
  const [notice,setNotice]=useState("")
  const getAllUser=async()=>{
    const res=await allUser(query);
    setUserData(res.data ?? [])
  }
  const banUser=async(id:ObjectId | undefined, isBanned:boolean)=>{
    setNotice("")
    const res=await banSpecificUser(id, isBanned)
    if(!res.ok){
      setNotice(res.message ?? "Could not update this user.")
      return
    }
    await getAllUser()
    router.refresh()
  }
  const promoteUser=async(id:ObjectId | undefined)=>{
    setNotice("")
    const res=await promoteSpecificUser(id)
    if(!res.ok){
      setNotice(res.message ?? "Could not promote this user.")
      return
    }
    await getAllUser()
    router.refresh()
  }

  useEffect(()=>{
    getAllUser();
  },[query])

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-lg font-semibold tracking-tight">Manage Users</h1>

      {notice && (
        <p
          role="alert"
          className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
        >
          {notice}
        </p>
      )}

      <div className="sm:max-w-xs">
        <Input
          type="search"
          placeholder="Search by name or email…"
          aria-label="Search users"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      {userData.length === 0 ? (
        <p className="rounded-xl border bg-background p-4 text-sm text-muted-foreground">
          No users match your search.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {userData.map((user:IUser) => {
            const id = user._id?.toString() ?? ""

            return (
              <li
                key={id}
                className="rounded-xl border bg-background p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold uppercase">
                      {initials(user.name)}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-medium sm:text-base">
                          {user.name}
                        </p>
                        {user.isBanned && (
                          <span className="rounded-full border border-destructive/30 px-2 py-0.5 text-xs font-medium text-destructive">
                            banned
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button
                      href={`/dashboard/admin/users/${id}`}
                      variant="outline"
                      size="sm"
                    >
                      View Details
                    </Button>
                    <Button variant="outline" size="sm" onClick={()=> banUser(user?._id, !user.isBanned)}>
                      {user.isBanned ? "Unban" : "Ban"}
                    </Button>
                    {!user.isBanned && user.role === "user" && (
                      <Button size="sm" onClick={()=> promoteUser(user?._id)}>
                        Promote to Seller
                      </Button>
                    )}
                  </div>
                </div>

              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
