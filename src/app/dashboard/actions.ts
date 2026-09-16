"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function updateSystemPrompt(_prevState: unknown, formData: FormData) {
  const restaurantId = String(formData.get("restaurantId") ?? "");
  const systemPrompt = String(formData.get("systemPrompt") ?? "");

  const supabase = await createClient();
  // RLS scopes this update to the caller's own restaurant regardless of
  // the restaurantId supplied — a mismatched id simply matches zero rows.
  const { error } = await supabase
    .from("ai_configs")
    .update({ system_prompt: systemPrompt, updated_at: new Date().toISOString() })
    .eq("restaurant_id", restaurantId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  return { success: true as const };
}
