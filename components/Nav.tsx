"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const LINKS = [
  { href: "#problem", label: "Problem" },
  { href: "#platform", label: "Platform" },
  { href: "#differentiation", label: "Why ArmorIQ" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors ${
        scrolled
          ? "bg-white/85 backdrop-blur-md border-b border-stroke"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#" aria-label="ArmorIQ home" className="shrink-0">
          <Logo />
        </a>

        <ul className="hidden md:flex items-center gap-8 text-[14px] text-ink-muted">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="hover:text-ink transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#"
            className="text-[14px] text-ink-muted hover:text-ink transition-colors"
          >
            Sign in
          </a>
          <a
            href="#cta"
            className="inline-flex items-center gap-2 rounded-full bg-ink hover:bg-primary text-white text-[13px] font-medium px-4 py-2 transition-colors"
          >
            Request access
            <ArrowRight />
          </a>
        </div>

        <button
          className="md:hidden flex items-center justify-center w-10 h-10 -mr-2 text-ink"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block w-5 h-3.5">
            <span
              className={`absolute left-0 top-0 w-full h-[2px] bg-current transition-transform ${
                open ? "translate-y-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] bg-current transition-opacity ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 bottom-0 w-full h-[2px] bg-current transition-transform ${
                open ? "-translate-y-1.5 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 bg-white border-b border-stroke ${
          open ? "max-h-[480px]" : "max-h-0"
        }`}
      >
        <ul className="px-6 py-4 space-y-1">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-[15px] text-ink border-b border-stroke last:border-0"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-3 flex flex-col gap-3">
            <a
              href="#"
              onClick={() => setOpen(false)}
              className="text-[14px] text-ink-muted"
            >
              Sign in
            </a>
            <a
              href="#cta"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink text-white text-[14px] font-medium px-4 py-3"
            >
              Request access
              <ArrowRight />
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M3 8h10m0 0L9 4m4 4l-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
