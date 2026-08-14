// ======================================
// QUIZ QUESTIONS
// ======================================

const questions = [

    {
        question:
            "Which HTML tag is used to create a hyperlink?",

        options: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],

        answer: 1
    },


    {
        question:
            "Which CSS property is used to change the text color?",

        options: [
            "font-color",
            "text-color",
            "color",
            "text-style"
        ],

        answer: 2
    },


    {
        question:
            "Which keyword is used to declare a variable in JavaScript?",

        options: [
            "variable",
            "var",
            "declare",
            "letvar"
        ],

        answer: 1
    },


    {
        question:
            "Which method is used to add an element to the end of an array?",

        options: [
            "push()",
            "add()",
            "append()",
            "insert()"
        ],

        answer: 0
    },


    {
        question:
            "Which HTML element is used to display an image?",

        options: [
            "<picture>",
            "<image>",
            "<img>",
            "<src>"
        ],

        answer: 2
    },


    {
        question:
            "Which CSS layout system is useful for creating two-dimensional layouts?",

        options: [
            "Flexbox",
            "Grid",
            "Float",
            "Position"
        ],

        answer: 1
    },


    {
        question:
            "Which function is used to print something in the browser console?",

        options: [
            "print()",
            "console.log()",
            "display()",
            "write.log()"
        ],

        answer: 1
    },


    {
        question:
            "Which HTTP method is commonly used to retrieve data from a server?",

        options: [
            "POST",
            "PUT",
            "GET",
            "DELETE"
        ],

        answer: 2
    },


    {
        question:
            "What does API stand for?",

        options: [
            "Application Programming Interface",
            "Application Process Integration",
            "Advanced Programming Internet",
            "Application Program Internet"
        ],

        answer: 0
    },


    {
        question:
            "Which technology is mainly used to style a web page?",

        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],

        answer: 1
    }

];


// ======================================
// VARIABLES
// ======================================

let currentQuestion = 0;

let score = 0;

let selectedAnswer = null;

let timeLeft = 600;

let timerInterval;


// ======================================
// ELEMENTS
// ======================================

const startScreen =
    document.getElementById("startScreen");

const quizScreen =
    document.getElementById("quizScreen");

const resultScreen =
    document.getElementById("resultScreen");

const questionNumber =
    document.getElementById("questionNumber");

const question =
    document.getElementById("question");

const options =
    document.getElementById("options");

const nextBtn =
    document.getElementById("nextBtn");

const progress =
    document.getElementById("progress");

const answerStatus =
    document.getElementById("answerStatus");

const timer =
    document.getElementById("timer");


// ======================================
// START QUIZ
// ======================================

function startQuiz() {

    currentQuestion = 0;

    score = 0;

    selectedAnswer = null;

    timeLeft = 600;


    startScreen.classList.add("hidden");

    resultScreen.classList.add("hidden");

    quizScreen.classList.remove("hidden");


    startTimer();

    showQuestion();

}


// ======================================
// SHOW QUESTION
// ======================================

function showQuestion() {

    const current =
        questions[currentQuestion];


    selectedAnswer = null;


    questionNumber.textContent =
        `${currentQuestion + 1} / ${questions.length}`;


    question.textContent =
        current.question;


    options.innerHTML = "";


    current.options.forEach(
        (optionText, index) => {

            const button =
                document.createElement("button");


            button.className = "option";


            button.textContent =
                optionText;


            button.onclick = function () {

                selectAnswer(
                    button,
                    index
                );

            };


            options.appendChild(button);

        }
    );


    nextBtn.disabled = true;


    answerStatus.textContent =
        "Select an answer";


    updateProgress();

}


// ======================================
// SELECT ANSWER
// ======================================

function selectAnswer(
    selectedButton,
    answerIndex
) {

    const allOptions =
        document.querySelectorAll(".option");


    allOptions.forEach(
        button => {

            button.classList.remove(
                "selected"
            );

        }
    );


    selectedButton.classList.add(
        "selected"
    );


    selectedAnswer = answerIndex;


    nextBtn.disabled = false;


    answerStatus.textContent =
        "Answer selected ✓";

}


// ======================================
// NEXT QUESTION
// ======================================

function nextQuestion() {

    if (selectedAnswer === null) {

        return;

    }


    const correctAnswer =
        questions[currentQuestion].answer;


    if (
        selectedAnswer === correctAnswer
    ) {

        score++;

    }


    currentQuestion++;


    if (
        currentQuestion <
        questions.length
    ) {

        showQuestion();

    } else {

        finishQuiz();

    }

}


// ======================================
// PROGRESS BAR
// ======================================

function updateProgress() {

    const percentage =
        (currentQuestion /
            questions.length) * 100;


    progress.style.width =
        `${percentage}%`;

}


// ======================================
// TIMER
// ======================================

function startTimer() {

    clearInterval(timerInterval);


    timerInterval =
        setInterval(
            function () {

                timeLeft--;


                updateTimer();


                if (timeLeft <= 0) {

                    clearInterval(
                        timerInterval
                    );

                    finishQuiz();

                }

            },
            1000
        );

}


// ======================================
// UPDATE TIMER
// ======================================

function updateTimer() {

    const minutes =
        Math.floor(
            timeLeft / 60
        );


    const seconds =
        timeLeft % 60;


    timer.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

}


// ======================================
// FINISH QUIZ
// ======================================

function finishQuiz() {

    clearInterval(timerInterval);


    quizScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");


    const total =
        questions.length;


    const wrong =
        total - score;


    const percentage =
        Math.round(
            (score / total) * 100
        );


    document.getElementById(
        "score"
    ).textContent = score;


    document.getElementById(
        "correctAnswers"
    ).textContent = score;


    document.getElementById(
        "wrongAnswers"
    ).textContent = wrong;


    document.getElementById(
        "percentage"
    ).textContent =
        `You scored ${percentage}%`;


    showResultMessage(
        percentage
    );

}


// ======================================
// RESULT MESSAGE
// ======================================

function showResultMessage(
    percentage
) {

    const message =
        document.getElementById(
            "resultMessage"
        );


    if (percentage >= 80) {

        message.textContent =
            "Excellent! 🎉";

    }

    else if (percentage >= 60) {

        message.textContent =
            "Great Job! 👏";

    }

    else if (percentage >= 40) {

        message.textContent =
            "Good Try! 👍";

    }

    else {

        message.textContent =
            "Keep Learning! 📚";

    }

}


// ======================================
// RESTART QUIZ
// ======================================

function restartQuiz() {

    clearInterval(timerInterval);

    resultScreen.classList.add("hidden");

    startScreen.classList.remove("hidden");

    progress.style.width = "0%";

    updateTimer();

}