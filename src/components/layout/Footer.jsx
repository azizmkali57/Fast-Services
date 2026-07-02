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
    links: ["Home", "About Us", "Services", "Contact Us"],
  },
  {
    title: "Our Services",
    links: [
      "Refrigerator Repair",
      "Washing Machine Repair",
      "Microwave Oven Repair",
      "AC Repair & Service",
      "Installation Services",
    ],
  },
  // {
  //   title: "Support",
  //   links: [
  //     "Book a Service",
  //     "Track Your Service",
  //     "FAQs",
  //     "Terms & Conditions",
  //     "Privacy Policy",
  //   ],
  // },
  {
    title: "Contact Us",
    type: "contact",
    links: [
      {
        icon: FaPhoneAlt,
        text: "+91 98765 43210",
      },
      {
        icon: FaEnvelope,
        text: "info@fastservicecenter.com",
      },
      {
        icon: FaMapMarkerAlt,
        text: "123, Green Park, New Delhi - 110016",
      },
    ],
  },
];

const SOCIALS = [
  { icon: FaFacebookF, bg: "bg-[#1877F2]" },
  {
    icon: FaInstagram,
    bg: "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]",
  },
  { icon: FaWhatsapp, bg: "bg-[#25D366]" },
  { icon: FaYoutube, bg: "bg-[#FF0000]" },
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
      <div className="hidden lg:block">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            {/* Logo */}
            <Link href="#home" className="flex items-center gap-2">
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
              {SOCIALS.map(({ icon: Icon, bg }, i) => (
                <a
                  key={i}
                  href="/"
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-white ${bg}`}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {LINK_GROUPS.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-bold text-white">{group.title}</h4>

              <ul className="mt-4 flex flex-col gap-3">
                {group.type === "contact"
                  ? group.links.map(({ icon: Icon, text }) => (
                      <li
                        key={text}
                        className="flex items-start gap-3 text-sm text-white/60"
                      >
                        <Icon size={13} className="mt-1 shrink-0 text-accent" />
                        <span>{text}</span>
                      </li>
                    ))
                  : group.links.map((link) => (
                      <li key={link}>
                        <a
                          href="/"
                          className="text-sm text-white/60 transition hover:text-accent"
                        >
                          {link}
                        </a>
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
      Fast Service Center is your trusted partner
      for home appliance repair &
      installation needs.
      <br />
      We repair, you relax.
    </p>

    <div className="mt-6 flex gap-3">
      {SOCIALS.map(({ icon: Icon, bg }, i) => (
        <a
          key={i}
          href="/"
          className={`flex h-10 w-10 items-center justify-center rounded-full text-white ${bg}`}
        >
          <Icon size={16} />
        </a>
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

          <span className="font-semibold">
            {group.title}
          </span>

          {openSection === group.title ? (
            <FaChevronUp />
          ) : (
            <FaChevronDown />
          )}

        </button>

        {openSection === group.title && (

          <div className="pb-5">

            {group.type === "contact"
              ? group.links.map(({ icon: Icon, text }) => (

                  <div
                    key={text}
                    className="mb-3 flex gap-3 text-sm text-white/70"
                  >
                    <Icon
                      className="mt-1 text-accent"
                    />
                    {text}
                  </div>

                ))
              : group.links.map((item) => (

                  <a
                    key={item}
                    href="/"
                    className="mb-3 block text-sm text-white/70"
                  >
                    {item}
                  </a>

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
