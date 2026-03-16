import { Clock } from "lucide-react";

const INTRO_TEXT = `This analysis examines a landmark study that proposes a standardized framework for defining treatment remission in plaque psoriasis. The study evaluates multiple clinical endpoints, patient-reported outcomes, and biomarker data to establish evidence-based thresholds that distinguish true remission from partial response.`;

const OUR_APPROACH_TEXT = `The study employed a multi-center, prospective cohort design enrolling 1,247 patients with moderate-to-severe plaque psoriasis across 42 academic medical centers. Patients were assessed using a composite endpoint incorporating PASI (Psoriasis Area and Severity Index) scores, Dermatology Life Quality Index (DLQI), and histological clearance markers at 16, 32, and 52-week intervals.

Key methodological strengths included the use of blinded central PASI scoring to reduce inter-rater variability, incorporation of patient-reported outcomes alongside objective clinical measures, and a pre-specified statistical analysis plan with multiplicity adjustments. The authors developed a novel Remission Probability Score (RPS) that integrates these multiple dimensions into a single actionable metric.`;

const CLINICAL_IMPLICATIONS_TEXT = `The proposed remission criteria have significant implications for treatment algorithms and shared decision-making in clinical practice. The study demonstrates that achieving a PASI 100 at week 16 predicts sustained remission at one year with 87% sensitivity and 92% specificity, suggesting this may serve as a reliable early marker for long-term treatment success.

For clinicians, the key takeaway is that the traditional PASI 75 threshold may underestimate the treatment potential of modern biologic therapies. The data support targeting complete or near-complete clearance (PASI 90-100) as the primary treatment goal, with structured dose optimization protocols for patients not achieving this benchmark by week 16. This paradigm shift aligns with the growing "treat-to-target" approach in dermatology.`;

export default function ExpertAnalysis() {
  return (
    <section
      className="max-w-3xl mx-auto px-4 py-6"
      aria-labelledby="expert-analysis-heading"
    >
      <h3 className="sr-only" id="expert-analysis-heading">Expert Analysis</h3>
      <div
        className="hidden md:block bg-white p-8"
        style={{
          borderRadius: "20px",
          boxShadow: "0 2px 12px rgba(20,20,20,0.06)",
        }}
        data-testid="card-expert-analysis-desktop"
      >
        <h3
          className="text-xl font-bold mb-2"
          style={{ color: "#333333" }}
          data-testid="text-analysis-title"
        >
          Expert Analysis
        </h3>
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-4 h-4" style={{ color: "#888888" }} />
          <span
            className="text-sm"
            style={{ color: "#888888" }}
            data-testid="text-read-time"
          >
            Time to read: 3 minutes
          </span>
        </div>
        <p
          className="text-sm leading-relaxed mb-6"
          style={{ color: "#555555", lineHeight: "1.6" }}
          data-testid="text-analysis-intro"
        >
          {INTRO_TEXT}
        </p>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <div
              className="px-4 py-2.5 rounded-md mb-3 font-semibold text-sm"
              style={{
                backgroundColor: "rgba(74, 144, 226, 0.15)",
                color: "#333333",
              }}
              data-testid="text-approach-title"
            >
              Our Approach
            </div>
            <p
              className="text-sm leading-relaxed whitespace-pre-line"
              style={{ color: "#555555", lineHeight: "1.7" }}
              data-testid="text-approach-content"
            >
              {OUR_APPROACH_TEXT}
            </p>
          </div>
          <div>
            <div
              className="px-4 py-2.5 rounded-md mb-3 font-semibold text-sm"
              style={{
                backgroundColor: "rgba(15, 107, 138, 0.15)",
                color: "#333333",
              }}
              data-testid="text-implications-title"
            >
              Clinical Implications
            </div>
            <p
              className="text-sm leading-relaxed whitespace-pre-line"
              style={{ color: "#555555", lineHeight: "1.7" }}
              data-testid="text-implications-content"
            >
              {CLINICAL_IMPLICATIONS_TEXT}
            </p>
          </div>
        </div>
      </div>

      <div className="md:hidden" data-testid="card-expert-analysis-mobile">
        <div className="flex items-center justify-between mb-4">
          <h3
            className="text-lg font-bold"
            style={{ color: "#333333" }}
            data-testid="text-analysis-title-mobile"
          >
            Expert Analysis
          </h3>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <Clock className="w-3.5 h-3.5" style={{ color: "#888888" }} />
            <span
              className="text-xs"
              style={{ color: "#888888" }}
              data-testid="text-read-time-mobile"
            >
              3 min read
            </span>
          </div>
        </div>

        <p
          className="text-sm leading-relaxed mb-5"
          style={{ color: "#555555", lineHeight: "1.6" }}
          data-testid="text-analysis-intro-mobile"
        >
          {INTRO_TEXT}
        </p>

        <div
          className="relative pl-3 py-4 px-4 rounded-lg mb-4"
          style={{ backgroundColor: "rgba(74, 144, 226, 0.15)" }}
          data-testid="card-approach-mobile"
        >
          <div
            className="absolute left-0 top-0 bottom-0 w-1 rounded-l-lg"
            style={{ backgroundColor: "#032D7B" }}
          />
          <h4
            className="font-semibold text-sm mb-2"
            style={{ color: "#333333" }}
          >
            Our Approach
          </h4>
          <p
            className="text-sm leading-relaxed whitespace-pre-line"
            style={{ color: "#555555", lineHeight: "1.6" }}
          >
            {OUR_APPROACH_TEXT}
          </p>
        </div>

        <div
          className="relative pl-3 py-4 px-4 rounded-lg"
          style={{ backgroundColor: "rgba(15, 107, 138, 0.15)" }}
          data-testid="card-implications-mobile"
        >
          <div
            className="absolute left-0 top-0 bottom-0 w-1 rounded-l-lg"
            style={{ backgroundColor: "#0F6B8A" }}
          />
          <h4
            className="font-semibold text-sm mb-2"
            style={{ color: "#333333" }}
          >
            Clinical Implications
          </h4>
          <p
            className="text-sm leading-relaxed whitespace-pre-line"
            style={{ color: "#555555", lineHeight: "1.6" }}
          >
            {CLINICAL_IMPLICATIONS_TEXT}
          </p>
        </div>
      </div>
    </section>
  );
}
