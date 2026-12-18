"use client";
import Link from "next/link";
import { useState } from "react";
import ExpenseCard from "../components/ExpenseCard";
import Insights from "../components/Insights";
import Summary from "../components/Summary";
import { useExpenses } from "../context/ExpenseContext";
import { CATEGORIES } from "../lib/validate";

export default function Dashboard() {
  const { expenses, loading, error } = useExpenses();
  const [filter, setFilter] = useState("All");

  if (loading) return <p className="text-center text-slate-500">Loading expenses...</p>;
  if (error) return <p className="rounded-lg bg-red-50 p-4 text-red-700">{error}</p>;

  const visible = filter === "All" ? expenses : expenses.filter((e) => e.category === filter);

  return (
    <div className="space-y-8">
      <Summary expenses={expenses} />
      <Insights />
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">Your expenses</h2>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            {["All", ...CATEGORIES].map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        {visible.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((expense) => <ExpenseCard key={expense.id} expense={expense} />)}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center">
            <p className="mb-4 text-slate-500">No expenses here yet.</p>
            <Link href="/add" className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700">
              Add your first expense
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
