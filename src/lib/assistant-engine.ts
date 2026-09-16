import knowledge from "@/data/assistant-knowledge.json";
import type { WindowId } from "@/store/use-portfolio-store";

export type AssistantLanguage = "ar" | "en";
export type AssistantAction = Extract<WindowId, "about" | "projects" | "skills" | "contact">;

export interface AssistantKnowledgeEntry {
  id: string;
  category: AssistantAction;
  keywords: string[];
  answer: Record<AssistantLanguage, string>;
  action?: AssistantAction;
}

export interface AssistantMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  action?: AssistantAction;
}

const entries = knowledge as AssistantKnowledgeEntry[];
const arabicPattern = /[\u0600-\u06ff]/;

export function detectAssistantLanguage(input: string): AssistantLanguage {
  return arabicPattern.test(input) ? "ar" : "en";
}

function normalize(value: string) {
  return value.toLocaleLowerCase().replace(/[؟?!.,،]/g, " ").trim();
}

export function getAssistantResponse(input: string): Pick<AssistantMessage, "content" | "action"> {
  const language = detectAssistantLanguage(input);
  const normalizedInput = normalize(input);
  const match = entries
    .map((entry) => ({
      entry,
      score: entry.keywords.reduce(
        (score, keyword) => score + (normalizedInput.includes(normalize(keyword)) ? 1 : 0),
        0
      ),
    }))
    .sort((a, b) => b.score - a.score)[0];

  if (!match || match.score === 0) {
    return {
      content:
        language === "ar"
          ? "مش متأكد من الإجابة دي من المعلومات المتاحة. اسألني عن الخبرة أو المشاريع أو المهارات أو طريقة التواصل."
          : "I don't have a verified answer for that yet. Ask me about experience, projects, skills, or contact details.",
    };
  }

  return { content: match.entry.answer[language], action: match.entry.action };
}
