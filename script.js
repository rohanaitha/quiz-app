// Question Bank per category
const questionBank = {
  web: [
    {
      question: "Which tag is used for links in HTML?",
      answers: [
        { text: "<a>", correct: true },
        { text: "<link>", correct: false },
        { text: "<href>", correct: false },
        { text: "<ul>", correct: false },
      ],
    },
    {
      question: "CSS stands for?",
      answers: [
        { text: "Cascading Style Sheets", correct: true },
        { text: "Central Style Sheets", correct: false },
        { text: "Creative Style Sheets", correct: false },
        { text: "Control Style Sheets", correct: false },
      ],
    },
  ],
  js: [
    {
      question: "Which symbol is used for comments in JS?",
      answers: [
        { text: "//", correct: true },
        { text: "/* */", correct: true },
        { text: "<!-- -->", correct: false },
        { text: "#", correct: false },
      ],
    },
    {
      question: "Inside which HTML element do we put JS?",
      answers: [
        { text: "<script>", correct: true },
        { text: "<js>", correct: false },
        { text: "<javascript>", correct: false },
        { text: "<scripting>", correct: false },
      ],
    },
  ],
  python: [
    {
      question: "Which keyword is used to define a function?",
      answers: [
        { text: "def", correct: true },
        { text: "function", correct: false },
        { text: "func", correct: false },
        { text: "define", correct: false },
      ],
    },
    {
      question: "Which symbol is used for comments in Python?",
      answers: [
        { text: "#", correct: true },
        { text: "//", correct: false },
        { text: "/* */", correct: false },
        { text: "--", correct: false },
      ],
    },
  ],
  cpp: [
    {
      question: "Which header is required for cout?",
      answers: [
        { text: "iostream", correct: true },
        { text: "stdio.h", correct: false },
        { text: "conio.h", correct: false },
        { text: "iostream.h", correct: false },
      ],
    },
    {
      question: "Which operator is used for scope resolution?",
      answers: [
        { text: "::", correct: true },
        { text: ":", correct: false },
        { text: ".", correct: false },
        { text: "->", correct: false },
      ],
    },
  ],
  react: [
    {
      question: "React is a ___ library?",
      answers: [
        { text: "JavaScript UI", correct: true },
        { text: "Backend", correct: false },
        { text: "Database", correct: false },
        { text: "CSS Framework", correct: false },
      ],
    },
    {
      question: "Which hook is used for state?",
      answers: [
        { text: "useState", correct: true },
        { text: "useEffect", correct: false },
        { text: "useReducer", correct: false },
        { text: "useContext", correct: false },
      ],
    },
  ],
  node: [
    {
      question: "Node.js is built on which engine?",
      answers: [
        { text: "V8", correct: true },
        { text: "SpiderMonkey", correct: false },
        { text: "Chakra", correct: false },
        { text: "Java Engine", correct: false },
      ],
    },
    {
      question: "Which module is used for server?",
      answers: [
        { text: "http", correct: true },
        { text: "fs", correct: false },
        { text: "path", correct: false },
        { text: "url", correct: false },
      ],
    },
  ],
  java: [
    {
      question: "Which keyword creates a class in Java?",
      answers: [
        { text: "class", correct: true },
        { text: "Class", correct: false },
        { text: "struct", correct: false },
        { text: "object", correct: false },
      ],
    },
    {
      question: "Entry point method in Java?",
      answers: [
        { text: "main", correct: true },
        { text: "start", correct: false },
        { text: "init", correct: false },
        { text: "run", correct: false },
      ],
    },
  ],
};

// DOM Elements
const homePage = document.getElementById("home");
const quizPage = document.getElementById("quiz");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const progressBar = document.getElementById("progress-bar");
const timerBar = document.getElementById("timer-bar");
const scoreDisplay = document.getElementById("score-display");
const backButton = document.getElementById("back-btn");


let currentQuestionIndex = 0;
let score = 0;
let timer;
let timePerQuestion = 15; // seconds
let questions = [];

backButton.addEventListener("click", () => {
  // Reset quiz state
  currentQuestionIndex = 0;
  score = 0;
  clearInterval(timer);
  progressBar.style.width = "0%";

  // Switch back
  homePage.classList.remove("hidden");
  quizPage.classList.add("hidden");
  backButton.classList.add("hidden"); // hide back button on home
});

