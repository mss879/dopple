'use client';

import { useState } from 'react';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Twin Company', href: '/twin-company' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  return (
    <nav className="fixed left-1/2 top-6 z-50 -translate-x-1/2">
      <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/80 px-2 py-2 backdrop-blur-lg">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="rounded-full px-6 py-2 text-sm font-medium text-white/70 transition-all hover:bg-white/10 hover:text-white"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
