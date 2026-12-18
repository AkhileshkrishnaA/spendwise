"use client";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import ExpenseForm from "../../../components/ExpenseForm";
import { useExpenses } from "../../../context/ExpenseContext";

export default function EditExpense() {
  const { id } = useParams();
  const router = useRouter();
  const { expenses, loading, updateExpense } = useExpenses();
  const expense = expenses.find((e) => e.id === id);

  if (loading) return <p className="text-center text-slate-500">Loading...</p>;
  if (!expense)
    return (
      <p className="text-center text-slate-500">
        Expense not found. <Link href="/" className="text-emerald-700 underline">Go back</Link>
      </p>
    );

  return (
    <div className="space-y-6">
      <h1 className="text-center text-2xl font-bold">Edit expense</h1>
      <ExpenseForm
        initial={expense}
        submitLabel="Save changes"
        onSubmit={async (data) => {
          await updateExpense(id, data);
          router.push("/");
        }}
      />
    </div>
  );
}
