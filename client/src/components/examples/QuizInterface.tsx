import { ThemeProvider } from "../ThemeProvider";
import { QuizInterface } from "../QuizInterface";

export default function QuizInterfaceExample() {
  const mockQuestions = [
    {
      id: "1",
      question: "What is the primary purpose of supervised learning in machine learning?",
      options: [
        "To learn from unlabeled data",
        "To learn from labeled data with input-output pairs",
        "To discover hidden patterns without guidance",
        "To optimize algorithms without training data"
      ],
      correctAnswer: 1
    },
    {
      id: "2",
      question: "Which algorithm is commonly used for classification tasks?",
      options: [
        "K-Means Clustering",
        "Principal Component Analysis",
        "Decision Trees",
        "Autoencoders"
      ],
      correctAnswer: 2
    },
    {
      id: "3",
      question: "What does overfitting mean in machine learning?",
      options: [
        "The model performs well on all datasets",
        "The model is too simple to capture patterns",
        "The model performs well on training data but poorly on new data",
        "The model has too few parameters"
      ],
      correctAnswer: 2
    }
  ];

  const handleComplete = (answers: number[], timeTaken: number[]) => {
    console.log("Quiz completed!", { answers, timeTaken });
  };

  return (
    <ThemeProvider>
      <QuizInterface
        questions={mockQuestions}
        topic="Machine Learning Fundamentals"
        onComplete={handleComplete}
      />
    </ThemeProvider>
  );
}
