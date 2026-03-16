import { DEBATE_CONTENT } from "@/lib/qnaConfig";

export default function HeroSection() {
  return (
    <section className="bg-[#F5F0EB] py-8 md:py-12 border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <span className="inline-block bg-[#00274E] text-white text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider mb-6">
          Medscape Journal Club
        </span>
        <h1
          className="text-3xl md:text-5xl lg:text-6xl font-bold text-[#1a1a1a] leading-tight mb-4"
          style={{ fontFamily: "'EB Garamond', serif" }}
        >
          <span className="block">Debate: Does Asymptomatic</span>
          <span className="block">Aortic Stenosis Warrant</span>
          <span className="block">Early Intervention?</span>
        </h1>
        <p className="text-gray-600 text-lg md:text-xl mt-4 max-w-2xl mx-auto">
          {DEBATE_CONTENT.subtitle}
        </p>
      </div>
    </section>
  );
}
