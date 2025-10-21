import { z } from "zod";

// Personal info validation
export const personalInfoSchema = z.object({
  name: z
    .string()
    .min(2, "Nome deve ter pelo menos 2 caracteres")
    .max(100, "Nome deve ter no máximo 100 caracteres")
    .trim(),
  email: z
    .string()
    .email("Email inválido")
    .max(255, "Email deve ter no máximo 255 caracteres")
    .toLowerCase()
    .trim(),
  phone: z
    .string()
    .min(10, "Telefone deve ter pelo menos 10 dígitos")
    .max(20, "Telefone deve ter no máximo 20 caracteres")
    .regex(
      /^[\d\s\(\)\-\+]+$/,
      "Telefone deve conter apenas números e símbolos válidos"
    )
    .trim(),
});

// Category validation
export const categorySchema = z.enum(["pool", "zipline", "wifi", "play"]);

// Answer validation
export const answerSchema = z
  .string()
  .min(1, "Resposta é obrigatória")
  .max(100, "Resposta deve ter no máximo 100 caracteres")
  .trim();

// Complete survey submission validation
export const surveySubmissionSchema = z.object({
  personalInfo: personalInfoSchema,
  category: categorySchema,
  question: z
    .string()
    .min(1, "Pergunta é obrigatória")
    .max(500, "Pergunta deve ter no máximo 500 caracteres")
    .trim(),
  answer: answerSchema,
});

// Type exports
export type PersonalInfoInput = z.infer<typeof personalInfoSchema>;
export type CategoryInput = z.infer<typeof categorySchema>;
export type SurveySubmissionInput = z.infer<typeof surveySubmissionSchema>;
