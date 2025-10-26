// Application State
let currentState = 'landing';
let currentTopic = '';
let questions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let questionStartTimes = [];
let questionTimes = [];
let results = null;

// Theme Management
const themeToggle = document.getElementById('themeToggle');
const currentTheme = localStorage.getItem('theme') || 'light';
document.documentElement.classList.toggle('dark', currentTheme === 'dark');

themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    const newTheme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem('theme', newTheme);
});

// Page Navigation
function showPage(pageName) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageName + 'Page').classList.add('active');
    currentState = pageName;
}

// Landing Page
document.getElementById('topicForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const topic = document.getElementById('topicInput').value.trim();
    if (topic) {
        currentTopic = topic;
        generateQuiz(topic);
    }
});

// Generate Quiz
async function generateQuiz(topic) {
    showPage('loading');
    document.getElementById('loadingTopic').textContent = topic;
    
    try {
        const response = await fetch('/api/quiz/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ topic, questionCount: 5 })
        });
        
        if (!response.ok) {
            throw new Error('Failed to generate quiz');
        }
        
        const data = await response.json();
        questions = data.questions;
        userAnswers = new Array(questions.length).fill(-1); // -1 means skipped
        questionTimes = new Array(questions.length).fill(0);
        currentQuestionIndex = 0;
        
        startQuiz();
    } catch (error) {
        console.error('Error generating quiz:', error);
        alert('Failed to generate quiz. Please try again.');
        showPage('landing');
    }
}

// Start Quiz
function startQuiz() {
    showPage('quiz');
    document.getElementById('quizTopic').textContent = currentTopic;
    questionStartTimes[currentQuestionIndex] = Date.now();
    renderQuestion();
}

// Render Current Question
function renderQuestion() {
    const question = questions[currentQuestionIndex];
    const questionNum = currentQuestionIndex + 1;
    
    // Update header
    document.getElementById('questionCounter').textContent = `Question ${questionNum} of ${questions.length}`;
    document.getElementById('questionBadge').textContent = `Question ${questionNum}`;
    document.getElementById('questionText').textContent = question.question;
    
    // Update progress bar
    const progress = (questionNum / questions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    
    // Render options
    const optionsGrid = document.getElementById('optionsGrid');
    optionsGrid.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const letter = String.fromCharCode(65 + index);
        const isSelected = userAnswers[currentQuestionIndex] === index;
        
        const button = document.createElement('button');
        button.className = 'option-btn' + (isSelected ? ' selected' : '');
        button.innerHTML = `
            <span class="option-letter">${letter}</span>
            <span class="option-text">${option}</span>
            <svg class="check-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 6 9 17l-5-5"></path>
            </svg>
        `;
        
        button.addEventListener('click', () => selectAnswer(index));
        optionsGrid.appendChild(button);
    });
    
    // Update navigation buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.disabled = userAnswers[currentQuestionIndex] === -1; // Can't proceed if skipped
    
    // Change to Submit button on last question
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.innerHTML = 'Submit Quiz';
    } else {
        nextBtn.innerHTML = `
            Next
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="m9 18 6-6-6-6"></path>
            </svg>
        `;
    }
}

// Select Answer
function selectAnswer(index) {
    userAnswers[currentQuestionIndex] = index;
    renderQuestion();
}

// Navigation
document.getElementById('prevBtn').addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
        recordQuestionTime();
        currentQuestionIndex--;
        questionStartTimes[currentQuestionIndex] = Date.now();
        renderQuestion();
    }
});

document.getElementById('nextBtn').addEventListener('click', () => {
    if (userAnswers[currentQuestionIndex] === -1) return; // Must answer before proceeding
    
    recordQuestionTime();
    
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        questionStartTimes[currentQuestionIndex] = Date.now();
        renderQuestion();
    } else {
        submitQuiz();
    }
});

function recordQuestionTime() {
    const timeSpent = Math.round((Date.now() - questionStartTimes[currentQuestionIndex]) / 1000);
    questionTimes[currentQuestionIndex] = timeSpent;
}

// Submit Quiz
async function submitQuiz() {
    try {
        const response = await fetch('/api/quiz/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                topic: currentTopic,
                questions,
                answers: userAnswers,
                timeTaken: questionTimes
            })
        });
        
        if (!response.ok) {
            throw new Error('Failed to submit quiz');
        }
        
        const data = await response.json();
        results = data;
        showResults();
    } catch (error) {
        console.error('Error submitting quiz:', error);
        alert('Failed to submit quiz. Please try again.');
    }
}

