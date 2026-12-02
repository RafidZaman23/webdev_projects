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
            {text: "0", correct: false},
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
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
}
function showQuestion(){
    answersDisabled = false;
    const currentQuestion = quizQuestions[currentQuestionIndex];
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    const progressPerccent = (currentQuestionIndex/quizQuestions.length) * 100;
    progressBar.style.width = progressPerccent + "%";
    questionText.textContent = currentQuestion.question;

    answersContainer.innerHTML = "";
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button")
        button.textContent = answer.text
        button.classList.add("answer-btn")
        // dataset is a property of the button element used to store custom data
        button.dataset.correct = answer.correct;

        button.addEventListener("click", selectAnswer)

        answersContainer.appendChild(button);
    })
}

function selectAnswer(event){
    if(answersDisabled) return
    answersDisabled = true
    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct == "true"

    Array.from(answersContainer.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        else if(button === selectedButton){
            button.classList.add("incorrect");
        }
    });
    if(isCorrect){
        score++;
        scoreSpan.textContent = score;
    }
    setTimeout(() => {
            currentQuestionIndex++;
            if(currentQuestionIndex < quizQuestions.length){
                showQuestion()
            }
            else{
                showResults()
            }
        }, 1000)
}

function showResults(){
    quizScreen.classList.remove("active")
    resultScreen.classList.add("active")
     answersContainer.innerHTML = "";
    finalScoreSpan.textContent = score;
    const percentage = (score/quizQuestions.length)*100
    if(percentage === 100){
        resultMessage.textContent = "You're a true nerd.";
    }
    else if(percentage >= 50){
        resultMessage.textContent = "You sure know your stuff!";
    }
    else{
        resultMessage.textContent = "You suck.";
    }
}

function restartQuiz(){
    resultScreen.classList.remove("active");
    startQuiz();
}
