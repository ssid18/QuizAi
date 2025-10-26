import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LandingPage } from "@/components/LandingPage";
import { LoadingQuiz } from "@/components/LoadingQuiz";
import { QuizInterface } from "@/components/QuizInterface";
import { ResultsPage } from "@/components/ResultsPage";
import NotFound from "@/pages/not-found";

type AppState = "landing" | "loading" | "quiz" | "results";

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

interface QuestionResult {
  question: Question;
  userAnswer: number;
  isCorrect: boolean;
  explanation: string;
  timeSpent: number;
}

function QuizApp() {
  const [appState, setAppState] = useState<AppState>("landing");
  const [currentTopic, setCurrentTopic] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [results, setResults] = useState<QuestionResult[]>([]);
  const [aiEncouragement, setAiEncouragement] = useState("");

  const handleGenerateQuiz = (topic: string) => {
    setCurrentTopic(topic);
    setAppState("loading");

    // TODO: remove mock functionality - Replace with actual API call
    setTimeout(() => {
      const mockQuestions: Question[] = [
        {
          id: "1",
          question: `What is a fundamental concept in ${topic}?`,
          options: [
            "Option A - Basic understanding",
            "Option B - Advanced technique",
            "Option C - Core principle",
            "Option D - Supporting theory"
          ],
          correctAnswer: 2
        },
        {
          id: "2",
          question: `Which approach is most effective for learning ${topic}?`,
          options: [
            "Memorization only",
            "Hands-on practice with theory",
            "Reading without application",
            "Passive observation"
          ],
          correctAnswer: 1
        },
        {
          id: "3",
          question: `What is a common misconception about ${topic}?`,
          options: [
            "It's only for experts",
            "It requires expensive tools",
            "It's accessible to beginners with dedication",
            "It has no real-world applications"
          ],
          correctAnswer: 2
        },
        {
          id: "4",
          question: `How can you best apply ${topic} in practice?`,
          options: [
            "Through consistent experimentation",
            "By avoiding challenging problems",
            "Only in theoretical contexts",
            "Without understanding the basics"
          ],
          correctAnswer: 0
        },
        {
          id: "5",
          question: `What resource is most valuable when studying ${topic}?`,
          options: [
            "Outdated textbooks only",
            "Combination of current resources and practice",
            "Social media posts",
            "Unverified online forums"
          ],
          correctAnswer: 1
        }
      ];
      
      setQuestions(mockQuestions);
      setAppState("quiz");
    }, 2000);
  };

  const handleQuizComplete = (answers: number[], timeTaken: number[]) => {
    // TODO: remove mock functionality - Replace with actual API call for explanations
    const mockResults: QuestionResult[] = questions.map((q, index) => {
      const isCorrect = answers[index] === q.correctAnswer;
      return {
        question: q,
        userAnswer: answers[index],
        isCorrect,
        explanation: isCorrect 
          ? "" 
          : `The correct answer is "${q.options[q.correctAnswer]}" because it represents the most accurate understanding of this concept in ${currentTopic}. Your selected answer doesn't fully capture the essential principle.`,
        timeSpent: timeTaken[index] || 0
      };
    });

    const correctCount = mockResults.filter(r => r.isCorrect).length;
    const percentage = Math.round((correctCount / questions.length) * 100);
    
    let encouragement = "";
    if (percentage >= 80) {
      encouragement = `Excellent work! You've demonstrated strong understanding of ${currentTopic}. Your grasp of the core concepts is impressive. Keep building on this solid foundation!`;
    } else if (percentage >= 60) {
      encouragement = `Good effort! You're on the right track with ${currentTopic}. Focus on reviewing the areas where you missed questions to strengthen your overall understanding.`;
    } else {
      encouragement = `Keep going! ${currentTopic} can be challenging, but you're making progress. Review the explanations carefully and try practicing with similar questions to improve your comprehension.`;
    }

    setResults(mockResults);
    setAiEncouragement(encouragement);
    setAppState("results");
  };

  const handleNewQuiz = () => {
    setAppState("landing");
    setCurrentTopic("");
    setQuestions([]);
    setResults([]);
    setAiEncouragement("");
  };

  return (
    <div className="relative">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      
      {appState === "landing" && (
        <LandingPage onGenerateQuiz={handleGenerateQuiz} />
      )}
      
      {appState === "loading" && (
        <LoadingQuiz topic={currentTopic} />
      )}
      
      {appState === "quiz" && (
        <QuizInterface
          questions={questions}
          topic={currentTopic}
          onComplete={handleQuizComplete}
        />
      )}
      
      {appState === "results" && (
        <ResultsPage
          results={results}
          topic={currentTopic}
          aiEncouragement={aiEncouragement}
          onNewQuiz={handleNewQuiz}
        />
      )}
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={QuizApp} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
