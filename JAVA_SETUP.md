# Java Backend Setup Instructions

## Current Situation
This project now has TWO implementations:
1. **React/TypeScript/Node.js** (original) - Currently running
2. **Java/Plain HTML-CSS-JS** (new) - What you requested

## Switching to the Java Backend

### Option 1: Update the Workflow (Recommended)
1. Click on the `.replit` file in the file explorer
2. Find line 39 that says: `args = "npm run dev"`
3. Change it to: `args = "./start-java.sh"`
4. Save the file
5. Click "Run" or use the restart button

### Option 2: Run Manually
1. Stop the current Node.js workflow
2. Open the terminal/shell
3. Run: `./start-java.sh`

## What You Get

### Java Backend
- **Location**: `java-backend/`
- **Server**: Pure Java using built-in `HttpServer` (no frameworks)
- **AI Integration**: Gemini API via REST calls (no SDK dependencies)
- **Storage**: Local JSON files in `data/quiz_results.json`
- **Port**: 5000

### Plain JavaScript Frontend
- **Location**: `public/`
- **Files**: 
  - `index.html` - Single-page application
  - `styles.css` - Colorful Quizizz/Kahoot-inspired design
  - `app.js` - Vanilla JavaScript, no frameworks
- **Features**:
  - Dark/light mode toggle
  - Smooth page transitions
  - Real-time quiz progress
  - AI-powered feedback display

## API Endpoints

### Generate Quiz
```
POST /api/quiz/generate
Content-Type: application/json

{
  "topic": "Basics of Machine Learning",
  "questionCount": 5
}
```

### Submit Quiz
```
POST /api/quiz/submit
Content-Type: application/json

{
  "topic": "Basics of Machine Learning",
  "questions": [...],
  "answers": [0, 2, 1, 3, 2],
  "timeTaken": [15, 23, 18, 12, 20]
}
```

## How It Works

1. **User enters a topic** → Frontend sends POST to `/api/quiz/generate`
2. **Java backend calls Gemini API** → Generates 5 quiz questions
3. **User answers questions** → Frontend tracks answers and time
4. **Submit for grading** → POST to `/api/quiz/submit`
5. **AI evaluates answers** → Gemini generates explanations for wrong answers
6. **Results displayed** → Score, analytics, AI encouragement, and detailed review

## Tech Stack Details

### Backend (Java)
- **No frameworks required** - Uses only Java standard library
- **Dependencies**: Just Gson for JSON (included in `lib/`)
- **Compilation**: `javac` with classpath to Gson
- **Execution**: `java -cp bin:lib/*` command

### Frontend (Plain JS)
- **No build step** - Direct HTML/CSS/JS
- **No npm packages** - Pure vanilla JavaScript
- **No frameworks** - Just DOM manipulation and fetch API
- **Styling**: Custom CSS with CSS variables for theming

## Testing

Once running, visit `http://localhost:5000` to:
1. Enter a quiz topic (e.g., "JavaScript Basics")
2. Generate 5 AI-powered questions
3. Answer the quiz questions
4. View results with AI explanations
5. Generate a new quiz

## Environment Variables
Make sure `GEMINI_API_KEY` is set in your Replit secrets.

## Troubleshooting

**Port already in use**
- Stop the Node.js workflow first
- Or modify `QuizServer.java` to use a different port

**Compilation errors**
- Run `cd java-backend && ./compile.sh`
- Make sure Gson JAR is in `lib/`

**Gemini API errors**
- Verify `GEMINI_API_KEY` is set
- Check your Gemini API quota
- Review error messages in terminal

## File Structure
```
.
├── java-backend/
│   ├── src/main/java/com/quizapp/
│   │   ├── QuizServer.java         # HTTP server & routes
│   │   ├── GeminiService.java      # AI integration
│   │   ├── StorageService.java     # JSON file storage
│   │   ├── Models.java             # Data classes
│   │   └── JsonUtil.java           # JSON helpers
│   ├── lib/
│   │   └── gson-2.11.0.jar         # JSON library
│   ├── compile.sh                  # Build script
│   └── run.sh                      # Startup script
├── public/
│   ├── index.html                  # UI structure
│   ├── styles.css                  # Styling
│   └── app.js                      # Client logic
└── start-java.sh                   # Quick start script
```

## Why This Approach?

✅ **No complex frameworks** - Just Java and plain JS
✅ **Easy to understand** - Clear, simple code
✅ **Minimal dependencies** - Only Gson for JSON
✅ **Fast startup** - No build process for frontend
✅ **Full control** - You can modify everything
