'use client';

import Link from 'next/link';
import { useState } from 'react';
import { MAIN_NAVIGATION } from '@/config/navigation';

export default function Header() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold">
            MAYBELLINE
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {MAIN_NAVIGATION.map((item) => (
              <div
                key={item.label}
                onMouseEnter={() => setActiveMenu(item.label)}
                onMouseLeave={() => setActiveMenu(null)}
                className="relative py-4"
              >
                <Link
                  href={item.href}
                  className="text-sm font-medium hover:text-pink-600 transition-colors block"
                >
                  {item.label}
                </Link>

                {/* Dropdown - overlap with parent to prevent gap */}
                {item.subcategories && activeMenu === item.label && (
                  <div className="absolute top-full left-0 -mt-2 pt-2 w-48 z-50">
                    <div className="bg-white shadow-lg border border-gray-200 rounded-md py-2">
                      {item.subcategories.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          className="block px-4 py-2 text-sm hover:bg-gray-50 transition-colors"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
