
const categories = [
  { id: "geografia", name: "🌍 Geografía" },
  { id: "ciencia", name: "🔬 Ciencia" },
  { id: "historia", name: "🏛️ Historia" },
  { id: "deportes", name: "⚽ Deportes" },
  { id: "cultura", name: "📚 Cultura" },
  { id: "matematicas", name: "🧮 Matemáticas" }
];

const questions = [
  // GEOGRAFÍA
  { q: "¿Cuál es la capital de Australia?", a: ["Sídney", "Canberra", "Melbourne", "Perth"], correct: 1, image: "🦘", category: "geografia" },
  { q: "¿En qué continente está Egipto?", a: ["Asia", "Europa", "África", "Oceanía"], correct: 2, image: "🏜️", category: "geografia" },
  { q: "¿Cuál es el océano más grande?", a: ["Atlántico", "Índico", "Ártico", "Pacífico"], correct: 3, image: "🌊", category: "geografia" },
  { q: "¿Cuál es la capital de Francia?", a: ["Roma", "París", "Berlín", "Lisboa"], correct: 1, image: "🗼", category: "geografia" },
  { q: "¿En qué país está Machu Picchu?", a: ["México", "Chile", "Perú", "Brasil"], correct: 2, image: "⛰️", category: "geografia" },

  // CIENCIA
  { q: "¿Cuál es el planeta más grande?", a: ["Marte", "Saturno", "Júpiter", "Venus"], correct: 2, image: "🪐", category: "ciencia" },
  { q: "¿Cuál es el símbolo químico del oro?", a: ["Ag", "Au", "Fe", "O"], correct: 1, image: "🥇", category: "ciencia" },
  { q: "¿Qué gas respiramos principalmente para vivir?", a: ["Oxígeno", "Helio", "Hidrógeno", "Neón"], correct: 0, image: "🫁", category: "ciencia" },
  { q: "¿Cuántos huesos tiene aproximadamente un adulto?", a: ["106", "206", "306", "406"], correct: 1, image: "🦴", category: "ciencia" },
  { q: "¿Qué órgano bombea la sangre?", a: ["Pulmón", "Cerebro", "Corazón", "Hígado"], correct: 2, image: "❤️", category: "ciencia" },

  // HISTORIA
  { q: "¿Quién escribió Don Quijote?", a: ["Lope de Vega", "Cervantes", "Góngora", "Quevedo"], correct: 1, image: "📚", category: "historia" },
  { q: "¿En qué año llegó Cristóbal Colón a América?", a: ["1492", "1520", "1453", "1601"], correct: 0, image: "⛵", category: "historia" },
  { q: "¿Qué civilización construyó las pirámides de Giza?", a: ["Romana", "Griega", "Egipcia", "Maya"], correct: 2, image: "🏺", category: "historia" },
  { q: "¿En qué país comenzó el Renacimiento?", a: ["Francia", "Italia", "España", "Alemania"], correct: 1, image: "🎨", category: "historia" },
  { q: "¿Quién fue el primer emperador romano?", a: ["Julio César", "Nerón", "Augusto", "Trajano"], correct: 2, image: "🏛️", category: "historia" },

  // DEPORTES
  { q: "¿Cuántos jugadores tiene un equipo de fútbol en el campo?", a: ["9", "10", "11", "12"], correct: 2, image: "⚽", category: "deportes" },
  { q: "¿Cada cuántos años se celebran los Juegos Olímpicos de verano?", a: ["2", "3", "4", "5"], correct: 2, image: "🏅", category: "deportes" },
  { q: "¿En qué deporte se utiliza una raqueta?", a: ["Baloncesto", "Tenis", "Natación", "Atletismo"], correct: 1, image: "🎾", category: "deportes" },
  { q: "¿Cuántos puntos vale un triple en baloncesto?", a: ["1", "2", "3", "4"], correct: 2, image: "🏀", category: "deportes" },
  { q: "¿En qué deporte destaca Rafael Nadal?", a: ["Golf", "Tenis", "Ciclismo", "Fútbol"], correct: 1, image: "🎾", category: "deportes" },

  // CULTURA
  { q: "¿Qué idioma se habla en Brasil?", a: ["Español", "Portugués", "Francés", "Italiano"], correct: 1, image: "🇧🇷", category: "cultura" },
  { q: "¿Quién pintó la Mona Lisa?", a: ["Picasso", "Van Gogh", "Leonardo da Vinci", "Dalí"], correct: 2, image: "🖼️", category: "cultura" },
  { q: "¿Cuántas notas musicales hay en la escala básica?", a: ["5", "6", "7", "8"], correct: 2, image: "🎵", category: "cultura" },
  { q: "¿Cuál es el instrumento de seis cuerdas más habitual?", a: ["Flauta", "Guitarra", "Violín", "Trompeta"], correct: 1, image: "🎸", category: "cultura" },
  { q: "¿En qué ciudad está el Museo del Prado?", a: ["Barcelona", "Sevilla", "Madrid", "Valencia"], correct: 2, image: "🏛️", category: "cultura" },

  // MATEMÁTICAS
  { q: "¿Cuántos lados tiene un hexágono?", a: ["5", "6", "7", "8"], correct: 1, image: "⬡", category: "matematicas" },
  { q: "¿Cuánto es 12 × 8?", a: ["86", "92", "96", "108"], correct: 2, image: "🧮", category: "matematicas" },
  { q: "¿Cuántos minutos tiene una hora?", a: ["50", "100", "60", "90"], correct: 2, image: "⏰", category: "matematicas" },
  { q: "¿Cuánto es 15 + 27?", a: ["32", "42", "45", "52"], correct: 1, image: "➕", category: "matematicas" },
  { q: "¿Cuál es la mitad de 150?", a: ["50", "65", "75", "80"], correct: 2, image: "➗", category: "matematicas" }
];

