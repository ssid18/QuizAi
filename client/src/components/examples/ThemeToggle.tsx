import { ThemeProvider } from "../ThemeProvider";
import { ThemeToggle } from "../ThemeToggle";

export default function ThemeToggleExample() {
  return (
    <ThemeProvider>
      <div className="p-8 bg-background min-h-screen">
        <div className="flex justify-end">
          <ThemeToggle />
        </div>
        <div className="mt-8 text-center">
          <p className="text-foreground">Toggle the theme to see the effect!</p>
        </div>
      </div>
    </ThemeProvider>
  );
}
