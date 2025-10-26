import { z } from "zod";

export const generateQuizSchema = z.object({
  topic: z.string().min(3, "Topic must be at least 3 characters"),
  questionCount: z.number().min(3).max(10).default(5),
});

export const submitQuizSchema = z.object({
  topic: z.string(),
  questions: z.array(z.object({
    id: z.string(),
    question: z.string(),
    options: z.array(z.string()),
    correctAnswer: z.number(),
  })),
  answers: z.array(z.number()),
  timeTaken: z.array(z.number()),
});

export type GenerateQuizRequest = z.infer<typeof generateQuizSchema>;
export type SubmitQuizRequest = z.infer<typeof submitQuizSchema>;

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface QuestionResult {
  question: Question;
  userAnswer: number;
  isCorrect: boolean;
  explanation: string;
  timeSpent: number;
}

export interface QuizResultsResponse {
  results: QuestionResult[];
  aiEncouragement: string;
}
