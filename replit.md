# AI Quiz Generator

## Overview
An AI-powered quiz generation application that creates custom quizzes on any topic using Google's Gemini AI. Users receive instant feedback with educational explanations for incorrect answers and personalized encouragement based on their performance.

## Tech Stack
- **Frontend**: Plain HTML, CSS, JavaScript (vanilla)
- **Backend**: Java (using built-in HttpServer, no frameworks)
- **AI Integration**: Google Gemini API (2.0 Flash Exp) via REST API
- **Storage**: Local JSON file storage
- **Libraries**: Gson for JSON handling

## Features
1. **AI Quiz Generation**: Enter any topic and get 5 custom multiple-choice questions
2. **Interactive Quiz Interface**: One question at a time with progress tracking
3. **AI-Powered Feedback**: Educational explanations for wrong answers
4. **Performance Analytics**: Score, accuracy, time tracking
5. **Personalized Encouragement**: AI-generated motivational feedback
6. **Dark/Light Mode**: Theme toggle with localStorage persistence

## Project Structure
```
java-backend/
  src/main/java/com/quizapp/
    QuizServer.java - Main HTTP server and API endpoints
    GeminiService.java - Gemini AI integration (quiz generation, explanations)
    StorageService.java - JSON file storage for quiz results
    Models.java - Data models (Question, QuestionResult, QuizResponse, etc.)
    JsonUtil.java - JSON serialization/deserialization helpers
  lib/
    gson-2.11.0.jar - JSON library
  compile.sh - Compilation script
  run.sh - Server startup script
  
public/
  index.html - Single-page application structure
  styles.css - Colorful, Quizizz/Kahoot-inspired design
  app.js - Client-side quiz logic and state management
```

## API Endpoints
- `POST /api/quiz/generate` - Generate quiz questions for a topic
  - Request: `{ "topic": string, "questionCount": number }`
  - Response: `{ "questions": Question[] }`
  
- `POST /api/quiz/submit` - Submit answers and get AI feedback
  - Request: `{ "topic": string, "questions": Question[], "answers": number[], "timeTaken": number[] }`
  - Response: `{ "results": QuestionResult[], "aiEncouragement": string }`

## Environment Variables
- `GEMINI_API_KEY` - Google Gemini API key (required)
- `PORT` - Server port (default: 5000)

## How to Run

### Java Backend (Current Implementation)
```bash
# Compile the Java backend
cd java-backend
./compile.sh

# Run the server
./run.sh
```

The server will start on port 5000 and serve the frontend files from the `public/` directory.

### Manually Update Workflow
To run the Java backend automatically, you can manually update the `.replit` file workflow:
1. Change the `Start application` workflow command from `npm run dev` to `./start-java.sh`
2. Or simply run `./start-java.sh` from the terminal

## Key Implementation Details
- **Java HTTP Server**: Uses `com.sun.net.httpserver.HttpServer` for lightweight REST API
- **Gemini Integration**: Direct REST API calls using Java 11+ HttpClient
- **JSON Storage**: Quiz results saved to `data/quiz_results.json`
- **Static File Serving**: Java server serves HTML/CSS/JS from `public/` directory
- **CORS Enabled**: API supports cross-origin requests for development
- **Error Handling**: Comprehensive error handling with proper HTTP status codes

## Design Guidelines
- **Color Scheme**: Soft blues and purples inspired by Quizizz/Kahoot
- **Typography**: DM Sans for body, Poppins for headings
- **UI/UX**: Clean, modern, with subtle animations and transitions
- **Dark Mode**: Full dark mode support with CSS custom properties
- **Responsive**: Mobile-first design with grid layouts

## Recent Changes (October 26, 2025)
- Migrated from React/Node.js to Java backend + vanilla JS frontend
- Implemented complete Java HTTP server with HttpServer API
- Created GeminiService using Gemini REST API (no SDK dependencies)
- Built JSON file storage system for quiz results
- Developed plain HTML/CSS/JS frontend with all quiz features
- Compiled and tested Java backend successfully
