import { Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";

interface LoadingQuizProps {
  topic: string;
}

export function LoadingQuiz({ topic }: LoadingQuizProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-xl w-full p-12 text-center">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <Sparkles className="h-16 w-16 text-primary animate-pulse" />
            <div className="absolute inset-0 animate-ping">
              <Sparkles className="h-16 w-16 text-primary opacity-20" />
            </div>
          </div>
        </div>
        <h2 className="text-2xl font-bold mb-3 text-foreground font-['Poppins']">
          Generating Your Quiz
        </h2>
        <p className="text-muted-foreground mb-2">
          Creating personalized questions about
        </p>
        <p className="text-lg font-semibold text-primary mb-6">
          {topic}
        </p>
        <div className="flex gap-2 justify-center">
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
        </div>
      </Card>
    </div>
  );
}
