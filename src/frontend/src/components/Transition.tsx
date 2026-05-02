export default function Transition() {
  return (
    <section
      id="transition"
      className="py-28 md:py-40 px-6 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0A0A0A 0%, #0D1A1A 50%, #0A0A0A 100%)",
      }}
      data-ocid="transition.section"
    >
      {/* Glowing lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#00F0FF]/4 blur-[150px]" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00F0FF]/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00F0FF]/30 to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <p
          className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight reveal-on-scroll"
          style={{ textShadow: "0 0 40px rgba(0,240,255,0.15)" }}
        >
          You don't need more leads.
        </p>
        <p
          className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight mt-4 text-[#00F0FF] reveal-on-scroll"
          style={{ textShadow: "0 0 40px rgba(0,240,255,0.4)" }}
        >
          You need a system that converts the ones you already have.
        </p>
      </div>
    </section>
  );
}
