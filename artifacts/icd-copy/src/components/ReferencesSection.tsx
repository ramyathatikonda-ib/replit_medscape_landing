import { DEBATE_CONTENT } from "@/lib/qnaConfig";

export default function ReferencesSection() {
  return (
    <section className="py-8 md:py-12 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <h3
          className="text-2xl md:text-3xl font-bold text-[#1a1a1a] mb-6"
          style={{ fontFamily: "'EB Garamond', serif" }}
        >
          References
        </h3>
        <ol className="list-decimal list-inside space-y-3">
          {DEBATE_CONTENT.references.map((ref, index) => (
            <li key={index} className="text-gray-700 text-sm md:text-base leading-relaxed">
              {ref}
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <h3
            className="text-2xl md:text-3xl font-bold text-[#1a1a1a] mb-6"
            style={{ fontFamily: "'EB Garamond', serif" }}
          >
            Related Articles
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {DEBATE_CONTENT.relatedArticles.map((article, index) => (
              <a
                key={index}
                href={article.url}
                className="block p-4 bg-white rounded-lg border border-gray-200 hover:border-[#00274E] hover:shadow-md transition-all"
              >
                <h4 className="text-[#00274E] font-semibold text-base hover:underline">
                  {article.title}
                </h4>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
