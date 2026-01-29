// Funksjon for å bytte mellom seksjoner
function showSection(sectionId) {
    // Skjul alle seksjoner
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Vis valgt seksjon
    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active');
    }
}

// Funksjon for å animere fakta-kort
function animateCard(card) {
    card.style.transform = 'scale(0.95)';
    setTimeout(() => {
        card.style.transform = '';
    }, 200);
}

// Funksjon for å vise tilfeldig fakta
const randomFacts = [
    "Andre verdenskrig var den dødeligste konflikten i menneskehetens historie.",
    "Over 60 millioner mennesker mistet livet, hvorav over 50% var sivile.",
    "Holocaust førte til systematisk utryddelse av 6 millioner jøder.",
    "D-dagen (6. juni 1944) var den største amfibieoperasjonen i historien.",
    "Slaget ved Stalingrad var et av de blodigste slagene med over 2 millioner døde.",
    "Atombombene over Hiroshima og Nagasaki var de første og eneste brukt i krig.",
    "Blitzkrieg (lynkrig) var Tysklands nye krigføringstaktikk.",
    "Over 100 millioner mennesker tjenestegjorde i militæret under krigen.",
    "Krigen kostet anslagsvis 1 billion dollar (i 1945-verdi).",
    "Norge ble okkupert av Tyskland i 5 år (1940-1945)."
];

function showRandomFact() {
    const factDisplay = document.getElementById('random-fact-display');
    const randomIndex = Math.floor(Math.random() * randomFacts.length);
    const selectedFact = randomFacts[randomIndex];
    
    factDisplay.textContent = selectedFact;
    factDisplay.classList.add('show');
    
    // Fjern klassen etter animasjon for å kunne animere igjen
    setTimeout(() => {
        factDisplay.classList.remove('show');
    }, 5000);
}

// Quiz-funksjoner
const quizQuestions = [
    {
        question: "Når startet Andre verdenskrig?",
        options: ["1937", "1939", "1941", "1943"],
        correct: 1
    },
    {
        question: "Hvilket land invaderte Tyskland først?",
        options: ["Frankrike", "Polen", "Sovjetunionen", "Norge"],
        correct: 1
    },
    {
        question: "Hva var D-dagen?",
        options: [
            "Tysklands invasjon av Sovjetunionen",
            "De alliertes invasjon av Normandie",
            "Japans angrep på Pearl Harbor",
            "Tysklands invasjon av Polen"
        ],
        correct: 1
    },
    {
        question: "Hvilket år endte krigen i Europa?",
        options: ["1943", "1944", "1945", "1946"],
        correct: 2
    },
    {
        question: "Hvor mange jøder ble drept i Holocaust?",
        options: ["3 millioner", "6 millioner", "9 millioner", "12 millioner"],
        correct: 1
    },
    {
        question: "Hvilken by ble atombombet først?",
        options: ["Tokyo", "Nagasaki", "Hiroshima", "Osaka"],
        correct: 2
    }
];

let currentQuestionIndex = 0;
let score = 0;
let quizStarted = false;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    quizStarted = true;
    document.querySelector('.quiz-btn').style.display = 'none';
    document.getElementById('next-btn').style.display = 'none';
    document.getElementById('quiz-result').textContent = '';
    showQuestion();
}

function showQuestion() {
    if (currentQuestionIndex >= quizQuestions.length) {
        endQuiz();
        return;
    }
    
    const question = quizQuestions[currentQuestionIndex];
    const questionElement = document.getElementById('quiz-question');
    const optionsElement = document.getElementById('quiz-options');
    const resultElement = document.getElementById('quiz-result');
    
    questionElement.textContent = `Spørsmål ${currentQuestionIndex + 1}: ${question.question}`;
    resultElement.textContent = '';
    
    optionsElement.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionButton = document.createElement('button');
        optionButton.className = 'quiz-option';
        optionButton.textContent = option;
        optionButton.onclick = () => selectAnswer(index);
        optionsElement.appendChild(optionButton);
    });
}

function selectAnswer(selectedIndex) {
    const question = quizQuestions[currentQuestionIndex];
    const options = document.querySelectorAll('.quiz-option');
    const resultElement = document.getElementById('quiz-result');
    const nextBtn = document.getElementById('next-btn');
    
    // Deaktiver alle knapper
    options.forEach(option => {
        option.onclick = null;
        option.style.cursor = 'not-allowed';
    });
    
    // Vis riktig/feil svar
    if (selectedIndex === question.correct) {
        options[selectedIndex].classList.add('correct');
        resultElement.textContent = 'Riktig! ✓';
        resultElement.style.color = '#28a745';
        score++;
    } else {
        options[selectedIndex].classList.add('wrong');
        options[question.correct].classList.add('correct');
        resultElement.textContent = `Feil! Riktig svar: ${question.options[question.correct]}`;
        resultElement.style.color = '#dc3545';
    }
    
    // Vis neste-knapp
    if (currentQuestionIndex < quizQuestions.length - 1) {
        nextBtn.style.display = 'block';
    } else {
        nextBtn.textContent = 'Se resultat';
        nextBtn.style.display = 'block';
    }
}

function nextQuestion() {
    currentQuestionIndex++;
    const nextBtn = document.getElementById('next-btn');
    nextBtn.style.display = 'none';
    showQuestion();
}

function endQuiz() {
    const questionElement = document.getElementById('quiz-question');
    const optionsElement = document.getElementById('quiz-options');
    const resultElement = document.getElementById('quiz-result');
    const nextBtn = document.getElementById('next-btn');
    const startBtn = document.querySelector('.quiz-btn');
    
    questionElement.textContent = '';
    optionsElement.innerHTML = '';
    nextBtn.style.display = 'none';
    
    const percentage = Math.round((score / quizQuestions.length) * 100);
    resultElement.innerHTML = `
        <h3>Quiz ferdig!</h3>
        <p>Du fikk ${score} av ${quizQuestions.length} riktig (${percentage}%)</p>
    `;
    resultElement.style.color = '#667eea';
    
    startBtn.textContent = 'Start quiz på nytt';
    startBtn.style.display = 'block';
    quizStarted = false;
}

// Funksjon for å vise nåværende dato
function displayCurrentDate() {
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        const now = new Date();
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            weekday: 'long'
        };
        const formattedDate = now.toLocaleDateString('no-NO', options);
        dateElement.textContent = formattedDate;
    }
}

// Initialiser når siden lastes
document.addEventListener('DOMContentLoaded', function() {
    displayCurrentDate();
    showSection('overview'); // Vis oversikt som standard
});

// Legg til keyboard-navigasjon
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        showSection('overview');
    }
});

