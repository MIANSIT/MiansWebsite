"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Download, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "./ThemeProvider";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/#projects" },
  { label: "Product", href: "/#products" },
  { label: "Case Studies", href: "/#case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Brand", href: "/brand-guideline" },
  { label: "Contact", href: "/contact" },
];

const profilePdf = "/assets/mians-company-profile.pdf";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // dark theme = white logo, light theme = dark/inverted logo
  const logoSrc =
    theme === "light" ? "/logos/logo.svg" : "/logos/logo-inverted.svg";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 nav-blur transition-all duration-500 ${scrolled ? "py-3 border-b" : "py-5"}`}
      style={{
        background: scrolled
          ? "color-mix(in srgb, var(--bg) 85%, transparent)"
          : "transparent",
        borderColor: "var(--border)",
      }}
    >
      <div className='max-w-7xl mx-auto px-6 flex items-center justify-between'>
        {/* Logo */}
        <Link href='/' className='flex items-center flex-shrink-0 group'>
          <Image
            src={logoSrc}
            alt='MIANS'
            width={94}
            height={36}
            priority
            className='transition-opacity duration-200 group-hover:opacity-80'
            style={{ objectFit: "contain" }}
          />
        </Link>

        {/* Desktop nav */}
        <nav className='hidden lg:flex items-center gap-5 xl:gap-7'>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className='font-hind text-sm link-hover hover-underline'
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className='flex items-center gap-3'>
          <ThemeToggle />
          <a
            href={profilePdf}
            download
            aria-label='Download company profile (PDF)'
            title='Download company profile (PDF)'
            className='!hidden lg:!inline-flex btn-outline gap-2 px-3 xl:px-4 py-2.5 text-sm'
          >
            <Download size={16} aria-hidden />
            <span className='hidden xl:inline'>Company Profile</span>
          </a>
          <Link
            href='/contact'
            className='!hidden lg:!inline-flex btn-primary px-5 py-2.5 text-sm'
          >
            Start a Project
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className='lg:hidden p-1'
            style={{ color: "var(--text-primary)" }}
            aria-label='Toggle menu'
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <nav
          className='flex flex-col px-6 pb-6 pt-4 border-t'
          style={{ background: "var(--bg)", borderColor: "var(--border)" }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className='font-hind py-3 border-b text-sm link-hover'
              style={{ borderColor: "var(--border)" }}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={profilePdf}
            download
            onClick={() => setOpen(false)}
            className='btn-outline justify-center gap-2 mt-5 px-6 py-3 text-sm'
          >
            <Download size={16} aria-hidden />
            Company Profile (PDF)
          </a>
          <Link
            href='/contact'
            onClick={() => setOpen(false)}
            className='btn-primary mt-3 px-6 py-3 text-sm text-center'
          >
            Start a Project
          </Link>
        </nav>
      </div>
    </header>
  );
}
