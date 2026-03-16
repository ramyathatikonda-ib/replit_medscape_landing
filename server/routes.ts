import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

function getQuestionType(displayType: number): string {
  if (displayType === 3 || displayType === 4) return "text";
  if (displayType === 2) return "checkbox";
  return "radio";
}

function normalizeApiResponse(data: any): any {
  const questions = (data.questions || []).map((q: any) => ({
    questionId: String(q.questionId),
    questionText: q.questionText?.trim() || "",
    questionType: getQuestionType(q.displayType),
    required: q.required ?? false,
    helpText: q.introduction || q.discussion || undefined,
    choices: (q.choices || [])
      .sort((a: any, b: any) => (a.displayOrder || 0) - (b.displayOrder || 0))
      .map((c: any) => ({
        choiceId: String(c.choiceId),
        choiceText: c.choiceText?.trim() || "",
      })),
  }));

  return {
    formId: String(data.formId),
    questionnaireId: "75654",
    title: data.formTitle || "Discussion Questions",
    questions,
  };
}

const FALLBACK_QNA: any = {
  formId: "1",
  questionnaireId: "75654",
  title: "Discussion Questions",
  questions: [
    {
      questionId: "639223",
      questionText:
        "Based on the study findings, which endpoint do you consider the most clinically meaningful indicator of treatment remission in plaque psoriasis?",
      questionType: "radio",
      required: true,
      choices: [
        { choiceId: "1975099", choiceText: "PASI 100 (complete clearance)" },
        { choiceId: "1975100", choiceText: "PASI 90 (near-complete clearance)" },
        { choiceId: "1975101", choiceText: "PASI 75 (traditional benchmark)" },
        {
          choiceId: "1975102",
          choiceText: "Composite score incorporating PASI + DLQI",
        },
      ],
    },
    {
      questionId: "639224",
      questionText:
        "Which factors do you routinely consider when deciding whether a patient has achieved remission? (Select all that apply)",
      questionType: "checkbox",
      required: true,
      choices: [
        {
          choiceId: "1975103",
          choiceText: "Skin clearance (PASI or BSA score)",
        },
        {
          choiceId: "1975104",
          choiceText: "Patient-reported quality of life (DLQI ≤ 1)",
        },
        {
          choiceId: "1975105",
          choiceText: "Absence of new lesion activity for ≥ 6 months",
        },
        {
          choiceId: "1975106",
          choiceText: "Reduction in systemic inflammatory markers (CRP, ESR)",
        },
        {
          choiceId: "1975107",
          choiceText: "Patient's subjective satisfaction with treatment",
        },
      ],
    },
    {
      questionId: "639225",
      questionText:
        "How has this analysis changed your approach to defining treatment goals with your psoriasis patients?",
      questionType: "text",
      required: false,
      helpText:
        "Share any changes you plan to make in your clinical practice based on these findings.",
    },
  ],
};

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  app.get("/api/qna/form", async (_req, res) => {
    try {
      const apiBase =
        process.env.MEDSCAPE_API_BASE_URL || "https://api.medscape.com";
      const response = await fetch(
        `${apiBase}/servicegateway/v2/auth/qnaservice/questionnaire/75654/form/2`,
        {
          headers: { Accept: "application/json" },
          signal: AbortSignal.timeout(5000),
        }
      );

      if (response.ok) {
        const data = await response.json();
        const normalized = normalizeApiResponse(data);
        return res.json(normalized);
      }

      return res.json(FALLBACK_QNA);
    } catch {
      return res.json(FALLBACK_QNA);
    }
  });

  app.get("/api/placeholder/:width/:height", (req, res) => {
    const width = parseInt(req.params.width) || 120;
    const height = parseInt(req.params.height) || 120;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#540F57"/>
          <stop offset="100%" style="stop-color:#0F6B8A"/>
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#g)"/>
      <text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="white" font-family="system-ui" font-size="14" font-weight="600">SC</text>
    </svg>`;
    res.setHeader("Content-Type", "image/svg+xml");
    res.send(svg);
  });

  app.post("/api/mock-save", (req, res) => {
    console.log("Mock QNA save:", JSON.stringify(req.body, null, 2));
    res.json({
      success: true,
      message: "Response saved successfully (mock)",
    });
  });

  return httpServer;
}
