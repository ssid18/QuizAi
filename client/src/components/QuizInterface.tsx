import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

interface QuizInterfaceProps {
  questions: Question[];
  topic: string;
  onComplete: (answers: number[], timeTaken: number[]) => void;
}

export function QuizInterface({ questions, topic, onComplete }: QuizInterfaceProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    new Array(questions.length).fill(null)
  );
  const [startTime, setStartTime] = useState(Date.now());
  const [questionTimes, setQuestionTimes] = useState<number[]>([]);

  useEffect(() => {
    setStartTime(Date.now());
  }, [currentQuestion]);

  const handleSelectAnswer = (optionIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = optionIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    const timeSpent = Math.round((Date.now() - startTime) / 1000);
    const newTimes = [...questionTimes];
    newTimes[currentQuestion] = timeSpent;
    setQuestionTimes(newTimes);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    const timeSpent = Math.round((Date.now() - startTime) / 1000);
    const newTimes = [...questionTimes];
    newTimes[currentQuestion] = timeSpent;
    
    const answers = selectedAnswers.map(a => a ?? -1);
    onComplete(answers, newTimes);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const currentQ = questions[currentQuestion];
  const selectedOption = selectedAnswers[currentQuestion];

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-10 bg-background border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-foreground truncate">
              {topic}
            </h2>
            <Badge variant="secondary" className="text-sm">
              Question {currentQuestion + 1} of {questions.length}
            </Badge>
          </div>
          <Progress value={progress} className="h-2" data-testid="progress-quiz" />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <Card className="p-8 md:p-12 mb-6">
          <div className="mb-6">
            <Badge className="mb-4">Question {currentQuestion + 1}</Badge>
            <h3 className="text-2xl md:text-3xl font-semibold text-card-foreground leading-relaxed">
              {currentQ.question}
            </h3>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {currentQ.options.map((option, index) => {
              const isSelected = selectedOption === index;
              const letter = String.fromCharCode(65 + index);
              
              return (
                <button
                  key={index}
                  onClick={() => handleSelectAnswer(index)}
                  className={`
                    text-left p-4 md:p-6 rounded-lg border-2 transition-all
                    hover-elevate active-elevate-2
                    ${
                      isSelected
                        ? "border-primary bg-primary/5"
                        : "border-border bg-card"
                    }
                  `}
                  data-testid={`option-${index}`}
                >
                  <div className="flex items-start gap-3">
                    <Badge
                      variant={isSelected ? "default" : "secondary"}
                      className="shrink-0 w-8 h-8 flex items-center justify-center text-sm"
                    >
                      {letter}
                    </Badge>
                    <span className="text-base font-medium flex-1">
                      {option}
                    </span>
                    {isSelected && (
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </Card>

        <div className="flex gap-3 justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            data-testid="button-previous"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>

          {currentQuestion === questions.length - 1 ? (
            <Button
              onClick={handleSubmit}
              disabled={selectedOption === null}
              data-testid="button-submit"
            >
              Submit Quiz
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              disabled={selectedOption === null}
              data-testid="button-next"
            >
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
