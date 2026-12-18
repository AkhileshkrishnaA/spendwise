import { NextResponse } from "next/server";

export async function POST(req) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ error: "GEMINI_API_KEY is not set on the server" }, { status: 500 });

  const { expenses } = await req.json().catch(() => ({}));
  if (!Array.isArray(expenses) || !expenses.length)
    return NextResponse.json({ error: "Add some expenses first" }, { status: 400 });

  const rows = expenses
    .slice(0, 200)
    .map((e) => `${e.date} | ${e.category} | ${e.title} | ₹${Number(e.amount)}`)
    .join("\n");

  const prompt = `You are a personal finance assistant for a user in India. Analyse these expenses and reply in plain text (no markdown) under 150 words with:
1. A two-line summary of where the money goes.
2. The one category to cut first and why.
3. Three specific, actionable saving tips, each with an estimated monthly saving in ₹.

Expenses (date | category | title | amount):
${rows}`;

  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    });
    const data = await res.json();
    if (!res.ok) return NextResponse.json({ error: data.error?.message || "AI request failed" }, { status: 502 });
    const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") || "No insights returned.";
    return NextResponse.json({ text });
  } catch {
    return NextResponse.json({ error: "Could not reach the AI service" }, { status: 502 });
  }
}
