#!/bin/bash
# Compile Java backend
cd java-backend
javac -cp "lib/*" -d bin src/main/java/com/quizapp/*.java
echo "Compilation complete"

# Run from java-backend directory (static files are at ../public)
java -cp "bin:lib/*" com.quizapp.QuizServer
