# AI Quiz Generator

## Overview
An AI-powered quiz generation application that creates custom quizzes on any topic using Google's Gemini AI. Users receive instant feedback with educational explanations for incorrect answers and personalized encouragement based on their performance.

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Express.js, Node.js
- **AI Integration**: Google Gemini API (2.5 Flash)
- **Routing**: Wouter
- **State Management**: React hooks
- **Data Fetching**: Fetch API

## Features
1. **AI Quiz Generation**: Enter any topic and get 5 custom multiple-choice questions
2. **Interactive Quiz Interface**: One question at a time with progress tracking
3. **AI-Powered Feedback**: Educational explanations for wrong answers
4. **Performance Analytics**: Score, accuracy, time tracking
5. **Personalized Encouragement**: AI-generated motivational feedback
6. **Dark/Light Mode**: Theme toggle with persistence

## Project Structure
```
client/
  src/
    components/
      ThemeProvider.tsx - Theme context and management
      ThemeToggle.tsx - Dark/light mode toggle
      LandingPage.tsx - Topic input and feature showcase
      LoadingQuiz.tsx - Quiz generation loading state
      QuizInterface.tsx - Interactive quiz experience
      ResultsPage.tsx - Score display and question review
    App.tsx - Main application logic and state management
server/
  gemini.ts - Gemini AI integration (quiz generation, explanations)
  routes.ts - API endpoints for quiz operations
shared/
  schema.ts - TypeScript types and Zod schemas
```

## API Endpoints
- `POST /api/quiz/generate` - Generate quiz questions for a topic
- `POST /api/quiz/submit` - Submit answers and get AI feedback

## Environment Variables
- `GEMINI_API_KEY` - Google Gemini API key (required)

## Key Implementation Details
- Quiz generation uses Gemini 2.5 Flash with structured JSON output
- Explanations are generated in parallel for all incorrect answers
- AI encouragement considers score and specific missed concepts
- All questions have exactly 4 options with clear correct answers
- Time tracking per question for analytics

## Recent Changes (October 26, 2025)
- Built complete design prototype with all UI components
- Integrated Gemini API for quiz generation and feedback
- Implemented full quiz flow: generate → take → results
- Added AI-powered explanations for incorrect answers
- Created personalized encouragement system
