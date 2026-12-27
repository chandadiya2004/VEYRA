"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lock, Mail, User } from "lucide-react";
import { Button, Input, Logo, SampleDataBanner } from "@/components/shared";
import { useToast } from "@/components/ui/ToastProvider";
import { isValidEmail } from "@/lib/utils";

export default function RegisterPage() {
  const { notify } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) return setError("Please enter your name.");
    if (!isValidEmail(email)) return setError("Please enter a valid email address.");
    if (password.length < 8) return setError("Password must be at least 8 characters.");
    if (!agreed) return setError("Please accept the Terms and Privacy Policy.");
    setError(null);
    notify("Mock registration validated! Redirecting hint: open /onboarding to continue.", "success");
  };

  return (
    <div className="grid min-h-screen bg-ivory lg:grid-cols-12">
      <aside className="relative hidden overflow-hidden bg-plum-deep text-ivory lg:col-span-6 lg:flex lg:flex-col lg:justify-between">
        <Image src="/images/auth-editorial.jpg" alt="VEYRA editorial still life" fill priority sizes="50vw" className="object-cover" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum-deep/90 via-plum-deep/40 to-plum-deep/60" />
        <div className="relative z-10 p-12">
          <Logo size="sm" tone="light" showTagline />
        </div>
        <div className="relative z-10 max-w-md p-12">
          <p className="label-caps text-rose-light">Your Beauty. Your Intelligence. Your Way.</p>
          <p className="mt-4 font-display text-4xl italic font-light text-ivory">
            One calm ecosystem for skin, makeup, planning &amp; artistry.
          </p>
        </div>
      </aside>

      <main className="flex flex-col justify-between px-6 py-10 sm:px-12 lg:col-span-6 lg:px-20">
        <div className="flex items-center justify-between">
          <div className="lg:hidden"><Logo size="sm" /></div>
          <Link href="/" className="ml-auto text-xs uppercase tracking-[0.18em] text-umber hover:text-plum">Home</Link>
        </div>

        <div className="mx-auto my-10 w-full max-w-md">
          <h1 className="font-display text-4xl font-light text-plum sm:text-5xl">
            Create your <span className="italic font-normal text-rose-hover">VEYRA account.</span>
          </h1>
          <SampleDataBanner className="mt-5" message="Mock registration only — live authentication connects via Python FastAPI." />

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {error && <p role="alert" className="border-l-2 border-crimson bg-crimson-soft px-3 py-2 text-xs text-crimson">{error}</p>}
            <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} leftIcon={<User className="h-4 w-4" />} required />
            <Input label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} leftIcon={<Mail className="h-4 w-4" />} required />
            <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} leftIcon={<Lock className="h-4 w-4" />} required />

            <label className="flex items-start gap-2.5 text-xs text-umber cursor-pointer">
              <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 accent-plum" />
              <span>
                I agree to VEYRA&rsquo;s{" "}
                <Link href="/settings/privacy" className="text-plum underline">Terms &amp; Privacy Policy</Link>.
              </span>
            </label>

            <Button type="submit" variant="primary" size="lg" fullWidth rightIcon={<ArrowRight className="h-4 w-4" />}>
              Create Account
            </Button>

            <Button
              type="button"
              variant="outline"
              size="md"
              fullWidth
              onClick={() => notify("Google Sign-In UI placeholder — connect OAuth via backend.", "info")}
            >
              Continue with Google (Placeholder)
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-umber">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-plum underline">Sign in</Link>
            {" · "}
            <Link href="/onboarding" className="text-rose-hover underline">Try Onboarding</Link>
          </p>
        </div>

        <p className="text-center text-[11px] uppercase tracking-[0.16em] text-umber/70 lg:text-left">
          © 2026 VEYRA
        </p>
      </main>
    </div>
  );
}
