"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lock, Mail, User } from "lucide-react";
import {
  Button,
  Input,
  Logo,
  SampleDataBanner,
} from "@/components/shared";
import { isValidEmail } from "@/lib/utils";

interface FormErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export default function SignupPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage(null);

    const nextErrors: FormErrors = {};
    if (!fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    } else if (fullName.trim().length < 2) {
      nextErrors.fullName = "Name must be at least 2 characters.";
    }

    if (!email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!isValidEmail(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      nextErrors.password = "Please create a password.";
    } else if (password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }

    if (confirmPassword !== password) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setStatusMessage(
        "Validation succeeded. Account creation is preview-only until the Python FastAPI backend is connected — no account was created or stored.",
      );
    }, 450);
  };

  return (
    <div className="grid min-h-screen bg-ivory lg:grid-cols-12">
      {/* Left Luxury Visual Panel */}
      <aside className="relative hidden overflow-hidden bg-burgundy text-ivory lg:col-span-6 lg:flex lg:flex-col lg:justify-between">
        <Image
          src="/images/hero-editorial.jpg"
          alt="Luxury beauty campaign portrait wearing draped champagne silk"
          fill
          priority
          sizes="50vw"
          className="object-cover object-top"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/30 to-espresso/50"
          aria-hidden="true"
        />

        <div className="relative z-10 p-12">
          <Logo size="sm" tone="light" showTagline />
        </div>

        <div className="relative z-10 max-w-md p-12">
          <p className="label-caps text-rose-light">Your Beauty. Your Rules.</p>
          <p className="mt-4 font-display text-4xl font-light italic leading-[1.15] text-ivory">
            &ldquo;Personalisation crafted around your skin, your shelf, and your
            rhythm.&rdquo;
          </p>
          <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-champagne/65">
            Calm Curation · Zero Noise
          </p>
        </div>
      </aside>

      {/* Right Create Account Form */}
      <main className="flex flex-col justify-between px-6 py-10 sm:px-12 lg:col-span-6 lg:px-20 lg:py-12">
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

        <div className="mx-auto my-10 w-full max-w-md">
          <p className="label-caps flex items-center gap-3 text-burgundy">
            <span className="h-px w-6 bg-rose" aria-hidden="true" />
            Create Account
          </p>
          <h1 className="mt-4 font-display text-4xl font-light text-espresso sm:text-5xl">
            Begin your{" "}
            <span className="italic font-normal text-burgundy">
              private studio.
            </span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-umber">
            Set up your personal profile to organize your shelf, save routines,
            and explore photo styling.
          </p>

          <SampleDataBanner
            className="mt-6"
            message="UI preview only: Registration is not connected to a backend yet. Form validation runs locally in your browser."
          />

          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
            <Input
              label="Full Name"
              type="text"
              name="fullName"
              autoComplete="name"
              placeholder="Aanya Mehta"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName)
                  setErrors((prev) => ({ ...prev, fullName: undefined }));
              }}
              error={errors.fullName}
              leftIcon={<User className="h-4 w-4" strokeWidth={1.5} />}
              required
            />

            <Input
              label="Email Address"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email)
                  setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              error={errors.email}
              leftIcon={<Mail className="h-4 w-4" strokeWidth={1.5} />}
              required
            />

            <Input
              label="Password"
              type="password"
              name="password"
              autoComplete="new-password"
              placeholder="Minimum 8 characters"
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

            <Input
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              autoComplete="new-password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (errors.confirmPassword)
                  setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
              }}
              error={errors.confirmPassword}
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
                  Explore Studio Preview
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
              Create Account
            </Button>
          </form>

          <p className="mt-7 text-center text-sm text-umber">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-burgundy underline underline-offset-4 transition-colors hover:text-espresso"
            >
              Sign in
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
