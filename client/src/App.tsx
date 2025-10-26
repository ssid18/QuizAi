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
import { useToast } from "@/hooks/use-toast";
import NotFound from "@/pages/not-found";
import type { Question, QuestionResult } from "@shared/schema";

type AppState = "landing" | "loading" | "quiz" | "results";

function QuizApp() {
  const [appState, setAppState] = useState<AppState>("landing");
  const [currentTopic, setCurrentTopic] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [results, setResults] = useState<QuestionResult[]>([]);
  const [aiEncouragement, setAiEncouragement] = useState("");
  const { toast } = useToast();

  const handleGenerateQuiz = async (topic: string) => {
    setCurrentTopic(topic);
    setAppState("loading");

    try {
      const response = await fetch("/api/quiz/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, questionCount: 5 }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate quiz");
      }

      const data = await response.json();
      setQuestions(data.questions);
      setAppState("quiz");
    } catch (error) {
      console.error("Error generating quiz:", error);
      toast({
        title: "Error",
        description: "Failed to generate quiz. Please try again.",
        variant: "destructive",
      });
      setAppState("landing");
    }
  };

  const handleQuizComplete = async (answers: number[], timeTaken: number[]) => {
    try {
      const response = await fetch("/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: currentTopic,
          questions,
          answers,
          timeTaken,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit quiz");
      }

      const data = await response.json();
      setResults(data.results);
      setAiEncouragement(data.aiEncouragement);
      setAppState("results");
    } catch (error) {
      console.error("Error submitting quiz:", error);
      toast({
        title: "Error",
        description: "Failed to process quiz results. Please try again.",
        variant: "destructive",
      });
    }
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
