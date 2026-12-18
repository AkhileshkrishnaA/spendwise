import { NextResponse } from "next/server";
import { db, clean } from "../../../../lib/store";
import { validate } from "../../../../lib/validate";

const notFound = () => NextResponse.json({ error: "Expense not found" }, { status: 404 });

export async function PUT(req, { params }) {
  const { id } = await params;
  const index = db.expenses.findIndex((e) => e.id === id);
  if (index < 0) return notFound();
  const body = await req.json().catch(() => ({}));
  const errors = validate(body);
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 400 });
  db.expenses[index] = { id, ...clean(body) };
  return NextResponse.json(db.expenses[index]);
}

export async function DELETE(_req, { params }) {
  const { id } = await params;
  const index = db.expenses.findIndex((e) => e.id === id);
  if (index < 0) return notFound();
  db.expenses.splice(index, 1);
  return NextResponse.json({ ok: true });
}
