"use client";

import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
  FaTools,
} from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const LINK_GROUPS = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Our Services",
    links: [
      { label: "Refrigerator Repair", href: "/services/refrigerator" },
      { label: "Washing Machine Repair", href: "/services/washing-machine" },
      { label: "Microwave Oven Repair", href: "/services/microwave-oven" },
      { label: "AC Repair & Service", href: "/services/air-conditioner" },
      { label: "Installation Services", href: "/services" },
    ],
  },
  {
    title: "Contact Us",
    type: "contact",
    links: [
      {
        icon: FaPhoneAlt,
        text: "+91 97536 95556",
        href: "tel:+919753695556",
      },
      {
        icon: FaEnvelope,
        text: "allwork7389@gmail.com",
        href: "mailto:allwork7389@gmail.com",
      },
      {
        icon: FaMapMarkerAlt,
        text: "145, Anurag Nagar, Near LIG Square, Indore, 452010",
        href: "https://www.google.com/maps/search/145,+Anurag+Nagar,+Near+LIG+Square,+Indore,+452010/@22.7050154,75.8595061,14z/data=!3m1!4b1?entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D",
      },
    ],
  },
  {
    title: "Legal",
    links: [{ label: "Privacy Policy", href: "/legal/privacy-policy" }],
  },
];

const SOCIALS = [
  { icon: FaFacebookF, bg: "bg-[#1877F2]", href: "https://facebook.com" },
  {
    icon: FaInstagram,
    bg: "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]",
    href: "https://instagram.com",
  },
  { icon: FaWhatsapp, bg: "bg-[#25D366]", href: "https://wa.me/919753695556" },
  { icon: FaYoutube, bg: "bg-[#FF0000]", href: "https://youtube.com" },
];

export default function Footer() {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (title) => {
    setOpenSection(openSection === title ? null : title);
  };

  return (
    <footer
      id="contact"
      className="bg-primary-dark px-4 pb-6 pt-12 text-white lg:px-8"
    >
      {/* ============ DESKTOP ============ */}
      <div className="hidden lg:block">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.3fr_0.85fr_1fr_1.1fr_0.7fr]">
            {/* Brand */}
            <div>
              <Link href="/" className="flex items-center gap-2">
                <div className="relative h-12 w-32 sm:h-14 sm:w-40 md:h-16 md:w-48 lg:h-20 lg:w-60 flex-shrink-0">
                  <Image
                    src="/e-digitalmaster-logo-Photoroom.png"
                    alt="Fast Service Center"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
                Fast Service Center is your trusted partner
                <br />
                for all home appliance repair &amp; installation
                <br />
                needs. We repair, you relax.
              </p>
              <div className="mt-5 flex gap-3">
                {SOCIALS.map(({ icon: Icon, bg, href }, i) => (
                  <Link
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-white ${bg}`}
                  >
                    <Icon size={15} />
                  </Link>
                ))}
              </div>
            </div>

            {LINK_GROUPS.map((group) => (
              <div key={group.title}>
                <h4 className="text-sm font-bold text-white">{group.title}</h4>

                <ul className="mt-4 flex flex-col gap-3">
                  {group.type === "contact"
                    ? group.links.map(({ icon: Icon, text, href }) => (
                        <li key={text}>
                          <Link
                            href={href}
                            target={href.startsWith("http") ? "_blank" : undefined}
                            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="flex items-start gap-3 text-sm text-white/60 transition hover:text-accent"
                          >
                            <Icon size={13} className="mt-1 shrink-0 text-accent" />
                            <span>{text}</span>
                          </Link>
                        </li>
                      ))
                    : group.links.map(({ label, href }) => (
                        <li key={label}>
                          <Link
                            href={href}
                            className="text-sm text-white/60 transition hover:text-accent"
                          >
                            {label}
                          </Link>
                        </li>
                      ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/50">
            © 2026 Fast Service Center. All Rights Reserved.
          </div>
        </div>
      </div>

      {/* ============ MOBILE ============ */}
      <div className="lg:hidden">
        {/* Logo */}
        <div className="flex flex-col items-center text-center">
          <div className="relative h-16 w-44">
            <Image
              src="/e-digitalmaster-logo-Photoroom.png"
              alt="logo"
              fill
              className="object-contain"
            />
          </div>

          <p className="mt-4 text-sm leading-6 text-white/70">
            Fast Service Center is your trusted partner for home appliance
            repair & installation needs.
            <br />
            We repair, you relax.
          </p>

          <div className="mt-6 flex gap-3">
            {SOCIALS.map(({ icon: Icon, bg, href }, i) => (
              <Link
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex h-10 w-10 items-center justify-center rounded-full text-white ${bg}`}
              >
                <Icon size={16} />
              </Link>
            ))}
          </div>
        </div>

        {/* Accordion */}
        <div className="mt-8 divide-y divide-white/10">
          {LINK_GROUPS.map((group) => (
            <div key={group.title}>
              <button
                onClick={() => toggleSection(group.title)}
                className="flex w-full items-center justify-between py-5"
              >
                <span className="font-semibold">{group.title}</span>

                {openSection === group.title ? (
                  <FaChevronUp />
                ) : (
                  <FaChevronDown />
                )}
              </button>

              {openSection === group.title && (
                <div className="pb-5">
                  {group.type === "contact"
                    ? group.links.map(({ icon: Icon, text, href }) => (
                        <Link
                          key={text}
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="mb-3 flex gap-3 text-sm text-white/70 transition-colors hover:text-accent"
                        >
                          <Icon className="mt-1 shrink-0 text-accent" />
                          {text}
                        </Link>
                      ))
                    : group.links.map(({ label, href }) => (
                        <Link
                          key={label}
                          href={href}
                          className="mb-3 block text-sm text-white/70 transition-colors hover:text-accent"
                        >
                          {label}
                        </Link>
                      ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 border-t border-white/10 pt-6 text-center text-xs text-white/50">
          © 2026 Fast Service Center. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}