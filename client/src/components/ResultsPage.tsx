import { Trophy, Clock, Target, TrendingUp, CheckCircle2, XCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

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

interface ResultsPageProps {
  results: QuestionResult[];
  topic: string;
  aiEncouragement: string;
  onNewQuiz: () => void;
}

export function ResultsPage({ results, topic, aiEncouragement, onNewQuiz }: ResultsPageProps) {
  const correctCount = results.filter(r => r.isCorrect).length;
  const totalQuestions = results.length;
  const percentage = Math.round((correctCount / totalQuestions) * 100);
  const avgTime = Math.round(
    results.reduce((sum, r) => sum + r.timeSpent, 0) / totalQuestions
  );

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <Card className="p-8 md:p-12 text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
              <Trophy className="h-10 w-10 text-primary" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-3 text-foreground font-['Poppins']">
            Quiz Complete!
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8">
            {topic}
          </p>

          <div className="text-6xl font-bold text-primary mb-2">
            {correctCount}/{totalQuestions}
          </div>
          <p className="text-muted-foreground">Questions Correct</p>
        </Card>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <Target className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">Score</span>
            </div>
            <p className="text-2xl font-bold text-card-foreground">{correctCount}/{totalQuestions}</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">Accuracy</span>
            </div>
            <p className="text-2xl font-bold text-card-foreground">{percentage}%</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">Avg Time</span>
            </div>
            <p className="text-2xl font-bold text-card-foreground">{avgTime}s</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">Correct</span>
            </div>
            <p className="text-2xl font-bold text-card-foreground">{correctCount}</p>
          </Card>
        </div>

        <Card className="p-6 mb-8 bg-primary/5 border-primary/20">
          <div className="flex items-start gap-3">
            <Sparkles className="h-6 w-6 text-primary shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-lg mb-2 text-foreground">AI Insights</h3>
              <p className="text-muted-foreground">{aiEncouragement}</p>
            </div>
          </div>
        </Card>

        <div className="space-y-4 mb-8">
          <h2 className="text-2xl font-bold text-foreground font-['Poppins']">
            Question Review
          </h2>
          
          {results.map((result, index) => (
            <Card key={result.question.id} className="p-6">
              <div className="flex items-start gap-3 mb-4">
                <Badge variant={result.isCorrect ? "default" : "destructive"} className="shrink-0">
                  {index + 1}
                </Badge>
                {result.isCorrect ? (
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <p className="font-semibold text-lg mb-3 text-card-foreground">
                    {result.question.question}
                  </p>
                  
                  <div className="space-y-2 mb-4">
                    {result.userAnswer !== -1 && !result.isCorrect && (
                      <div className="flex items-start gap-2">
                        <span className="text-sm text-muted-foreground">Your answer:</span>
                        <span className="text-sm font-medium text-destructive">
                          {result.question.options[result.userAnswer]}
                        </span>
                      </div>
                    )}
                    <div className="flex items-start gap-2">
                      <span className="text-sm text-muted-foreground">Correct answer:</span>
                      <span className="text-sm font-medium text-primary">
                        {result.question.options[result.question.correctAnswer]}
                      </span>
                    </div>
                  </div>

                  {!result.isCorrect && (
                    <div className="bg-muted/50 rounded-lg p-4 border border-border">
                      <p className="text-sm font-medium text-foreground mb-1">Explanation</p>
                      <p className="text-sm text-muted-foreground">{result.explanation}</p>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="flex gap-4 justify-center">
          <Button
            size="lg"
            onClick={onNewQuiz}
            className="font-semibold"
            data-testid="button-new-quiz"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Generate New Quiz
          </Button>
        </div>
      </div>
    </div>
  );
}
