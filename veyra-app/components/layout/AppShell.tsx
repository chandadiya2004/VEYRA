"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  Archive,
  Bell,
  BrainCircuit,
  Briefcase,
  CalendarDays,
  CalendarHeart,
  CloudSun,
  Compass,
  CreditCard,
  FlaskConical,
  HelpCircle,
  LayoutGrid,
  LogOut,
  Luggage,
  Menu,
  Mic,
  Package,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  ScanFace,
  Search,
  Settings,
  ShieldAlert,
  Sparkles,
  User,
  UserCheck,
  Wallet,
  Wand2,
  X,
  Zap,
} from "lucide-react";
import { cn, getInitials } from "@/lib/utils";
import { SAMPLE_PROFILE } from "@/data/mock-data";
import { Logo, Modal } from "@/components/shared";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const NAV_GROUPS: Array<{ label: string; items: NavItem[] }> = [
  {
    label: "Overview",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
      { href: "/profile", label: "My Beauty Profile", icon: User },
      { href: "/beauty-intelligence", label: "Beauty Intelligence", icon: BrainCircuit },
    ],
  },
  {
    label: "AI Beauty Studio",
    items: [
      { href: "/skin-intelligence", label: "AI Skin Intelligence", icon: ScanFace },
      { href: "/beauty-assistant", label: "AI Makeup Artist", icon: Sparkles },
      { href: "/makeup-memory", label: "Makeup Memory", icon: Archive },
      { href: "/shade-intelligence", label: "Shade Intelligence", icon: Palette },
      { href: "/technique-evaluator", label: "Technique Evaluator", icon: Wand2 },
      { href: "/voice-assistant", label: "Voice Assistant", icon: Mic },
    ],
  },
  {
    label: "My Collection",
    items: [
      { href: "/inventory", label: "Makeup Inventory", icon: Package },
      { href: "/recommendations", label: "Recommendations", icon: Compass },
      { href: "/product-safety", label: "Expiry & Safety", icon: ShieldAlert },
      { href: "/compatibility-checker", label: "Compatibility Checker", icon: FlaskConical },
      { href: "/budget-optimizer", label: "Budget Optimizer", icon: Wallet },
    ],
  },
  {
    label: "Planning",
    items: [
      { href: "/beauty-planner", label: "Beauty Calendar", icon: CalendarDays },
      { href: "/occasion-planner", label: "Occasion Planner", icon: CalendarHeart },
      { href: "/climate-intelligence", label: "Climate Intelligence", icon: CloudSun },
      { href: "/emergency-assistant", label: "Emergency Assistant", icon: Zap },
      { href: "/travel-kit", label: "Travel Beauty Kit", icon: Luggage },
    ],
  },
  {
    label: "Professional Services",
    items: [
      { href: "/artists", label: "Artist Marketplace", icon: UserCheck },
      { href: "/artist-ai-bridge", label: "Artist–AI Bridge", icon: Briefcase },
      { href: "/artist-dashboard", label: "Artist Dashboard", icon: LayoutGrid },
    ],
  },
  {
    label: "Account",
    items: [
      { href: "/subscription", label: "Subscription", icon: CreditCard },
      { href: "/notifications", label: "Notifications", icon: Bell },
      { href: "/settings/privacy", label: "Privacy & Settings", icon: Settings },
      { href: "/help", label: "Help & Support", icon: HelpCircle },
    ],
  },
];

const SEARCH_INDEX = NAV_GROUPS.flatMap((group) =>
  group.items.map((item) => ({
    href: item.href,
    title: item.label,
    category: group.label,
  })),
);

const SAMPLE_ALERTS = [
  { id: "n1", title: "Satin Rose Lip Oil expired", detail: "Passed Nov 2026 — review in Expiry & Safety.", href: "/product-safety" },
  { id: "n2", title: "Mineral Velvet SPF 50 expiring soon", detail: "Expires Jan 2027 (under 30 days).", href: "/product-safety" },
  { id: "n3", title: "Reception Dinner look prepared", detail: "Dec 30 event linked with 3 owned items.", href: "/occasion-planner" },
];

export interface AppShellProps {
  title?: string;
  eyebrow?: string;
  actions?: ReactNode;
  children: ReactNode;
}

