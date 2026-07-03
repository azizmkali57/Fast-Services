import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  FaChevronRight,
  FaHome,
  FaCheckCircle,
  FaShieldAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
} from "react-icons/fa";
import {
  getServiceBySlug,
  SERVICES,
  PROCESS_STEPS,
} from "../../../../lib/servicesData";
import FaqAccordion from "@/components/FaqAccordion";
import Footer from "@/components/layout/Footer";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.name} | Fast Service Center`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = service.icon;

  return (
    <main>
      {/* ============ BREADCRUMB ============ */}
      <div className="border-b border-slate-200 bg-white px-4 py-3 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center gap-2 text-xs font-medium text-slate-500 sm:text-sm">
          <Link href="/" className="flex items-center gap-1.5 hover:text-primary">
            <FaHome size={12} />
            Home
          </Link>
          <FaChevronRight size={10} className="text-slate-300" />
          <Link href="/services" className="hover:text-primary">
            Services
          </Link>
          <FaChevronRight size={10} className="text-slate-300" />
          <span className="truncate text-slate-800">{service.shortName}</span>
        </div>
      </div>

      {/* ============ SERVICE DETAILS ============ */}
      <section className="bg-white px-4 py-12 sm:py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {/* LEFT CONTENT */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-accent sm:text-xs">
                {Icon && <Icon size={12} />}
                Professional {service.shortName}
              </span>

              <h1 className="mt-5 text-3xl font-extrabold leading-tight text-slate-900 sm:mt-6 sm:text-4xl lg:text-5xl">
                Trusted {service.name}
              </h1>

              <p className="mt-5 text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
                {service.description}
              </p>

              <p className="mt-4 text-sm leading-7 text-slate-600 sm:mt-5 sm:text-base sm:leading-8">
                Our certified technicians specialize in diagnosing and repairing
                all kinds of {service.shortName.toLowerCase()} issues. From
                minor repairs to complete component replacements, we provide
                fast, reliable and affordable solutions using genuine spare
                parts backed by service warranty.
              </p>

              {/* FEATURES */}
              <div className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4">
                {[
                  "Same Day Service",
                  "Certified Technicians",
                  "Doorstep Repair",
                  "Genuine Spare Parts",
                  "90 Days Warranty",
                  "Affordable Pricing",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:p-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                      <FaCheckCircle size={14} />
                    </div>
                    <span className="text-sm font-semibold text-slate-700 sm:text-base">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* BUTTONS */}
              <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
                <Link
                  href="/contact"
                  className="rounded-xl bg-accent px-8 py-4 text-center font-bold text-white transition hover:scale-[1.02] active:scale-[0.99]"
                >
                  Book Service
                </Link>

                <Link
                  href="tel:+919753695556"
                  className="rounded-xl border-2 border-primary px-8 py-4 text-center font-bold text-primary transition hover:bg-primary hover:text-white"
                >
                  Call Technician
                </Link>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative">
              <div className="absolute -left-4 -top-4 h-28 w-28 rounded-full bg-accent/10 blur-2xl sm:-left-6 sm:-top-6 sm:h-44 sm:w-44 sm:blur-3xl" />
              <div className="absolute -bottom-6 -right-6 h-36 w-36 rounded-full bg-primary/10 blur-2xl sm:-bottom-8 sm:-right-8 sm:h-56 sm:w-56 sm:blur-3xl" />

              <div className="relative overflow-hidden rounded-2xl shadow-xl sm:rounded-[30px] sm:shadow-2xl">
                <Image
                  src={service.image}
                  alt={service.name}
                  width={700}
                  height={700}
                  className="h-[280px] w-full object-cover sm:h-[380px] lg:h-[520px]"
                  priority
                />
              </div>
            </div>
          </div>

          {/* WHY CHOOSE US */}
          <div className="mt-16 sm:mt-24">
            <div className="text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent sm:text-xs">
                Why Choose Us
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Why Customers Trust Fast Service Center
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {[
                {
                  title: "Certified Experts",
                  desc: "Highly trained technicians with years of experience.",
                },
                {
                  title: "Quick Response",
                  desc: "Same-day repair service in most locations.",
                },
                {
                  title: "Transparent Pricing",
                  desc: "No hidden charges. Pay only after repair.",
                },
                {
                  title: "Service Warranty",
                  desc: "Every repair comes with service warranty.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1.5 hover:shadow-xl sm:p-8 sm:hover:-translate-y-2"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary sm:h-14 sm:w-14">
                    <FaShieldAlt size={20} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900 sm:mt-6 sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-600 sm:mt-3 sm:text-base sm:leading-7">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= COMMON PROBLEMS + BOOKING ================= */}
      <section className="bg-slate-50 px-4 py-12 sm:py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:gap-14">
            {/* LEFT */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent sm:text-xs">
                Common Problems
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Issues We Repair Every Day
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                No matter how complex the issue is, our experienced technicians
                diagnose and repair all types of{" "}
                {service.shortName.toLowerCase()} problems quickly and
                efficiently.
              </p>

              {/* Problems */}
              <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5">
                {service.issues.map((issue) => (
                  <div
                    key={issue}
                    className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg sm:p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white sm:h-11 sm:w-11">
                      <FaCheckCircle size={16} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                        {issue}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                        Our technician can diagnose and repair this issue at
                        your doorstep.
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Brands */}
              <div className="mt-12 sm:mt-16">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent sm:text-xs">
                  Brands We Repair
                </span>
                {/* <div className="mt-5 flex flex-wrap gap-3 sm:mt-6 sm:gap-4">
                  {service.brands.map((brand) => (
                    <span
                      key={brand}
                      className="rounded-full border border-primary/20 bg-white px-5 py-2.5 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white sm:px-6 sm:py-3 sm:text-sm"
                    >
                      {brand}
                    </span>
                  ))}
                </div> */}
              </div>
            </div>

            {/* RIGHT — pricing card */}
            <div>
              <div className="rounded-3xl bg-gradient-to-br from-primary to-primary-dark p-6 text-white shadow-2xl sm:p-8 lg:sticky lg:top-28">
                <span className="text-xs uppercase tracking-widest text-white/60 sm:text-sm">
                  Starting Price
                </span>
                <h2 className="mt-2 text-4xl font-extrabold sm:text-5xl">
                  {service.price}
                </h2>
                <p className="mt-2 text-xs text-white/60 sm:text-sm">
                  Visit charge is adjusted against your final repair bill.
                </p>

                <div className="my-6 h-px bg-white/10 sm:my-8" />

                <div className="space-y-4 sm:space-y-5">
                  {[
                    "Certified Technician",
                    "90 Days Warranty",
                    "Original Spare Parts",
                    "Same Day Service",
                    "Transparent Pricing",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10">
                        <FaCheckCircle size={12} className="text-accent" />
                      </div>
                      <span className="text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/contact"
                  className="mt-8 flex w-full items-center justify-center rounded-xl bg-accent px-6 py-4 text-center text-base font-bold text-white transition hover:scale-[1.02] sm:mt-10"
                >
                  Book Technician
                </Link>

                <Link
                  href="https://wa.me/919876543210"
                  className="mt-4 flex w-full items-center justify-center rounded-xl border border-white/20 px-6 py-4 text-center text-base font-bold transition hover:bg-white/10"
                >
                  <FaWhatsapp className="mr-2" />
                  Chat on WhatsApp
                </Link>

                {/* Trust */}
                <div className="mt-6 rounded-2xl bg-white/10 p-5 sm:mt-8">
                  <p className="text-sm text-white/70">Trusted by</p>
                  <h3 className="mt-1 text-2xl font-bold sm:text-3xl">
                    15,000+
                  </h3>
                  <p className="text-sm text-white/70">Happy Customers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="bg-white px-4 py-12 sm:py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent sm:text-xs">
              How It Works
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Booking Your {service.shortName} Repair
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {PROCESS_STEPS.map((step, i) => (
              <div
                key={step.title}
                className="relative rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-base font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ABOUT THIS SERVICE IN INDORE ================= */}
      <section className="bg-slate-50 px-4 py-12 sm:py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-accent sm:text-xs">
              <FaMapMarkerAlt size={12} />
              Serving Indore
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {service.name} in Indore
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              {service.about}
            </p>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-white px-4 py-12 sm:py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent sm:text-xs">
              FAQs
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Common Questions About {service.shortName} Repair
            </h2>
          </div>

          <div className="mt-10">
            <FaqAccordion items={service.faqs} />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}