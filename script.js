// ==========================================
// 1. CONFIGURATION & STATE
// ==========================================
let config = {
    category: null,
    level: null,
    count: 10
};

let quizState = {
    questions: [],
    currentIdx: 0,
    score: 0,
};

// Mouse Glow Effect
document.addEventListener('mousemove', (e) => {
    const glow = document.querySelector('.cursor-glow');
    if (glow) {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    }
});

// ==========================================
// 2. THE QUESTION BANK (STATIC DATA)
// ==========================================
// We use a compressed format to store hundreds of questions efficiently.
// Format: [Question, Correct Answer, Wrong1, Wrong2, Wrong3]

const questionBank = {
    science: [
        ["What is the chemical symbol for Gold?", "Au", "Ag", "Fe", "Gd"],
        ["Which planet is known as the Red Planet?", "Mars", "Jupiter", "Venus", "Saturn"],
        ["What gas do plants absorb from the atmosphere?", "Carbon Dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
        ["What is the powerhouse of the cell?", "Mitochondria", "Nucleus", "Ribosome", "Cytoplasm"],
        ["What is the speed of light approx?", "300,000 km/s", "150,000 km/s", "Sound speed", "Infinite"],
        ["Which organ filters blood in humans?", "Kidney", "Heart", "Liver", "Lungs"],
        ["What is the hardest natural substance?", "Diamond", "Gold", "Iron", "Platinum"],
        ["What is the boiling point of water at sea level?", "100°C", "90°C", "50°C", "150°C"],
        ["Which animal is the largest mammal?", "Blue Whale", "Elephant", "Shark", "Giraffe"],
        ["How many bones are in the adult human body?", "206", "208", "210", "195"],
        ["What is the center of an atom called?", "Nucleus", "Proton", "Electron", "Shell"],
        ["Who developed the theory of relativity?", "Einstein", "Newton", "Tesla", "Darwin"],
        ["What is the pH level of pure water?", "7", "5", "9", "0"],
        ["Which vitamin is obtained from sunlight?", "Vitamin D", "Vitamin C", "Vitamin A", "Vitamin B"],
        ["What is the main gas found in the air we breathe?", "Nitrogen", "Oxygen", "Carbon Dioxide", "Hydrogen"],
        ["Which planet has the most rings?", "Saturn", "Jupiter", "Uranus", "Neptune"],
        ["What is the study of fungi called?", "Mycology", "Biology", "Botany", "Zoology"],
        ["Which element has the atomic number 1?", "Hydrogen", "Helium", "Lithium", "Carbon"],
        ["What part of the plant conducts photosynthesis?", "Leaf", "Root", "Stem", "Flower"],
        ["What is the largest organ of the human body?", "Skin", "Liver", "Intestine", "Brain"]
    ],
    history: [
        ["Who was the first President of the USA?", "George Washington", "Abraham Lincoln", "Thomas Jefferson", "John Adams"],
        ["In which year did World War II end?", "1945", "1939", "1918", "1950"],
        ["Who discovered America?", "Christopher Columbus", "Vasco da Gama", "James Cook", "Marco Polo"],
        ["Which empire built the Colosseum?", "Roman", "Greek", "Egyptian", "Ottoman"],
        ["Who was known as the Iron Lady?", "Margaret Thatcher", "Queen Victoria", "Indira Gandhi", "Angela Merkel"],
        ["When was the Declaration of Independence signed?", "1776", "1789", "1812", "1492"],
        ["Who painted the Mona Lisa?", "Leonardo da Vinci", "Pablo Picasso", "Vincent van Gogh", "Michelangelo"],
        ["Which ship sank in 1912?", "Titanic", "Lusitania", "Britannic", "Olympic"],
        ["Who invented the telephone?", "Alexander Graham Bell", "Thomas Edison", "Nikola Tesla", "Benjamin Franklin"],
        ["Which country gifted the Statue of Liberty to the USA?", "France", "UK", "Germany", "Italy"],
        ["Who was the first man in space?", "Yuri Gagarin", "Neil Armstrong", "Buzz Aldrin", "John Glenn"],
        ["The Great Wall of China was built to protect against?", "Mongols", "Romans", "Japanese", "Indians"],
        ["Who wrote 'Romeo and Juliet'?", "Shakespeare", "Dickens", "Hemingway", "Twain"],
        ["Which ancient civilization built the Pyramids?", "Egyptians", "Mayans", "Aztecs", "Incas"],
        ["Who was the first female Prime Minister of India?", "Indira Gandhi", "Sonia Gandhi", "Pratibha Patil", "Sarojini Naidu"],
        ["In which year did the Berlin Wall fall?", "1989", "1991", "1985", "1995"],
        ["Who invented the lightbulb?", "Thomas Edison", "Nikola Tesla", "Graham Bell", "James Watt"],
        ["The industrial revolution began in which country?", "Great Britain", "USA", "France", "Germany"],
        ["Who was the leader of Nazi Germany?", "Adolf Hitler", "Mussolini", "Stalin", "Churchill"],
        ["When did India gain independence?", "1947", "1950", "1945", "1942"]
    ],
    gk: [
        ["What is the capital of Japan?", "Tokyo", "Seoul", "Beijing", "Bangkok"],
        ["Which is the largest ocean in the world?", "Pacific", "Atlantic", "Indian", "Arctic"],
        ["What currency is used in the UK?", "Pound", "Euro", "Dollar", "Yen"],
        ["Which is the smallest continent?", "Australia", "Europe", "Antarctica", "South America"],
        ["How many colors are there in a rainbow?", "7", "6", "8", "5"],
        ["Which country is known as the Land of the Rising Sun?", "Japan", "China", "Korea", "Thailand"],
        ["What is the tallest mountain in the world?", "Mt. Everest", "K2", "Kilimanjaro", "Fuji"],
        ["Which is the longest river in the world?", "Nile", "Amazon", "Yangtze", "Mississippi"],
        ["Which bird cannot fly?", "Ostrich", "Eagle", "Sparrow", "Pigeon"],
        ["What is the largest country by land area?", "Russia", "Canada", "China", "USA"],
        ["Which festival is known as the Festival of Lights?", "Diwali", "Holi", "Christmas", "Eid"],
        ["Who is the founder of Microsoft?", "Bill Gates", "Steve Jobs", "Elon Musk", "Mark Zuckerberg"],
        ["Which sport is played at Wimbledon?", "Tennis", "Cricket", "Football", "Rugby"],
        ["What is the national animal of India?", "Tiger", "Lion", "Elephant", "Peacock"],
        ["Which language is spoken in Brazil?", "Portuguese", "Spanish", "English", "French"],
        ["How many distinct players are on a soccer team?", "11", "10", "9", "12"],
        ["What does the 'www' stand for?", "World Wide Web", "World Web Wide", "Wide World Web", "Web World Wide"],
        ["Which city is known as the Big Apple?", "New York", "Los Angeles", "Chicago", "Miami"],
        ["What is the freezing point of water?", "0°C", "-10°C", "10°C", "32°C"],
        ["Which is the fastest land animal?", "Cheetah", "Lion", "Horse", "Leopard"]
    ]
};

// ==========================================
// 3. THE INFINITE ENGINES (PROCEDURAL)
// ==========================================

// --- ENGINE A: MATH GENERATOR ---
function generateMathQuestion(level) {
    // Difficulty Settings
    let maxNum = 10;
    let ops = ['+', '-'];

    if (level === '5-8') { maxNum = 50; ops = ['+', '-', '*']; }
    if (level === '9-12') { maxNum = 100; ops = ['+', '-', '*', '/']; }
    if (level === 'UG') { maxNum = 500; ops = ['*', '/', '%', 'SQ']; } // SQ = Square logic

    const op = ops[Math.floor(Math.random() * ops.length)];
    let n1 = Math.floor(Math.random() * maxNum) + 1;
    let n2 = Math.floor(Math.random() * maxNum) + 1;
    
    // Logic adjustments for clean numbers
    if (op === '/') n1 = n1 * n2; // Ensure clean division
    if (op === 'SQ') { n2 = 2; }  // Square logic placeholder

    let questionText = "";
    let ans = 0;

    if (op === '+') { questionText = `${n1} + ${n2} = ?`; ans = n1 + n2; }
    else if (op === '-') { questionText = `${n1} - ${n2} = ?`; ans = n1 - n2; }
    else if (op === '*') { questionText = `${n1} × ${n2} = ?`; ans = n1 * n2; }
    else if (op === '/') { questionText = `${n1} ÷ ${n2} = ?`; ans = n1 / n2; }
    else if (op === '%') { questionText = `${n1} Modulo ${n2} = ?`; ans = n1 % n2; }
    else if (op === 'SQ') { questionText = `What is ${n1} squared?`; ans = n1 * n1; }

    return {
        text: questionText,
        options: generateNumericOptions(ans),
        answer: ans
    };
}

// --- ENGINE B: LOGIC/SERIES GENERATOR ---
function generateLogicQuestion(level) {
    const type = Math.random() > 0.5 ? 'arithmetic' : 'geometric';
    let start = Math.floor(Math.random() * 10) + 1;
    let step = Math.floor(Math.random() * 5) + 1;
    
    // Make it harder for higher levels
    if (level === 'UG' || level === '9-12') step += 5;

    let series = [];
    for(let i=0; i<4; i++) {
        if (type === 'arithmetic') series.push(start + (i * step));
        else series.push(start * Math.pow(step, i)); // Geometric: 2, 4, 8, 16
    }

    let ans;
    if (type === 'arithmetic') ans = series[series.length-1] + step;
    else ans = series[series.length-1] * step;

    return {
        text: `Find the next number: ${series.join(', ')}, ?`,
        options: generateNumericOptions(ans),
        answer: ans
    };
}

// Helper for numeric options
function generateNumericOptions(correct) {
    let opts = new Set([correct]);
    while (opts.size < 4) {
        let variance = Math.floor(Math.random() * 10) + 1;
        let sign = Math.random() > 0.5 ? 1 : -1;
        let wrong = correct + (variance * sign);
        if (wrong !== correct) opts.add(wrong);
    }
    return shuffle(Array.from(opts));
}

// ==========================================
// 4. MAIN LOGIC (CONTROLLER)
// ==========================================

function selectCategory(cat, element) {
    config.category = cat;
    document.querySelectorAll('.category-card').forEach(el => el.classList.remove('selected'));
    element.classList.add('selected');
    checkReady();
}

function selectLevel(lvl, element) {
    config.level = lvl;
    document.querySelectorAll('.level-card').forEach(el => el.classList.remove('selected'));
    element.classList.add('selected');
    checkReady();
}

function checkReady() {
    const btn = document.getElementById('start-btn');
    if (config.category && config.level) {
        btn.disabled = false;
        btn.innerHTML = "Start Quiz 🚀";
    }
}

// GENERATE THE FINAL LIST
function generateQuestionSet(category, level, count) {
    let finalSet = [];

    // 1. MATH & LOGIC (Infinite Generation)
    if (category === 'math') {
        // Mix of Math equations and Logic Series
        for (let i = 0; i < count; i++) {
            if (Math.random() > 0.2) finalSet.push(generateMathQuestion(level));
            else finalSet.push(generateLogicQuestion(level));
        }
        return finalSet;
    }

    // 2. STATIC CATEGORIES (Science, History, GK)
    // We pool from the static bank
    let pool = questionBank[category];
    
    // Shuffle the huge pool
    pool = shuffle([...pool]); 
    
    // Slice what we need
    let selectedRaw = pool.slice(0, count);
    
    // Format them into Objects
    return selectedRaw.map(q => ({
        text: q[0],
        options: shuffle([q[1], q[2], q[3], q[4]]), // Shuffle correct answer with wrong ones
        answer: q[1] // In our array, index 1 is always correct
    }));
}

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

// ==========================================
// 5. QUIZ RUNNER (UI)
// ==========================================

function startQuiz() {
    config.count = parseInt(document.getElementById('q-count').value);
    
    // Generate questions
    quizState.questions = generateQuestionSet(config.category, config.level, config.count);
    
    // Reset Stats
    quizState.currentIdx = 0;
    quizState.score = 0;

    // UI Switch
    document.getElementById('home-screen').classList.remove('active');
    document.getElementById('quiz-screen').classList.add('active');

    // Badge Update
    const catLabels = { 'science': 'Science', 'math': 'Math & Logic', 'history': 'History', 'gk': 'General Knowledge' };
    document.getElementById('topic-badge').innerText = `${catLabels[config.category]} | ${config.level}`;

    loadQuestion();
}

function loadQuestion() {
    const q = quizState.questions[quizState.currentIdx];
    const container = document.getElementById('options-container');
    
    document.getElementById('question-text').innerText = q.text;
    document.getElementById('current-q-num').innerText = quizState.currentIdx + 1;
    
    // Progress
    const pct = ((quizState.currentIdx) / quizState.questions.length) * 100;
    document.getElementById('progress-bar').style.width = `${pct}%`;

    // Options
    container.innerHTML = '';
    document.getElementById('next-btn').disabled = true;

    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(opt, q.answer, btn);
        container.appendChild(btn);
    });
}

function checkAnswer(selected, correct, btn) {
    const allBtns = document.querySelectorAll('.option-btn');
    allBtns.forEach(b => b.disabled = true);

    if (String(selected) === String(correct)) {
        btn.classList.add('correct');
        quizState.score++;
    } else {
        btn.classList.add('wrong');
        allBtns.forEach(b => {
            if (String(b.innerText) === String(correct)) b.classList.add('correct');
        });
    }
    document.getElementById('next-btn').disabled = false;
}

function nextQuestion() {
    quizState.currentIdx++;
    if (quizState.currentIdx < quizState.questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    document.getElementById('quiz-screen').classList.remove('active');
    document.getElementById('result-screen').classList.add('active');
    
    const total = quizState.questions.length;
    document.getElementById('score-text').innerText = `${quizState.score} / ${total}`;
    
    const percentage = (quizState.score / total) * 100;
    const msg = document.getElementById('feedback-msg');
    
    if (percentage === 100) msg.innerText = "🌟 Flawless Victory!";
    else if (percentage >= 80) msg.innerText = "🔥 Outstanding Performance!";
    else if (percentage >= 50) msg.innerText = "👍 Good Effort!";
    else msg.innerText = "📚 Keep Practicing!";
}