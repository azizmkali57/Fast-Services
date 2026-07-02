"use client"
import { FaUserShield, FaBolt, FaRupeeSign, FaThumbsUp, FaChevronRight } from "react-icons/fa";

const REASONS = [
  {
    icon: FaUserShield,
    title: "Skilled & Verified \n Technicians",
    desc: "Trained experts with years \n of experience.",
  },
  {
    icon: FaBolt,
    title: "Quick & Reliable \n Service",
    desc: "We value your time and \n ensure fast solutions.",
  },
  {
    icon: FaRupeeSign,
    title: "Transparent \n Pricing",
    desc: "No hidden charges, \n what we quote is \n what you pay.",
  },
  {
    icon: FaThumbsUp,
    title: "Customer \n Satisfaction",
    desc: "Your satisfaction is our \n top priority.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-white px-4 py-14 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            <span className="text-primary">WHY CHOOSE </span>
            <span className="text-accent">FAST</span>
            <span className="text-primary"> SERVICE CENTER?</span>
          </h2>
          <span className="mx-auto mt-2 block h-1 w-14 rounded-full bg-accent" />
        </div>

        {/* Mobile: list rows / Desktop: 4-col grid */}
        <div className="mt-9 grid grid-cols-1 gap-3 lg:grid-cols-4 lg:gap-8">
          {REASONS.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md lg:flex-col lg:items-center lg:text-center lg:p-6"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center text-primary">
                <Icon size={36} />
              </span>
              <div className="flex-1">
                <h3 className="text-sm font-bold text-primary whitespace-pre-line">{title}</h3>
                <p className="mt-0.5 text-xs text-slate-500 sm:text-sm whitespace-pre-line">{desc}</p>
              </div>
              <FaChevronRight className="text-slate-300 lg:hidden" size={14} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
