import { stripe } from "../stripe";
import { ENV } from "./env";
import { getDb } from "../db";
import { orders } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

export async function handleStripeWebhook(req: any, res: any) {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      ENV.stripeWebhookSecret
    );
  } catch (err: any) {
    console.error("[Webhook] Signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle test events
  if (event.id.startsWith("evt_test_")) {
    console.log("[Webhook] Test event detected, returning verification response");
    return res.json({ verified: true });
  }

  console.log(`[Webhook] Processing event: ${event.type}`);

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as any;
      const db = await getDb();
      
      if (db && session.client_reference_id) {
        console.log(`[Webhook] Updating order for session: ${session.id}`);
        
        await db.update(orders)
          .set({ 
            status: "completed",
            stripePaymentIntentId: session.payment_intent,
          })
          .where(eq(orders.stripeSessionId, session.id));
        
        console.log(`[Webhook] Order updated successfully`);
      }
    }

    if (event.type === "checkout.session.expired") {
      const session = event.data.object as any;
      const db = await getDb();
      
      if (db) {
        console.log(`[Webhook] Marking order as cancelled: ${session.id}`);
        
        await db.update(orders)
          .set({ status: "cancelled" })
          .where(eq(orders.stripeSessionId, session.id));
      }
    }

    res.json({ received: true });
  } catch (error: any) {
    console.error("[Webhook] Error processing event:", error);
    res.status(500).json({ error: error.message });
  }
}