// Category Selection
document.querySelectorAll(".category-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const category = btn.dataset.category;
    questions = shuffleArray(questionBank[category]);
    questions.forEach((q) => (q.answers = shuffleArray(q.answers)));
    homePage.classList.add("hidden");
    quizPage.classList.remove("hidden");
    startQuiz();
    backButton.classList.remove("hidden");
  });
});

// Start Quiz
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  scoreDisplay.textContent = `Score: ${score}`;
  nextButton.classList.add("opacity-0");
  updateProgress();
  showQuestion();
}

// Show Question
function showQuestion() {
  resetState();
  const currentQuestion = questions[currentQuestionIndex];

  // Fade in question
  questionElement.style.opacity = 0;
  questionElement.textContent = currentQuestion.question;
  setTimeout(() => (questionElement.style.opacity = 1), 100);

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.className =
      "bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded transform transition-transform duration-300";
    if (answer.correct) button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
    
  });

  startTimer();
}

// Reset State
function resetState() {
  clearInterval(timer);
  nextButton.classList.add("opacity-0");
  timerBar.style.width = "100%";
  while (answerButtons.firstChild)
    answerButtons.removeChild(answerButtons.firstChild);
}

// Select Answer
function selectAnswer(e) {
  const selectedButton = e.target;
  const correct = selectedButton.dataset.correct === "true";

  Array.from(answerButtons.children).forEach((button) => {
    setStatusClass(button, button.dataset.correct === "true");
    button.disabled = true;
    button.classList.add("scale-105");
    setTimeout(() => button.classList.remove("scale-105"), 200);
  });

  if (correct) score++;
  scoreDisplay.textContent = `Score: ${score}`;
  nextButton.classList.remove("opacity-0");
  clearInterval(timer);
}

// Set Button Colors
function setStatusClass(element, correct) {
  if (correct) {
    element.classList.add("bg-green-400", "text-black");
    element.classList.remove("bg-gray-700", "hover:bg-gray-600");
  } else {
    element.classList.add("bg-red-500", "text-black");
    element.classList.remove("bg-gray-700", "hover:bg-gray-600");
  }
}

// Next Button
nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  updateProgress();
  if (currentQuestionIndex < questions.length) showQuestion();
  else showScore();
});

// Progress Bar
function updateProgress() {
  const progressPercent = (currentQuestionIndex / questions.length) * 100;
  progressBar.style.width = `${progressPercent}%`;
}

// Timer
function startTimer() {
  let timeLeft = timePerQuestion;
  timerBar.style.width = "100%";

  timer = setInterval(() => {
    timeLeft--;
    const percent = (timeLeft / timePerQuestion) * 100;
    timerBar.style.width = percent + "%";

    if (timeLeft <= 0) {
      clearInterval(timer);
      autoNext();
    }
  }, 1000);
}

// Auto Next
function autoNext() {
  Array.from(answerButtons.children).forEach((button) => {
    setStatusClass(button, button.dataset.correct === "true");
    button.disabled = true;
  });
  nextButton.classList.remove("opacity-0");
}

function showScore() {
  resetState();
  questionElement.textContent = `You scored ${score} out of ${questions.length}!`;
  progressBar.style.width = "100%";
  questionElement.classList.add("scale-105");
  setTimeout(() => questionElement.classList.remove("scale-105"), 300);

  // Clear previous buttons
  while (answerButtons.firstChild)
    answerButtons.removeChild(answerButtons.firstChild);

  // Create Home button
  const homeBtn = document.createElement("button");
  homeBtn.textContent = "Go to Home";
  homeBtn.className =
    "mt-4 bg-blue-500 hover:bg-blue-600 text-black font-bold py-2 px-4 rounded transform transition-transform duration-300";
  homeBtn.addEventListener("click", () => {
    homePage.classList.remove("hidden"); // Show home page
    quizPage.classList.add("hidden"); // Hide quiz page
  });
  answerButtons.appendChild(homeBtn);
}

// Shuffle Utility
function shuffleArray(array) {
  return array
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
}
