import type { Metadata } from "next";
import Link from "next/link";
import AuthLayout from "@/components/auth/AuthLayout";
import OAuthButtons from "@/components/auth/OAuthButtons";
import SignupForm from "@/components/auth/SignupForm";

export const metadata: Metadata = {
  title: "Sign up — RingHost",
};

export default function SignupPage() {
  return (
    <AuthLayout
      title="Create your account"
      subtitle="Set up RingHost for your restaurant in a few minutes."
    >
      <OAuthButtons />

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-xs font-medium uppercase tracking-wide text-white/40">
          Or sign up with
        </span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      <SignupForm />

      <p className="mt-6 text-center text-sm text-white/50">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-mint hover:text-mint/80">
          Sign in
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
