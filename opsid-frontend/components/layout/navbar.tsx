"use client";

import Link from "next/link";
import {ChevronDown, ArrowRight, Menu} from "lucide-react";
import Image from "next/image";

const navLinks = [
  {name: "Home", href: "/", active: true},
  {name: "Features", href: "#features"},
  {name: "Solutions", href: "#solutions", dropdown: true},
  {name: "Pricing", href: "#pricing"},
  {name: "Resources", href: "#resources"},
  {name: "Contact", href: "#contact"},
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E9EEF8] bg-white/95 backdrop-blur-md">
      <nav className="mx-auto flex h-21 max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Logo */}

<Link
  href="/"
  className="flex shrink-0 items-center"
>
  <Image
    src="/images/logo.png"
    alt="SpaceSense Logo"
    width={180}
    height={60}
    priority
    className= "block h-auto w-[180px] sm:w-[200px] lg:w-[240px] object-contain"
  />
</Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center gap-1 rounded-full px-3 py-2 text-[17px] font-semibold transition-colors ${
                link.active
                  ? "bg-[#E5EDFF] text-[#145DFF]"
                  : "text-[#172344] hover:bg-[#F1F5FF] hover:text-[#145DFF]"
              }`}
            >
              {link.name}
              {link.dropdown && <ChevronDown size={13} />}
            </Link>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/login"
            className="flex items-center gap-2 rounded-xl border border-[#B9CCFF] px-3 py-2 text-[18px] font-semibold text-[#172344] transition hover:bg-[#F3F6FF]"
          >
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#145DFF] text-[10px] text-[#145DFF]">
              ✓
            </span>
            Sign In
          </Link>

          <Link
            href="/get-started"
            className="flex items-center gap-2 rounded-xl bg-[#145DFF] px-4 py-2.5 text-[18px] font-semibold text-white shadow-sm transition hover:bg-[#104BCB]"
          >
            Get Started
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="rounded-2xl p-2 text-[#172344] hover:bg-[#F1F5FF] md:hidden"
          aria-label="Open menu"
        >
          <Menu size={23} />
        </button> 
      </nav>
    </header>
  );
}
