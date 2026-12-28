// 1. Questions
const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlink Text Management Language",
      "Home Tool Markup Language",
    ],
    correct: 0,
  },
  {
    question: "What does CSS stand for?",
    answers: [
      "Computer Style Sheets",
      "Cascading Style Sheets",
      "Creative Style System",
      "Colorful Style Sheets",
    ],
    correct: 1,
  },
  {
    question: "Which language makes websites interactive?",
    answers: ["HTML", "CSS", "JavaScript", "Python"],
    correct: 2,
  },
];

// 2. Variables
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

// 3. Select HTML elements
const questionElement = document.querySelector("#question");
const answersElement = document.querySelector("#answers");
const scoreElement = document.querySelector("#score");
const nextButton = document.querySelector("#next");
const questionNumber = document.querySelector(".question-number");

// 4. Show question
function showQuestion() {
  selectedAnswer = null;

  questionElement.textContent = questions[currentQuestion].question;
  questionNumber.textContent = "Question " + (currentQuestion + 1);

  answersElement.innerHTML = "";

  for (let i = 0; i < questions[currentQuestion].answers.length; i++) {
    let button = document.createElement("button");

    button.textContent = questions[currentQuestion].answers[i];
    button.classList.add("answer");

    button.addEventListener("click", function () {
      selectedAnswer = i;

      let buttons = document.querySelectorAll(".answer");

      buttons.forEach(function (btn) {
        btn.classList.remove("selected");
      });

      button.classList.add("selected");
    });

    answersElement.appendChild(button);
  }
}

// 5. Next button
nextButton.addEventListener("click", function () {
  if (selectedAnswer === null) {
    alert("Please select an answer!");
    return;
  }

  if (selectedAnswer === questions[currentQuestion].correct) {
    score++;
    scoreElement.textContent = "Score: " + score;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    questionElement.textContent = "Quiz Finished!";
    answersElement.innerHTML =
      "Your final score: " + score + " / " + questions.length;
    nextButton.style.display = "none";
    questionNumber.textContent = "Completed";
  }
});

// 6. Start quiz
showQuestion();
