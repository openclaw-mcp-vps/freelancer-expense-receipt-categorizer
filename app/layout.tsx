import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReceiptAI – Auto-Categorize Freelancer Expenses",
  description: "Upload receipt photos and let AI categorize your expenses for tax deductions. Built for freelancers and independent contractors."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a8c2edbe-e0cb-4e1b-9c42-6f25d6f1c1e1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
