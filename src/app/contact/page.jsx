"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FaChevronRight,
  FaHome,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaWhatsapp,
  FaPaperPlane,
  FaCheckCircle,
  FaHeadset,
} from "react-icons/fa";
import Footer from "@/components/layout/Footer";

const SERVICE_OPTIONS = [
  "Refrigerator Repair",
  "Washing Machine Repair",
  "Microwave Oven Repair",
  "TV Repair Service",
  "AC Repair & Service",
  "Installation Services",
];

const CONTACT_CARDS = [
  {
    icon: FaPhoneAlt,
    title: "Call Us",
    lines: ["+91 97536 95556", "Mon - Sun, 8am - 9pm"],
    href: "tel:+919753695556",
  },
  {
    icon: FaEnvelope,
    title: "Email Us",
    lines: ["allwork7389@gmail.com", "Replies within 24 hours"],
    href: "mailto:allwork7389@gmail.com",
  },
  {
    icon: FaMapMarkerAlt,
    title: "Visit Us",
    lines: ["145, Anurag Nagar, Near LIG Square, Indore, 452010"],
    href: "https://maps.google.com",
  },
  {
    icon: FaWhatsapp,
    title: "WhatsApp",
    lines: ["+91 97536 95556", "Fastest response time"],
    href: "https://wa.me/919753695556",
  },
];

/* Signature element reused from the About page — echoes the roofline/arrow
   in the Fast Service Center logo. */
function SpeedMark({ className = "" }) {
  return (
    <svg viewBox="0 0 64 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 32 L28 4" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity="0.25" />
      <path d="M10 36 L38 8" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
      <path d="M20 40 L48 12" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
            <span className="text-accent">Contact Us</span>
          </div>

          <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
            We&apos;re Here To Help
          </span>
          <h1 className="mt-5 max-w-2xl font-display text-[2.4rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let&apos;s get your appliance fixed.
          </h1>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/60 sm:text-base">
            Tell us what&apos;s broken and we&apos;ll take it from there.
            Most enquiries get a technician slot confirmed the same day.
          </p>
        </div>

        <div
          className="absolute inset-x-0 bottom-0 h-10 bg-white lg:h-14"
          style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }}
        />
      </section>

      {/* ============ CONTACT CARDS ============ */}
      <section className="bg-white px-4 pt-4 lg:px-8">
        <div className="mx-auto -mt-2 grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {CONTACT_CARDS.map(({ icon: Icon, title, lines, href }) => (
            <Link
              key={title}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-accent group-hover:text-white">
                <Icon size={20} />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  {title}
                </h3>
                {lines.map((line) => (
                  <p key={line} className="mt-0.5 text-sm text-slate-500">
                    {line}
                  </p>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ============ FORM + INFO PANEL ============ */}
      <section className="bg-white px-4 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-0">
          {/* form card */}
          <div className="relative z-10 rounded-3xl bg-white p-7 shadow-2xl shadow-slate-200/60 ring-1 ring-slate-100 sm:p-10 lg:mr-[-2rem] lg:p-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Book A Service
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Send us an enquiry
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Fill in the details below — our team calls back within 30
              minutes during working hours.
            </p>

            {submitted ? (
              <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl bg-primary/5 px-6 py-12 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white">
                  <FaCheckCircle size={24} />
                </span>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Enquiry received
                </h3>
                <p className="max-w-xs text-sm text-slate-500">
                  Thanks, {form.name.split(" ")[0] || "there"}. A technician
                  coordinator will call you shortly to confirm a slot.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-sm font-bold text-accent hover:underline"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Rahul Sharma"
                      className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition-colors placeholder:text-slate-300 focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      Phone Number
                    </label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition-colors placeholder:text-slate-300 focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition-colors placeholder:text-slate-300 focus:border-primary"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Service Needed
                  </label>
                  <select
                    required
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition-colors focus:border-primary"
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {SERVICE_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Briefly describe the issue..."
                    className="mt-2 w-full resize-none rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition-colors placeholder:text-slate-300 focus:border-primary"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-accent px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-accent/25 transition-transform hover:scale-[1.02]"
                >
                  Submit Enquiry <FaPaperPlane size={13} />
                </button>
              </form>
            )}
          </div>

          {/* info panel */}
          <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-12 text-white lg:rounded-l-none lg:pl-16 lg:pr-10">
            <SpeedMark className="pointer-events-none absolute -right-4 -top-2 h-24 w-24 text-white/10" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Working Hours
            </span>
            <h3 className="mt-3 font-display text-2xl font-extrabold">
              We&apos;re available every day.
            </h3>

            <ul className="mt-8 flex flex-col gap-5">
              <li className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <FaClock size={16} />
                </span>
                <div>
                  <p className="text-sm font-bold">Mon - Sat</p>
                  <p className="text-sm text-white/60">8:00 AM - 9:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <FaClock size={16} />
                </span>
                <div>
                  <p className="text-sm font-bold">Sunday</p>
                  <p className="text-sm text-white/60">9:00 AM - 6:00 PM</p>
                </div>
              </li>
            </ul>

            <div className="mt-10 border-t border-white/15 pt-8">
              <p className="text-sm font-bold">Prefer to talk right away?</p>
              <Link
                href="tel:+919753695556"
                className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-primary shadow-md transition-transform hover:scale-[1.02]"
              >
                <FaPhoneAlt size={13} /> Call +91 97536 95556
              </Link>
              <Link
                href="https://wa.me/919753695556"
                className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                <FaWhatsapp size={16} /> Chat on WhatsApp
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ MAP ============ */}
      {/* <section className="bg-slate-50 px-4 py-14 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Find Us
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Our service hub in Indore
            </h2>
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl shadow-lg ring-1 ring-slate-100">
            <iframe
              title="Fast Service Center location"
              src="https://www.google.com/maps/search/145,+Anurag+Nagar,+Near+LIG+Square,+Indore,+452010/@22.7050154,75.8595061,14z/data=!3m1!4b1?entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D"
              className="h-72 w-full border-0 sm:h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section> */}

      {/* ============ CTA BANNER ============ */}
      <section className="px-4 py-10 lg:px-8 lg:py-14">
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 overflow-hidden rounded-3xl bg-primary-dark px-6 py-10 text-center sm:flex-row sm:justify-between sm:text-left lg:px-12">
          <SpeedMark className="pointer-events-none absolute -right-6 -top-4 h-28 w-28 text-white/10" />
          <div className="relative flex flex-col items-center gap-4 sm:flex-row">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
              <FaHeadset size={26} />
            </span>
            <div>
              <h3 className="font-display text-xl font-extrabold text-white sm:text-2xl">
                Still have questions?
              </h3>
              <p className="text-sm text-white/70">Our team replies fast, every day of the week.</p>
            </div>
          </div>
          <Link
            href="tel:+919753695556"
            className="relative flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-bold text-white shadow-md transition-transform hover:scale-[1.03]"
          >
            <FaPhoneAlt size={13} /> Call Us Now
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}