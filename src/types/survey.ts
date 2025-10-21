export type Category = "pool" | "zipline" | "wifi" | "play";

export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
}

export interface SurveySubmission {
  personalInfo: PersonalInfo;
  category: Category;
  question: string;
  answer: string;
}

export interface SurveyResponse {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  name: string;
  email: string;
  phone: string;
  category: string;
  question: string;
  answer: string;
}

// Questions configuration matching frontend
export const SURVEY_QUESTIONS = {
  zipline: {
    text: "Em uma escala de 0 a 10, quanto você avalia ativações de adrenalina em ambientes como este?",
    type: "scale" as const,
  },
  pool: {
    text: "Qual destes fatores mais te motivou a participar desta ativação?",
    type: "choice" as const,
    options: [
      { id: "prize", label: "O Prêmio" },
      { id: "curiosity", label: "A curiosidade e diversão" },
      { id: "dont-know", label: "Não sei" },
    ],
  },
  wifi: {
    text: "Em uma escala de 0 a 10, qual é a sua expectativa para a experiência na Arena BRB hoje?",
    type: "scale" as const,
  },
  play: {
    text: "Em uma escala de 0 a 10, o quão alta está sua 'Vibe' para o evento de hoje?",
    type: "scale" as const,
  },
} as const;
