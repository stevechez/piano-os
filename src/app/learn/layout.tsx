import type { ReactNode } from "react";
import { AppShell } from "@/components/app/AppShell";
import { createClient } from "@/lib/supabase/server";

export default async function LearnLayout({ children }: { children: ReactNode }) {
  let isAuthenticated = false;
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    isAuthenticated = !!user;
  } catch {
    isAuthenticated = false;
  }

  return <AppShell isAuthenticated={isAuthenticated}>{children}</AppShell>;
}
