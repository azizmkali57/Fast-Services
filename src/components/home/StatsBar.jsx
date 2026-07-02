import { FaWrench, FaUsers, FaMapMarkerAlt, FaUserTie, FaShieldAlt, FaMedal } from "react-icons/fa";

const STATS = [
  { icon: FaWrench, value: "15K+", label: "Repairs Completed" },
  { icon: FaUsers, value: "10K+", label: "Happy Customers" },
  { icon: FaMapMarkerAlt, value: "25+", label: "Cities Served" },
  { icon: FaUserTie, value: "50+", label: "Expert Technicians" },
  { icon: FaShieldAlt, value: "100%", label: "Satisfaction Rate" },
  { icon: FaMedal, value: "5+", label: "Years of Experience" },
];

export default function StatsBar() {
  return (
    <section className="bg-primary px-4 py-10 lg:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-3 gap-y-8 lg:grid-cols-6 lg:gap-y-0 lg:divide-x lg:divide-white/15">
        {STATS.map(({ icon: Icon, value, label }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-2 px-2 text-center text-white"
          >
            <Icon size={22} className="text-secondary" />
            <span className="text-lg font-extrabold sm:text-xl">{value}</span>
            <span className="text-[11px] font-medium text-white/70 sm:text-xs">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
