import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Nuvra",
  description: "Payroll, employee records, and documents for modern small businesses.",
  openGraph: {
    title: "Nuvra",
    description: "Payroll, employee records, and documents for modern small businesses.",
    siteName: "Nuvra",
  },
  icons: {
    icon: "/assets/nuvra-icon.svg",
    shortcut: "/assets/nuvra-icon.svg",
    apple: "/assets/nuvra-icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
