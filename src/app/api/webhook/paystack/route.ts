import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import crypto from "crypto";

// Use SERVICE_ROLE_KEY to bypass RLS
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // 1. Security Check (Verify this actually came from Paystack)
    const secret = process.env.PAYSTACK_SECRET_KEY!;
    const hash = crypto
      .createHmac("sha512", secret)
      .update(JSON.stringify(body))
      .digest("hex");

    if (hash !== req.headers.get("x-paystack-signature")) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    // 2. Handle the "Success" Event
    if (body.event === "charge.success") {
      const reference = body.data.reference;

      // Update the order status to 'paid'
      const { error } = await supabase
        .from("orders")
        .update({ status: "paid" })
        .eq("payment_reference", reference);

      if (error) {
        console.error("Webhook DB Update Error:", error.message);
        return NextResponse.json({ error: "DB Update Failed" }, { status: 500 });
      }

      console.log(`💰 Payment Confirmed for Ref: ${reference}`);
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (err) {
    console.error("Webhook Handler Error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
