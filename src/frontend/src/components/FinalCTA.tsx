export default function FinalCTA() {
  return (
    <section
      id="cta"
      className="py-28 md:py-44 px-6 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #0A0A0A 0%, #0A1A1A 60%, #0A0A0A 100%)",
      }}
      data-ocid="cta.section"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#00F0FF]/5 blur-[150px]" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00F0FF]/30 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-[#00F0FF]/10 animate-[slow-spin]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[#00F0FF]/5 animate-[slow-spin-reverse]" />
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-[#00F0FF]/30 bg-[#00F0FF]/8 text-[#00F0FF] text-sm font-medium">
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          Time-sensitive opportunity
        </div>

        <h2
          className="text-4xl md:text-6xl font-black mb-6 reveal-on-scroll leading-tight"
          style={{ textShadow: "0 0 40px rgba(0,240,255,0.1)" }}
        >
          Every day your system isn't fixed,{" "}
          <span
            className="text-[#00F0FF]"
            style={{ textShadow: "0 0 30px rgba(0,240,255,0.4)" }}
          >
            you're losing clients
          </span>
        </h2>

        <p className="text-xl text-white/60 mb-12 reveal-on-scroll">
          Fix the structure. The results follow.
        </p>

        <div className="flex flex-col items-center gap-5 reveal-on-scroll">
          <a
            href="https://calendly.com/webcraftify857"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="cta.primary_button"
            className="group inline-flex items-center gap-3 px-10 py-5 rounded-full bg-[#00F0FF] text-[#0A0A0A] font-bold text-xl hover:bg-white transition-all duration-300 shadow-glow-cyan hover:shadow-glow-cyan-lg animate-pulse-cyan"
          >
            <span className="flex flex-col items-center leading-tight">
              Book Your Free Strategy Call
              <span className="text-xs font-medium opacity-70 tracking-wide italic mt-0.5">
                ✦ limited free slots
              </span>
            </span>
            <svg
              className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-200"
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

          <p className="flex items-center gap-2 text-white/40 text-sm">
            <svg
              className="w-4 h-4 text-[#00F0FF]/50"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
            Limited slots available
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-24 border-t border-white/8 pt-10 text-center">
        <p className="text-white/20 text-sm">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/40 hover:text-[#00F0FF] transition-colors duration-200"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </section>
  );
}
