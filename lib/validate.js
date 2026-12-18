export const CATEGORIES = ["Food", "Transport", "Shopping", "Bills", "Health", "Entertainment", "Other"];

export function validate(expense) {
  const errors = {};
  if (!String(expense.title ?? "").trim()) errors.title = "Title is required";
  if (!(Number(expense.amount) > 0)) errors.amount = "Amount must be greater than 0";
  if (!CATEGORIES.includes(expense.category)) errors.category = "Pick a valid category";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(expense.date ?? "")) errors.date = "Date is required";
  return errors;
}
