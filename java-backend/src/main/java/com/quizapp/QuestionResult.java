package com.quizapp;

public class QuestionResult {
    private Question question;
    private int userAnswer;
    private boolean isCorrect;
    private String explanation;
    private int timeSpent;

    public QuestionResult() {}

    public QuestionResult(Question question, int userAnswer, boolean isCorrect, String explanation, int timeSpent) {
        this.question = question;
        this.userAnswer = userAnswer;
        this.isCorrect = isCorrect;
        this.explanation = explanation;
        this.timeSpent = timeSpent;
    }

    public Question getQuestion() { return question; }
    public void setQuestion(Question question) { this.question = question; }
    
    public int getUserAnswer() { return userAnswer; }
    public void setUserAnswer(int userAnswer) { this.userAnswer = userAnswer; }
    
    public boolean getIsCorrect() { return isCorrect; }
    public void setIsCorrect(boolean isCorrect) { this.isCorrect = isCorrect; }
    
    public String getExplanation() { return explanation; }
    public void setExplanation(String explanation) { this.explanation = explanation; }
    
    public int getTimeSpent() { return timeSpent; }
    public void setTimeSpent(int timeSpent) { this.timeSpent = timeSpent; }
}
