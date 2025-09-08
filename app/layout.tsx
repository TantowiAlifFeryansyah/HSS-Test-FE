import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TODO App (Next.js)",
  description: "Frontend simple untuk TODO API (JSON storage)",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <div className="min-h-dvh">
          <header className="border-b border-slate-800">
            <div className="mx-auto max-w-3xl p-4">
              <h1 className="text-2xl font-bold">TODO App</h1>
            </div>
          </header>
          <main className="mx-auto max-w-3xl p-4 space-y-6">{children}</main>
          <footer className="mx-auto max-w-3xl p-4 text-xs text-slate-500">
            <p>
              Tantowi Alif Feryansyah
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
