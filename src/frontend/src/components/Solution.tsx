const features = [
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
    title: "Conversion-focused website",
    description:
      "A website built to turn visitors into booked calls, not just look good. Every page element has one job: move the visitor closer to yes.",
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    title: "Simple funnel",
    description:
      "A clear path that guides your leads from curious to committed. No complexity — just a focused system that removes friction and builds momentum.",
  },
  {
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
        />
      </svg>
    ),
    title: "Pre-selling content",
    description:
      "Content that builds trust and answers objections before the call. By the time they reach you, they're already 80% sold.",
  },
];

export default function Solution() {
  return (
    <section
      id="solution"
      className="py-24 md:py-36 px-6 bg-[#0D0D0D] relative"
      data-ocid="solution.section"
    >
      <div className="absolute left-0 top-0 w-full h-px bg-gradient-to-r from-transparent via-[#00F0FF]/20 to-transparent" />
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#00F0FF] text-sm font-semibold tracking-widest uppercase mb-4 reveal-on-scroll">
            The Solution
          </p>
          <h2 className="text-3xl md:text-5xl font-black reveal-on-scroll">
            The Client Conversion System
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              data-ocid={`solution.item.${i + 1}`}
              className="reveal-on-scroll p-8 rounded-2xl border border-white/10 bg-white/3 hover:border-[#00F0FF]/40 hover:bg-[#00F0FF]/5 hover:shadow-glow-cyan transition-all duration-300 group"
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-[#00F0FF]/10 border border-[#00F0FF]/20 flex items-center justify-center text-[#00F0FF] mb-6 group-hover:bg-[#00F0FF]/20 transition-colors duration-300">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-[#00F0FF] transition-colors duration-300">
                {f.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
