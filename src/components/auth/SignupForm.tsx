"use client";

import { useActionState } from "react";
import { signUpWithPassword } from "@/app/auth/actions";

export default function SignupForm() {
  const [state, formAction, pending] = useActionState(
    signUpWithPassword,
    undefined,
  );

  if (state?.message) {
    return (
      <p className="rounded-lg border border-mint/20 bg-mint/10 px-4 py-3 text-sm text-mint">
        {state.message}
      </p>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <div>
        <label htmlFor="email" className="text-xs font-medium text-white/60">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@restaurant.com"
          className="mt-1.5 w-full rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-mint/50"
        />
      </div>
      <div>
        <label
          htmlFor="password"
          className="text-xs font-medium text-white/60"
        >
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          placeholder="At least 8 characters"
          className="mt-1.5 w-full rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-mint/50"
        />
      </div>

      {state?.error && <p className="text-sm text-red-400">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="mt-1 rounded-full bg-mint px-4 py-2.5 text-sm font-semibold text-[#06070a] transition hover:bg-mint/90 disabled:opacity-60"
      >
        {pending ? "Creating account…" : "Create account"}
      </button>
    </form>
  );
}
