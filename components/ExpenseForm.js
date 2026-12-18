"use client";
import { useState } from "react";
import Button from "./Button";
import Card from "./Card";
import { CATEGORIES, validate } from "../lib/validate";

const emptyExpense = () => ({ title: "", amount: "", category: CATEGORIES[0], date: new Date().toISOString().slice(0, 10) });

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>
      {children}
      {error && <span className="mt-1 block text-sm text-red-600">{error}</span>}
    </label>
  );
}

const inputClass = "w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-emerald-500 focus:outline-none";

export default function ExpenseForm({ initial, submitLabel, onSubmit }) {
  const [form, setForm] = useState(initial ?? emptyExpense);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    setSaving(true);
    setServerError("");
    try {
      await onSubmit({ ...form, amount: Number(form.amount) });
    } catch (err) {
      setServerError(err.message);
      setSaving(false);
    }
  };

  return (
    <Card className="mx-auto max-w-lg">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Field label="Title" error={errors.title}>
          <input name="title" value={form.title} onChange={handleChange} className={inputClass} placeholder="e.g. Groceries" />
        </Field>
        <Field label="Amount (₹)" error={errors.amount}>
          <input name="amount" type="number" min="0" step="0.01" value={form.amount} onChange={handleChange} className={inputClass} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Category" error={errors.category}>
            <select name="category" value={form.category} onChange={handleChange} className={inputClass}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Date" error={errors.date}>
            <input name="date" type="date" value={form.date} onChange={handleChange} className={inputClass} />
          </Field>
        </div>
        {serverError && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{serverError}</p>}
        <Button type="submit" className="w-full" disabled={saving}>{saving ? "Saving..." : submitLabel}</Button>
      </form>
    </Card>
  );
}
