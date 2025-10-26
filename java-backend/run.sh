#!/bin/bash
mkdir -p bin
./compile.sh
java -cp "bin:lib/*" com.quizapp.QuizServer
