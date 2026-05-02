export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-ocid="hero.section"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://picsum.photos/seed/hero42/1600/900')`,
        }}
      />
      <div className="absolute inset-0 bg-[#0A0A0A]/80" />
      {/* Cyan glow orb */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#00F0FF]/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center reveal-on-scroll">
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-[#00F0FF]/30 bg-[#00F0FF]/5 text-[#00F0FF] text-sm font-medium tracking-wide">
          <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse" />
          Conversion Systems for Growing Businesses
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6">
          Your content gets leads…{" "}
          <span
            className="text-[#00F0FF]"
            style={{ textShadow: "0 0 30px rgba(0,240,255,0.4)" }}
          >
            but they never become clients
          </span>
        </h1>

        <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
          You don't have a lead problem. You have a conversion system problem.
          We fix your website, funnel, and content so attention turns into
          paying clients.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://calendly.com/webcraftify857"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="hero.primary_button"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#00F0FF] text-[#0A0A0A] font-bold text-lg hover:bg-white transition-all duration-300 shadow-glow-cyan hover:shadow-glow-cyan-lg"
          >
            <span className="flex flex-col items-center leading-tight">
              Book Your Free Strategy Call
              <span className="text-xs font-medium opacity-70 tracking-wide italic mt-0.5">
                ✦ limited free slots
              </span>
            </span>
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>

        <p className="mt-4 text-sm text-white/40 flex items-center justify-center gap-2">
          <svg
            className="w-4 h-4 text-[#00F0FF]/60"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Aligned with U.S. business hours
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-xs text-white/40 tracking-widest uppercase">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-[#00F0FF]/60 to-transparent" />
      </div>
    </section>
  );
}
