globalThis.expenses ??= [
  { id: "1", title: "Monthly groceries", amount: 4200, category: "Food", date: "2026-12-02" },
  { id: "2", title: "Swiggy orders", amount: 2600, category: "Food", date: "2026-12-08" },
  { id: "3", title: "Metro card recharge", amount: 800, category: "Transport", date: "2026-12-03" },
  { id: "4", title: "Electricity bill", amount: 1900, category: "Bills", date: "2026-12-05" },
  { id: "5", title: "Netflix + Spotify", amount: 768, category: "Entertainment", date: "2026-12-01" },
  { id: "6", title: "Sneakers", amount: 3500, category: "Shopping", date: "2026-12-10" },
];

export const db = globalThis;

export const clean = (body) => ({
  title: body.title.trim(),
  amount: Number(body.amount),
  category: body.category,
  date: body.date,
});
