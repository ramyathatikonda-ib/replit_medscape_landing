import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Choice {
  choiceId: string;
  choiceText: string;
}

interface Question {
  questionId: string;
  questionText: string;
  questionType: "radio" | "checkbox" | "text";
  helpText?: string;
  required?: boolean;
  choices?: Choice[];
}

interface QnaForm {
  formId: string;
  questionnaireId: string;
  title?: string;
  questions: Question[];
}

type Responses = Record<string, string | string[]>;

function isPreviewEnv(): boolean {
  const host = window.location.hostname;
  return !host.includes("medscape.com");
}

export default function QnaSection() {
  const [responses, setResponses] = useState<Responses>({});
  const [submitState, setSubmitState] = useState<"idle" | "pending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const { data: formData, isLoading, isError } = useQuery<QnaForm>({
    queryKey: ["/api/qna/form"],
  });

  function handleRadioChange(questionId: string, choiceId: string) {
    setResponses((prev) => ({ ...prev, [questionId]: choiceId }));
  }

  function handleCheckboxChange(questionId: string, choiceId: string) {
    setResponses((prev) => {
      const current = (prev[questionId] as string[]) || [];
      const updated = current.includes(choiceId)
        ? current.filter((id) => id !== choiceId)
        : [...current, choiceId];
      return { ...prev, [questionId]: updated };
    });
  }

  function handleTextChange(questionId: string, value: string) {
    setResponses((prev) => ({ ...prev, [questionId]: value }));
  }

  function validateForm(): boolean {
    if (!formData) return false;
    for (const q of formData.questions) {
      if (q.required !== false) {
        const resp = responses[q.questionId];
        if (!resp || (Array.isArray(resp) && resp.length === 0) || (typeof resp === "string" && resp.trim() === "")) {
          setErrorMessage(`Please answer: "${q.questionText}"`);
          return false;
        }
      }
    }
    return true;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage("");

    if (!validateForm() || !formData) return;

    setSubmitState("pending");

    const questionResponses = formData.questions.map((q) => {
      const resp = responses[q.questionId];
      if (q.questionType === "text") {
        return { questionId: q.questionId, textResponse: resp as string };
      }
      if (q.questionType === "checkbox" && Array.isArray(resp)) {
        return { questionId: q.questionId, choiceIds: resp };
      }
      return { questionId: q.questionId, choiceId: resp as string };
    });

    const payload = {
      formId: formData.formId,
      questionResponses,
      questionnaireId: formData.questionnaireId,
      siteId: 2001,
    };

    try {
      if (isPreviewEnv()) {
        await apiRequest("POST", "/api/mock-save", payload);
      } else {
        const apiBase = (import.meta as any).env?.VITE_API_BASE_URL || "https://api.medscape.com";
        const res = await fetch(
          `${apiBase}/servicegateway/v2/auth/qnaservice/save/userresponse?aggregated=true`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            credentials: "include",
            body: JSON.stringify(payload),
          }
        );
        if (!res.ok) throw new Error(`Save failed: ${res.status}`);
      }
      setSubmitState("success");
    } catch (err: any) {
      setSubmitState("error");
      setErrorMessage(err.message || "Submission failed. Please try again.");
    }
  }

  if (isLoading) {
    return (
      <section className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center justify-center py-12 gap-3" data-testid="qna-loading">
          <Loader2 className="w-5 h-5 animate-spin" style={{ color: "#540F57" }} />
          <span className="text-sm" style={{ color: "#888888" }}>Loading discussion questions...</span>
        </div>
      </section>
    );
  }

  if (isError || !formData) {
    return (
      <section className="max-w-3xl mx-auto px-4 py-8">
        <div
          className="flex items-center gap-3 p-4 rounded-lg"
          style={{ backgroundColor: "rgba(239,68,68,0.08)" }}
          data-testid="qna-error"
        >
          <AlertCircle className="w-5 h-5 flex-shrink-0" style={{ color: "#EF4444" }} />
          <span className="text-sm" style={{ color: "#555555" }}>
            Unable to load discussion questions. Please refresh the page to try again.
          </span>
        </div>
      </section>
    );
  }

  if (submitState === "success") {
    return (
      <section className="max-w-3xl mx-auto px-4 py-8">
        <div
          className="flex flex-col items-center justify-center py-10 rounded-xl"
          style={{ backgroundColor: "rgba(16,185,129,0.08)" }}
          data-testid="qna-success"
        >
          <CheckCircle className="w-10 h-10 mb-3" style={{ color: "#10B981" }} />
          <h4 className="text-lg font-semibold mb-1" style={{ color: "#333333" }}>
            Thank you for your responses!
          </h4>
          <p className="text-sm" style={{ color: "#777777" }}>
            Your answers have been submitted successfully.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="max-w-3xl mx-auto px-4 py-8"
      aria-labelledby="qna-heading"
    >
      <h3
        className="text-lg font-bold mb-5"
        style={{ color: "#333333" }}
        id="qna-heading"
        data-testid="text-qna-title"
      >
        {formData.title || "Discussion Questions"}
      </h3>

      <form onSubmit={handleSubmit} noValidate>
        <div className="flex flex-col gap-6">
          {formData.questions.map((question, idx) => (
            <fieldset
              key={question.questionId}
              className="p-5 bg-white rounded-xl"
              style={{ boxShadow: "0 1px 6px rgba(20,20,20,0.04)" }}
              data-testid={`fieldset-question-${question.questionId}`}
            >
              <legend className="sr-only">{question.questionText}</legend>
              <p
                className="text-sm font-medium mb-1"
                style={{ color: "#333333" }}
                data-testid={`text-question-${question.questionId}`}
              >
                <span
                  className="inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-bold text-white mr-2"
                  style={{ backgroundColor: "#540F57" }}
                >
                  {idx + 1}
                </span>
                {question.questionText}
                {question.required !== false && (
                  <span className="ml-1" style={{ color: "#EF4444" }}>*</span>
                )}
              </p>
              {question.helpText && (
                <p className="text-xs mb-3 ml-7" style={{ color: "#999999" }}>
                  {question.helpText}
                </p>
              )}

              <div className="ml-7 mt-3 flex flex-col gap-2.5">
                {question.questionType === "radio" && question.choices?.map((choice) => (
                  <label
                    key={choice.choiceId}
                    className="flex items-start gap-2.5 cursor-pointer group"
                    data-testid={`label-choice-${choice.choiceId}`}
                  >
                    <input
                      type="radio"
                      name={`q-${question.questionId}`}
                      value={choice.choiceId}
                      checked={responses[question.questionId] === choice.choiceId}
                      onChange={() => handleRadioChange(question.questionId, choice.choiceId)}
                      className="mt-0.5 accent-[#540F57]"
                      style={{ accentColor: "#540F57" }}
                      data-testid={`input-radio-${choice.choiceId}`}
                    />
                    <span className="text-sm" style={{ color: "#555555" }}>
                      {choice.choiceText}
                    </span>
                  </label>
                ))}

                {question.questionType === "checkbox" && question.choices?.map((choice) => {
                  const checked = ((responses[question.questionId] as string[]) || []).includes(choice.choiceId);
                  return (
                    <label
                      key={choice.choiceId}
                      className="flex items-start gap-2.5 cursor-pointer"
                      data-testid={`label-choice-${choice.choiceId}`}
                    >
                      <input
                        type="checkbox"
                        value={choice.choiceId}
                        checked={checked}
                        onChange={() => handleCheckboxChange(question.questionId, choice.choiceId)}
                        className="mt-0.5"
                        style={{ accentColor: "#540F57" }}
                        data-testid={`input-checkbox-${choice.choiceId}`}
                      />
                      <span className="text-sm" style={{ color: "#555555" }}>
                        {choice.choiceText}
                      </span>
                    </label>
                  );
                })}

                {question.questionType === "text" && (
                  <textarea
                    value={(responses[question.questionId] as string) || ""}
                    onChange={(e) => handleTextChange(question.questionId, e.target.value)}
                    placeholder="Type your response..."
                    rows={3}
                    className="w-full rounded-lg border p-3 text-sm resize-none focus:outline-none focus:ring-2"
                    style={{
                      borderColor: "#E6E6E6",
                      color: "#333333",
                      focusRingColor: "#540F57",
                    }}
                    data-testid={`input-text-${question.questionId}`}
                  />
                )}

                {!["radio", "checkbox", "text"].includes(question.questionType) && (
                  <div
                    className="p-3 rounded-lg text-sm"
                    style={{ backgroundColor: "rgba(74,144,226,0.08)", color: "#555555" }}
                    data-testid={`fallback-field-${question.questionId}`}
                  >
                    <textarea
                      value={(responses[question.questionId] as string) || ""}
                      onChange={(e) => handleTextChange(question.questionId, e.target.value)}
                      placeholder="Type your response..."
                      rows={3}
                      className="w-full rounded-lg border p-3 text-sm resize-none focus:outline-none focus:ring-2"
                      style={{ borderColor: "#E6E6E6", color: "#333333" }}
                      data-testid={`input-fallback-${question.questionId}`}
                    />
                  </div>
                )}
              </div>
            </fieldset>
          ))}
        </div>

        {errorMessage && (
          <div
            className="flex items-center gap-2 mt-4 p-3 rounded-lg"
            style={{ backgroundColor: "rgba(239,68,68,0.08)" }}
            data-testid="text-qna-error"
          >
            <AlertCircle className="w-4 h-4 flex-shrink-0" style={{ color: "#EF4444" }} />
            <span className="text-sm" style={{ color: "#EF4444" }}>{errorMessage}</span>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <Button
            type="submit"
            disabled={submitState === "pending"}
            className="px-8 text-white"
            style={{ backgroundColor: "#540F57" }}
            data-testid="button-submit-qna"
          >
            {submitState === "pending" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                Submitting...
              </>
            ) : (
              "Submit Responses"
            )}
          </Button>
        </div>
      </form>
    </section>
  );
}
