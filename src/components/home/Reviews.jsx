"use client";

import { useState } from "react";
import { FaStar, FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const REVIEWS = [
  {
    name: "Rahul Sharma",
    city: "Delhi",
    text: "Excellent service! Technician was on time and fixed my washing machine in no time. Very professional.",
    initials: "RS",
  },
  {
    name: "Priya Mehta",
    city: "Mumbai",
    text: "Quick response and very reasonably priced. Highly recommend Fast Service Center!",
    initials: "PM",
  },
  {
    name: "Amit Verma",
    city: "Bangalore",
    text: "Great experience! They repaired my AC the same day. Very polite and skilled team.",
    initials: "AV",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-accent">
      {Array.from({ length: 5 }).map((_, i) => (
        <FaStar key={i} size={13} />
      ))}
    </div>
  );
}

function ReviewCard({ review }) {
  return (
    <div className="flex h-full flex-col gap-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
      <Stars />
      <p className="text-sm leading-relaxed text-slate-600">{review.text}</p>
      <div className="mt-auto flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
          {review.initials}
        </span>
        <div>
          <p className="text-sm font-bold text-slate-800">{review.name}</p>
          <p className="text-xs text-slate-400">{review.city}</p>
        </div>
      </div>
    </div>
  );
}

export default function Reviews() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i === 0 ? REVIEWS.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === REVIEWS.length - 1 ? 0 : i + 1));

  return (
    <section className="bg-white px-4 py-14 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
            WHAT OUR CUSTOMERS SAY
          </h2>
          <span className="mx-auto mt-2 block h-1 w-14 rounded-full bg-accent" />
        </div>

        {/* Mobile: stacked carousel */}
        <div className="mt-8 lg:hidden">
          <ReviewCard review={REVIEWS[index]} />
          <div className="mt-5 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              aria-label="Previous review"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500"
            >
              <FaChevronLeft size={12} />
            </button>
            <div className="flex gap-1.5">
              {REVIEWS.map((_, i) => (
                <span
                  key={i}
                  className={`h-2 w-2 rounded-full ${
                    i === index ? "bg-primary" : "bg-slate-200"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next review"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500"
            >
              <FaChevronRight size={12} />
            </button>
          </div>
        </div>

        {/* Desktop: 3-col grid */}
        <div className="mt-10 hidden gap-6 lg:grid lg:grid-cols-3">
          {REVIEWS.map((review) => (
            <ReviewCard key={review.name} review={review} />
          ))}
        </div>

        <div className="mt-9 flex justify-center">
          <a
            href="#reviews"
            className="flex items-center gap-2 rounded-lg border-2 border-primary px-6 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            View All Reviews <FaArrowRight size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
