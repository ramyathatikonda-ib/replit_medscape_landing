import { DEBATE_CONTENT } from "@/lib/qnaConfig";
import AdPlaceholder from "./AdPlaceholder";

export default function DebateSection() {
  return (
    <section className="py-8 md:py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        {/* YES Section */}
        <div className="mb-12">
          <div className="flex items-center mb-6">
            <div className="mr-3 text-white text-sm font-bold px-3 py-2 rounded" style={{ backgroundColor: "#0A7B5A" }}>
              YES
            </div>
            <h2 className="font-bold md:text-2xl text-xl" style={{ color: "#0A7B5A" }}>
              {DEBATE_CONTENT.yesPosition.title}
            </h2>
          </div>

          {DEBATE_CONTENT.yesArguments.map((arg, index) => (
            <div key={`yes-${index}`}>
              <div
                className="mb-6 p-4 border-l-4 relative"
                style={{ backgroundColor: "rgba(10, 123, 90, 0.08)", borderLeftColor: "#0A7B5A" }}
              >
                <h4 className="font-semibold text-black mb-3 text-lg md:text-xl">{arg.title}</h4>
                <div>
                  {arg.points.map((point, pIndex) => (
                    <p key={pIndex} className="text-gray-700 leading-relaxed text-base md:text-lg">
                      {point}
                    </p>
                  ))}
                </div>
              </div>
              {(index + 1) % 2 === 0 && (
                <div className="flex justify-center pt-1 pb-4">
                  <AdPlaceholder size="300x250" className="mx-auto" />
                </div>
              )}
            </div>
          ))}

          {DEBATE_CONTENT.yesPosition.summaries.map((summary, index) => (
            <div
              key={`yes-summary-${index}`}
              className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200"
            >
              <p className="text-gray-800 text-base md:text-lg italic">{summary.title}</p>
            </div>
          ))}
        </div>

        {/* NO Section */}
        <div className="mb-8">
          <div className="flex items-center mb-6">
            <div className="mr-3 text-white text-sm font-bold px-3 py-2 rounded" style={{ backgroundColor: "#C20A20" }}>
              NO
            </div>
            <h2 className="font-bold md:text-2xl text-xl" style={{ color: "#C20A20" }}>
              {DEBATE_CONTENT.noPosition.title}
            </h2>
          </div>

          {DEBATE_CONTENT.noArguments.map((arg, index) => (
            <div key={`no-${index}`}>
              <div
                className="mb-6 p-4 border-l-4 relative"
                style={{ backgroundColor: "rgba(194, 10, 32, 0.08)", borderLeftColor: "#C20A20" }}
              >
                <h4 className="font-semibold text-black mb-3 text-lg md:text-xl">{arg.title}</h4>
                <div>
                  {arg.points.map((point, pIndex) => (
                    <p key={pIndex} className="text-gray-700 leading-relaxed text-base md:text-lg">
                      {point}
                    </p>
                  ))}
                </div>
              </div>
              {(index + 1) % 2 === 0 && (
                <div className="flex justify-center pt-1 pb-4">
                  <AdPlaceholder size="300x250" className="mx-auto" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
