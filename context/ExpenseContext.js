"use client";
import { createContext, useContext, useEffect, useState } from "react";

const ExpenseContext = createContext(null);

export async function request(url, options = {}) {
  const res = await fetch(url, { headers: { "Content-Type": "application/json" }, ...options });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || Object.values(data.errors || {})[0] || "Request failed");
  return data;
}

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    request("/api/expenses")
      .then(setExpenses)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const addExpense = async (expense) => {
    const created = await request("/api/expenses", { method: "POST", body: JSON.stringify(expense) });
    setExpenses((prev) => [created, ...prev]);
  };

  const updateExpense = async (id, expense) => {
    const updated = await request(`/api/expenses/${id}`, { method: "PUT", body: JSON.stringify(expense) });
    setExpenses((prev) => prev.map((e) => (e.id === id ? updated : e)));
  };

  const deleteExpense = async (id) => {
    await request(`/api/expenses/${id}`, { method: "DELETE" });
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <ExpenseContext.Provider value={{ expenses, loading, error, addExpense, updateExpense, deleteExpense }}>
      {children}
    </ExpenseContext.Provider>
  );
}

export const useExpenses = () => useContext(ExpenseContext);
