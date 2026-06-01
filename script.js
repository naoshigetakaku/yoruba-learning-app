const data = {
    greetings: [
        { yoruba: "Bawo", english: "Hi / Hello" },
        { yoruba: "Ẹ káàrọ̀", english: "Good morning" },
        { yoruba: "Ẹ káàsán", english: "Good afternoon" },
        { yoruba: "Ẹ káalẹ́", english: "Good evening" },
        { yoruba: "Ẹ káàbọ̀", english: "Welcome" },
        { yoruba: "Bawo ni?", english: "How are you?" },
        { yoruba: "Mowa dada", english: "I'm fine" },
        { yoruba: "Ẹ ṣe", english: "Thank you (polite)" },
        { yoruba: "Ó dàbọ̀", english: "Goodbye" }
    ],
    numbers: [
        { yoruba: "Okan / Eni", english: "One" },
        { yoruba: "Eji / Meji", english: "Two" },
        { yoruba: "Eta / Meta", english: "Three" },
        { yoruba: "Erin / Merin", english: "Four" },
        { yoruba: "Arun / Marun", english: "Five" },
        { yoruba: "Efa / Mefa", english: "Six" },
        { yoruba: "Eje / Meje", english: "Seven" },
        { yoruba: "Ejo / Mejo", english: "Eight" },
        { yoruba: "Esan / Mesan", english: "Nine" },
        { yoruba: "Ewa / Mewa", english: "Ten" }
    ],
    phrases: [
        { yoruba: "Orukọ mi ni...", english: "My name is..." },
        { yoruba: "Ibo l'ongbe?", english: "Where do you live?" },
        { yoruba: "Ebi n pa mi", english: "I am hungry" },
        { yoruba: "Omi", english: "Water" },
        { yoruba: "O dun", english: "It is delicious" },
        { yoruba: "Eelo ni eleyi?", english: "How much is this?" },
        { yoruba: "Kosi wahala", english: "No problem" },
        { yoruba: "Ẹ jọ̀wọ́", english: "Please / Excuse me" }
    ]
};

let currentCategory = 'greetings';
let currentIndex = 0;

const flashcard = document.getElementById('flashcard');
const yorubaWord = document.getElementById('yoruba-word');
const englishMeaning = document.getElementById('english-meaning');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const categoryBtns = document.querySelectorAll('.category-btn');

const quizQuestion = document.getElementById('quiz-question');
const quizOptions = document.getElementById('quiz-options');
const quizFeedback = document.getElementById('quiz-feedback');

function updateFlashcard() {
    const item = data[currentCategory][currentIndex];
    yorubaWord.textContent = item.yoruba;
    englishMeaning.textContent = item.english;
    flashcard.classList.remove('flipped');
}

flashcard.addEventListener('click', () => {
    flashcard.classList.toggle('flipped');
});

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + data[currentCategory].length) % data[currentCategory].length;
    updateFlashcard();
});

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % data[currentCategory].length;
    updateFlashcard();
});

categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        currentIndex = 0;
        updateFlashcard();
        generateQuiz();
    });
});

function generateQuiz() {
    const categoryData = data[currentCategory];
    const correctItem = categoryData[Math.floor(Math.random() * categoryData.length)];
    
    quizQuestion.textContent = `What is the meaning of "${correctItem.yoruba}"?`;
    quizFeedback.textContent = '';
    quizOptions.innerHTML = '';

    const options = [correctItem.english];
    while (options.length < 4) {
        const randomItem = categoryData[Math.floor(Math.random() * categoryData.length)];
        if (!options.includes(randomItem.english)) {
            options.push(randomItem.english);
        }
    }

    options.sort(() => Math.random() - 0.5);

    options.forEach(option => {
        const div = document.createElement('div');
        div.className = 'quiz-option';
        div.textContent = option;
        div.addEventListener('click', () => {
            if (option === correctItem.english) {
                div.classList.add('correct');
                quizFeedback.textContent = "Correct! 🎉";
                setTimeout(generateQuiz, 1500);
            } else {
                div.classList.add('wrong');
                quizFeedback.textContent = "Try again! ❌";
            }
        });
        quizOptions.appendChild(div);
    });
}

// Initialize
updateFlashcard();
generateQuiz();
