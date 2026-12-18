# SpendWise

Expense tracker with an AI saving coach. Most people know they overspend but not where or by how much. SpendWise tracks every expense, shows where the money goes, and uses Google Gemini to point out the category to cut first, with specific saving tips that come with ₹ estimates.

## Features
- Add, edit, delete and filter expenses (full CRUD over REST API routes)
- Summary cards and category breakdown
- AI saving coach powered by Gemini
- Form validation on client and server
- Loading and error states throughout
- Responsive Tailwind UI (Flexbox + Grid)

## Tech
Next.js (App Router), React Hooks, Context API, Tailwind CSS, Fetch API, Gemini API.

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Put your Gemini key in `.env.local` (get one at https://aistudio.google.com/apikey).

## Deploy
Import the repo on Vercel and add `GEMINI_API_KEY` under Environment Variables.

## Structure
```
app/            pages (/, /add, /edit/[id]) and API routes (/api/expenses, /api/insights)
components/     Navbar, Button, Card, Summary, ExpenseCard, ExpenseForm, Insights
context/        ExpenseContext (shared state + CRUD calls)
lib/            validation, formatting, in-memory store
```
