"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-light">
          <span className="text-amber-500">Work</span>Space
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          <Link 
            href="/browse" 
            className={`hover:text-amber-500 transition-colors ${
              pathname === '/browse' ? 'text-amber-500' : 'text-gray-700'
            }`}
          >
            Browse
          </Link>
          <Link 
            href="/dashboard" 
            className={`hover:text-amber-500 transition-colors ${
              pathname === '/dashboard' ? 'text-amber-500' : 'text-gray-700'
            }`}
          >
            Dashboard
          </Link>
        </nav>
      </div>
    </header>
  );
}