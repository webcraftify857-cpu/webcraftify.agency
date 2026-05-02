const qa = [
  {
    question: "I already have a website",
    answer: "If it's not converting, it's not working",
    detail:
      "A website that doesn't convert is just an expensive brochure. We build or rebuild it with conversion as the only goal.",
  },
  {
    question: "I get leads already",
    answer: "Then you're losing them",
    detail:
      "Getting leads isn't the problem — keeping them moving toward yes is. A broken funnel leaks revenue every single day.",
  },
  {
    question: "Will this work?",
    answer: "If you rely on clients, yes",
    detail:
      "This system is built for service businesses where trust and credibility close deals. If that's you, it works.",
  },
];

export default function Objections() {
  return (
    <section
      id="objections"
      className="py-24 md:py-36 px-6 bg-[#0D0D0D] relative"
      data-ocid="objections.section"
    >
      <div className="absolute left-0 top-0 w-full h-px bg-gradient-to-r from-transparent via-[#00F0FF]/20 to-transparent" />
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#00F0FF] text-sm font-semibold tracking-widest uppercase mb-4 reveal-on-scroll">
            Heard It Before
          </p>
          <h2 className="text-3xl md:text-5xl font-black reveal-on-scroll">
            Common concerns
          </h2>
        </div>

        <div className="space-y-5">
          {qa.map((item, i) => (
            <div
              key={item.question}
              data-ocid={`objections.item.${i + 1}`}
              className="reveal-on-scroll group p-7 rounded-2xl border border-white/8 bg-white/3 hover:border-[#00F0FF]/30 hover:bg-[#00F0FF]/4 transition-all duration-300"
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="flex-1">
                  <p className="text-white/40 text-sm mb-2 flex items-center gap-2">
                    <span className="text-[#00F0FF]/50">Q:</span>
                    <span className="italic">{item.question}</span>
                  </p>
                  <p className="text-xl font-bold text-white group-hover:text-[#00F0FF] transition-colors duration-300">
                    <span className="text-[#00F0FF]/60 text-sm mr-2 not-italic">
                      →
                    </span>
                    {item.answer}
                  </p>
                  <p className="text-white/50 text-sm mt-2 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
