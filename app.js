
const questions = [
  {
    q: "¿Cuál es la capital de Australia?",
    a: ["Sídney", "Canberra", "Melbourne", "Perth"],
    correct: 1,
    image: "🦘"
  },
  {
    q: "¿Cuántos lados tiene un hexágono?",
    a: ["5", "6", "7", "8"],
    correct: 1,
    image: "⬡"
  },
  {
    q: "¿Cuál es el planeta más grande?",
    a: ["Marte", "Saturno", "Júpiter", "Venus"],
    correct: 2,
    image: "🪐"
  },
  {
    q: "¿Quién escribió Don Quijote?",
    a: ["Lope de Vega", "Cervantes", "Góngora", "Quevedo"],
    correct: 1,
    image: "📚"
  },
  {
    q: "¿Cuánto es 12 x 8?",
    a: ["86", "92", "96", "108"],
    correct: 2,
    image: "🧮"
  },
  {
    q: "¿En qué continente está Egipto?",
    a: ["Asia", "Europa", "África", "Oceanía"],
    correct: 2,
    image: "🏜️"
  },
  {
    q: "¿Cuál es el océano más grande?",
    a: ["Atlántico", "Índico", "Ártico", "Pacífico"],
    correct: 3,
    image: "🌊"
  },
  {
    q: "¿Qué idioma se habla en Brasil?",
    a: ["Español", "Portugués", "Francés", "Italiano"],
    correct: 1,
    image: "🇧🇷"
  },
  {
    q: "¿Cuántos minutos tiene una hora?",
    a: ["50", "100", "60", "90"],
    correct: 2,
    image: "⏰"
  },
  {
    q: "¿Cuál es el símbolo químico del oro?",
    a: ["Ag", "Au", "Fe", "O"],
    correct: 1,
    image: "🥇"
  }
];

let current = 0;
let score = 0;
let time = 60;
let timerInterval;
let questionTimeout;

const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const endScreen = document.getElementById("end-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const timerDisplay = document.getElementById("timer");
const scoreDisplay = document.getElementById("score");
const questionDisplay = document.getElementById("question");
const answersDisplay = document.getElementById("answers");
const progressDisplay = document.getElementById("progress");
const finalScore = document.getElementById("final-score");
const questionImage = document.getElementById("question-image");

function startGame() {
  clearInterval(timerInterval);
  clearTimeout(questionTimeout);

  current = 0;
  score = 0;
  time = 60;

  startScreen.hidden = true;
  endScreen.hidden = true;
  gameScreen.hidden = false;

  scoreDisplay.textContent = score;
  timerDisplay.textContent = time;

  showQuestion();

  timerInterval = setInterval(() => {
    time--;
    timerDisplay.textContent = time;

    if (time <= 0) {
      endGame();
    }
  }, 1000);
}

function showQuestion() {
  if (current >= questions.length) {
    endGame();
    return;
  }

  const question = questions[current];

  questionImage.textContent = question.image;
  questionDisplay.textContent = question.q;

  progressDisplay.textContent =
    `Pregunta ${current + 1} de ${questions.length}`;

  answersDisplay.innerHTML = "";

  question.a.forEach((answer, index) => {
    const button = document.createElement("button");
    button.textContent = answer;

    button.addEventListener("click", () => {
      checkAnswer(index, button);
    });

    answersDisplay.appendChild(button);
  });
}

function checkAnswer(index, selectedButton) {
  const question = questions[current];
  const buttons = answersDisplay.querySelectorAll("button");

  buttons.forEach(button => button.disabled = true);

  if (index === question.correct) {
    score++;
    selectedButton.classList.add("correct");
  } else {
    selectedButton.classList.add("wrong");
    buttons[question.correct].classList.add("correct");
  }

  scoreDisplay.textContent = score;

  questionTimeout = setTimeout(() => {
    current++;
    showQuestion();
  }, 650);
}

function endGame() {
  clearInterval(timerInterval);
  clearTimeout(questionTimeout);

  gameScreen.hidden = true;
  endScreen.hidden = false;

  finalScore.textContent = `${score}/10`;

  const best = Number(localStorage.getItem("reto60-best") || 0);

  if (score > best) {
    localStorage.setItem("reto60-best", score);
  }
}

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);
