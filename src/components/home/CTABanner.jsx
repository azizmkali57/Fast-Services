import { FaHeadset, FaPhoneAlt } from "react-icons/fa";

export default function CTABanner() {
  return (
    <section className="px-4 py-8 lg:px-8 lg:py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 rounded-2xl bg-primary-dark px-6 py-8 text-center sm:flex-row sm:justify-between sm:text-left lg:px-10">
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
            <FaHeadset size={26} />
          </span>
          <div>
            <h3 className="text-lg font-extrabold text-white sm:text-xl">
              NEED HELP RIGHT NOW?
            </h3>
            <p className="text-sm text-white/70">We&apos;re just a call away!</p>
          </div>
        </div>
        <a
          href="tel:+919876543210"
          className="flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-bold text-white shadow-md transition-transform hover:scale-[1.03]"
        >
          <FaPhoneAlt size={13} /> Call Us Now
        </a>
      </div>
    </section>
  );
}
