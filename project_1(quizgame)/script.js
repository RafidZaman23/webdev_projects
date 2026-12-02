// DOM Elements (whatever the heck that is)

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");


const quizQuestions = [
    {
        question: "What is Spider-Man's real name?",
        answers: [
            {text: "Ben Parker", correct:false},
            {text: "Peter Parker", correct: true},
            {text: "Tony Stark", correct: false},
            {text: "Ben Grimm", correct: false}
        ]
    },
    {
        question: "Who killed Gwen Stacy?",
        answers: [
            {text: "Harry Osborn", correct:false},
            {text: "Norman Osborn", correct: true},
            {text: "Tony Stark", correct: false},
            {text: "Carnage", correct: false}
        ]
    },
    {
        question: "How many children do Reed and Sue have?",
        answers: [
            {text: "1", correct:false},
            {text: "0", correct: true},
            {text: "2", correct: true},
            {text: "3", correct: false}
        ]
    }
];

// Quiz state vars
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

//event listers
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);
function startQuiz(){
    console.log("quiz started");
}
function restartQuiz(){
    console.log("quiz restarted")
}
