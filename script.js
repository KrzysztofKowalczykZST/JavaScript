
// SLIDER
let index = 0;
const slides = document.getElementById("slides");

function nextSlide() {
    index = (index + 1) % 10;
    slides.style.transform = `translateX(-${index * 100}%)`;
}

function prevSlide() {
    index = (index - 1 + 10) % 10;
    slides.style.transform = `translateX(-${index * 100}%)`;
}

//  CIEKAWOSTKI
const ciekawostki = [
    "Hawaje to jedyny stan USA złożony wyłącznie z wysp.",
    "Na Hawajach znajdują się luksusowe resorty światowej klasy.",
    "To jedno z najlepszych miejsc do surfingu na świecie."
];

function pokazCiekawostke() {
    const los = Math.floor(Math.random() * ciekawostki.length);
    document.getElementById("ciekawostka").innerText = ciekawostki[los];
}

// QUIZ
const questions = [
    {q: "Hawaje leżą na Atlantyku", a: false},
    {q: "To część USA", a: true},
    {q: "To dobre miejsce na surfing", a: true}
];

let qIndex = 0;
let score = 0;

function loadQuestion(){
    document.getElementById("question").innerText = questions[qIndex].q;
}

function answer(ans){
    if(ans === questions[qIndex].a){
        score++;
        document.getElementById("result").innerText = "Poprawnie!";
    } else {
        document.getElementById("result").innerText = "Błąd";
    }

    qIndex++;

    if(qIndex < questions.length){
        loadQuestion();
    } else {
        document.getElementById("result").innerText = "Wynik: " + score + "/" + questions.length;
    }
}

loadQuestion();
