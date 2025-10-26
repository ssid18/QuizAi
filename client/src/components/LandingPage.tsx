import { useState } from "react";
import { Sparkles, Search, Brain, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import heroImage from "@assets/generated_images/AI_quiz_learning_hero_eea339d8.png";

interface LandingPageProps {
  onGenerateQuiz: (topic: string) => void;
}

export function LandingPage({ onGenerateQuiz }: LandingPageProps) {
  const [topic, setTopic] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim()) {
      onGenerateQuiz(topic.trim());
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-['Poppins']">
              Learn Smarter with AI-Powered Quizzes
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Transform any topic into an engaging quiz. Get instant AI feedback and personalized explanations to accelerate your learning journey.
            </p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="E.g., Basics of Machine Learning, Java loops, World History..."
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="pl-12 h-14 text-base"
                  data-testid="input-quiz-topic"
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full h-14 text-base font-semibold"
                disabled={!topic.trim()}
                data-testid="button-generate-quiz"
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Generate My Quiz
              </Button>
            </form>
          </div>

          <div className="hidden md:block">
            <img
              src={heroImage}
              alt="AI-powered learning illustration"
              className="w-full rounded-xl"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-card-foreground">AI Generation</h3>
            <p className="text-sm text-muted-foreground">
              Instantly create custom quizzes on any topic using advanced AI technology.
            </p>
          </Card>

          <Card className="p-6">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Brain className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-card-foreground">Smart Feedback</h3>
            <p className="text-sm text-muted-foreground">
              Get AI-powered explanations for every wrong answer to understand concepts better.
            </p>
          </Card>

          <Card className="p-6">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <BarChart3 className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-card-foreground">Track Progress</h3>
            <p className="text-sm text-muted-foreground">
              Monitor your performance with detailed analytics and personalized insights.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
