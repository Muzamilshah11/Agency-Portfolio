import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY || "re_dummy");

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, orderId, items, total, shippingAddress } = body;

    if (!email || !orderId || !items || !total) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const itemsHtml = items
      .map(
        (item: { name: string; quantity: number; price: number }) =>
          `<li>${item.name} x${item.quantity} - $${item.price.toFixed(2)}</li>`
      )
      .join("");

    const data = await resend.emails.send({
      from: "LuxeCarry <orders@luxecarry.com>",
      to: email,
      subject: `Order Confirmation #${orderId}`,
      html: `
        <h2>Thank you for your order!</h2>
        <p>Your order #${orderId} has been confirmed.</p>
        
        <h3>Order Details:</h3>
        <ul>${itemsHtml}</ul>
        <p><strong>Total:</strong> $${total.toFixed(2)}</p>
        
        <h3>Shipping Address:</h3>
        <p>${shippingAddress?.firstName} ${shippingAddress?.lastName}</p>
        <p>${shippingAddress?.address1}</p>
        <p>${shippingAddress?.city}, ${shippingAddress?.state} ${shippingAddress?.postalCode}</p>
        
        <p>We will notify you once your order has been shipped.</p>
      `,
    });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Resend error:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}