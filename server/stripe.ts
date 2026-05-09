import Stripe from "stripe";
import { ENV } from "./_core/env";

export const stripe = new Stripe(ENV.stripeSecretKey, {
  apiVersion: "2024-12-18.acacia",
});

export interface CheckoutSessionParams {
  userId: number;
  userEmail: string;
  userName: string;
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    priceInCents: number;
  }>;
  successUrl: string;
  cancelUrl: string;
}

export async function createCheckoutSession(params: CheckoutSessionParams) {
  const lineItems = params.items.map((item) => ({
    price_data: {
      currency: "brl",
      product_data: {
        name: item.productName,
        metadata: {
          productId: item.productId,
        },
      },
      unit_amount: item.priceInCents,
    },
    quantity: item.quantity,
  }));

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: lineItems,
    mode: "payment",
    customer_email: params.userEmail,
    client_reference_id: params.userId.toString(),
    metadata: {
      user_id: params.userId.toString(),
      customer_email: params.userEmail,
      customer_name: params.userName,
    },
    success_url: params.successUrl,
    cancel_url: params.cancelUrl,
    allow_promotion_codes: true,
  });

  return session;
}

export async function getCheckoutSession(sessionId: string) {
  return await stripe.checkout.sessions.retrieve(sessionId);
}
