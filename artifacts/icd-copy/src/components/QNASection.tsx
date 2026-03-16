import { useState } from "react";
import { QNA_CONFIG, DEBATE_CONTENT } from "@/lib/qnaConfig";
import { useToast } from "@/hooks/use-toast";

interface PollStats {
  total: number;
  counts: Record<string, number>;
}

function PollResults({ pollStats }: { pollStats: PollStats }) {
  return (
    <div className="mt-6 space-y-3">
      {QNA_CONFIG.choices.map((choice) => {
        const count = pollStats.counts[choice.statKey] || 0;
        const percentage = pollStats.total > 0 ? Math.round((count / pollStats.total) * 100) : 0;
        return (
          <div key={choice.id} className="relative">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-700 font-medium">{choice.shortLabel}</span>
              <span className="text-gray-600">{percentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="h-3 rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${percentage}%`,
                  backgroundColor: choice.statKey === "no_surveillance" ? "#C20A20" : "#0A7B5A",
                }}
              />
            </div>
          </div>
        );
      })}
      <p className="text-sm text-gray-500 text-center mt-4">{pollStats.total} total votes</p>
    </div>
  );
}

export default function QNASection() {
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pollStats, setPollStats] = useState<PollStats | null>(null);
  const { toast } = useToast();

  const isLocalPreview = typeof window !== "undefined" && (
    window.location.hostname === "localhost" ||
    window.location.hostname.includes("replit")
  );

  const handleSubmit = async () => {
    if (!selectedChoice) {
      toast({
        title: "Please select an option",
        description: "Choose your position before submitting your vote.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const choice = QNA_CONFIG.choices.find((c) => c.id === selectedChoice);
      if (!choice) return;

      if (isLocalPreview) {
        const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");
        const res = await fetch(`${baseUrl}/api/mock-save`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            formId: QNA_CONFIG.formId,
            questionResponses: [{ questionId: QNA_CONFIG.questionId, choiceId: selectedChoice }],
            questionnaireId: QNA_CONFIG.questionnaireId,
            siteId: QNA_CONFIG.siteId,
          }),
        });
        if (!res.ok) throw new Error("Failed to save response");

        const statsRes = await fetch(`${baseUrl}/api/poll/${DEBATE_CONTENT.debateId}/stats`);
        const stats = await statsRes.json();
        setPollStats(stats);
      } else {
        const qnaApiBase = import.meta.env.VITE_QNA_API_BASE_URL || "https://api.medscape.com";
        const res = await fetch(
          `${qnaApiBase}/servicegateway/v2/auth/qnaservice/save/userresponse?aggregated=true`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            credentials: "include",
            body: JSON.stringify({
              formId: QNA_CONFIG.formId,
              questionResponses: [{ questionId: QNA_CONFIG.questionId, choiceId: selectedChoice }],
              questionnaireId: QNA_CONFIG.questionnaireId,
              siteId: QNA_CONFIG.siteId,
            }),
          }
        );
        if (!res.ok) throw new Error("Failed to save response");
        const data = await res.json();
        if (data && data.total !== undefined) {
          setPollStats(data);
        }
      }

      setHasVoted(true);
      toast({
        title: "Vote submitted!",
        description: "Thank you for participating in this debate.",
      });
    } catch {
      toast({
        title: "Error submitting vote",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-8 md:py-12 bg-[#F5F0EB]">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <h3
            className="text-2xl md:text-3xl font-bold text-center text-[#1a1a1a] mb-2"
            style={{ fontFamily: "'EB Garamond', serif" }}
          >
            What Do You Think?
          </h3>
          <p className="text-center text-gray-600 mb-6 text-base md:text-lg">
            {QNA_CONFIG.question}
          </p>

          {!hasVoted ? (
            <div className="space-y-3">
              {QNA_CONFIG.choices.map((choice) => (
                <label
                  key={choice.id}
                  className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedChoice === choice.id
                      ? "border-[#00274E] bg-blue-50"
                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  <input
                    type="radio"
                    name="qna-choice"
                    value={choice.id}
                    checked={selectedChoice === choice.id}
                    onChange={() => setSelectedChoice(choice.id)}
                    className="w-4 h-4 text-[#00274E] border-gray-300 focus:ring-[#00274E]"
                  />
                  <span className="ml-3 text-gray-800 font-medium">{choice.label}</span>
                </label>
              ))}

              <button
                onClick={handleSubmit}
                disabled={isSubmitting || !selectedChoice}
                className="w-full mt-4 py-3 px-6 bg-[#00274E] text-white font-semibold rounded-lg hover:bg-[#003366] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? "Submitting..." : "Submit Your Vote"}
              </button>
            </div>
          ) : (
            <div>
              <div className="text-center mb-4">
                <span className="inline-block bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
                  Thank you for voting!
                </span>
              </div>
              {pollStats && <PollResults pollStats={pollStats} />}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
