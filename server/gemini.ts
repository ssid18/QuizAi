import { GoogleGenAI } from "@google/genai";
import type { Question } from "@shared/schema";

// Reference: blueprint:javascript_gemini
// Using Gemini 2.5 Flash for quiz generation and feedback

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateQuiz(topic: string, questionCount: number = 5): Promise<Question[]> {
  try {
    const systemPrompt = `You are an expert quiz generator. Create educational, engaging multiple-choice questions that test understanding, not just memorization. Each question should have exactly 4 options with only one correct answer.`;

    const userPrompt = `Generate ${questionCount} multiple-choice questions about "${topic}". 

Requirements:
- Questions should test understanding and application, not just definitions
- Each question must have exactly 4 options labeled A, B, C, D
- Only one option should be correct
- Options should be plausible to test real understanding
- Vary difficulty from basic to intermediate
- Questions should be clear and unambiguous

Return ONLY a JSON array with this exact structure:
[
  {
    "question": "the question text",
    "options": ["option A", "option B", "option C", "option D"],
    "correctAnswer": 0
  }
]

The correctAnswer is the index (0-3) of the correct option.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
      },
      contents: userPrompt,
    });

    const rawJson = response.text;
    if (!rawJson) {
      throw new Error("Empty response from Gemini");
    }

    const questionsData = JSON.parse(rawJson);
    
    // Add IDs to questions
    const questions: Question[] = questionsData.map((q: any, index: number) => ({
      id: `q${index + 1}`,
      question: q.question,
      options: q.options,
      correctAnswer: q.correctAnswer,
    }));

    return questions;
  } catch (error) {
    console.error("Error generating quiz:", error);
    throw new Error(`Failed to generate quiz: ${error}`);
  }
}

export async function generateExplanation(
  question: string,
  userAnswer: string,
  correctAnswer: string,
  topic: string
): Promise<string> {
  try {
    const prompt = `You are a helpful tutor. A student answered a question incorrectly.

Topic: ${topic}
Question: ${question}
Student's answer: ${userAnswer}
Correct answer: ${correctAnswer}

Provide a brief, encouraging explanation (2-3 sentences) that:
1. Explains why the correct answer is right
2. Clarifies the misconception in the student's answer
3. Helps them understand the concept better

Keep it concise, educational, and supportive.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return response.text || "The correct answer provides the most accurate explanation of this concept.";
  } catch (error) {
    console.error("Error generating explanation:", error);
    return "The correct answer provides the most accurate explanation of this concept.";
  }
}

export async function generateEncouragement(
  topic: string,
  correctCount: number,
  totalQuestions: number,
  incorrectQuestions: Array<{ question: string; userAnswer: string; correctAnswer: string }>
): Promise<string> {
  try {
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    
    let prompt = `You are an encouraging AI tutor. A student just completed a quiz on "${topic}".

Results:
- Score: ${correctCount}/${totalQuestions} (${percentage}%)
`;

    if (incorrectQuestions.length > 0) {
      prompt += `\nQuestions they missed:\n`;
      incorrectQuestions.slice(0, 3).forEach((q, i) => {
        prompt += `${i + 1}. ${q.question}\n   Their answer: ${q.userAnswer}\n   Correct: ${q.correctAnswer}\n`;
      });
    }

    prompt += `\nProvide encouraging feedback (2-3 sentences) that:
1. Acknowledges their effort and celebrates what they did well
2. Identifies specific concepts to review (if applicable)
3. Motivates them to continue learning

Be warm, specific, and actionable.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return response.text || "Great effort! Keep practicing to strengthen your understanding.";
  } catch (error) {
    console.error("Error generating encouragement:", error);
    
    // Fallback encouragement based on score
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    if (percentage >= 80) {
      return `Excellent work! You've demonstrated strong understanding of ${topic}. Keep building on this solid foundation!`;
    } else if (percentage >= 60) {
      return `Good effort! You're making progress with ${topic}. Review the concepts you missed to strengthen your understanding.`;
    } else {
      return `Keep going! ${topic} takes practice. Focus on the fundamentals and you'll see improvement soon.`;
    }
  }
}
