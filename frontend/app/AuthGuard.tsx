"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { getToken } from "@/lib/auth";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const publicPaths = ["/signin", "/signup", "/"];

  useEffect(() => {
    const token = getToken();

    if (!token && !publicPaths.includes(pathname)) {
      router.replace("/signin");
    }

    if (token && publicPaths.includes(pathname)) {
      router.replace("/dashboard");
    }
  }, [pathname, router]);

  return <>{children}</>;
}
