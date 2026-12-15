"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "About", href: "/about" },
    { name: "Specialities", href: "/specialities" },
    { name: "Facilities", href: "/facilities" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#124B7A] text-xl font-bold text-white">
            A+
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#124B7A]">APEX HOSPITAL</h1>
            <p className="text-[10px] font-semibold tracking-wider text-[#C62828]">
              MULTISPECIALITY & CHILD CARE
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-slate-700 hover:text-[#124B7A]">
              {link.name}
            </Link>
          ))}
          <Link href="/appointment" className="rounded-lg bg-[#2165A3] px-6 py-3 text-sm font-semibold text-white hover:bg-[#124B7A]">
            Book Now
          </Link>
        </nav>

        <button onClick={() => setOpen(!open)} className="text-[#124B7A] md:hidden" aria-label="Toggle navigation" aria-expanded={open}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-4 border-t px-6 py-5 md:hidden">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.name}
            </Link>
          ))}
          <Link href="/appointment" onClick={() => setOpen(false)} className="rounded-lg bg-[#2165A3] px-4 py-3 text-center font-semibold text-white">
            Book Now
          </Link>
        </nav>
      )}
    </header>
  );
}
