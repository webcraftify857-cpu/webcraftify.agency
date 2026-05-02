const statements = [
  "People don't buy because they see your content.",
  "They buy when they understand, trust, and feel confident.",
  "This system aligns all three.",
];

export default function Trust() {
  return (
    <section
      id="trust"
      className="py-28 md:py-44 px-6 bg-[#0A0A0A] relative overflow-hidden"
      data-ocid="trust.section"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#00F0FF]/3 blur-[100px]" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#00F0FF]/2 blur-[120px]" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00F0FF]/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00F0FF]/20 to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="space-y-6">
          {statements.map((s, i) => (
            <p
              key={s}
              data-ocid={`trust.item.${i + 1}`}
              className={`reveal-on-scroll leading-tight ${
                i === 2
                  ? "text-3xl md:text-5xl font-black text-[#00F0FF]"
                  : "text-2xl md:text-4xl font-black text-white/90"
              }`}
              style={{
                animationDelay: `${i * 0.15}s`,
                textShadow:
                  i === 2 ? "0 0 30px rgba(0,240,255,0.4)" : undefined,
              }}
            >
              {s}
            </p>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <div className="inline-flex items-center gap-4 px-8 py-5 rounded-2xl border border-[#00F0FF]/20 bg-[#00F0FF]/5">
            <div className="flex gap-1.5">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="w-8 h-8 rounded-full bg-[#00F0FF]/20 border border-[#00F0FF]/30 flex items-center justify-center"
                >
                  <svg
                    className="w-4 h-4 text-[#00F0FF]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
                  </svg>
                </div>
              ))}
            </div>
            <div className="text-left">
              <p className="text-white font-semibold text-sm">
                Understand → Trust → Confident
              </p>
              <p className="text-white/40 text-xs mt-0.5">
                The buying journey, systematized
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
