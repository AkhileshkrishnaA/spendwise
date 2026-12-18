"use client";
import { useState } from "react";
import Button from "./Button";
import Card from "./Card";
import { request, useExpenses } from "../context/ExpenseContext";

export default function Insights() {
  const { expenses } = useExpenses();
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await request("/api/insights", { method: "POST", body: JSON.stringify({ expenses }) });
      setText(data.text);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-emerald-200 bg-emerald-50/50">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">AI saving coach</h2>
          <p className="text-sm text-slate-600">Gemini reviews your spending and tells you exactly where to cut.</p>
        </div>
        <Button onClick={generate} disabled={loading || !expenses.length}>
          {loading ? "Analysing..." : text ? "Refresh insights" : "Get insights"}
        </Button>
      </div>
      {error && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {text && <p className="mt-4 whitespace-pre-line text-sm leading-relaxed">{text}</p>}
    </Card>
  );
}