// Show Results
function showResults() {
    showPage('results');
    
    const correctCount = results.results.filter(r => r.isCorrect).length;
    const totalQuestions = results.results.length;
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    const avgTime = Math.round(
        results.results.reduce((sum, r) => sum + r.timeSpent, 0) / totalQuestions
    );
    
    // Update hero
    document.getElementById('resultsTopic').textContent = currentTopic;
    document.getElementById('resultsScore').textContent = `${correctCount}/${totalQuestions}`;
    
    // Create analytics grid
    const analyticsGrid = document.getElementById('analyticsGrid');
    analyticsGrid.innerHTML = `
        <div class="card analytics-card">
            <div class="analytics-header">
                <svg class="analytics-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="m8 12 2 2 6-6"></path>
                </svg>
                <span class="analytics-label">Score</span>
            </div>
            <div class="analytics-value">${correctCount}/${totalQuestions}</div>
        </div>
        
        <div class="card analytics-card">
            <div class="analytics-header">
                <svg class="analytics-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 3v18h18"></path>
                    <path d="m19 9-5 5-4-4-3 3"></path>
                </svg>
                <span class="analytics-label">Accuracy</span>
            </div>
            <div class="analytics-value">${percentage}%</div>
        </div>
        
        <div class="card analytics-card">
            <div class="analytics-header">
                <svg class="analytics-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                <span class="analytics-label">Avg Time</span>
            </div>
            <div class="analytics-value">${avgTime}s</div>
        </div>
        
        <div class="card analytics-card">
            <div class="analytics-header">
                <svg class="analytics-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 6 9 17l-5-5"></path>
                </svg>
                <span class="analytics-label">Correct</span>
            </div>
            <div class="analytics-value">${correctCount}</div>
        </div>
    `;
    
    // AI Insights
    const aiInsights = document.getElementById('aiInsights');
    aiInsights.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
        </svg>
        <div class="ai-insights-content">
            <h3>AI Insights</h3>
            <p>${results.aiEncouragement}</p>
        </div>
    `;
    
    // Review List
    const reviewList = document.getElementById('reviewList');
    reviewList.innerHTML = '';
    
    results.results.forEach((result, index) => {
        const badge = index + 1;
        const iconClass = result.isCorrect ? 'correct' : 'incorrect';
        const iconPath = result.isCorrect
            ? 'M20 6 9 17l-5-5'
            : 'm18 6-12 12M6 6l12 12';
        
        const card = document.createElement('div');
        card.className = 'card review-card';
        
        let answersHTML = '';
        if (!result.isCorrect && result.userAnswer !== -1) {
            answersHTML = `
                <div class="review-answer">
                    <span class="review-answer-label">Your answer:</span>
                    <span class="review-answer-value incorrect">${result.question.options[result.userAnswer]}</span>
                </div>
            `;
        }
        
        answersHTML += `
            <div class="review-answer">
                <span class="review-answer-label">Correct answer:</span>
                <span class="review-answer-value correct">${result.question.options[result.question.correctAnswer]}</span>
            </div>
        `;
        
        let explanationHTML = '';
        if (!result.isCorrect && result.explanation) {
            explanationHTML = `
                <div class="review-explanation">
                    <p class="review-explanation-title">Explanation</p>
                    <p class="review-explanation-text">${result.explanation}</p>
                </div>
            `;
        }
        
        card.innerHTML = `
            <div class="review-header">
                <span class="badge">${badge}</span>
                <svg class="review-icon ${iconClass}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="${iconPath}"></path>
                </svg>
                <div class="review-content">
                    <p class="review-question">${result.question.question}</p>
                    <div class="review-answers">
                        ${answersHTML}
                    </div>
                    ${explanationHTML}
                </div>
            </div>
        `;
        
        reviewList.appendChild(card);
    });
}

// New Quiz
document.getElementById('newQuizBtn').addEventListener('click', () => {
    currentTopic = '';
    questions = [];
    currentQuestionIndex = 0;
    userAnswers = [];
    questionStartTimes = [];
    questionTimes = [];
    results = null;
    
    document.getElementById('topicInput').value = '';
    showPage('landing');
});
