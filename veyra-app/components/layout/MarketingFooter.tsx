import Link from "next/link";
import { Logo } from "@/components/shared";

const FOOTER_COLUMNS = [
  {
    heading: "The Studio",
    links: [
      { label: "Dashboard", href: "/dashboard" },
      { label: "AI Assistant", href: "/assistant" },
      { label: "My Products", href: "/products" },
      { label: "Photo Styling", href: "/styling" },
    ],
  },
  {
    heading: "Personalise",
    links: [
      { label: "My Profile", href: "/profile" },
      { label: "Suggestion History", href: "/history" },
      { label: "Sign In", href: "/login" },
      { label: "Create Account", href: "/signup" },
    ],
  },
  {
    heading: "Philosophy",
    links: [
      { label: "Editorial Standards", href: "/#studio" },
      { label: "How It Works", href: "/#process" },
      { label: "Privacy-First Design", href: "/#styling" },
    ],
  },
];

export function MarketingFooter() {
  return (
    <footer className="bg-espresso text-champagne">
      <div className="mx-auto max-w-[1380px] px-6 py-20 sm:px-10 lg:px-14 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo size="md" tone="light" showTagline />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-champagne/70">
              A quiet, considered digital beauty studio designed around your skin,
              your shelf, and the occasions that matter to you.
            </p>
            <p className="mt-8 font-display text-2xl italic text-rose-light/90">
              &ldquo;Beauty, guided with restraint.&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="label-caps text-rose-light/85">{col.heading}</h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-champagne/75 transition-colors hover:text-ivory"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-ivory/12 pt-8 text-xs text-champagne/55 sm:flex-row sm:items-center">
          <p>© 2026 VEYRA Studio. Crafted for personal beauty &amp; styling.</p>
          <p className="tracking-[0.14em] uppercase text-[10px]">
            Frontend Preview · Python FastAPI Ready
          </p>
        </div>
      </div>
    </footer>
  );
}
