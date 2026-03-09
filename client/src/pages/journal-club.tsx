import JournalClubHeader from "@/components/journal-club/header";
import DiscussionLeader from "@/components/journal-club/discussion-leader";
import ExpertAnalysis from "@/components/journal-club/expert-analysis";
import QnaSection from "@/components/journal-club/qna-section";
import ReadNext from "@/components/journal-club/read-next";
import AdPlaceholder from "@/components/journal-club/ad-placeholder";

export default function JournalClubPage() {
  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "#F6F7F9", fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif" }}
    >
      <JournalClubHeader />

      <main id="main-content" role="main">
        <DiscussionLeader />
        <ExpertAnalysis />

        <AdPlaceholder slot="post-analysis" />

        <QnaSection />

        <AdPlaceholder slot="post-qna" />

        <ReadNext />
      </main>

      <footer
        className="max-w-3xl mx-auto px-4 py-8 text-center"
        role="contentinfo"
      >
        <div className="h-px w-full mb-6" style={{ backgroundColor: "#E6E6E6" }} />
        <p className="text-xs" style={{ color: "#AAAAAA" }} data-testid="text-footer">
          &copy; {new Date().getFullYear()} Medscape Journal Club. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
