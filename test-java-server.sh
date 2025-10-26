#!/bin/bash
# Test script that runs Java server on port 8080 (instead of 5000)
# This allows testing while Node.js server is running

echo "Starting Java server on port 8080 for testing..."
echo "Note: In production, use port 5000 by running ./start-java.sh"
echo ""

cd java-backend
# Temporarily modify port for testing
PORT=8080 java -cp "bin:lib/*" com.quizapp.QuizServer
