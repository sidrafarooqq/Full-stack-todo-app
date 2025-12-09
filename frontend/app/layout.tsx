"use client";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { getToken } from "@/lib/auth";

const inter = Inter({ subsets: ["latin"] });

// Metadata is defined outside the component for Next.js app router
export const metadata = {
  title: "Todo App",
  description: "A full-stack todo application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const token = getToken();
    const publicPaths = ["/signin", "/signup", "/"]; // Paths accessible without auth

    if (!token && !publicPaths.includes(pathname)) {
      // If no token and not on a public path, redirect to signin
      router.replace("/signin");
    } else if (token && (pathname === "/" || pathname === "/signin" || pathname === "/signup")) {
      // If token exists and on a public path (like root or auth pages), redirect to dashboard
      router.replace("/dashboard");
    }
  }, [pathname, router]);

  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
