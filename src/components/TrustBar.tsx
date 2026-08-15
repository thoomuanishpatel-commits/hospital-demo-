import { Award, Users, HeartHandshake, ShieldAlert } from "lucide-react";

const STATS = [
  {
    icon: Award,
    value: "15+ Years",
    label: "Of Clinical Excellence",
  },
  {
    icon: Users,
    value: "2,000+",
    label: "Happy Patients Served",
  },
  {
    icon: HeartHandshake,
    value: "10+",
    label: "Dental Specialists",
  },
  {
    icon: ShieldAlert, // Representing advanced tech/safety
    value: "100%",
    label: "Advanced Sterile Technology",
  },
];

export default function TrustBar() {
  return (
    <section className="bg-brand-cream/40 border-y border-brand-muted/40 py-10 relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-brand-muted/40">
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className={`flex flex-col items-center justify-center text-center p-4 ${
                  i > 1 ? "pt-8 md:pt-4" : ""
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-brand-accent/5 flex items-center justify-center text-brand-accent mb-3">
                  <Icon className="w-5 h-5 stroke-[1.5]" />
                </div>
                <span className="font-display font-semibold text-brand-primary text-2xl lg:text-3xl leading-none">
                  {stat.value}
                </span>
                <span className="font-sans text-brand-secondary text-xs sm:text-sm font-medium tracking-wide mt-2">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
