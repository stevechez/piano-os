"use server";

import { redirect } from "next/navigation";
import { stripe } from "./server";
import { getStripePriceId, type PlanId } from "./pricing";
import { createClient } from "@/lib/supabase/server";
import { getAppUrl } from "@/lib/utils";

export interface CheckoutActionResult {
  deferred?: boolean;
  message?: string;
}

/**
 * Starts a Stripe Checkout session for a subscription. No account is
 * required to reach this — per docs/43-commerce-and-checkout.md, payment
 * happens before the account exists. The account is created by
 * /checkout/confirm once payment succeeds.
 *
 * Kept deferred unless ENABLE_STRIPE_CHECKOUT === "true" so incomplete
 * environments or early testing never trigger a broken or unintended charge.
 */
export async function createCheckoutSession(
  planId: PlanId
): Promise<CheckoutActionResult | void> {
  if (process.env.ENABLE_STRIPE_CHECKOUT !== "true") {
    return {
      deferred: true,
      message:
        "Enrollment opens soon — checkout is currently paused while we finish early testing. Your onboarding progress is saved right here.",
    };
  }

  let checkoutUrl: string | null = null;

  try {
    const priceId = getStripePriceId(planId);

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${getAppUrl()}/checkout/confirm?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${getAppUrl()}/learn/complete`,
    });

    checkoutUrl = session.url;
  } catch {
    return {
      deferred: true,
      message:
        "Checkout is temporarily unavailable. Please check back soon — your onboarding progress is saved.",
    };
  }

  if (!checkoutUrl) {
    return {
      deferred: true,
      message:
        "Checkout is temporarily unavailable. Please check back soon — your onboarding progress is saved.",
    };
  }

  redirect(checkoutUrl);
}

/**
 * Sends a signed-in customer to Stripe's hosted Customer Portal to manage
 * their payment method, invoices, or subscription.
 */
export async function createPortalSession(): Promise<void> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("stripe_customer_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!profile?.stripe_customer_id) {
    redirect("/account");
  }

  const portalSession = await stripe.billingPortal.sessions.create({
    customer: profile.stripe_customer_id,
    return_url: `${getAppUrl()}/account`,
  });

  redirect(portalSession.url);
}
