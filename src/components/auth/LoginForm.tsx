"use client";

import { useActionState } from "react";
import { signInWithPassword } from "@/app/auth/actions";

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(
    signInWithPassword,
    undefined,
  );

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
          autoComplete="current-password"
          required
          placeholder="••••••••"
          className="mt-1.5 w-full rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-mint/50"
        />
      </div>

      {state?.error && <p className="text-sm text-red-400">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="mt-1 rounded-full bg-mint px-4 py-2.5 text-sm font-semibold text-[#06070a] transition hover:bg-mint/90 disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
