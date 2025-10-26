import { ThemeProvider } from "../ThemeProvider";
import { LandingPage } from "../LandingPage";

export default function LandingPageExample() {
  const handleGenerateQuiz = (topic: string) => {
    console.log("Generate quiz for topic:", topic);
  };

  return (
    <ThemeProvider>
      <LandingPage onGenerateQuiz={handleGenerateQuiz} />
    </ThemeProvider>
  );
}
