"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatCurrency } from "@/lib/utils";
import type { BeautyProduct, SpendingEntry } from "@/types";

const CHART_COLORS = [
  "#632E3B",
  "#B78378",
  "#211719",
  "#8C5A64",
  "#CBB6A6",
  "#7D5529",
];

export function DashboardCharts({
  products,
  spending,
}: {
  products: BeautyProduct[];
  spending: SpendingEntry[];
}) {
  const categoryMap = new Map<string, number>();
  products.forEach((p) => {
    const label = p.category.charAt(0).toUpperCase() + p.category.slice(1);
    categoryMap.set(label, (categoryMap.get(label) ?? 0) + 1);
  });
  const categoryData = Array.from(categoryMap.entries())
    .map(([category, count]) => ({ category, count }))
    .slice(0, 6);

  const monthOrder = ["Aug", "Sep", "Oct", "Nov", "Dec"];
  const spendingData = monthOrder.map((month) => ({
    month,
    total: spending
      .filter((s) => s.month === month)
      .reduce((acc, item) => acc + item.amount, 0),
  }));

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="border border-champagne bg-alabaster p-6">
        <div className="mb-5 flex items-end justify-between border-b border-champagne pb-3">
          <div>
            <p className="label-caps text-burgundy">Inventory</p>
            <h3 className="mt-1 font-display text-2xl font-medium text-espresso">
              Category Distribution
            </h3>
          </div>
          <span className="text-[11px] uppercase tracking-[0.16em] text-umber">
            {products.length} items
          </span>
        </div>

        <div className="h-[240px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={categoryData}
              margin={{ top: 8, right: 8, left: -24, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E8DCD0" vertical={false} />
              <XAxis
                dataKey="category"
                tick={{ fontSize: 11, fill: "#6A5D5E" }}
                axisLine={{ stroke: "#E8DCD0" }}
                tickLine={false}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 11, fill: "#6A5D5E" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "#211719",
                  border: "none",
                  color: "#F8F4EF",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="count" radius={[2, 2, 0, 0]}>
                {categoryData.map((entry, idx) => (
                  <Cell
                    key={entry.category}
                    fill={CHART_COLORS[idx % CHART_COLORS.length]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="border border-champagne bg-alabaster p-6">
        <div className="mb-5 flex items-end justify-between border-b border-champagne pb-3">
          <div>
            <p className="label-caps text-burgundy">Spending Trend</p>
            <h3 className="mt-1 font-display text-2xl font-medium text-espresso">
              Monthly Beauty Spend
            </h3>
          </div>
          <span className="text-[11px] uppercase tracking-[0.16em] text-umber">
            INR (₹)
          </span>
        </div>

        <div className="h-[240px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={spendingData}
              margin={{ top: 8, right: 10, left: -8, bottom: 0 }}
            >
              <defs>
                <linearGradient id="veyraSpendFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#632E3B" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#632E3B" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8DCD0" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "#6A5D5E" }}
                axisLine={{ stroke: "#E8DCD0" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#6A5D5E" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `₹${v}`}
              />
              <Tooltip
                formatter={(value) => formatCurrency(Number(value ?? 0))}
                contentStyle={{
                  background: "#211719",
                  border: "none",
                  color: "#F8F4EF",
                  fontSize: "12px",
                }}
              />
              <Area
                type="monotone"
                dataKey="total"
                stroke="#632E3B"
                strokeWidth={2}
                fill="url(#veyraSpendFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
