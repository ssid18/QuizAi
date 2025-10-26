import { ThemeProvider } from "../ThemeProvider";
import { ResultsPage } from "../ResultsPage";

export default function ResultsPageExample() {
  const mockResults = [
    {
      question: {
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
      userAnswer: 1,
      isCorrect: true,
      explanation: "",
      timeSpent: 15
    },
    {
      question: {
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
      userAnswer: 0,
      isCorrect: false,
      explanation: "Decision Trees are supervised learning algorithms specifically designed for classification tasks. They work by splitting data based on feature values to create a tree structure that can classify new instances. K-Means is an unsupervised clustering algorithm, not used for classification.",
      timeSpent: 22
    },
    {
      question: {
        id: "3",
        question: "What does overfitting mean in machine learning?",
        options: [
          "The model performs well on all datasets",
          "The model is too simple to capture patterns",
          "The model performs well on training data but poorly on new data",
          "The model has too few parameters"
        ],
        correctAnswer: 2
      },
      userAnswer: 2,
      isCorrect: true,
      explanation: "",
      timeSpent: 18
    }
  ];

  const handleNewQuiz = () => {
    console.log("Generate new quiz clicked");
  };

  return (
    <ThemeProvider>
      <ResultsPage
        results={mockResults}
        topic="Machine Learning Fundamentals"
        aiEncouragement="Great job! You have a solid understanding of supervised learning and overfitting concepts. To improve further, focus on understanding the differences between classification and clustering algorithms. Consider practicing with more examples of decision trees and exploring how they make predictions."
        onNewQuiz={handleNewQuiz}
      />
    </ThemeProvider>
  );
}
