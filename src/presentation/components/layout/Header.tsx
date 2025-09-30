"use client";

import { Film, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2 py-1"
            aria-label="CineHub Home"
          >
            <Film size={28} aria-hidden="true" />
            <span>CineHub</span>
          </Link>

          <div className="flex items-center gap-6" role="menubar">
            <div role="none">
              <Link
                href="/"
                role="menuitem"
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  pathname === "/"
                    ? "text-blue-600 dark:text-blue-400 font-semibold"
                    : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                }`}
                aria-current={pathname === "/" ? "page" : undefined}
              >
                <Film size={20} aria-hidden="true" />
                <span>Movies</span>
              </Link>
            </div>
            <div role="none">
              <Link
                href="/search"
                role="menuitem"
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  pathname === "/search"
                    ? "text-blue-600 dark:text-blue-400 font-semibold"
                    : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                }`}
                aria-current={pathname === "/search" ? "page" : undefined}
              >
                <Search size={20} aria-hidden="true" />
                <span>Search</span>
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
