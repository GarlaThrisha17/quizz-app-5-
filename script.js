const questions = [
{
    question: "Which keyword is used to define a function in Python?",
    options: ["function", "def", "fun", "define"],
    answer: "def"
},
{
    question: "What is the output of print(2 ** 3)?",
    options: ["6", "8", "9", "5"],
    answer: "8"
},
{
    question: "Which data type is immutable?",
    options: ["List", "Dictionary", "Tuple", "Set"],
    answer: "Tuple"
},
{
    question: "Which function is used to get user input?",
    options: ["scan()", "input()", "read()", "get()"],
    answer: "input()"
},
{
    question: "Which symbol is used for comments?",
    options: ["//", "#", "/* */", "--"],
    answer: "#"
}
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 10;
let username = "";

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const timerEl = document.getElementById("timer");
const scoreEl = document.getElementById("score");

document.getElementById("totalQ").textContent = questions.length;

function startQuiz() {
    username = document.getElementById("username").value;

    if (username === "") {
        alert("Enter your name!");
        return;
    }

    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");

    loadQuestion();
}

function loadQuestion() {
    clearInterval(timer);
    timeLeft = 10;
    timerEl.textContent = "⏳ " + timeLeft;

    const q = questions[currentQuestion];
    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";
    document.getElementById("currentQ").textContent = currentQuestion + 1;

    q.options.forEach(option => {
        const btn = document.createElement("button");
        btn.textContent = option;
        btn.classList.add("option-btn");
        btn.onclick = () => checkAnswer(option, btn);
        optionsEl.appendChild(btn);
    });

    startTimer();
}

function checkAnswer(selected, btn) {
    const correct = questions[currentQuestion].answer;

    if (selected === correct) {
        score++;
        btn.style.background = "#1cc88a";
    } else {
        btn.style.background = "#e74a3b";
    }

    scoreEl.textContent = "⭐ " + score;
    clearInterval(timer);
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        endQuiz();
    }
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerEl.textContent = "⏳ " + timeLeft;

        if (timeLeft === 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

function endQuiz() {
    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");

    document.getElementById("final-score").textContent =
        `${username}, Your Score: ${score}`;

    saveLeaderboard();
}

function saveLeaderboard() {
    let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
    leaderboard.push({ name: username, score: score });

    leaderboard.sort((a, b) => b.score - a.score);

    localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
}

function showLeaderboard() {
    document.getElementById("result-screen").classList.add("hidden");
    document.getElementById("leaderboard-screen").classList.remove("hidden");

    const leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
    const list = document.getElementById("leaderboard");
    list.innerHTML = "";

    leaderboard.forEach(player => {
        const li = document.createElement("li");
        li.textContent = `${player.name} - ${player.score}`;
        list.appendChild(li);
    });
}

function restart() {
    location.reload();
}
