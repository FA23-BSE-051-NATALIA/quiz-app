const questions = [
    {
        q: "Which JS keyword declares a block-scoped variable?",
        options: ["const", "let", "var", "all"],
        answer: "let"
    },
    {
        q: "Which method selects element by ID?",
        options: ["getElementById", "querySelectorAll", "getElementsByClass", "idSelect"],
        answer: "getElementById"
    },
    {
        q: "Which CSS property changes text color?",
        options: ["font-color", "text-style", "color", "background"],
        answer: "color"
    },
    {
        q: "Which array method removes last element?",
        options: ["pop()", "push()", "shift()", "slice()"],
        answer: "pop()"
    },
    {
        q: "Which HTML tag is used for CSS?",
        options: ["script", "style", "css", "linkcss"],
        answer: "style"
    }
];

let current = 0;
let score = 0;
let timer;
let timeLeft = 15;

shuffle(questions);
loadQuestion();

function shuffle(arr) {
    arr.sort(() => Math.random() - 0.5);
}

function loadQuestion() {
    clearInterval(timer);
    timeLeft = 15;
    document.getElementById("timer").innerText = timeLeft;

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").innerText = timeLeft;
        if (timeLeft === 0) nextQuestion();
    }, 1000);

    let q = questions[current];
    document.getElementById("question").innerText = q.q;

    let optionsHTML = "";
    q.options.forEach(opt => {
        optionsHTML += `<div class="option" onclick="checkAnswer(this, '${opt}')">${opt}</div>`;
    });

    document.getElementById("options").innerHTML = optionsHTML;

    updateProgress();
}

function checkAnswer(el, selected) {
    let correct = questions[current].answer;
    let options = document.querySelectorAll(".option");

    options.forEach(opt => {
        if (opt.innerText === correct) opt.classList.add("correct");
        
        else opt.classList.add("wrong");
    });

    if (selected === correct) score++;

    clearInterval(timer);
}

function nextQuestion() {
    current++;
    if (current < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function updateProgress() {
    let percent = ((current) / questions.length) * 100;
    document.getElementById("progressBar").style.width = percent + "%";
}

function showResult() {
    document.querySelector(".card").style.display = "none";

    document.getElementById("result").innerHTML = `
        <h3>Your Score: ${score}/${questions.length}</h3>
        <button class="btn btn-primary mt-3" onclick="downloadPDF()">Download PDF</button>
    `;
}

function toggleMode() {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
}

function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.text("Quiz Result", 20, 20);
    doc.text(`Score: ${score}/${questions.length}`, 20, 40);

    doc.save("result.pdf");
}