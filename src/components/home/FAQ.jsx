"use client";

import { useState } from "react";
import { FaPlus, FaMinus, FaPhoneAlt } from "react-icons/fa";

const FAQS = [
  {
    q: "Do you provide same-day service?",
    a: "Yes, we offer same-day service for most repairs depending on availability and location.",
  },
  {
    q: "Are your technicians certified?",
    a: "Yes, all our technicians are trained, background-verified, and certified to handle every major appliance brand.",
  },
  {
    q: "Do you charge for visiting?",
    a: "Visiting charges are minimal and get adjusted against the final repair bill once you proceed with the service.",
  },
  {
    q: "What if the appliance isn't repaired?",
    a: "If we're unable to fix the issue during the visit, you won't be charged any service fee.",
  },
  {
    q: "Which areas do you cover?",
    a: "We currently serve 25+ cities across India, with more locations being added regularly.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-slate-50 px-4 py-14 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <span className="mx-auto mt-2 block h-1 w-14 rounded-full bg-accent" />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
          {/* Accordion */}
          <div className="flex flex-col gap-3">
            {FAQS.map((item, i) => {
              const isOpen = openIndex === i;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-md transition hover:shadow-lg"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between px-6 py-6 text-left"
                  >
                    <span className="text-sm font-bold text-primary sm:text-[15px]">
                      {item.q}
                    </span>
                    <span className="ml-3 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      {isOpen ? <FaMinus size={10} /> : <FaPlus size={10} />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="px-6 pb-5 text-sm leading-7 text-slate-600">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Technician Section - Desktop */}
          <div className="hidden flex-col items-center lg:flex">

            {/* Image + circle + bubble, all relative to this block only */}
            <div className="relative h-[420px] w-full">

              {/* Background circle, centered behind the technician */}
              <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-[46%] rounded-full border border-slate-200 bg-gradient-to-br from-slate-100/80 via-blue-50/60 to-transparent" />

              {/* Technician image */}
              <img
                src="/model_photo.png"
                alt="Technician"
                className="absolute bottom-0 left-1/2 z-10 h-full -translate-x-1/2 object-contain"
              />

              {/* Need Help bubble, overlapping top-right of the image only */}
              <div className="absolute right-2 top-2 z-20 flex h-[150px] w-[150px] flex-col items-center justify-center rounded-full bg-white text-center shadow-2xl">
                <h3 className="text-xl font-extrabold leading-none text-primary">
                  Need Help?
                </h3>
                <p className="mt-2 text-[11px] leading-4 text-slate-500">
                  We're just a call
                  <br />
                  away!
                </p>
                <div className="mt-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-lg">
                  <FaPhoneAlt size={16} />
                </div>
              </div>
            </div>

            {/* Phone details — normal flow, sits below the image, no overlap */}
            <div className="mt-6 text-center">
              <p className="text-base font-bold text-primary">
                Call Us Now
              </p>
              <p className="mt-1 whitespace-nowrap text-2xl font-extrabold leading-none text-accent">
                +91 97536 95556
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}