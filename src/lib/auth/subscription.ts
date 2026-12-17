import { createClient } from "@/lib/supabase/server";

const ACTIVE_SUBSCRIPTION_STATUSES = new Set(["active", "trialing"]);

export interface SubscriptionAccess {
  isAuthenticated: boolean;
  hasActiveSubscription: boolean;
}

/** Returns true when a stored `profiles.subscription_status` grants curriculum access. */
export function isActiveSubscriptionStatus(status?: string | null): boolean {
  return !!status && ACTIVE_SUBSCRIPTION_STATUSES.has(status);
}

/**
 * Checks whether the current request belongs to an authenticated user with an
 * active or trialing PianoOS subscription. Falls back cleanly to unauthenticated /
 * unsubscribed when signed out or if Supabase env/connectivity is unavailable.
 */
export async function getSubscriptionAccess(): Promise<SubscriptionAccess> {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return { isAuthenticated: false, hasActiveSubscription: false };
  }

  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { isAuthenticated: false, hasActiveSubscription: false };
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("subscription_status")
      .eq("user_id", user.id)
      .maybeSingle();

    return {
      isAuthenticated: true,
      hasActiveSubscription: isActiveSubscriptionStatus(
        profile?.subscription_status
      ),
    };
  } catch {
    return { isAuthenticated: false, hasActiveSubscription: false };
  }
}
