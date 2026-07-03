import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

export default function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 px-4 py-3 lg:hidden">
      <a
        href="tel:+919753695556"
        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-bold text-white"
      >
        <FaPhoneAlt size={14} /> Call Us Now
      </a>
      <a
        href="https://wa.me/919753695556"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp size={22} />
      </a>
    </div>
  );
}
