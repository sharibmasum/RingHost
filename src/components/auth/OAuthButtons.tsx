import { signInWithOAuth } from "@/app/auth/actions";

const googleIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <path
      fill="#EA4335"
      d="M12 10.2v3.9h5.5c-.24 1.3-1.68 3.8-5.5 3.8-3.31 0-6.02-2.74-6.02-6.1s2.7-6.1 6.02-6.1c1.89 0 3.16.8 3.88 1.5l2.64-2.55C16.98 2.99 14.7 2 12 2 6.98 2 2.9 6.03 2.9 11s4.08 9 9.1 9c5.25 0 8.74-3.69 8.74-8.9 0-.6-.07-1.05-.15-1.5H12Z"
    />
  </svg>
);

export default function OAuthButtons() {
  const signInWithGoogle = signInWithOAuth.bind(null, "google");

  return (
    <form action={signInWithGoogle}>
      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
      >
        {googleIcon}
        Google
      </button>
    </form>
  );
}
