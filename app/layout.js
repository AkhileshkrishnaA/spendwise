import "./globals.css";
import Navbar from "../components/Navbar";
import { ExpenseProvider } from "../context/ExpenseContext";

export const metadata = {
  title: "SpendWise",
  description: "Track expenses and get AI-powered saving tips",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-800 antialiased">
        <ExpenseProvider>
          <Navbar />
          <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        </ExpenseProvider>
      </body>
    </html>
  );
}
