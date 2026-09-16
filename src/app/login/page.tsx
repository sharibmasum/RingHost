import type { Metadata } from "next";
import Link from "next/link";
import AuthLayout from "@/components/auth/AuthLayout";
import OAuthButtons from "@/components/auth/OAuthButtons";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Sign in — RingHost",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <AuthLayout
      title="Sign into your account"
      subtitle="Manage your restaurant's calls, bookings, and dashboard in one place."
    >
      {error && (
        <p className="mb-5 rounded-lg border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-400">
          {error}
        </p>
      )}

      <OAuthButtons />

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-xs font-medium uppercase tracking-wide text-white/40">
          Or sign in with
        </span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      <LoginForm />

      <p className="mt-6 text-center text-sm text-white/50">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="font-medium text-mint hover:text-mint/80">
          Sign up
        </Link>
      </p>

      <p className="mt-10 text-xs text-white/30">
        By using RingHost you agree to our{" "}
        <a href="#" className="text-white/50 hover:text-white/70">
          Terms of Service
        </a>{" "}
        and{" "}
        <a href="#" className="text-white/50 hover:text-white/70">
          Privacy Policy
        </a>
        .
      </p>
    </AuthLayout>
  );
}
