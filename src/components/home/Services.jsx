import { FaSnowflake, FaTv, FaWrench } from "react-icons/fa";
import { GiWashingMachine } from "react-icons/gi";
import { FaArrowRight } from "react-icons/fa";
import { LuMicrowave } from "react-icons/lu";
import { TbAirConditioning } from "react-icons/tb";

const SERVICES = [
  { icon: FaSnowflake, label: "Refrigerator \n Repair" },
  { icon: GiWashingMachine, label: "Washing Machine \n Repair" },
  { icon: LuMicrowave, label: "Microwave Oven \n Repair" },
  { icon: TbAirConditioning, label: "AC Repair \n & Service" },
  { icon: FaWrench, label: "Installation \n Services" },
];

export default function Services() {
  return (
    <section id="services" className="bg-primary px-4 py-14 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            OUR SERVICES
          </h2>
          <span className="mx-auto mt-2 block h-1 w-14 rounded-full bg-accent" />
        </div>

        <div className="mt-9 flex flex-wrap justify-center gap-5">
          {SERVICES.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="w-[170px] rounded-xl bg-white px-4 py-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex justify-center">
                <span className="flex h-12 w-12 items-center justify-center text-primary">
                  <Icon size={60} />
                </span>
              </div>

              <p className="mt-4 whitespace-pre-line text-sm font-bold text-slate-800">
                {label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-9 flex justify-center">
          <a
            href="/services"
            className="flex items-center gap-2 rounded-lg bg-accent px-7 py-3 text-sm font-bold text-white shadow-md transition-transform hover:scale-[1.03]"
          >
            View All Services <FaArrowRight size={28} />
          </a>
        </div>
      </div>
    </section>
  );
}
