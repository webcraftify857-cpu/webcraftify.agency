import { useState } from "react";

const niches = [
  {
    id: "agencies",
    icon: "🏢",
    label: "Agencies",
    description:
      "Your agency gets leads… but struggles to convert them into clients consistently",
  },
  {
    id: "coaches",
    icon: "🎯",
    label: "Coaches",
    description: "You get inquiries… but they don't turn into paying clients",
  },
  {
    id: "local",
    icon: "📍",
    label: "Local Businesses",
    description: "You get attention… but not enough booked clients",
  },
];

export default function NicheSelector() {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
    setTimeout(() => {
      const el = document.getElementById("problem");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  return (
    <section
      id="niche"
      className="py-24 md:py-36 px-6 bg-[#0A0A0A] relative"
      data-ocid="niche.section"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#00F0FF]/3 to-transparent pointer-events-none" />
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-[#00F0FF] text-sm font-semibold tracking-widest uppercase mb-4 reveal-on-scroll">
          Find Your Path
        </p>
        <h2 className="text-3xl md:text-5xl font-black mb-4 reveal-on-scroll">
          Choose your situation
        </h2>
        <p className="text-white/50 text-lg mb-16 reveal-on-scroll">
          Select what best describes you
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {niches.map((niche, i) => (
            <button
              key={niche.id}
              type="button"
              onClick={() => handleSelect(niche.id)}
              data-ocid={`niche.item.${i + 1}`}
              className={`group relative p-8 rounded-2xl border text-left transition-all duration-300 cursor-pointer reveal-on-scroll ${
                selected === niche.id
                  ? "border-[#00F0FF] bg-[#00F0FF]/8 shadow-glow-cyan hover:scale-[1.03]"
                  : "border-white/10 bg-white/3 hover:border-[#00F0FF]/50 hover:bg-[#00F0FF]/5 hover:scale-[1.03]"
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {selected === niche.id && (
                <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-[#00F0FF] flex items-center justify-center">
                  <svg
                    className="w-3.5 h-3.5 text-[#0A0A0A]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              )}
              <span className="text-4xl mb-4 block">{niche.icon}</span>
              <h3
                className={`text-xl font-bold mb-3 transition-colors duration-300 ${
                  selected === niche.id
                    ? "text-[#00F0FF]"
                    : "text-white group-hover:text-[#00F0FF]"
                }`}
              >
                {niche.label}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {niche.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
