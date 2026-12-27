"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lock, Mail } from "lucide-react";
import {
  Button,
  Input,
  Logo,
  SampleDataBanner,
} from "@/components/shared";
import { isValidEmail } from "@/lib/utils";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage(null);

    const nextErrors: { email?: string; password?: string } = {};
    if (!email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!isValidEmail(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      nextErrors.password = "Please enter your password.";
    } else if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setStatusMessage(
        "Frontend preview only — live authentication will connect once the Python FastAPI auth endpoint is enabled. You can explore the studio directly via the link below.",
      );
    }, 450);
  };

  return (
    <div className="grid min-h-screen bg-ivory lg:grid-cols-12">
      {/* Left Luxury Visual Panel */}
      <aside className="relative hidden overflow-hidden bg-espresso text-ivory lg:col-span-6 lg:flex lg:flex-col lg:justify-between">
        <Image
          src="/images/auth-editorial.jpg"
          alt="Moody luxury beauty still life with frosted fragrance bottle, burgundy silk, and dried tea rose"
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/45 to-espresso/55"
          aria-hidden="true"
        />

        <div className="relative z-10 p-12">
          <Logo size="sm" tone="light" showTagline />
        </div>

        <div className="relative z-10 max-w-md p-12">
          <p className="label-caps text-rose-light">Private Studio Access</p>
          <p className="mt-4 font-display text-4xl font-light italic leading-[1.15] text-ivory">
            &ldquo;A calmer ritual begins with knowing what truly belongs on your
            shelf.&rdquo;
          </p>
          <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-champagne/65">
            VEYRA Atelier · Edition I
          </p>
        </div>
      </aside>

      {/* Right Sign-In Form */}
      <main className="flex flex-col justify-between px-6 py-10 sm:px-12 lg:col-span-6 lg:px-20 lg:py-14">
        <div className="flex items-center justify-between">
          <div className="lg:hidden">
            <Logo size="sm" tone="dark" />
          </div>
          <Link
            href="/"
            className="ml-auto text-[11px] font-medium uppercase tracking-[0.2em] text-umber transition-colors hover:text-burgundy"
          >
            Back to Home
          </Link>
        </div>

        <div className="mx-auto my-12 w-full max-w-md">
          <p className="label-caps flex items-center gap-3 text-burgundy">
            <span className="h-px w-6 bg-rose" aria-hidden="true" />
            Sign In
          </p>
          <h1 className="mt-4 font-display text-4xl font-light text-espresso sm:text-5xl">
            Return to your{" "}
            <span className="italic font-normal text-burgundy">studio.</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-umber">
            Enter your details to continue to your personalised beauty routines
            and saved recommendations.
          </p>

          <SampleDataBanner
            className="mt-6"
            message="UI preview only: Real authentication is not connected yet. No credentials are stored or transmitted."
          />

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
            <Input
              label="Email Address"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              error={errors.email}
              leftIcon={<Mail className="h-4 w-4" strokeWidth={1.5} />}
              required
            />

            <Input
              label="Password"
              type="password"
              name="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password)
                  setErrors((prev) => ({ ...prev, password: undefined }));
              }}
              error={errors.password}
              leftIcon={<Lock className="h-4 w-4" strokeWidth={1.5} />}
              required
            />

            {statusMessage && (
              <div
                role="status"
                className="border-l-2 border-burgundy bg-rose-veil/70 px-4 py-3 text-xs leading-relaxed text-charcoal"
              >
                <p>{statusMessage}</p>
                <Link
                  href="/dashboard"
                  className="mt-2 inline-flex items-center gap-1.5 font-medium uppercase tracking-[0.16em] text-burgundy hover:text-espresso"
                >
                  Open Studio Preview
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              isLoading={submitting}
              rightIcon={<ArrowRight className="h-4 w-4" strokeWidth={1.5} />}
              className="mt-2"
            >
              Sign In
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-umber">
            New to VEYRA?{" "}
            <Link
              href="/signup"
              className="font-medium text-burgundy underline underline-offset-4 transition-colors hover:text-espresso"
            >
              Create your studio account
            </Link>
          </p>
        </div>

        <p className="text-center text-[11px] uppercase tracking-[0.18em] text-umber/70 lg:text-left">
          © 2026 VEYRA · Private Beauty Studio
        </p>
      </main>
    </div>
  );
}
