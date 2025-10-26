package com.quizapp;

import java.util.*;
import java.io.IOException;

public class GeminiService {
    private static final String API_KEY = System.getenv("GEMINI_API_KEY");
    private static final String MODEL_NAME = "gemini-2.5-flash"; // Latest Gemini model as of 2024
    
    public List<Question> generateQuiz(String topic, int questionCount) throws Exception {
        String prompt = String.format(
            "Generate %d multiple-choice questions about \"%s\". " +
            "Requirements:\n" +
            "- Questions should test understanding and application, not just definitions\n" +
            "- Each question must have exactly 4 options\n" +
            "- Only one option should be correct\n" +
            "- Options should be plausible to test real understanding\n" +
            "- Vary difficulty from basic to intermediate\n\n" +
            "Return ONLY a valid JSON array, no markdown formatting, no explanatory text. Just the raw JSON:\n" +
            "[{\"question\":\"the question text\",\"options\":[\"option A\",\"option B\",\"option C\",\"option D\"],\"correctAnswer\":0}]\n\n" +
            "The correctAnswer is the index (0-3) of the correct option.",
            questionCount, topic
        );

        String response = callGeminiAPI(prompt);
        
        // Clean response: remove markdown code blocks if present
        response = response.trim();
        if (response.startsWith("```json")) {
            response = response.substring(7);
        } else if (response.startsWith("```")) {
            response = response.substring(3);
        }
        if (response.endsWith("```")) {
            response = response.substring(0, response.length() - 3);
        }
        response = response.trim();
        
        // Parse JSON response
        List<Map<String, Object>> questionsData = JsonUtil.fromJson(response, List.class);
        List<Question> questions = new ArrayList<>();
        
        for (int i = 0; i < questionsData.size(); i++) {
            Map<String, Object> q = questionsData.get(i);
            questions.add(new Question(
                "q" + (i + 1),
                (String) q.get("question"),
                (List<String>) q.get("options"),
                ((Number) q.get("correctAnswer")).intValue()
            ));
        }
        
        return questions;
    }

    public List<QuestionResult> evaluateQuiz(String topic, List<Question> questions, 
                                            List<Integer> answers, List<Integer> timeTaken) throws Exception {
        List<QuestionResult> results = new ArrayList<>();
        
        for (int i = 0; i < questions.size(); i++) {
            Question q = questions.get(i);
            int userAnswer = answers.get(i);
            boolean isCorrect = userAnswer == q.getCorrectAnswer();
            String explanation = "";
            
            // Only generate explanation if user answered incorrectly (not skipped)
            // -1 means skipped, 0-3 are valid answer indices
            if (!isCorrect && userAnswer >= 0 && userAnswer < q.getOptions().size()) {
                explanation = generateExplanation(
                    q.getQuestion(),
                    q.getOptions().get(userAnswer),
                    q.getOptions().get(q.getCorrectAnswer()),
                    topic
                );
            }
            
            results.add(new QuestionResult(q, userAnswer, isCorrect, explanation, timeTaken.get(i)));
        }
        
        return results;
    }

    private String generateExplanation(String question, String userAnswer, 
                                      String correctAnswer, String topic) throws Exception {
        String prompt = String.format(
            "You are a helpful tutor. A student answered a question incorrectly.\n\n" +
            "Topic: %s\n" +
            "Question: %s\n" +
            "Student's answer: %s\n" +
            "Correct answer: %s\n\n" +
            "Provide a brief, encouraging explanation (2-3 sentences) that:\n" +
            "1. Explains why the correct answer is right\n" +
            "2. Clarifies the misconception in the student's answer\n" +
            "3. Helps them understand the concept better\n\n" +
            "Keep it concise, educational, and supportive.",
            topic, question, userAnswer, correctAnswer
        );

        return callGeminiAPI(prompt);
    }

