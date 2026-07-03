"use client";

import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/layout/Footer";
import {
  FaChevronRight,
  FaHome,
  FaCheckCircle,
  FaBullseye,
  FaEye,
  FaHandshake,
  FaBolt,
  FaHeart,
  FaAward,
  FaPhoneAlt,
  FaHeadset,
  FaWrench,
  FaUsers,
  FaMapMarkerAlt,
  FaUserTie,
  FaShieldAlt,
  FaMedal,
  FaQuoteLeft,
} from "react-icons/fa";

const HIGHLIGHTS = [
  { label: "2019", desc: "Founded in Delhi with 3 technicians" },
  { label: "2022", desc: "Crossed 10,000 repairs completed" },
  { label: "2025", desc: "25+ cities, 50+ certified technicians" },
];

const VALUES = [
  {
    icon: FaHandshake,
    title: "Integrity",
    desc: "Honest quotes, no hidden charges — ever.",
  },
  {
    icon: FaBolt,
    title: "Speed",
    desc: "Same-day service that respects your time.",
  },
  {
    icon: FaHeart,
    title: "Care",
    desc: "Every appliance treated like it's our own.",
  },
  {
    icon: FaAward,
    title: "Excellence",
    desc: "Trained, certified technicians — always.",
  },
];

const MILESTONES = [
  {
    year: "2019",
    title: "The Beginning",
    desc: "Launched in Delhi with 3 technicians and a garage full of spare parts.",
  },
  {
    year: "2021",
    title: "Going Multi-City",
    desc: "Expanded operations to 10+ cities across North India.",
  },
  {
    year: "2023",
    title: "10,000 Customers",
    desc: "Crossed 10,000 happy customers and grew to 50+ technicians.",
  },
  {
    year: "2025",
    title: "Pan-India Reach",
    desc: "Now serving 25+ cities with guaranteed same-day service.",
  },
];

const STATS = [
  { icon: FaWrench, value: "15K+", label: "Repairs Completed" },
  { icon: FaUsers, value: "10K+", label: "Happy Customers" },
  { icon: FaMapMarkerAlt, value: "25+", label: "Cities Served" },
  { icon: FaUserTie, value: "50+", label: "Expert Technicians" },
  { icon: FaShieldAlt, value: "100%", label: "Satisfaction Rate" },
  { icon: FaMedal, value: "5+", label: "Years of Experience" },
];

/* Signature element: three angled bars echoing the roofline/arrow in the
   Fast Service Center logo — reused as a divider motif through the page. */
