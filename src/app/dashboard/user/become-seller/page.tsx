"use client"

import { useEffect, useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { ObjectId } from "mongodb"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { StatusBadge } from "@/components/common/StatusBadge"
import { authClient } from "@/lib/auth-client"
import { sendSellerInfo } from "@/lib/api/UserApi"
import type { ISellerApplication } from "@/lib/type"

const asId = (value: string) => value as unknown as ObjectId

const fieldClasses =
  "w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"

export default function BecomeSellerPage({
  heading = "Become a Seller",
}: {
  heading?: string
}) {
  const router = useRouter()
  const { data: session } = authClient.useSession()
  const [application, setApplication] = useState<ISellerApplication | null>(
    null,
  )
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)

  useEffect(() => {
    if (application?.status === "approved") {
      router.replace("/dashboard/seller")
    }
  }, [application, router])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")

    const userId = (session?.user as { id?: string } | undefined)?.id
    if (!userId) {
      setError("You need to be logged in to apply.")
      return
    }

    const data = new FormData(event.currentTarget)
    const businessName = String(data.get("businessName") ?? "").trim()
    const businessDescription = String(data.get("businessDescription") ?? "").trim()
    const nidOrDocument = String(data.get("nidOrDocument") ?? "").trim()

    setPending(true)
    const res = await sendSellerInfo({
      userId,
      businessName,
      businessDescription,
      nidOrDocument,
    })
    setPending(false)

    if (!res.ok) {
      setError(res.message ?? "We couldn't submit your application. Try again.")
      return
    }

    // Deliberately no session refetch here: refreshing it would re-open the
    // layout gate and unmount this page before the message below is seen.
    setApplication({
      userId: asId(userId),
      businessName,
      businessDescription,
      nidOrDocument,
      status: "pending",
      createdAt: new Date(),
    })
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-lg font-semibold tracking-tight">{heading}</h1>

      {application ? (
        <ApplicationStatus application={application} />
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 rounded-xl border bg-background p-4 sm:p-6"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="businessName" className="text-sm font-medium">
              Business name
            </label>
            <Input
              id="businessName"
              name="businessName"
              required
              placeholder="e.g. Rahman Electronics"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="businessDescription"
              className="text-sm font-medium"
            >
              Business description
            </label>
            <textarea
              id="businessDescription"
              name="businessDescription"
              required
              rows={5}
              placeholder="What do you sell and where do you operate?"
              className={`${fieldClasses} min-h-24 resize-y`}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="nidOrDocument" className="text-sm font-medium">
              NID or document
            </label>
            <Input
              id="nidOrDocument"
              name="nidOrDocument"
              required
              placeholder="e.g. NID 1990123456789"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
            >
              {error}
            </p>
          )}

          <div>
            <Button type="submit" disabled={pending}>
              {pending ? "Submitting…" : "Submit Application"}
            </Button>
          </div>
        </form>
      )}
    </div>
  )
}

function ApplicationStatus({
  application,
}: {
  application: ISellerApplication
}) {
  const submitted = application.createdAt.toLocaleDateString("en-US", {
    timeZone: "UTC",
  })

  const note =
    application.status === "pending"
      ? "Your application has been submitted. Please wait for admin approval."
      : application.status === "approved"
        ? "Your application has been approved. Redirecting to your seller dashboard…"
        : "Your application was not approved."

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-sm font-semibold">Application status</h2>
      <div className="rounded-xl border bg-background p-4 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-base font-medium">{application.businessName}</p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Submitted {submitted}
            </p>
          </div>
          <StatusBadge status={application.status} />
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {application.businessDescription}
        </p>

        <p
          className={
            application.status === "pending"
              ? "mt-4 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2.5 text-sm font-medium text-amber-700 dark:text-amber-400"
              : "mt-3 border-t pt-3 text-sm"
          }
        >
          {note}
        </p>

        {application.status === "approved" && (
          <Link
            href="/dashboard/seller"
            className="mt-2 inline-flex w-fit text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Continue to seller dashboard
          </Link>
        )}
      </div>
    </section>
  )
}
