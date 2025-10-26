package com.quizapp;

import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpExchange;
import java.io.*;
import java.net.InetSocketAddress;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.*;

public class QuizServer {
    private static final int PORT = getPort();
    private static GeminiService geminiService;
    private static StorageService storageService;

    private static int getPort() {
        String portEnv = System.getenv("PORT");
        return portEnv != null ? Integer.parseInt(portEnv) : 5000;
    }

    public static void main(String[] args) throws IOException {
        geminiService = new GeminiService();
        storageService = new StorageService();
        
        HttpServer server = HttpServer.create(new InetSocketAddress("0.0.0.0", PORT), 0);
        
        // API endpoints
        server.createContext("/api/quiz/generate", new GenerateQuizHandler());
        server.createContext("/api/quiz/submit", new SubmitQuizHandler());
        
        // Static file serving
        server.createContext("/", new StaticFileHandler());
        
        server.setExecutor(null);
        server.start();
        
        System.out.println("Quiz server started on port " + PORT);
    }

    static class GenerateQuizHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            if (!"POST".equals(exchange.getRequestMethod())) {
                sendResponse(exchange, 405, "{\"error\":\"Method not allowed\"}");
                return;
            }

            try {
                String body = new String(exchange.getRequestBody().readAllBytes());
                Map<String, Object> request = JsonUtil.fromJson(body, Map.class);
                
                String topic = (String) request.get("topic");
                int questionCount = request.containsKey("questionCount") 
                    ? ((Number) request.get("questionCount")).intValue() 
                    : 5;

                List<Question> questions = geminiService.generateQuiz(topic, questionCount);
                
                Map<String, Object> response = new HashMap<>();
                response.put("questions", questions);
                
                String jsonResponse = JsonUtil.toJson(response);
                sendResponse(exchange, 200, jsonResponse);
                
            } catch (Exception e) {
                e.printStackTrace();
                sendResponse(exchange, 500, "{\"error\":\"Failed to generate quiz\"}");
            }
        }
    }

    static class SubmitQuizHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            if (!"POST".equals(exchange.getRequestMethod())) {
                sendResponse(exchange, 405, "{\"error\":\"Method not allowed\"}");
                return;
            }

            try {
                String body = new String(exchange.getRequestBody().readAllBytes());
                Map<String, Object> request = JsonUtil.fromJson(body, Map.class);
                
                String topic = (String) request.get("topic");
                List<Map<String, Object>> questionsData = (List<Map<String, Object>>) request.get("questions");
                List<Number> answersData = (List<Number>) request.get("answers");
                List<Number> timeTakenData = (List<Number>) request.get("timeTaken");
                
                List<Question> questions = new ArrayList<>();
                for (Map<String, Object> qData : questionsData) {
                    questions.add(new Question(
                        (String) qData.get("id"),
                        (String) qData.get("question"),
                        (List<String>) qData.get("options"),
                        ((Number) qData.get("correctAnswer")).intValue()
                    ));
                }
                
                List<Integer> answers = new ArrayList<>();
                for (Number n : answersData) {
                    answers.add(n.intValue());
                }
                
                List<Integer> timeTaken = new ArrayList<>();
                for (Number n : timeTakenData) {
                    timeTaken.add(n.intValue());
                }
                
                // Validate answer indices: must be -1 (skipped) or valid option index (0 to options.length-1)
                for (int i = 0; i < answers.size() && i < questions.size(); i++) {
                    int answer = answers.get(i);
                    int optionCount = questions.get(i).getOptions().size();
                    if (answer < -1 || answer >= optionCount) {
                        sendResponse(exchange, 400, 
                            "{\"error\":\"Invalid answer index at question " + i + ". Must be -1 (skipped) or 0-" + (optionCount-1) + "\"}");
                        return;
                    }
                }
                
                List<QuestionResult> results = geminiService.evaluateQuiz(topic, questions, answers, timeTaken);
                String aiEncouragement = geminiService.generateEncouragement(topic, results);
                
                // Save results to JSON file
                storageService.saveQuizResult(topic, results);
                
                Map<String, Object> response = new HashMap<>();
                response.put("results", results);
                response.put("aiEncouragement", aiEncouragement);
                
                String jsonResponse = JsonUtil.toJson(response);
                sendResponse(exchange, 200, jsonResponse);
                
            } catch (Exception e) {
                e.printStackTrace();
                sendResponse(exchange, 500, "{\"error\":\"Failed to submit quiz\"}");
            }
        }
    }

    static class StaticFileHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String path = exchange.getRequestURI().getPath();
            if (path.equals("/")) {
                path = "/index.html";
            }
            
            File file = new File("../public" + path);
            if (!file.exists() || file.isDirectory()) {
                sendResponse(exchange, 404, "Not Found");
                return;
            }
            
            String contentType = getContentType(path);
            exchange.getResponseHeaders().set("Content-Type", contentType);
            
            byte[] fileContent = Files.readAllBytes(file.toPath());
            exchange.sendResponseHeaders(200, fileContent.length);
            OutputStream os = exchange.getResponseBody();
            os.write(fileContent);
            os.close();
        }
        
        private String getContentType(String path) {
            if (path.endsWith(".html")) return "text/html";
            if (path.endsWith(".css")) return "text/css";
            if (path.endsWith(".js")) return "application/javascript";
            if (path.endsWith(".json")) return "application/json";
            if (path.endsWith(".png")) return "image/png";
            if (path.endsWith(".jpg") || path.endsWith(".jpeg")) return "image/jpeg";
            return "text/plain";
        }
    }

    private static void sendResponse(HttpExchange exchange, int statusCode, String response) throws IOException {
        exchange.getResponseHeaders().set("Content-Type", "application/json");
        exchange.getResponseHeaders().set("Access-Control-Allow-Origin", "*");
        byte[] bytes = response.getBytes();
        exchange.sendResponseHeaders(statusCode, bytes.length);
        OutputStream os = exchange.getResponseBody();
        os.write(bytes);
        os.close();
    }
}
