"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { authClient } from "@/lib/auth-client"
import { createOrder } from "@/lib/api/OrderApi"
import type { IListing } from "@/lib/type"

type PlaceOrderSectionProps = {
  listing: IListing
}

export default function PlaceOrderSection({ listing }: PlaceOrderSectionProps) {
  const { data: session, isPending } = authClient.useSession()
  const buyerId = session?.user.id

  const [open, setOpen] = useState(false)
  const [shippingAddress, setShippingAddress] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(
    null,
  )

  const closePopup = () => {
    setOpen(false)
    setShippingAddress("")
    setNotice(null)
  }

  // Called by the popup's Place Order button — sends the order to the API.
  const handlePlaceOrder = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!buyerId || submitting) return

    setSubmitting(true)
    setNotice(null)
    const res = await createOrder({
      buyerId,
      sellerId: listing.sellerId,
      listingId: String(listing._id),
      amount: listing.price,
      shippingAddress: shippingAddress.trim(),
    })
    setSubmitting(false)

    if (!res.ok) {
      setNotice({ ok: false, text: res.message ?? "something went wrong" })
      return
    }
    setNotice({ ok: true, text: "Order placed successfully." })
  }

  return (
    <div className="w-full shrink-0 rounded-xl border bg-background p-4 lg:w-80">
      <h2 className="text-base font-semibold">Place order</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Total ৳{listing.price.toLocaleString("en-US")}
      </p>

      <div className="mt-3">
        {isPending ? null : buyerId ? (
          <Button className="w-full" onClick={() => setOpen(true)}>
            Place Order
          </Button>
        ) : (
          <p className="text-sm text-muted-foreground">
            <Link
              href="/login"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Sign in
            </Link>{" "}
            to place an order.
          </p>
        )}
      </div>

      {/* Popup — fill in the shipping address, then place the order */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Place order"
        >
          <div className="w-full max-w-md rounded-xl border bg-background p-5 shadow-lg">
            <h3 className="text-base font-semibold">Place order</h3>
            <p className="mt-0.5 truncate text-sm text-muted-foreground">
              {listing.title} · ৳{listing.price.toLocaleString("en-US")}
            </p>

            {notice?.ok ? (
              <div className="mt-4">
                <p className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-sm text-emerald-600 dark:text-emerald-400">
                  {notice.text}
                </p>
                <div className="mt-4 flex justify-end">
                  <Button onClick={closePopup}>Done</Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handlePlaceOrder}
                className="mt-4 flex flex-col gap-3"
              >
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="shippingAddress"
                    className="text-sm font-medium"
                  >
                    Shipping address
                  </label>
                  <Input
                    id="shippingAddress"
                    placeholder="House, road, city…"
                    value={shippingAddress}
                    onChange={(event) => setShippingAddress(event.target.value)}
                    required
                  />
                </div>

                {notice && (
                  <p className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
                    {notice.text}
                  </p>
                )}

                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={closePopup}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={submitting}>
                    {submitting ? "Placing…" : "Place Order"}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
