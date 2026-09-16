import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getRestaurantForUser, getDashboardData } from "@/lib/dashboard/queries";
import { signOut } from "@/app/auth/actions";
import { updateSystemPrompt } from "@/app/dashboard/actions";
import Dashboard from "@/components/dashboard/Dashboard";

export const metadata: Metadata = {
  title: "Dashboard — RingHost",
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const restaurant = await getRestaurantForUser(supabase, user.id);

  if (!restaurant) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] px-6 text-center">
        <div>
          <h1 className="text-lg font-semibold text-white">Setting up your account…</h1>
          <p className="mt-2 text-sm text-white/50">
            We couldn&apos;t find a restaurant for this account yet. Try refreshing in a moment.
          </p>
        </div>
      </div>
    );
  }

  const data = await getDashboardData(supabase, restaurant);

  return (
    <Dashboard
      data={data}
      userEmail={user.email ?? ""}
      onSignOut={signOut}
      onSaveSystemPrompt={updateSystemPrompt}
    />
  );
}
