"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { getToken } from "@/lib/auth";

export default function AuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const token = getToken();
    const publicPaths = ["/signin", "/signup", "/"];

    if (!token && !publicPaths.includes(pathname)) {
      router.replace("/signin");
    } else if (token && (pathname === "/" || pathname === "/signin" || pathname === "/signup")) {
      router.replace("/dashboard");
    }
  }, [pathname, router]);

  return <>{children}</>;
}