export function AppShell({ title, eyebrow, actions, children }: AppShellProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  const initials = getInitials(SAMPLE_PROFILE.fullName);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return SEARCH_INDEX.filter(
      (i) => i.title.toLowerCase().includes(q) || i.category.toLowerCase().includes(q),
    ).slice(0, 7);
  }, [searchQuery]);

  const renderSidebar = (isMobile = false) => {
    const mini = !isMobile && collapsed;
    return (
      <div className="flex h-full flex-col bg-plum-deep text-champagne">
        <div className={cn("flex items-center justify-between pt-5 pb-4", mini ? "px-3 justify-center" : "px-5")}>
          {mini ? (
            <Link
              href="/dashboard"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rose-light/50 bg-plum font-display text-lg text-ivory"
              aria-label="VEYRA Home"
            >
              V
            </Link>
          ) : (
            <Logo href="/dashboard" size="sm" tone="light" showTagline />
          )}
          {isMobile && (
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex h-9 w-9 items-center justify-center text-champagne/70 hover:text-ivory cursor-pointer"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <div className={cn("h-px bg-ivory/10", mini ? "mx-3" : "mx-5")} />

        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4" aria-label="VEYRA Ecosystem">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              {!mini && (
                <p className="mb-1.5 px-3 text-[9px] font-medium uppercase tracking-[0.22em] text-rose-light/70">
                  {group.label}
                </p>
              )}
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active =
                    pathname === item.href ||
                    (item.href === "/settings/privacy" && pathname.startsWith("/settings")) ||
                    (item.href === "/artists" && pathname.startsWith("/artists/"));
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        title={mini ? item.label : undefined}
                        onClick={() => isMobile && setDrawerOpen(false)}
                        className={cn(
                          "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-[12.5px] transition-colors",
                          mini && "justify-center px-2 py-2.5",
                          active
                            ? "bg-plum text-ivory shadow-sm"
                            : "text-champagne/75 hover:bg-ivory/5 hover:text-ivory",
                        )}
                      >
                        <Icon
                          className={cn(
                            "h-4 w-4 shrink-0",
                            active ? "text-rose-light" : "text-champagne/55 group-hover:text-rose-light",
                          )}
                          strokeWidth={1.5}
                        />
                        {!mini && <span className="truncate">{item.label}</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className={cn("h-px bg-ivory/10", mini ? "mx-3" : "mx-5")} />

        <div className={cn("p-3.5", mini && "flex flex-col items-center")}>
          {!isMobile && (
            <button
              type="button"
              onClick={() => setCollapsed((p) => !p)}
              className="mb-2.5 flex w-full items-center justify-center gap-2 rounded-lg border border-ivory/15 py-2 text-[10px] uppercase tracking-[0.16em] text-champagne/70 hover:border-rose-light/50 hover:text-ivory cursor-pointer"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? (
                <PanelLeftOpen className="h-3.5 w-3.5" />
              ) : (
                <>
                  <PanelLeftClose className="h-3.5 w-3.5" />
                  <span>Collapse</span>
                </>
              )}
            </button>
          )}
          <Link
            href="/"
            className={cn(
              "flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-champagne/60 hover:text-rose-light",
              mini ? "justify-center py-1" : "px-2 py-1",
            )}
          >
            <LogOut className="h-3.5 w-3.5 shrink-0" />
            {!mini && <span>Public Website</span>}
          </Link>
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-ivory text-charcoal">
      <aside
        className={cn(
          "hidden transition-[width] duration-200 lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block",
          collapsed ? "lg:w-[70px]" : "lg:w-[260px]",
        )}
      >
        {renderSidebar(false)}
      </aside>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-plum-deep/65 backdrop-blur-[2px]" onClick={() => setDrawerOpen(false)} />
          <aside className="relative z-10 h-full w-[280px] max-w-[85vw] shadow-2xl">
            {renderSidebar(true)}
          </aside>
        </div>
      )}

      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col transition-[padding] duration-200",
          collapsed ? "lg:pl-[70px]" : "lg:pl-[260px]",
        )}
      >
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-champagne bg-alabaster/95 px-4 backdrop-blur-md sm:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-plum hover:bg-blush/50 lg:hidden cursor-pointer"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-umber" />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search all 18 VEYRA modules…"
                className="h-9 w-full rounded-full border border-champagne bg-ivory pl-9 pr-4 text-xs text-charcoal placeholder:text-umber/70 focus:border-plum focus:outline-none"
              />
              {searchFocused && searchResults.length > 0 && (
                <div className="absolute left-0 right-0 top-11 z-40 overflow-hidden rounded-xl border border-sand bg-alabaster shadow-lg">
                  {searchResults.map((res) => (
                    <Link
                      key={res.href}
                      href={res.href}
                      onClick={() => setSearchQuery("")}
                      className="flex items-center justify-between border-b border-champagne/60 px-4 py-2.5 text-xs hover:bg-blush/40 last:border-b-0"
                    >
                      <span className="font-medium text-plum">{res.title}</span>
                      <span className="text-[10px] uppercase tracking-[0.12em] text-umber">{res.category}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((p) => !p);
                  setProfileOpen(false);
                }}
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-charcoal hover:bg-blush/50 cursor-pointer"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-rose" />
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-11 z-40 w-80 max-w-[90vw] overflow-hidden rounded-xl border border-sand bg-alabaster shadow-xl">
                  <div className="flex items-center justify-between border-b border-champagne px-4 py-3">
                    <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-plum">Notifications</span>
                    <Link href="/notifications" onClick={() => setNotifOpen(false)} className="text-[10px] text-rose hover:text-plum">View all</Link>
                  </div>
                  <div className="divide-y divide-champagne">
                    {SAMPLE_ALERTS.map((n) => (
                      <Link key={n.id} href={n.href} onClick={() => setNotifOpen(false)} className="flex gap-3 px-4 py-3 hover:bg-blush/35">
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose" />
                        <div>
                          <p className="text-xs font-medium text-plum">{n.title}</p>
                          <p className="text-[11px] text-umber">{n.detail}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setHelpOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-charcoal hover:bg-blush/50 cursor-pointer"
              aria-label="Help"
            >
              <HelpCircle className="h-4 w-4" />
            </button>

            <div className="relative pl-1 sm:border-l sm:border-champagne sm:pl-3">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((p) => !p);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2.5 cursor-pointer"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-plum text-[11px] font-medium text-ivory">
                  {initials}
                </span>
                <span className="hidden text-left sm:block">
                  <span className="block text-xs font-medium text-plum leading-none">{SAMPLE_PROFILE.fullName}</span>
                  <span className="mt-0.5 block text-[10px] text-umber">VEYRA Plus (Sample)</span>
                </span>
              </button>
              {profileOpen && (
                <div className="absolute right-0 top-11 z-40 w-52 overflow-hidden rounded-xl border border-sand bg-alabaster shadow-xl text-xs">
                  <Link href="/profile" onClick={() => setProfileOpen(false)} className="block px-4 py-2.5 hover:bg-blush/40">My Beauty Profile</Link>
                  <Link href="/subscription" onClick={() => setProfileOpen(false)} className="block px-4 py-2.5 hover:bg-blush/40">Subscription</Link>
                  <Link href="/settings/privacy" onClick={() => setProfileOpen(false)} className="block px-4 py-2.5 hover:bg-blush/40">Privacy &amp; Settings</Link>
                  <Link href="/help" onClick={() => setProfileOpen(false)} className="block px-4 py-2.5 hover:bg-blush/40">Help &amp; Support</Link>
                  <Link href="/login" onClick={() => setProfileOpen(false)} className="block border-t border-champagne px-4 py-2.5 text-plum font-medium hover:bg-blush/40">Sign In</Link>
                </div>
              )}
            </div>
          </div>
        </header>

        {(title || actions) && (
          <div className="border-b border-champagne bg-ivory">
            <div className="mx-auto flex max-w-[1320px] flex-col gap-4 px-5 py-6 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-10">
              <div>
                {eyebrow && (
                  <p className="label-caps mb-1.5 flex items-center gap-2 text-mauve">
                    <span className="h-px w-5 bg-rose" />
                    {eyebrow}
                  </p>
                )}
                {title && (
                  <h1 className="font-display text-4xl font-medium leading-[1.06] text-plum sm:text-[2.6rem]">
                    {title}
                  </h1>
                )}
              </div>
              {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
            </div>
          </div>
        )}

        <main className="mx-auto w-full max-w-[1320px] flex-1 px-5 py-7 sm:px-8 lg:px-10 lg:py-9">
          {children}
        </main>
      </div>

      <Modal open={helpOpen} onClose={() => setHelpOpen(false)} title="VEYRA Help Center" size="md">
        <div className="space-y-4 text-sm text-charcoal">
          <p><strong>Tagline:</strong> Your Beauty. Your Intelligence. Your Way.</p>
          <p>VEYRA connects all <strong>18 beauty modules</strong> around one principle: always prioritize what you already own before suggesting new purchases.</p>
          <div className="flex gap-3 pt-2">
            <Link href="/help" onClick={() => setHelpOpen(false)} className="text-xs font-medium uppercase tracking-[0.16em] text-plum underline underline-offset-4">
              Open Full Help &amp; FAQs →
            </Link>
          </div>
        </div>
      </Modal>
    </div>
  );
}
