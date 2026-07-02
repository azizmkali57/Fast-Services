"use client";

import { useState } from "react";
import { FaBars, FaTimes, FaCalendarAlt, FaChevronDown } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

const NAV_LINKS = [
  { label: "Home", href: "/home" },
  { label: "About Us", href: "/about-us" },
  {
    label: "Services",
    href: "/services",
    dropdown: [
      {
        label: "Washing Machine",
        href: "/services/washing-machine",
      },
      {
        label: "Refrigerator",
        href: "/services/refrigerator",
      },
      {
        label: "Microwave Oven",
        href: "/services/microwave-oven",
      },
      {
        label: "Air Conditioner",
        href: "/services/air-conditioner",
      },
    ],
  },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="relative h-12 w-32 sm:h-14 sm:w-40 md:h-16 md:w-48 lg:h-20 lg:w-60 flex-shrink-0">
            <Image
              src="/e-digitalmaster-logo.png"
              alt="Fast Service Center"
              fill
              className="object-contain"
              priority
            />
          </div>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link, i) => (
            <li
              key={link.label}
              className={`relative ${link.dropdown ? "group" : ""}`}
            >
              {link.dropdown ? (
                <>
                  <Link
                    href={link.href}
                    className={`flex items-center gap-1 text-sm font-semibold transition-colors hover:text-accent ${
                      i === 0 ? "text-accent" : "text-slate-700"
                    }`}
                  >
                    {link.label}
                    <FaChevronDown
                      size={12}
                      className="transition-transform duration-300 group-hover:rotate-180"
                    />
                  </Link>

                  {/* Dropdown */}
                  <div className="absolute left-0 top-full z-50 hidden w-64 rounded-xl border border-slate-200 bg-white py-2 shadow-xl group-hover:block">
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-orange-50 hover:text-orange-500"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <Link
                  href={link.href}
                  className={`text-sm font-semibold transition-colors hover:text-accent ${
                    i === 0 ? "text-accent" : "text-slate-700"
                  }`}
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="hidden items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-transform hover:scale-[1.03] hover:bg-accent-dark lg:inline-flex"
        >
          Book a Service <FaCalendarAlt size={14} />
        </Link>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="text-primary lg:hidden"
        >
          {open ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-slate-100 bg-white px-4 pb-4 lg:hidden">
          <ul className="flex flex-col gap-1 pt-2">
            {NAV_LINKS.map((link, i) => (
              <li key={link.label}>
                {link.dropdown ? (
                  <>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-md bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700"
                    >
                      {link.label}
                    </Link>

                    <div className="ml-4 mt-1 flex flex-col border-l border-slate-200">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="px-4 py-2 text-sm text-slate-600 hover:text-orange-500"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-md px-3 py-2 text-sm font-semibold ${
                      i === 0 ? "bg-primary/5 text-accent" : "text-slate-700"
                    }`}
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-bold text-white"
          >
            Book a Service <FaCalendarAlt size={14} />
          </Link>
        </div>
      )}
    </header>
  );
}