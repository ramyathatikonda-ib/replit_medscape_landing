import { ArrowRight } from "lucide-react";

const ARTICLES = [
  {
    id: 1,
    title: "IL-23 Inhibitors Show Sustained Efficacy in Long-Term Psoriasis Trials",
    blurb: "Five-year data from pivotal trials demonstrate durable skin clearance and favorable safety profiles with IL-23 pathway blockade.",
    url: "https://www.medscape.com",
    color: "#540F57",
  },
  {
    id: 2,
    title: "New Guidelines for Biologic Switching in Treatment-Resistant Psoriasis",
    blurb: "Updated consensus recommendations provide a practical algorithm for optimizing therapy when first-line biologics fail.",
    url: "https://www.medscape.com",
    color: "#4A90E2",
  },
  {
    id: 3,
    title: "Psoriasis and Cardiovascular Risk: What Dermatologists Need to Know",
    blurb: "Emerging evidence links systemic inflammation in psoriasis to accelerated atherosclerosis and higher CV event rates.",
    url: "https://www.medscape.com",
    color: "#0F6B8A",
  },
  {
    id: 4,
    title: "Patient-Reported Outcomes in Psoriasis: Beyond PASI Scores",
    blurb: "Integrating quality-of-life measures and patient preferences into treatment assessment improves shared decision-making.",
    url: "https://www.medscape.com",
    color: "#032D7B",
  },
];

export default function ReadNext() {
  return (
    <section
      className="max-w-3xl mx-auto px-4 py-8"
      aria-labelledby="read-next-heading"
    >
      <h3
        className="text-lg font-bold mb-5"
        style={{ color: "#333333" }}
        id="read-next-heading"
        data-testid="text-read-next-title"
      >
        What to Read Next on Medscape
      </h3>

      <div
        className="hidden md:flex flex-col gap-4"
        data-testid="list-read-next-desktop"
      >
        {ARTICLES.map((article) => (
          <a
            key={article.id}
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-4 bg-white p-5 transition-shadow hover:shadow-md"
            style={{
              borderRadius: "16px",
              boxShadow: "0 1px 6px rgba(20,20,20,0.04)",
            }}
            data-testid={`card-article-${article.id}`}
          >
            <div
              className="w-16 h-16 rounded-lg flex-shrink-0"
              style={{
                background: `linear-gradient(135deg, ${article.color} 0%, ${article.color}88 100%)`,
              }}
            />
            <div className="flex-1 min-w-0">
              <h4
                className="text-sm font-semibold mb-1 leading-snug"
                style={{ color: "#333333" }}
                data-testid={`text-article-title-${article.id}`}
              >
                {article.title}
              </h4>
              <p
                className="text-xs leading-relaxed"
                style={{ color: "#777777" }}
                data-testid={`text-article-blurb-${article.id}`}
              >
                {article.blurb}
              </p>
            </div>
            <ArrowRight
              className="w-4 h-4 flex-shrink-0 mt-1"
              style={{ color: "#CCCCCC" }}
            />
          </a>
        ))}
      </div>

      <div
        className="md:hidden flex gap-3 overflow-x-auto pb-3 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        data-testid="carousel-read-next-mobile"
      >
        {ARTICLES.map((article) => (
          <a
            key={article.id}
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col bg-white p-4 flex-shrink-0 snap-start"
            style={{
              borderRadius: "16px",
              boxShadow: "0 1px 6px rgba(20,20,20,0.04)",
              width: "260px",
            }}
            data-testid={`card-article-mobile-${article.id}`}
          >
            <div
              className="w-full h-20 rounded-lg mb-3"
              style={{
                background: `linear-gradient(135deg, ${article.color} 0%, ${article.color}88 100%)`,
              }}
            />
            <h4
              className="text-sm font-semibold mb-1 leading-snug"
              style={{ color: "#333333" }}
            >
              {article.title}
            </h4>
            <p
              className="text-xs leading-relaxed"
              style={{ color: "#777777" }}
            >
              {article.blurb}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
