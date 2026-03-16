import { useState } from "react";

const FULL_INTRO = `Dr. Sarah Chen is a board-certified dermatologist and clinical researcher at the University of California, San Francisco. With over 15 years of experience in treating inflammatory skin conditions, Dr. Chen specializes in psoriasis management and has published extensively on biologic therapies and treatment optimization. She serves on the editorial board of the Journal of the American Academy of Dermatology and frequently lectures at national conferences on advances in dermatologic therapeutics. In this week's journal club, Dr. Chen provides her expert perspective on the evolving definition of treatment remission in plaque psoriasis and its implications for everyday clinical decision-making.`;

export default function DiscussionLeader() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      className="max-w-3xl mx-auto px-4 py-6"
      aria-labelledby="discussion-leader-heading"
    >
      <h3
        className="sr-only"
        id="discussion-leader-heading"
      >
        Discussion Leader: Dr. Sarah Chen
      </h3>

      <div
        className="hidden md:flex items-start gap-6 bg-white p-6"
        style={{
          borderRadius: "20px",
          boxShadow: "0 2px 12px rgba(20,20,20,0.06)",
        }}
        data-testid="card-discussion-leader-desktop"
      >
        <img
          src="/api/placeholder/120/120"
          alt="Dr. Sarah Chen, Discussion Leader"
          className="w-[100px] h-[100px] rounded-full object-cover flex-shrink-0 bg-gray-200"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.background = "linear-gradient(135deg, #540F57 0%, #0F6B8A 100%)";
            target.alt = "Discussion leader placeholder";
          }}
          data-testid="img-discussion-leader"
        />
        <div className="flex-1 min-w-0">
          <span
            className="text-xs font-semibold uppercase tracking-widest block mb-1"
            style={{ color: "#0F6B8A" }}
          >
            Discussion Leader
          </span>
          <p
            className="text-lg font-bold mb-2"
            style={{ color: "#333333" }}
            data-testid="text-leader-name"
          >
            Dr. Sarah Chen, MD, FAAD
          </p>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "#555555", lineHeight: "1.6" }}
            data-testid="text-leader-intro"
          >
            {FULL_INTRO}
          </p>
        </div>
      </div>

      <div className="md:hidden" data-testid="card-discussion-leader-mobile">
        <div
          className="h-px w-full mb-5"
          style={{ backgroundColor: "#E6E6E6" }}
        />
        <span
          className="text-xs font-semibold uppercase tracking-widest block mb-1"
          style={{ color: "#0F6B8A" }}
        >
          Discussion Leader
        </span>
        <p
          className="text-lg font-bold mb-2"
          style={{ color: "#333333" }}
          data-testid="text-leader-name-mobile"
        >
          Dr. Sarah Chen, MD, FAAD
        </p>
        {expanded ? (
          <p
            className="text-sm leading-relaxed"
            style={{ color: "#555555", lineHeight: "1.6" }}
            data-testid="text-leader-intro-mobile"
          >
            {FULL_INTRO}
          </p>
        ) : (
          <div data-testid="text-leader-intro-mobile">
            <p
              className="text-sm leading-relaxed"
              style={{
                color: "#555555",
                lineHeight: "1.6",
                display: "-webkit-box",
                WebkitLineClamp: 3,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {FULL_INTRO}
            </p>
            <button
              onClick={() => setExpanded(true)}
              className="inline text-sm font-medium underline mt-1"
              style={{ color: "#540F57" }}
              aria-label="Read more about the discussion leader"
              data-testid="button-read-more"
            >
              ...read more
            </button>
          </div>
        )}
        <div
          className="h-px w-full mt-5"
          style={{ backgroundColor: "#E6E6E6" }}
        />
      </div>
    </section>
  );
}
