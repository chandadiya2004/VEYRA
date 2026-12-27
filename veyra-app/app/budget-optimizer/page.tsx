"use client";

import { useState, type FormEvent } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Plus } from "lucide-react";
import { AppShell } from "@/components/layout";
import { Badge, Button, Input, SampleDataBanner, Select } from "@/components/shared";
import { PageMotion, StatCard } from "@/components/ui";
import { SAMPLE_MONTHLY_SPENDING, SAMPLE_PROFILE } from "@/data/mock-data";
import { formatCurrency } from "@/lib/utils";
import type { SpendingEntry } from "@/types";

const AFFORDABLE_SWAPS = [
  { original: "Clarins Satin Rose Lip Oil (₹1,950)", swap: "e.l.f. Glow Reviver Lip Oil (₹790)", savings: 1160 },
  { original: "Smashbox Silk Grip Primer (₹1,650)", swap: "Nykaa Prep Me Up Primer (₹549)", savings: 1101 },
];

export default function BudgetOptimizerPage() {
  const [monthlyBudget, setMonthlyBudget] = useState(SAMPLE_PROFILE.monthlyBudget ?? 4500);
  const [entries, setEntries] = useState<SpendingEntry[]>(SAMPLE_MONTHLY_SPENDING);
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("Skincare");
  const [amount, setAmount] = useState("");

  const decSpend = entries
    .filter((e) => e.month === "Dec")
    .reduce((sum, e) => sum + e.amount, 0);
  const remaining = Math.max(0, monthlyBudget - decSpend);
  const usagePct = Math.min(100, Math.round((decSpend / Math.max(1, monthlyBudget)) * 100));

  const monthData = ["Aug", "Sep", "Oct", "Nov", "Dec"].map((m) => ({
    month: m,
    spend: entries.filter((e) => e.month === m).reduce((acc, e) => acc + e.amount, 0),
    budget: monthlyBudget,
  }));

  const addEntry = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const numeric = Number(amount);
    if (!productName.trim() || !Number.isFinite(numeric) || numeric <= 0) return;
    setEntries((prev) => [
      {
        id: `sp-new-${prev.length + 1}`,
        month: "Dec",
        productName: productName.trim(),
        category,
        amount: numeric,
        date: "2026-12-27",
      },
      ...prev,
    ]);
    setProductName("");
    setAmount("");
  };

  return (
    <AppShell eyebrow="Module 12 · Smart Spending" title="Budget Optimizer">
      <PageMotion className="space-y-8 pb-10">
        <SampleDataBanner message="Interactive budget preview: Adjust your monthly target or add sample December expenses to watch the charts update immediately." />

        <section className="grid gap-4 sm:grid-cols-3">
          <StatCard label="Monthly Target" value={formatCurrency(monthlyBudget)} accent="burgundy" />
          <StatCard label="December Spend" value={formatCurrency(decSpend)} helper={`${usagePct}% of budget used`} />
          <StatCard label="Remaining" value={formatCurrency(remaining)} accent={remaining < 500 ? "warning" : "sage"} />
        </section>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Chart */}
          <section className="border border-champagne bg-alabaster p-6 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="label-caps text-burgundy">Budget Usage</p>
                <h2 className="mt-1 font-display text-3xl font-medium text-espresso">
                  Monthly Spend vs. Target
                </h2>
              </div>
              <div className="w-40">
                <Input
                  label="Target (₹)"
                  type="number"
                  value={monthlyBudget}
                  onChange={(e) => setMonthlyBudget(Math.max(500, Number(e.target.value) || 0))}
                />
              </div>
            </div>

            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8DCD0" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#6A5D5E" }} axisLine={{ stroke: "#E8DCD0" }} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#6A5D5E" }} axisLine={false} tickLine={false} />
                  <Tooltip formatter={(v) => formatCurrency(Number(v ?? 0))} contentStyle={{ background: "#211719", border: "none", color: "#F8F4EF", fontSize: "12px" }} />
                  <Bar dataKey="spend" name="Spent" fill="#632E3B" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Log Expense Form */}
          <form onSubmit={addEntry} className="space-y-4 border border-champagne bg-alabaster p-6 lg:col-span-5">
            <p className="label-caps text-burgundy">Test Expense Log</p>
            <h2 className="font-display text-3xl font-medium text-espresso">
              Add Sample Purchase
            </h2>
            <Input
              label="Product Name"
              placeholder="e.g. Clear Brow Gel"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
            />
            <div className="grid grid-cols-2 gap-3">
              <Select
                label="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                options={[
                  { value: "Skincare", label: "Skincare" },
                  { value: "Base", label: "Base" },
                  { value: "Cheeks", label: "Cheeks" },
                  { value: "Lips", label: "Lips" },
                  { value: "Haircare", label: "Haircare" },
                ]}
              />
              <Input
                label="Amount (₹)"
                type="number"
                placeholder="450"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
            <Button type="submit" variant="burgundy" fullWidth leftIcon={<Plus className="h-4 w-4" />}>
              Add to December Spend
            </Button>

            <div className="border-t border-champagne pt-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-umber mb-2">
                Purchase Priority
              </p>
              <ul className="space-y-1.5 text-xs text-charcoal">
                <li>1. Replace expired <strong>Lip Oil</strong> (High)</li>
                <li>2. Plan replacement for <strong>SPF 50</strong> (Due Jan)</li>
                <li>3. Skip new blush — <strong>Dusty Rose</strong> still full</li>
              </ul>
            </div>
          </form>
        </div>

        {/* Affordable Alternatives */}
        <section className="grid gap-5 md:grid-cols-2">
          {AFFORDABLE_SWAPS.map((s) => (
            <div key={s.original} className="border border-champagne bg-champagne-soft/55 p-6">
              <Badge variant="sage">Save {formatCurrency(s.savings)}</Badge>
              <p className="mt-3 text-xs text-umber line-through">{s.original}</p>
              <p className="mt-1 font-display text-2xl font-medium text-espresso">{s.swap}</p>
            </div>
          ))}
        </section>
      </PageMotion>
    </AppShell>
  );
}