let current = 0;
let score = 0;
let time = 60;
let timerInterval;
let questionTimeout;
let selectedCategory = null;
let gameQuestions = [];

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
const categoriesDisplay = document.getElementById("categories");
const startInfo = startScreen.querySelector("p");

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function showCategories() {
  categoriesDisplay.innerHTML = "";

  categories.forEach(category => {
    const button = document.createElement("button");
    button.textContent = category.name;
    button.className = "category-button";

    button.addEventListener("click", () => {
      selectedCategory = category.id;

      categoriesDisplay.querySelectorAll("button").forEach(btn => {
        btn.classList.remove("selected");
      });

      button.classList.add("selected");
      startBtn.disabled = false;
      startInfo.textContent = "5 preguntas. 60 segundos.";
    });

    categoriesDisplay.appendChild(button);
  });
}

function startGame() {
  if (!selectedCategory) return;

  clearInterval(timerInterval);
  clearTimeout(questionTimeout);

  gameQuestions = shuffle(
    questions.filter(q => q.category === selectedCategory)
  );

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

    if (time <= 0) endGame();
  }, 1000);
}

function showQuestion() {
  if (current >= gameQuestions.length) {
    endGame();
    return;
  }

  const question = gameQuestions[current];

  questionImage.textContent = question.image;
  questionDisplay.textContent = question.q;
  progressDisplay.textContent =
    `Pregunta ${current + 1} de ${gameQuestions.length}`;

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
  const question = gameQuestions[current];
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

  finalScore.textContent = `${score}/${gameQuestions.length}`;

  const bestKey = `reto60-best-${selectedCategory}`;
  const best = Number(localStorage.getItem(bestKey) || 0);

  if (score > best) {
    localStorage.setItem(bestKey, score);
  }
}

function returnToStart() {
  clearInterval(timerInterval);
  clearTimeout(questionTimeout);

  endScreen.hidden = true;
  gameScreen.hidden = true;
  startScreen.hidden = false;
}

startBtn.disabled = true;
showCategories();

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", returnToStart);