    public String generateEncouragement(String topic, List<QuestionResult> results) throws Exception {
        int correctCount = 0;
        for (QuestionResult r : results) {
            if (r.getIsCorrect()) correctCount++;
        }
        
        int totalQuestions = results.size();
        int percentage = Math.round((float) correctCount / totalQuestions * 100);
        
        StringBuilder promptBuilder = new StringBuilder();
        promptBuilder.append(String.format(
            "You are an encouraging AI tutor. A student just completed a quiz on \"%s\".\n\n" +
            "Results:\n- Score: %d/%d (%d%%)\n",
            topic, correctCount, totalQuestions, percentage
        ));

        List<QuestionResult> incorrect = new ArrayList<>();
        for (QuestionResult r : results) {
            if (!r.getIsCorrect() && r.getUserAnswer() != -1) {
                incorrect.add(r);
            }
        }

        if (!incorrect.isEmpty()) {
            promptBuilder.append("\nQuestions they missed:\n");
            for (int i = 0; i < Math.min(3, incorrect.size()); i++) {
                QuestionResult r = incorrect.get(i);
                // Validate indices before accessing options
                int userIdx = r.getUserAnswer();
                int correctIdx = r.getQuestion().getCorrectAnswer();
                List<String> options = r.getQuestion().getOptions();
                
                if (userIdx >= 0 && userIdx < options.size() && correctIdx >= 0 && correctIdx < options.size()) {
                    promptBuilder.append(String.format(
                        "%d. %s\n   Their answer: %s\n   Correct: %s\n",
                        i + 1,
                        r.getQuestion().getQuestion(),
                        options.get(userIdx),
                        options.get(correctIdx)
                    ));
                }
            }
        }

        promptBuilder.append(
            "\nProvide encouraging feedback (2-3 sentences) that:\n" +
            "1. Acknowledges their effort and celebrates what they did well\n" +
            "2. Identifies specific concepts to review (if applicable)\n" +
            "3. Motivates them to continue learning\n\n" +
            "Be warm, specific, and actionable."
        );

        return callGeminiAPI(promptBuilder.toString());
    }

    private String callGeminiAPI(String prompt) throws Exception {
        // Simple HTTP call to Gemini API using the REST endpoint (using v1beta as v1 doesn't support all models)
        String url = "https://generativelanguage.googleapis.com/v1beta/models/" + MODEL_NAME + ":generateContent?key=" + API_KEY;
        
        Map<String, Object> requestBody = new HashMap<>();
        List<Map<String, Object>> contents = new ArrayList<>();
        Map<String, Object> content = new HashMap<>();
        List<Map<String, String>> parts = new ArrayList<>();
        Map<String, String> part = new HashMap<>();
        part.put("text", prompt);
        parts.add(part);
        content.put("parts", parts);
        contents.add(content);
        requestBody.put("contents", contents);
        
        String jsonRequest = JsonUtil.toJson(requestBody);
        
        // Use Java 11+ HttpClient
        java.net.http.HttpClient client = java.net.http.HttpClient.newHttpClient();
        java.net.http.HttpRequest request = java.net.http.HttpRequest.newBuilder()
            .uri(java.net.URI.create(url))
            .header("Content-Type", "application/json")
            .POST(java.net.http.HttpRequest.BodyPublishers.ofString(jsonRequest))
            .build();
            
        java.net.http.HttpResponse<String> response = client.send(request, 
            java.net.http.HttpResponse.BodyHandlers.ofString());
            
        if (response.statusCode() != 200) {
            throw new Exception("Gemini API error: " + response.body());
        }
        
        // Parse response
        Map<String, Object> responseData = JsonUtil.fromJson(response.body(), Map.class);
        List<Map<String, Object>> candidates = (List<Map<String, Object>>) responseData.get("candidates");
        if (candidates == null || candidates.isEmpty()) {
            throw new Exception("No response from Gemini API");
        }
        
        Map<String, Object> candidate = candidates.get(0);
        Map<String, Object> contentMap = (Map<String, Object>) candidate.get("content");
        List<Map<String, Object>> partsResponse = (List<Map<String, Object>>) contentMap.get("parts");
        
        return (String) partsResponse.get(0).get("text");
    }
}