function SpeedMark({ className = "" }) {
  return (
    <svg
      viewBox="0 0 64 40"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 32 L28 4"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.25"
      />
      <path
        d="M10 36 L38 8"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M20 40 L48 12"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <main className="bg-white pb-20 font-body text-slate-700 lg:pb-0">
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-primary-dark">
        {/* diagonal speed stripes, signature motif */}
        <div className="pointer-events-none absolute -right-16 -top-10 h-72 w-72 text-accent opacity-90 lg:h-[26rem] lg:w-[26rem]">
          <SpeedMark className="h-full w-full" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.08),transparent_45%)]" />

        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-10 lg:px-8 lg:pb-28 lg:pt-14">
          {/* breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-semibold text-white/50">
            <FaHome size={11} />
            <span>Home</span>
            <FaChevronRight size={8} />
            <span className="text-accent">About Us</span>
          </div>

          <div className="mt-10 grid grid-cols-1 items-end gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
                Est. 2019 &middot; New Delhi
              </span>
              <h1 className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[4.2rem]">
                We repair.
                <br />
                <span className="text-accent">You relax.</span>
              </h1>
              <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-white/60 sm:text-base">
                Fast Service Center exists for one reason: to take home
                appliance breakdowns off your plate. Verified technicians,
                honest pricing, and a promise to show up when we say we will.
              </p>
            </div>

            {/* right column: pull quote / stat anchor */}
            <div className="border-l-2 border-accent/40 pl-6 lg:pb-2">
              <p className="font-display text-5xl font-extrabold text-white lg:text-6xl">
                5<span className="text-accent">+</span>
              </p>
              <p className="mt-1 text-sm font-medium text-white/50">
                years fixing homes across India
              </p>
            </div>
          </div>
        </div>

        {/* bottom diagonal cut into next section */}
        <div
          className="absolute inset-x-0 bottom-0 h-10 bg-white lg:h-14"
          style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }}
        />
      </section>

      {/* ============ OUR STORY ============ */}
      <section className="bg-white px-4 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          {/* visual block — CSS-built, no stock imagery */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] shadow-2xl shadow-primary/20 mx-auto lg:mx-0">
              {/* Background Image */}
              <Image
                src="/about-page.png" // Replace with your image
                alt="Background"
                fill
                priority
                className="object-cover"
              />

              {/* Optional Dark Overlay for Better Text Visibility */}
              <div className="absolute inset-0 bg-black/40" />

              {/* Decorative Circles */}
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 z-10" />
              <div className="absolute -bottom-16 -left-10 h-52 w-52 rounded-full bg-accent/20 z-10" />

              {/* Content */}
              <div className="relative z-20 flex h-full flex-col justify-between p-8">
                <SpeedMark className="h-10 w-16 text-white/70" />

                <div>
                  <p className="font-display text-6xl font-extrabold text-white">
                    15K<span className="text-accent">+</span>
                  </p>

                  <p className="mt-1 text-sm font-medium text-white/80">
                    repairs completed and counting
                  </p>
                </div>
              </div>
            </div>
            {/* floating credential card */}
            <div className="relative mx-auto -mt-8 flex w-[calc(100%-2rem)] max-w-xs items-center gap-3 rounded-xl bg-white p-4 shadow-xl ring-1 ring-slate-100 lg:absolute lg:-bottom-6 lg:-right-8 lg:mt-0 lg:w-56">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <FaShieldAlt size={16} />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Verified Team
                </p>
                <p className="text-xs text-slate-400">
                  Background-checked technicians
                </p>
              </div>
            </div>
          </div>

          {/* copy */}
          <div className="order-1 lg:order-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Our Story
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              A repair call shouldn&apos;t feel like a gamble.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-slate-500">
              That was the problem we set out to fix. Late technicians, vague
              quotes, repairs that didn&apos;t hold — homeowners were tired of
              it, and so were we. Fast Service Center started as a three-person
              team in Delhi with one rule: quote it straight, show up on time,
              fix it right the first time.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-500">
              That rule scaled with us. Today our technicians handle
              refrigerators, washing machines, ACs, microwaves and TVs across
              25+ cities — still on the same promise we started with.
            </p>

            <div className="mt-8 flex flex-col gap-4 border-t border-slate-100 pt-6">
              {HIGHLIGHTS.map((h) => (
                <div key={h.label} className="flex items-center gap-4">
                  <span className="w-14 shrink-0 font-display text-lg font-extrabold text-primary">
                    {h.label}
                  </span>
                  <span className="h-1 w-1 shrink-0 rounded-full bg-accent" />
                  <span className="text-sm text-slate-600">{h.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ FOUNDER QUOTE ============ */}
      <section className="bg-slate-50 px-4 py-14 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 text-center">
          <FaQuoteLeft className="text-accent" size={28} />
          <p className="font-display text-xl font-semibold leading-snug text-slate-800 sm:text-2xl">
            &ldquo;We&apos;re not trying to be the biggest repair company in
            India. We&apos;re trying to be the one you trust without having to
            think twice.&rdquo;
          </p>
          <div>
            <p className="text-sm font-bold text-primary">Founding Team</p>
            <p className="text-xs text-slate-400">Fast Service Center</p>
          </div>
        </div>
      </section>

      {/* ============ MISSION & VISION ============ */}
      <section className="bg-white px-4 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              What Drives Us
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Mission &amp; vision
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-slate-100 sm:grid-cols-2">
            <div className="bg-white p-8 lg:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
                <FaBullseye size={20} />
              </span>
              <h3 className="mt-6 font-display text-xl font-bold text-slate-900">
                Mission
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-500">
                Deliver fast, reliable, and affordable appliance repairs that
                hand our customers back their time — with honesty at every step,
                no exceptions.
              </p>
            </div>
            <div className="bg-white p-8 lg:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-white">
                <FaEye size={20} />
              </span>
              <h3 className="mt-6 font-display text-xl font-bold text-slate-900">
                Vision
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-500">
                Become India&apos;s most trusted appliance service brand — known
                for technicians who know their craft and pricing nobody has to
                question.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CORE VALUES ============ */}
      <section className="bg-primary-dark px-4 py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              How We Work
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Our core values
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-8 sm:gap-10 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className="relative pl-0 lg:border-l lg:border-white/10 lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
              >
                <Icon size={22} className="text-accent" />
                <h3 className="mt-4 font-display text-base font-bold text-white">
                  {title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/50 sm:text-sm">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ JOURNEY / TIMELINE ============ */}
      <section className="bg-white px-4 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Milestones
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Our journey so far
            </h2>
          </div>

          <div className="relative mt-14">
            <div className="absolute bottom-0 left-[7px] top-0 w-px bg-slate-200 lg:left-1/2 lg:-translate-x-1/2" />

            <div className="flex flex-col gap-10 lg:gap-0">
              {MILESTONES.map((m, i) => {
                const isEven = i % 2 === 0;
                return (
                  <div
                    key={m.year}
                    className="relative flex gap-6 pl-8 lg:grid lg:grid-cols-2 lg:gap-0 lg:pl-0 lg:py-8"
                  >
                    <span className="absolute left-0 top-1 h-3.5 w-3.5 rounded-full border-2 border-accent bg-white lg:left-1/2 lg:-translate-x-1/2" />

                    {/* mobile: single column / desktop: alternate sides */}
                    <div
                      className={
                        isEven
                          ? "lg:order-1 lg:col-start-1 lg:pr-14 lg:text-right"
                          : "lg:order-2 lg:col-start-2 lg:pl-14"
                      }
                    >
                      <p className="font-display text-lg font-extrabold text-accent">
                        {m.year}
                      </p>
                      <h3 className="mt-1 text-base font-bold text-slate-900">
                        {m.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                        {m.desc}
                      </p>
                    </div>
                    <div
                      className={`hidden lg:block ${
                        isEven
                          ? "lg:order-2 lg:col-start-2"
                          : "lg:order-1 lg:col-start-1"
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="bg-slate-50 px-4 py-14 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-y-8 lg:grid-cols-6 lg:gap-y-0 lg:divide-x lg:divide-slate-200">
          {STATS.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2 px-2 text-center"
            >
              <Icon size={20} className="text-primary" />
              <span className="font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                {value}
              </span>
              <span className="text-[11px] font-medium text-slate-400 sm:text-xs">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ============ CTA BANNER ============ */}
      <section className="px-4 py-10 lg:px-8 lg:py-14">
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 overflow-hidden rounded-3xl bg-primary px-6 py-10 text-center sm:flex-row sm:justify-between sm:text-left lg:px-12">
          <SpeedMark className="pointer-events-none absolute -right-6 -top-4 h-28 w-28 text-white/10" />
          <div className="relative flex flex-col items-center gap-4 sm:flex-row">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
              <FaHeadset size={26} />
            </span>
            <div>
              <h3 className="font-display text-xl font-extrabold text-white sm:text-2xl">
                Need help right now?
              </h3>
              <p className="text-sm text-white/70">
                We&apos;re just a call away.
              </p>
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
