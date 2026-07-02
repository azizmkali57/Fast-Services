import { FaTshirt, FaSnowflake, FaUtensils, FaWind } from "react-icons/fa";

export const SERVICES = [
  {
    slug: "washing-machine",
    name: "Washing Machine Repair",
    shortName: "Washing Machine",
    image: "/wahing-machine.png",
    tagline: "Top-load, front-load & semi-automatic — fixed at your door.",
    price: "₹299",
    description:
      "From drums that won't spin to leaks under the door, our technicians repair every washing machine type and brand, usually in a single visit.",
    issues: [
      "Machine not spinning or draining",
      "Water leakage during wash cycle",
      "Unusual noise or vibration",
      "Door not locking properly",
      "Machine not powering on",
      "Error codes on display panel",
    ],
    brands: ["LG", "Samsung", "Whirlpool", "IFB", "Bosch", "Haier"],
    faqs: [
      { q: "Do you repair both front-load and top-load machines?", a: "Yes, our technicians are trained on both types across all major brands." },
      { q: "How long does a typical repair take?", a: "Most washing machine repairs are completed within 45-60 minutes on the first visit." },
      { q: "Is there a warranty on the repair?", a: "Yes, every repair comes with a service warranty on parts and labour." },
    ],
  },
  {
    slug: "refrigerator",
    name: "Refrigerator Repair",
    shortName: "Refrigerator",
    image: "/refrigerator.png",
    tagline: "Cooling issues, gas leaks & compressor faults — resolved fast.",
    price: "₹349",
    description:
      "A warm fridge can't wait. We diagnose cooling, gas, and compressor issues on single-door, double-door, and side-by-side refrigerators.",
    issues: [
      "Not cooling or freezing properly",
      "Excessive frost build-up",
      "Water leaking inside or outside",
      "Unusual noise from compressor",
      "Gas leakage or refilling needed",
      "Interior lights not working",
    ],
    brands: ["LG", "Samsung", "Whirlpool", "Godrej", "Haier", "Bosch"],
    faqs: [
      { q: "Can you refill refrigerant gas on-site?", a: "Yes, our technicians carry the equipment to diagnose and refill gas during the same visit." },
      { q: "Do you repair side-by-side and French-door models?", a: "Yes, we service all refrigerator formats including double-door and side-by-side units." },
      { q: "What if the compressor needs replacement?", a: "We'll share a transparent quote before any part replacement — you approve before we proceed." },
    ],
  },
  {
    slug: "microwave-oven",
    name: "Microwave Oven Repair",
    shortName: "Microwave Oven",
    image: "/microwave-oven.png",
    tagline: "Heating, turntable & control panel problems — sorted quickly.",
    price: "₹249",
    description:
      "Whether it's a microwave, convection, or grill model, we fix heating faults, turntable issues, and control panel malfunctions on the spot.",
    issues: [
      "Not heating food properly",
      "Turntable not rotating",
      "Sparking inside the cavity",
      "Buttons or display not responding",
      "Door not closing securely",
      "Unusual smell or smoke",
    ],
    brands: ["LG", "Samsung", "IFB", "Whirlpool", "Bajaj", "Panasonic"],
    faqs: [
      { q: "Is it safe to keep using a sparking microwave?", a: "No — switch it off immediately and book a repair. Sparking usually indicates a damaged mica plate or wiring fault." },
      { q: "Do you repair convection and grill microwaves too?", a: "Yes, we service solo, grill, and convection microwave ovens across all major brands." },
      { q: "How soon can a technician visit?", a: "Same-day visits are available in most serviceable areas, subject to slot availability." },
    ],
  },
  {
    slug: "air-conditioner",
    name: "AC Repair & Service",
    shortName: "Air Conditioner",
    image: "/air-conditioner.png",
    tagline: "Gas refilling, cooling faults & annual maintenance.",
    price: "₹399",
    description:
      "Split and window ACs serviced, cleaned, and repaired by trained technicians — including gas top-ups and full annual maintenance packages.",
    issues: [
      "Insufficient cooling",
      "Water leaking from indoor unit",
      "Strange noise or vibration",
      "AC not turning on",
      "Foul smell from vents",
      "Remote or display not working",
    ],
    brands: ["LG", "Samsung", "Daikin", "Voltas", "Blue Star", "Hitachi"],
    faqs: [
      { q: "Do you offer annual maintenance contracts?", a: "Yes, we offer AMC packages covering periodic servicing, filter cleaning, and gas checks." },
      { q: "How often should I get my AC serviced?", a: "We recommend servicing every 4-6 months for optimal cooling and energy efficiency." },
      { q: "Do you service both split and window ACs?", a: "Yes, our technicians are equipped to handle both split and window AC units." },
    ],
  },
];

export const PROCESS_STEPS = [
  { title: "Book a slot", desc: "Choose a convenient time online or over a call." },
  { title: "Diagnosis", desc: "Technician inspects the appliance and identifies the fault." },
  { title: "Transparent quote", desc: "You approve the cost before any repair work begins." },
  { title: "Repair & test", desc: "Fixed on the spot and tested before the technician leaves." },
];

export function getServiceBySlug(slug) {
  return SERVICES.find((s) => s.slug === slug);
}