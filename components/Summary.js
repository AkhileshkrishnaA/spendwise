import Card from "./Card";
import { formatINR } from "../lib/format";

export default function Summary({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const byCategory = expenses.reduce((acc, e) => ({ ...acc, [e.category]: (acc[e.category] || 0) + e.amount }), {});
  const sorted = Object.entries(byCategory).sort((a, b) => b[1] - a[1]);

  const stats = [
    { label: "Total spent", value: formatINR(total) },
    { label: "Expenses", value: expenses.length },
    { label: "Top category", value: sorted[0]?.[0] ?? "—" },
  ];

  return (
    <section className="grid gap-4 md:grid-cols-3">
      {stats.map(({ label, value }) => (
        <Card key={label}>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-1 text-2xl font-semibold">{value}</p>
        </Card>
      ))}
      {sorted.length > 0 && (
        <Card className="md:col-span-3">
          <p className="mb-3 text-sm font-medium text-slate-600">Spending by category</p>
          <ul className="space-y-2">
            {sorted.map(([category, amount]) => (
              <li key={category} className="flex items-center gap-3 text-sm">
                <span className="w-28 shrink-0">{category}</span>
                <div className="h-2 flex-1 rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-emerald-500" style={{ width: `${(amount / total) * 100}%` }} />
                </div>
                <span className="w-24 shrink-0 text-right font-medium">{formatINR(amount)}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </section>
  );
}
