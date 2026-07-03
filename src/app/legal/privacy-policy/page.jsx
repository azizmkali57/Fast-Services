"use client"

import Link from "next/link";
import {
  FaChevronRight,
  FaHome,
  FaDatabase,
  FaCogs,
  FaShareAlt,
  FaLock,
  FaCookieBite,
  FaExternalLinkAlt,
  FaUserShield,
  FaSyncAlt,
  FaPhoneAlt,
  FaHeadset,
} from "react-icons/fa";

const SECTIONS = [
  {
    id: "information-we-collect",
    icon: FaDatabase,
    title: "Information We Collect",
    body: (
      <>
        <p>
          When you contact us or book a service, we may collect your name,
          mobile number, residential or service address, details about your
          appliance and service request, and any other information you
          choose to share with us.
        </p>
        <p className="mt-3">
          We may also collect non-personal data — browser type, device
          information, IP address, and website usage patterns — to help us
          improve our website and services.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-your-information",
    icon: FaCogs,
    title: "How We Use Your Information",
    body: (
      <>
        <p>Your information helps us to:</p>
        <ul className="mt-3 flex flex-col gap-2">
          {[
            "Schedule and manage service appointments",
            "Respond to inquiries and service requests",
            "Provide appliance repair and maintenance services",
            "Improve our website and customer experience",
            "Send service updates or appointment confirmations",
            "Maintain internal business records",
            "Comply with legal obligations when required",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3">
          We use your information only for legitimate business purposes
          related to our services.
        </p>
      </>
    ),
  },
  {
    id: "information-sharing",
    icon: FaShareAlt,
    title: "Information Sharing",
    body: (
      <>
        <p>
          Fast Service Centre does not sell, rent, or trade your personal
          information to third parties. We only share your information when:
        </p>
        <ul className="mt-3 flex flex-col gap-2">
          {[
            "It is necessary to provide the requested service.",
            "Required by law or legal authorities.",
            "Needed to protect our legal rights or prevent fraudulent activity.",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "data-security",
    icon: FaLock,
    title: "Data Security",
    body: (
      <p>
        We take appropriate technical and organizational measures to
        safeguard your personal information against unauthorized access,
        misuse, alteration, or disclosure. That said, no method of
        electronic transmission or online storage can be guaranteed to be
        completely secure.
      </p>
    ),
  },
  {
    id: "cookies",
    icon: FaCookieBite,
    title: "Cookies",
    body: (
      <p>
        Our website may use cookies and similar technologies to improve
        user experience, analyze traffic, and enhance functionality. You
        can disable cookies at any time through your browser settings.
      </p>
    ),
  },
  {
    id: "third-party-links",
    icon: FaExternalLinkAlt,
    title: "Third-Party Links",
    body: (
      <p>
        Our website may link to third-party sites for your convenience. We
        aren&apos;t responsible for the privacy practices, content, or
        policies of those external websites, and we encourage you to review
        their privacy policies before sharing any information.
      </p>
    ),
  },
  {
    id: "your-rights",
    icon: FaUserShield,
    title: "Your Rights",
    body: (
      <>
        <p>You have the right to:</p>
        <ul className="mt-3 flex flex-col gap-2">
          {[
            "Request access to your personal information.",
            "Request correction of inaccurate information.",
            "Request deletion of your personal data where applicable.",
            "Contact us with any concerns about your privacy.",
          ].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3">
          We&apos;ll make reasonable efforts to respond to your requests in
          line with applicable laws.
        </p>
      </>
    ),
  },
  {
    id: "changes-to-this-policy",
    icon: FaSyncAlt,
    title: "Changes to This Privacy Policy",
    body: (
      <p>
        Fast Service Centre may update or modify this Privacy Policy at any
        time. Changes will be posted on this page along with the updated
        effective date, so we encourage you to review it periodically.
      </p>
    ),
  },
];

function SpeedMark({ className = "" }) {
  return (
    <svg viewBox="0 0 64 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 32 L28 4" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity="0.25" />
      <path d="M10 36 L38 8" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
      <path d="M20 40 L48 12" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-white pb-20 font-body text-slate-700 lg:pb-0">
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-primary-dark">
        <div className="pointer-events-none absolute -right-14 -top-10 h-64 w-64 text-accent opacity-90 lg:h-80 lg:w-80">
          <SpeedMark className="h-full w-full" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.08),transparent_45%)]" />

        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-10 lg:px-8 lg:pb-20 lg:pt-14">
          <div className="flex items-center gap-2 text-xs font-semibold text-white/50">
            <FaHome size={11} />
            <span>Home</span>
            <FaChevronRight size={8} />
            <span className="text-accent">Privacy Policy</span>
          </div>

          <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
            Effective Date: July 2, 2026
          </span>
          <h1 className="mt-5 max-w-2xl font-display text-[2.4rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Privacy Policy
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/60 sm:text-base">
            At Fast Service Centre, we&apos;re committed to protecting your
            privacy. Here&apos;s how we collect, use, store, and protect
            your information when you visit our website or use our home
            appliance repair services in Indore.
          </p>
        </div>

        <div
          className="absolute inset-x-0 bottom-0 h-10 bg-white lg:h-14"
          style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }}
        />
      </section>

      {/* ============ CONTENT ============ */}
      <section className="bg-white px-4 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[0.85fr_2fr] lg:gap-16">
          {/* sticky table of contents */}
          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              On This Page
            </p>
            <nav className="mt-4 flex flex-col gap-1 border-l border-slate-100">
              {SECTIONS.map(({ id, title }) => (
                <Link
                  key={id}
                  href={`#${id}`}
                  className="border-l-2 border-transparent py-1.5 pl-4 text-sm text-slate-500 transition-colors hover:border-accent hover:text-primary"
                >
                  {title}
                </Link>
              ))}
            </nav>
          </aside>

          {/* policy sections */}
          <div className="flex flex-col gap-12">
            {SECTIONS.map(({ id, icon: Icon, title, body }) => (
              <div key={id} id={id} className="scroll-mt-24">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={16} />
                  </span>
                  <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
                    {title}
                  </h2>
                </div>
                <div className="mt-4 pl-[3.25rem] text-[15px] leading-relaxed text-slate-500">
                  {body}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA BANNER ============ */}
      <section className="px-4 pb-16 lg:px-8">
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 overflow-hidden rounded-3xl bg-primary px-6 py-10 text-center sm:flex-row sm:justify-between sm:text-left lg:px-12">
          <SpeedMark className="pointer-events-none absolute -right-6 -top-4 h-28 w-28 text-white/10" />
          <div className="relative flex flex-col items-center gap-4 sm:flex-row">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
              <FaHeadset size={26} />
            </span>
            <div>
              <h3 className="font-display text-xl font-extrabold text-white sm:text-2xl">
                Questions about your data?
              </h3>
              <p className="text-sm text-white/70">
                Reach out and our team will help sort it out.
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="relative flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-bold text-white shadow-md transition-transform hover:scale-[1.03]"
          >
            <FaPhoneAlt size={13} /> Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}