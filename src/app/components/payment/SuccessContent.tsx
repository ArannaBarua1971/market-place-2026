import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import {
  Check,
} from "lucide-react";

import { stripe } from "@/lib/stripe";
import { Button } from "@/components/common/Button";
import { checkout } from "@/lib/api/PaymentApi";

export default async function SuccessContent({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;

  if (!session_id) {
    redirect("/");
  }

  const session = await stripe.checkout.sessions.retrieve(session_id);

  if (session.status === "open") {
    redirect("/");
  }

  if (session.status !== "complete" || session.payment_status !== "paid") {
    return (
      <div className="flex min-h-[80vh] items-center justify-center">
        <p>Payment has not been completed.</p>
      </div>
    );
  }

  // Verify payment with your backend — forward the session cookie so this
  // server-side call can obtain a JWT for the authorize() middleware.
  const store = await cookies();
  const cookie = store.getAll().map((c) => `${c.name}=${c.value}`).join("; ");
  const res = await checkout(session_id, cookie);

  if (!res?.ok) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center gap-4">
        <p>Payment received, but order confirmation is pending.</p>
        <Button href="/dashboard/user/orders">
          Check my orders
        </Button>
      </div>
    );
  }

  const customer_email = session.customer_details?.email;

  return (
    // Paste your existing <section> design here.
    // Keep all its JSX unchanged.
    <section
      id="success"
      className="relative flex min-h-[calc(100svh-4.5rem)] items-center justify-center overflow-hidden px-4 py-16 sm:px-6"
    >
      {/* Your existing success page JSX */}
      <div className="text-center">
        <Check className="mx-auto size-12 text-emerald-600" />
        <h1 className="mt-4 text-3xl font-bold">
          Thank you for your order!
        </h1>
        <p className="mt-3 text-muted-foreground">
          Payment successful. {customer_email}
        </p>
        <Button href="/dashboard/user/orders" size="lg">
          View my orders
        </Button>
      </div>
    </section>
  );
}