let questions = [
    {
        q: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "None"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        q: "Which language is used for styling web pages?",
        options: ["HTML", "CSS", "Java", "Python"],
        answer: "CSS"
    },
    {
        q: "Which language is used for web scripting?",
        options: ["Java", "Python", "JavaScript", "C++"],
        answer: "JavaScript"
    }
];

let index = 0;
let score = 0;
let time = 15;
let timer;

/* LOGIN */
function login() {
    localStorage.setItem("user", document.getElementById("username").value);
    window.location.href = "quiz.html";
}

/* LOAD QUIZ */
if (document.getElementById("welcome")) {
    document.getElementById("welcome").innerText =
        "Welcome, " + localStorage.getItem("user");
    loadQuestion();
}

function loadQuestion() {
    document.getElementById("question").innerText = questions[index].q;
    document.getElementById("counter").innerText =
        "Question " + (index + 1) + " of " + questions.length;
    document.getElementById("nextBtn").disabled = true;

    let html = "";
    questions[index].options.forEach(opt => {
        html += `
            <label class="option">
                <input type="radio" name="opt" value="${opt}"
                       onclick="checkAnswer(this)"> ${opt}
            </label>`;
    });
    document.getElementById("options").innerHTML = html;
    startTimer();
}

function startTimer() {
    clearInterval(timer);
    time = 15;
    document.getElementById("timer").innerText = "Time: " + time + "s";

    timer = setInterval(() => {
        time--;
        document.getElementById("timer").innerText = "Time: " + time + "s";
        if (time === 0) {
            clearInterval(timer);
            showCorrect();
        }
    }, 1000);
}

function checkAnswer(el) {
    clearInterval(timer);
    showCorrect();

    if (el.value === questions[index].answer) {
        score++;
    } else {
        el.parentElement.classList.add("wrong");
    }

    document.getElementById("nextBtn").disabled = false;
}

function showCorrect() {
    document.querySelectorAll(".option").forEach(opt => {
        let input = opt.querySelector("input");
        input.disabled = true;
        if (input.value === questions[index].answer) {
            opt.classList.add("correct");
        }
    });
    document.getElementById("nextBtn").disabled = false;
}

function nextQuestion() {
    index++;
    if (index < questions.length) {
        loadQuestion();
    } else {
        localStorage.setItem("score", score);
        window.location.href = "result.html";
    }
}

/* RESULT */
if (document.getElementById("score")) {
    document.getElementById("score").innerText =
        "Your Score: " + localStorage.getItem("score") +
        " / " + questions.length;
}

/* RESTART */
function restartQuiz() {
    window.location.href = "login.html";
}
