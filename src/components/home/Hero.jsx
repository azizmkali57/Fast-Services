import { FaArrowRight, FaUserCheck, FaClock, FaTags } from "react-icons/fa";
import { LuShieldCheck, LuClock3, LuBadgeDollarSign } from "react-icons/lu";
import Link from "next/link";

const BADGES = [
  { icon: LuShieldCheck, label: "Expert \n Technicians" },
  { icon: LuClock3, label: "Same Day \n Service" },
  { icon: LuBadgeDollarSign, label: "Affordable \n Pricing" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[640px] overflow-hidden bg-[url('/mobile-hero.png')] bg-cover bg-top bg-no-repeat px-4 py-14 sm:min-h-[720px] lg:min-h-0 sm:bg-[url('/hero-section.png')] lg:bg-center lg:px-8 lg:py-20"
    >
      {/* Overlay — white fades from TOP (behind text) down to TRANSPARENT (over appliances) on mobile */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/85 via-30% to-transparent lg:bg-gradient-to-r lg:from-white/90 lg:via-white/65 lg:to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl lg:px-12">
        <div className="max-w-2xl text-left">
          <span className="inline-block rounded-full border border-black/20 bg-white/30 px-4 py-1.5 text-xs font-bold tracking-wide text-accent backdrop-blur-sm">
            FAST. RELIABLE. TRUSTED.
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="text-accent">FAST REPAIR.</span>
            <br />
            <span className="text-primary">TOTAL RELIEF.</span>
          </h1>

          <p className="mt-4 text-5xl font-bold text-slate-800 sm:text-xl">
            We Repair, <span className="text-accent">You Relax.</span>
          </p>

          <p className="mt-4 max-w-xl text-lg font-semibold leading-relaxed text-slate-700 sm:text-base">
            Reliable repair and installation services for <br /> home
            appliances. Quick, safe & affordable <br /> solutions at your
            doorstep.
          </p>

          {/* Badges */}
          <div className="mt-7 flex flex-wrap items-start justify-start gap-x-8 gap-y-4">
            {BADGES.map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-row items-center gap-2">
                <span className="flex h-11 w-11 items-center justify-center text-primary ">
                  <Icon size={36} />
                </span>
                <span className="text-xs font-semibold text-slate-800 sm:text-sm whitespace-pre-line">
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:scale-105 sm:w-auto"
            >
              Book a Service <FaArrowRight size={14} />
            </Link>

            <Link
              href="/services"
              className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-primary bg-white/80 px-7 py-3 text-sm font-bold text-primary backdrop-blur-sm transition hover:bg-primary hover:text-white sm:w-auto"
            >
              Our Services <FaArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}