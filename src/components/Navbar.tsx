'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { JOB_TYPES } from '@/lib/constants';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prepOpen, setPrepOpen] = useState(false);

  const isActive = (path: string) => pathname === path;
  const isPrepActive = pathname.startsWith('/prep');

  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold tracking-tight">
            Application Tracker + Prep
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors ${
                isActive('/') ? 'text-white border-b-2 border-blue-400 pb-1' : 'text-slate-300 hover:text-white'
              }`}
            >
              Tracker
            </Link>

            {/* Prep dropdown */}
            <div className="relative">
              <button
                onClick={() => setPrepOpen(!prepOpen)}
                onBlur={() => setTimeout(() => setPrepOpen(false), 150)}
                className={`text-sm font-medium transition-colors ${
                  isPrepActive ? 'text-white border-b-2 border-blue-400 pb-1' : 'text-slate-300 hover:text-white'
                }`}
              >
                Prep Guides
                <svg className="inline-block w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {prepOpen && (
                <div className="absolute top-full mt-2 w-48 bg-white rounded-lg shadow-lg py-2 text-slate-900">
                  {JOB_TYPES.map((jt) => (
                    <Link
                      key={jt.slug}
                      href={`/prep/${jt.slug}`}
                      className={`block px-4 py-2 text-sm hover:bg-slate-100 ${
                        isActive(`/prep/${jt.slug}`) ? 'font-semibold text-blue-600' : ''
                      }`}
                    >
                      {jt.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2 rounded text-sm ${
                isActive('/') ? 'bg-slate-700 text-white' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              Tracker
            </Link>
            <div className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase">Prep Guides</div>
            {JOB_TYPES.map((jt) => (
              <Link
                key={jt.slug}
                href={`/prep/${jt.slug}`}
                onClick={() => setMobileOpen(false)}
                className={`block px-6 py-2 rounded text-sm ${
                  isActive(`/prep/${jt.slug}`) ? 'bg-slate-700 text-white' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {jt.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
