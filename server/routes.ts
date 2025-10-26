import type { Express } from "express";
import { createServer, type Server } from "http";
import { generateQuiz, generateExplanation, generateEncouragement } from "./gemini";
import { generateQuizSchema, submitQuizSchema, type QuizResultsResponse } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/quiz/generate", async (req, res) => {
    try {
      const { topic, questionCount } = generateQuizSchema.parse(req.body);
      
      const questions = await generateQuiz(topic, questionCount);
      
      res.json({ questions });
    } catch (error) {
      console.error("Error generating quiz:", error);
      res.status(500).json({ 
        error: "Failed to generate quiz. Please try again." 
      });
    }
  });

  app.post("/api/quiz/submit", async (req, res) => {
    try {
      const { topic, questions, answers, timeTaken } = submitQuizSchema.parse(req.body);
      
      // Calculate results and generate explanations for incorrect answers
      const resultsPromises = questions.map(async (question, index) => {
        const userAnswer = answers[index];
        const isCorrect = userAnswer === question.correctAnswer;
        
        let explanation = "";
        if (!isCorrect && userAnswer !== -1) {
          explanation = await generateExplanation(
            question.question,
            question.options[userAnswer],
            question.options[question.correctAnswer],
            topic
          );
        }
        
        return {
          question,
          userAnswer,
          isCorrect,
          explanation,
          timeSpent: timeTaken[index] || 0,
        };
      });
      
      const results = await Promise.all(resultsPromises);
      
      // Generate AI encouragement
      const correctCount = results.filter(r => r.isCorrect).length;
      const incorrectQuestions = results
        .filter(r => !r.isCorrect && r.userAnswer !== -1)
        .map(r => ({
          question: r.question.question,
          userAnswer: r.question.options[r.userAnswer],
          correctAnswer: r.question.options[r.question.correctAnswer],
        }));
      
      const aiEncouragement = await generateEncouragement(
        topic,
        correctCount,
        questions.length,
        incorrectQuestions
      );
      
      const response: QuizResultsResponse = {
        results,
        aiEncouragement,
      };
      
      res.json(response);
    } catch (error) {
      console.error("Error submitting quiz:", error);
      res.status(500).json({ 
        error: "Failed to process quiz results. Please try again." 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
