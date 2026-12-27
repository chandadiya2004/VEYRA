"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Mail } from "lucide-react";
import { Button, Input, Logo } from "@/components/shared";
import { isValidEmail } from "@/lib/utils";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setSent(true);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 py-12">
      <div className="mb-8">
        <Logo size="md" showTagline />
      </div>
      <div className="w-full max-w-md rounded-2xl border border-champagne bg-alabaster p-8 shadow-sm">
        <h1 className="font-display text-4xl font-light text-plum">Recover password</h1>
        <p className="mt-2 text-sm text-umber">
          Enter your email to preview the password recovery flow (no real email is sent in prototype mode).
        </p>

        {sent ? (
          <div className="mt-6 flex items-start gap-3 rounded-xl bg-sage-soft p-4 text-xs text-sage">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              If an account exists for <strong>{email}</strong>, a reset link
              would be sent once the FastAPI auth service is connected.
            </span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={error ?? undefined}
              leftIcon={<Mail className="h-4 w-4" />}
              placeholder="name@example.com"
            />
            <Button type="submit" variant="primary" size="lg" fullWidth>
              Send Reset Link (Preview)
            </Button>
          </form>
        )}

        <Link
          href="/login"
          className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-plum hover:text-rose-hover"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Sign In
        </Link>
      </div>
    </main>
  );
}
