import { ThemeProvider } from "../ThemeProvider";
import { LoadingQuiz } from "../LoadingQuiz";

export default function LoadingQuizExample() {
  return (
    <ThemeProvider>
      <LoadingQuiz topic="Machine Learning Fundamentals" />
    </ThemeProvider>
  );
}
