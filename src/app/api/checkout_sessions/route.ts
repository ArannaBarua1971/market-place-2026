
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import { auth } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const userDetails = await auth.api.getSession({ headers: await headers() });
    const formData = await request.formData();
    const price = Number(formData.get("price"));
    const orderId = String(formData.get("orderId"));
    const productId = String(formData.get("productId"));

    if (!Number.isFinite(price) || price <= 0) {
      return NextResponse.json(
        { error: "Invalid price" },
        { status: 400 }
      );
    }

    const headersList = await headers();
    const origin = headersList.get("origin");

    if (!origin) {
      return NextResponse.json(
        { error: "Origin not found" },
        { status: 400 }
      );
    }

    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: "bdt",
            product_data: {
              name: "Marketplace Product",
            },
            unit_amount: Math.round(price * 100),
          },
          quantity: 1,
        },
      ],
      customer_email: userDetails?.user.email,
      mode: "payment",
       metadata:{
        orderId,
        productId
      },
      success_url: `${origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/payment/cancel`,
    });

    return NextResponse.redirect(session.url!, 303);
  } catch (err: any) {
    console.error(err);

    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );
  }
}
