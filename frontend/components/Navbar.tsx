"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { logout, getUser } from "@/lib/auth";
import { useState, useEffect } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<{ sub: string } | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setUser(getUser());
  }, [pathname]);

  const handleLogout = () => {
    logout();
    router.push("/signin");
  };

  if (!isClient) {
    return null;
  }

  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-white text-lg font-bold">
          Todo App
        </Link>
        <div>
          {user ? (
            <div className="flex items-center space-x-4">
              <span className="text-gray-300">Welcome, {user.sub}!</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="space-x-4">
              {pathname !== "/signin" && (
                <Link href="/signin" className="text-gray-300 hover:text-white">
                  Sign In
                </Link>
              )}
              {pathname !== "/signup" && (
                <Link href="/signup" className="text-gray-300 hover:text-white">
                  Sign Up
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
