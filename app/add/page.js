"use client";
import { useRouter } from "next/navigation";
import ExpenseForm from "../../components/ExpenseForm";
import { useExpenses } from "../../context/ExpenseContext";

export default function AddExpense() {
  const { addExpense } = useExpenses();
  const router = useRouter();

  return (
    <div className="space-y-6">
      <h1 className="text-center text-2xl font-bold">Add expense</h1>
      <ExpenseForm
        submitLabel="Add expense"
        onSubmit={async (expense) => {
          await addExpense(expense);
          router.push("/");
        }}
      />
    </div>
  );
}
