import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createCheckoutSession } from "./stripe";
import { getDb } from "./db";
import { orders } from "../drizzle/schema";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  stripe: router({
    createCheckoutSession: protectedProcedure
      .input(z.object({
        items: z.array(z.object({
          productId: z.string(),
          productName: z.string(),
          quantity: z.number().min(1),
          priceInCents: z.number().min(1),
        })),
      }))
      .mutation(async ({ ctx, input }) => {
        const origin = ctx.req.headers.origin || "https://yourdomain.com";
        
        const session = await createCheckoutSession({
          userId: ctx.user.id,
          userEmail: ctx.user.email || "",
          userName: ctx.user.name || "Cliente",
          items: input.items,
          successUrl: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
          cancelUrl: `${origin}/checkout/cancel`,
        });

        // Create order record
        const db = await getDb();
        if (db) {
          const totalAmount = input.items.reduce((sum, item) => sum + (item.priceInCents * item.quantity), 0);
          await db.insert(orders).values({
            userId: ctx.user.id,
            stripeSessionId: session.id,
            totalAmount,
            currency: "BRL",
            status: "pending",
          });
        }

        return { checkoutUrl: session.url };
      }),
  }),
});

export type AppRouter = typeof appRouter;
