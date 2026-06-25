import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "WorkFlow HRMS",
    template: "%s | WorkFlow HRMS",
  },
  description:
    "Enterprise HRMS platform for employee management, attendance, payroll, analytics and collaboration.",
  keywords: ["HRMS", "HR", "payroll", "attendance", "leave management"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} antialiased`}
        style={{
          fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
          background: "var(--bg-base)",
          color: "var(--text-primary)",
          minHeight: "100vh",
        }}
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}