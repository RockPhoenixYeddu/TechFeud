let currentQuestionIndex = 0;
let revealedAnswers = [];
let strikeCount = 0;

function loadQuestion() {
    const questionData = GAME_CONTENT[currentQuestionIndex];
    document.getElementById("question").textContent = questionData.question;

    const answersContainer = document.getElementById("answers");
    answersContainer.innerHTML = "";

    revealedAnswers = [];

    questionData.answers.forEach((answer, index) => {
        revealedAnswers.push(false);

        const answerBox = document.createElement("div");
        answerBox.classList.add("answer-box");
        answerBox.id = "answer-" + index;

        answerBox.innerHTML = `
            <span class="answer-text">???</span>
            <span class="answer-points"></span>
        `;

        answersContainer.appendChild(answerBox);
    });
}

function submitGuess() {
    const input = document.getElementById("guessInput");
    const guess = input.value.trim().toLowerCase();

    if (guess === "") return;

    const questionData = GAME_CONTENT[currentQuestionIndex];
    let found = false;

    questionData.answers.forEach((answer, index) => {
        // 🔥 USING INCLUDES HERE
        if (!revealedAnswers[index] && answer.text.toLowerCase().includes(guess)) {

            const answerBox = document.getElementById("answer-" + index);
            answerBox.querySelector(".answer-text").textContent = answer.text;
            answerBox.querySelector(".answer-points").textContent = answer.points;

            answerBox.classList.add("revealed");

            revealedAnswers[index] = true;
            found = true;
        }
    });

    if (!found) {
        addStrike();
    }

    input.value = "";
}

function addStrike() {
    strikeCount++;

    const strikeDisplay = document.getElementById("strikeDisplay");
    const strike = document.createElement("span");
    strike.textContent = "❌";
    strike.classList.add("strike");

    strikeDisplay.appendChild(strike);
}

function clearStrikes() {
    strikeCount = 0;
    document.getElementById("strikeDisplay").innerHTML = "";
}

function revealAll() {
    const questionData = GAME_CONTENT[currentQuestionIndex];

    questionData.answers.forEach((answer, index) => {
        if (!revealedAnswers[index]) {
            const answerBox = document.getElementById("answer-" + index);

            answerBox.querySelector(".answer-text").textContent = answer.text;
            answerBox.querySelector(".answer-points").textContent = answer.points;

            answerBox.classList.add("revealed");
            revealedAnswers[index] = true;
        }
    });
}

function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex >= GAME_CONTENT.length) {
        currentQuestionIndex = 0;
    }

    strikeCount = 0;
    document.getElementById("strikeDisplay").innerHTML = "";

    loadQuestion();
}

// Load first question when page loads
loadQuestion();
