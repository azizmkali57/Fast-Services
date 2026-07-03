import Link from "next/link";
import Image from "next/image";
import {
  FaChevronRight,
  FaHome,
  FaArrowRight,
  FaCheckCircle,
  FaPhoneAlt,
  FaHeadset,
  FaStar,
  FaQuoteLeft,
  FaClipboardList,
  FaTools,
  FaSmile,
} from "react-icons/fa";
import { SERVICES } from "../../../lib/servicesData";
import Footer from "@/components/layout/Footer";

function SpeedMark({ className = "" }) {
  return (
    <svg viewBox="0 0 64 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 32 L28 4" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity="0.25" />
      <path d="M10 36 L38 8" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
      <path d="M20 40 L48 12" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

const STATS = [
  { label: "Happy Customers", value: "15,000+"},
  { label: "Average Rating", value: "4.8 / 5"},
  { label: "Avg. Response Time", value: "30 Min"},
  { label: "Repair Warranty", value: "90 Days"},
];

const PROCESS = [
  {
    title: "Book a Service",
    desc: "Call, WhatsApp, or fill out our form — tell us what's wrong.",
    icon: FaClipboardList,
  },
  {
    title: "Technician Visits",
    desc: "A certified technician reaches your doorstep, usually same day.",
    icon: FaTools,
  },
  {
    title: "Transparent Quote",
    desc: "We diagnose the issue and quote you before starting any repair.",
    icon: FaCheckCircle,
  },
  {
    title: "Repair & Warranty",
    desc: "Your appliance is fixed and covered by a 90-day service warranty.",
    icon: FaSmile,
  },
];

const TESTIMONIALS = [
  {
    name: "Rohit Malhotra",
    location: "Vijay Nagar, Indore",
    text: "Technician arrived within the hour and fixed my AC's cooling issue on the same visit. Pricing was exactly as quoted on call.",
    rating: 5,
  },
  {
    name: "Anjali Verma",
    location: "Bhawarkuan, Indore",
    text: "Very professional service for my washing machine. They explained the issue clearly and didn't push unnecessary part replacements.",
    rating: 5,
  },
  {
    name: "Sandeep Rathore",
    location: "Rajwada, Indore",
    text: "Booked through WhatsApp, got a technician the next morning. Refrigerator has been working perfectly since.",
    rating: 4,
  },
];

export default function ServicesPage() {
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
            <span className="text-accent">Services</span>
          </div>

          <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
            What We Fix
          </span>
          <h1 className="mt-5 max-w-2xl font-display text-[2.4rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Repairs done right, the first time.
          </h1>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/60 sm:text-base">
            Pick your appliance below to see common issues we fix, our
            process, and what a visit typically costs.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-semibold text-white/70 sm:text-sm">
            <span className="flex items-center gap-2">
              <FaCheckCircle className="text-accent" /> Certified Technicians
            </span>
            <span className="flex items-center gap-2">
              <FaCheckCircle className="text-accent" /> Genuine Spare Parts
            </span>
            <span className="flex items-center gap-2">
              <FaCheckCircle className="text-accent" /> 90 Days Warranty
            </span>
          </div>
        </div>

        <div
          className="absolute inset-x-0 bottom-0 h-10 bg-white lg:h-14"
          style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }}
        />
      </section>

      {/* ============ STATS STRIP ============ */}
      <section className="border-b border-slate-100 bg-white px-4 py-10 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
          {STATS.map(({ label, value }) => (
            <div key={label} className="flex flex-col items-center text-center sm:items-start sm:text-left">
              
              <p className="mt-3 text-xl font-extrabold text-slate-900 sm:text-2xl">
                {value}
              </p>
              <p className="text-xs font-medium text-slate-500 sm:text-sm">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ SERVICE CARDS ============ */}
      <section className="bg-white px-4 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Our Services
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Choose Your Appliance
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
              Every service includes a certified technician, transparent
              pricing, and a 90-day repair warranty.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map(({ slug, shortName, tagline, icon: Icon, image, price, issues }) => (
              <Link
                key={slug}
                href={`/services/${slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all hover:-translate-y-1.5 hover:border-transparent hover:shadow-xl"
              >
                {/* photo */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={image}
                    alt={shortName}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-primary-dark/0 to-transparent" />
                  <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-primary shadow-sm backdrop-blur">
                    From {price}
                  </span>
                  {/* <span className="absolute -bottom-5 left-5 flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-white shadow-lg ring-4 ring-white">
                    <Icon size={18} />
                  </span> */}
                </div>

                {/* content */}
                <div className="flex flex-1 flex-col p-6 pt-8">
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    {shortName}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {tagline}
                  </p>

                  <ul className="mt-5 flex flex-col gap-2 border-t border-slate-100 pt-5">
                    {issues.slice(0, 3).map((issue) => (
                      <li key={issue} className="flex items-start gap-2 text-xs text-slate-500">
                        <FaCheckCircle className="mt-0.5 shrink-0 text-accent" size={11} />
                        {issue}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-5">
                    <span className="text-sm font-bold text-primary">
                      View Details
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-50 text-primary transition-all group-hover:bg-accent group-hover:text-white">
                      <FaArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="bg-slate-50 px-4 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              How It Works
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              From Call to Repair in 4 Simple Steps
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map(({ step, title, desc, icon: Icon }, i) => (
              <div
                key={step}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-4xl font-extrabold text-slate-100">
                  {step}
                </span>
                <div className="-mt-8 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white shadow-md">
                  <Icon size={18} />
                </div>
                <h3 className="mt-5 text-base font-bold text-slate-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {desc}
                </p>

                {i < PROCESS.length - 1 && (
                  <FaArrowRight
                    size={14}
                    className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-slate-300 lg:block"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="bg-white px-4 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Testimonials
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              What Our Customers Say
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="flex flex-col rounded-2xl border border-slate-100 bg-slate-50 p-6 shadow-sm"
              >
                <FaQuoteLeft className="text-2xl text-primary/20" />
                <p className="mt-4 flex-1 text-sm leading-6 text-slate-600">
                  {t.text}
                </p>

                <div className="mt-5 flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar
                      key={i}
                      size={12}
                      className={i < t.rating ? "text-accent" : "text-slate-200"}
                    />
                  ))}
                </div>

                <div className="mt-4 border-t border-slate-200 pt-4">
                  <p className="text-sm font-bold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.location}</p>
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
                Not sure what&apos;s wrong?
              </h3>
              <p className="text-sm text-white/70">
                Call us and we&apos;ll help you figure it out.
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