import { NextResponse } from "next/server";
import { db, clean } from "../../../lib/store";
import { validate } from "../../../lib/validate";

export async function GET() {
  return NextResponse.json(db.expenses);
}

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const errors = validate(body);
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 400 });
  const expense = { id: crypto.randomUUID(), ...clean(body) };
  db.expenses.unshift(expense);
  return NextResponse.json(expense, { status: 201 });
}
