"use client";
import Link from "next/link";
import { useState } from "react";
import Button from "./Button";
import Card from "./Card";
import { formatINR } from "../lib/format";
import { useExpenses } from "../context/ExpenseContext";

export default function ExpenseCard({ expense }) {
  const { deleteExpense } = useExpenses();
  const [deleting, setDeleting] = useState(false);
  const { id, title, amount, category, date } = expense;

  const handleDelete = async () => {
    if (!confirm(`Delete "${title}"?`)) return;
    setDeleting(true);
    try {
      await deleteExpense(id);
    } catch (e) {
      alert(e.message);
      setDeleting(false);
    }
  };

  return (
    <Card className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-slate-500">{new Date(date).toLocaleDateString("en-IN", { dateStyle: "medium" })}</p>
        </div>
        <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">{category}</span>
      </div>
      <p className="text-xl font-semibold">{formatINR(amount)}</p>
      <div className="flex gap-2">
        <Link
          href={`/edit/${id}`}
          className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-center text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          Edit
        </Link>
        <Button variant="danger" className="flex-1" onClick={handleDelete} disabled={deleting}>
          {deleting ? "Deleting..." : "Delete"}
        </Button>
      </div>
    </Card>
  );
}
