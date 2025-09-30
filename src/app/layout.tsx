import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import type { Metadata } from "next";
import { GlobalErrorBoundary } from "@/presentation/components/error/GlobalErrorBoundary";
import { Header } from "@/presentation/components/layout/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CineHub - Discover Amazing Movies",
  description: "Your ultimate movie discovery platform powered by Next.js 15",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 dark:bg-gray-900`}
      >
        <GlobalErrorBoundary>
          <Header />
          {children}
        </GlobalErrorBoundary>
      </body>
    </html>
  );
}
