package com.quizapp;

import java.io.*;
import java.nio.file.*;
import java.util.*;

public class StorageService {
    private static final String RESULTS_FILE = "data/quiz_results.json";

    public StorageService() {
        // Create data directory if it doesn't exist
        try {
            Files.createDirectories(Paths.get("data"));
            if (!Files.exists(Paths.get(RESULTS_FILE))) {
                Files.writeString(Paths.get(RESULTS_FILE), "[]");
            }
        } catch (IOException e) {
            e.printStackTrace();
        }
    }

    public void saveQuizResult(String topic, List<QuestionResult> results) {
        try {
            List<Map<String, Object>> allResults = loadAllResults();
            
            Map<String, Object> quizResult = new HashMap<>();
            quizResult.put("topic", topic);
            quizResult.put("timestamp", System.currentTimeMillis());
            quizResult.put("results", results);
            
            int correctCount = 0;
            for (QuestionResult r : results) {
                if (r.getIsCorrect()) correctCount++;
            }
            quizResult.put("score", correctCount);
            quizResult.put("totalQuestions", results.size());
            
            allResults.add(quizResult);
            
            String json = JsonUtil.toJson(allResults);
            Files.writeString(Paths.get(RESULTS_FILE), json);
            
        } catch (IOException e) {
            e.printStackTrace();
        }
    }

    private List<Map<String, Object>> loadAllResults() {
        try {
            String json = Files.readString(Paths.get(RESULTS_FILE));
            return JsonUtil.fromJson(json, List.class);
        } catch (IOException e) {
            return new ArrayList<>();
        }
    }

    public List<Map<String, Object>> getAllResults() {
        return loadAllResults();
    }
}
