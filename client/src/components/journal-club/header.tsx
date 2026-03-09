import { ExternalLink } from "lucide-react";

export default function JournalClubHeader() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-white focus:text-[#540F57] focus:rounded focus:underline"
        data-testid="link-skip-to-content"
      >
        Skip to content
      </a>

      <header
        className="fixed top-0 left-0 right-0 z-50 bg-white"
        role="banner"
        aria-label="Medscape Journal Club header"
      >
        <div className="flex items-center justify-center h-14 px-4">
          <span
            className="text-xl font-bold tracking-tight"
            style={{ color: "#333333" }}
            data-testid="text-logo"
          >
            <span style={{ color: "#0F6B8A" }}>Med</span>
            <span style={{ color: "#333333" }}>scape</span>
          </span>
        </div>
        <div className="h-px w-full" style={{ backgroundColor: "#E6E6E6" }} />
      </header>

      <div className="pt-16" />

      <section className="max-w-3xl mx-auto px-4 pt-8 pb-4 text-center">
        <h1
          className="text-sm font-semibold uppercase tracking-widest mb-4"
          style={{ color: "#333333" }}
          data-testid="text-page-title"
        >
          Medscape Journal Club
        </h1>

        <span
          className="inline-block px-5 py-1.5 rounded-full text-sm font-medium text-white mb-6"
          style={{ backgroundColor: "#540F57" }}
          data-testid="badge-focus-area"
        >
          This Week's Dermatology Focus
        </span>

        <h2
          className="text-3xl md:text-4xl font-medium leading-snug mb-3"
          style={{ fontFamily: "'EB Garamond', serif", color: "#333333" }}
          data-testid="text-article-title"
        >
          Defining On-Treatment Remission in Plaque Psoriasis
        </h2>

        <a
          href="https://www.medscape.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium transition-opacity hover:opacity-80"
          style={{ color: "#540F57" }}
          data-testid="link-original-article"
        >
          Read the original article
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </section>
    </>
  );
}
