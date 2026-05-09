# Integração Stripe - Guia de Implementação

## Status Atual

✅ **Concluído:**
- Sandbox Stripe criado e pronto para testes
- Schema do banco de dados atualizado com tabelas `orders` e `orderItems`
- Arquivo de produtos definido (`shared/products.ts`)
- Helpers Stripe criados (`server/stripe.ts`)
- Variáveis de ambiente configuradas

## Próximos Passos

### 1. Instalar Dependências
```bash
cd /home/ubuntu/mens_grooming_shop
pnpm add stripe
pnpm add -D @types/stripe
pnpm db:push  # Aplicar migrações do banco de dados
```

### 2. Implementar Rotas tRPC para Checkout

Adicionar ao `server/routers.ts`:

```typescript
import { createCheckoutSession } from "./stripe";
import { protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";

export const stripeRouter = router({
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

      return { checkoutUrl: session.url };
    }),
});
```

### 3. Implementar Webhook Stripe

Criar `server/_core/stripeWebhook.ts`:

```typescript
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
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle test events
  if (event.id.startsWith("evt_test_")) {
    console.log("[Webhook] Test event detected");
    return res.json({ verified: true });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as any;
    const db = await getDb();
    
    if (db && session.client_reference_id) {
      await db.update(orders)
        .set({ 
          status: "completed",
          stripePaymentIntentId: session.payment_intent,
        })
        .where(eq(orders.stripeSessionId, session.id));
    }
  }

  res.json({ received: true });
}
```

### 4. Registrar Webhook no Express

No `server/_core/index.ts`, adicionar ANTES de `express.json()`:

```typescript
import express from "express";
import { handleStripeWebhook } from "./stripeWebhook";

const app = express();

// Stripe webhook (MUST be before express.json())
app.post("/api/stripe/webhook", express.raw({type: 'application/json'}), handleStripeWebhook);

// Depois adicionar express.json()
app.use(express.json());
```

### 5. Atualizar Home.tsx com Checkout

Adicionar ao componente de produtos:

```typescript
import { trpc } from "@/lib/trpc";

const createCheckout = trpc.stripe.createCheckoutSession.useMutation();

const handleBuyProduct = async (product: Product, quantity: number = 1) => {
  try {
    const result = await createCheckout.mutateAsync({
      items: [{
        productId: product.id,
        productName: product.name,
        quantity,
        priceInCents: product.price,
      }],
    });

    if (result.checkoutUrl) {
      window.open(result.checkoutUrl, "_blank");
    }
  } catch (error) {
    console.error("Erro ao criar checkout:", error);
  }
};
```

## Testando

### Cartão de Teste
Use o cartão: **4242 4242 4242 4242**
- Qualquer data futura
- Qualquer CVC

### Claim Sandbox
Acesse: https://dashboard.stripe.com/claim_sandbox/YWNjdF8xVFZEM3hQem5FbzRpbFM3LDE3Nzg5NTU4NzEv100JVKUUK7R

## Troubleshooting

Se encontrar erros:
1. Verifique se `STRIPE_SECRET_KEY` e `STRIPE_WEBHOOK_SECRET` estão configurados
2. Teste o webhook em Settings → Payment no Manus
3. Verifique os logs em Stripe Dashboard → Developers → Webhooks
