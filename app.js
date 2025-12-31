
const quizData = [
    {
    question: "Which statement specifies many alternative code blocks to be executed?",
    answers: ["if", "else", "switch", "case"],
    correct: 2
  },
  {
    question: "Which statement skips the current iteration in a loop?",
    answers: ["continue", "break", "return", "forEach"],
    correct: 0
  },
  {
    question: "Which array method removes the last element from an array?",
    answers: ["push()", "pop()", "shift()", "unshift()"],
    correct: 1
  },
  {
    question: "What are the different types of Javascript scopes?",
    answers: ["Block Scope", "Function Scope", "Global Scope", "All of the above"],
    correct: 3
  },
];
let currentQuestionIndex = 0;
let score = 0;

// Elements
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const startScreen = document.getElementById('start-screen');
const quizContainer = document.getElementById('quiz-container');
const optionsContainer = document.getElementById('options-container');
const questionText = document.getElementById('question-text');
const resultContainer = document.getElementById('result-container');
const progressText = document.getElementById('progress');

// --- Event Listeners ---

startBtn.addEventListener('click', startQuiz);

// Single event listener that handles both "Next" and "See Results"
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < quizData.length) {
        showQuestion();
    } else {
        showScore();
    }
});

// Restart Quiz
restartBtn.addEventListener('click', () => {
    score = 0;
    currentQuestionIndex = 0;
    nextBtn.innerText = "Next Question"; 
    resultContainer.classList.add('hidden');
    startQuiz();
});

// --- Functions ---

function startQuiz() {
    shuffleArray(quizData); // Shuffle the questions
    startScreen.classList.add('hidden');
    quizContainer.classList.remove('hidden');
    showQuestion();
}

// Shuffle the quizData array using Fisher-Yates algorithm
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]]; // Swap elements
    }
}

// Display the current question and answers
function showQuestion() {
    resetState();
    let currentQuestion = quizData[currentQuestionIndex];
    questionText.innerText = currentQuestion.question;
    progressText.innerText = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;

    currentQuestion.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.innerText = answer;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(index));
        optionsContainer.appendChild(button);
    });
}

// Reset the state for the next question
function resetState() {
    nextBtn.classList.add('hidden');
    while (optionsContainer.firstChild) {
        optionsContainer.removeChild(optionsContainer.firstChild);
    }
}

// Handle answer selection
function selectAnswer(selectedIndex) {
    const correctIndex = quizData[currentQuestionIndex].correct;
    const buttons = optionsContainer.children;

    Array.from(buttons).forEach((button, index) => {
        button.disabled = true; 
        if (index === correctIndex) {
            button.classList.add('correct');
        } else if (index === selectedIndex) {
            button.classList.add('incorrect');
        }
    });

    if (selectedIndex === correctIndex) {
        score++;
    }

    // Logic to update the button text visually
    if (currentQuestionIndex < quizData.length - 1) {
        nextBtn.innerText = "Next Question";
    } else {
        nextBtn.innerText = "See Results";
    }
    nextBtn.classList.remove('hidden');
}

function showScore() {
    quizContainer.classList.add('hidden');
    resultContainer.classList.remove('hidden');
    document.getElementById('final-score').innerText = score;
    document.getElementById('total-questions').innerText = quizData.length;
}
