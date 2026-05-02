const items = [
  "You get leads but they don't convert",
  "People show interest then disappear",
  "You feel close to closing but nothing happens",
];

export default function Identification() {
  return (
    <section
      id="identification"
      className="py-24 md:py-36 px-6 bg-[#0D0D0D] relative"
      data-ocid="identification.section"
    >
      <div className="absolute left-0 top-0 w-full h-px bg-gradient-to-r from-transparent via-[#00F0FF]/20 to-transparent" />
      <div className="max-w-3xl mx-auto">
        <p className="text-[#00F0FF] text-sm font-semibold tracking-widest uppercase mb-4 reveal-on-scroll text-center">
          Sound Familiar?
        </p>
        <h2 className="text-3xl md:text-5xl font-black mb-16 reveal-on-scroll text-center">
          This is exactly what's happening:
        </h2>

        <div className="space-y-5">
          {items.map((item, i) => (
            <div
              key={item}
              data-ocid={`identification.item.${i + 1}`}
              className="reveal-on-scroll flex items-start gap-5 p-6 rounded-xl border border-white/8 bg-white/3 hover:border-[#00F0FF]/30 hover:bg-[#00F0FF]/4 transition-all duration-300"
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <div className="shrink-0 w-10 h-10 rounded-full border border-[#00F0FF]/30 bg-[#00F0FF]/10 flex items-center justify-center">
                <span className="text-[#00F0FF] font-bold text-sm">
                  {i + 1}
                </span>
              </div>
              <p className="text-lg text-white/90 font-medium leading-relaxed pt-1.5">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute right-0 bottom-0 w-full h-px bg-gradient-to-r from-transparent via-[#00F0FF]/20 to-transparent" />
    </section>
  );
}
