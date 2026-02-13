// ==============================================
// ПОЛНАЯ БАЗА ВОПРОСОВ - 30 ШТУК (10 в каждой категории)
// ==============================================

const questionBank = {
    js: [
        { question: "Какой оператор используется для объявления переменной в JavaScript?", answers: ["var", "let", "const", "Все перечисленные"], correct: 3 },
        { question: "Какой метод используется для вывода информации в консоль?", answers: ["console.log()", "print()", "alert()", "document.write()"], correct: 0 },
        { question: "Какое значение возвращает typeof null?", answers: ["null", "object", "undefined", "number"], correct: 1 },
        { question: "Что такое замыкание (closure) в JavaScript?", answers: ["Функция внутри функции", "Блок кода", "Глобальная переменная", "Метод массива"], correct: 0 },
        { question: "Какой метод массива добавляет элемент в конец?", answers: ["push()", "pop()", "shift()", "unshift()"], correct: 0 },
        { question: "Что выведет console.log(2 + '2')?", answers: ["4", "'22'", "22", "Ошибка"], correct: 1 },
        { question: "Как создать объект в JavaScript?", answers: ["{}", "[]", "()", "<>"], correct: 0 },
        { question: "Что такое Promise?", answers: ["Объект для асинхронных операций", "Функция", "Цикл", "Массив"], correct: 0 },
        { question: "Какой метод используется для преобразования JSON в объект?", answers: ["JSON.parse()", "JSON.stringify()", "JSON.object()", "JSON.convert()"], correct: 0 },
        { question: "Что делает оператор ===?", answers: ["Сравнивает значения и типы", "Присваивает значение", "Сравнивает только значения", "Сравнивает ссылки"], correct: 0 }
    ],
    
    html: [
        { question: "Какой тег определяет заголовок HTML-документа?", answers: ["<head>", "<title>", "<header>", "<h1>"], correct: 1 },
        { question: "Какой тег используется для создания гиперссылки?", answers: ["<a>", "<link>", "<href>", "<url>"], correct: 0 },
        { question: "Какой атрибут указывает URL для ссылки?", answers: ["src", "href", "link", "url"], correct: 1 },
        { question: "Какой тег используется для вставки изображения?", answers: ["<img>", "<image>", "<pic>", "<src>"], correct: 0 },
        { question: "Какой тег определяет неупорядоченный список?", answers: ["<ul>", "<ol>", "<li>", "<list>"], correct: 0 },
        { question: "Какой тег используется для создания таблицы?", answers: ["<table>", "<tab>", "<grid>", "<tbl>"], correct: 0 },
        { question: "Какой атрибут задает заголовок всплывающей подсказки?", answers: ["title", "alt", "tooltip", "hint"], correct: 0 },
        { question: "Какой тег определяет форму для ввода данных?", answers: ["<form>", "<input>", "<field>", "<submit>"], correct: 0 },
        { question: "Какой тег используется для вставки видео?", answers: ["<video>", "<media>", "<movie>", "<mp4>"], correct: 0 },
        { question: "Какой HTML5 тег определяет навигацию?", answers: ["<nav>", "<menu>", "<navigation>", "<navigate>"], correct: 0 }
    ],
    
    css: [
        { question: "Какое свойство CSS отвечает за цвет текста?", answers: ["color", "background-color", "font-color", "text-color"], correct: 0 },
        { question: "Как сделать текст жирным с помощью CSS?", answers: ["font-weight: bold", "text-weight: bold", "font-style: bold", "text-style: bold"], correct: 0 },
        { question: "Какое свойство задает отступ внутри элемента?", answers: ["padding", "margin", "border", "spacing"], correct: 0 },
        { question: "Какое свойство задает отступ снаружи элемента?", answers: ["margin", "padding", "border", "spacing"], correct: 0 },
        { question: "Как сделать элемент блочным?", answers: ["display: block", "display: inline", "position: block", "block: true"], correct: 0 },
        { question: "Какое свойство задает фоновый цвет?", answers: ["background-color", "color", "bg-color", "background"], correct: 0 },
        { question: "Как сделать текст курсивным?", answers: ["font-style: italic", "text-style: italic", "font-weight: italic", "text-decoration: italic"], correct: 0 },
        { question: "Какое свойство задает ширину элемента?", answers: ["width", "height", "size", "max-width"], correct: 0 },
        { question: "Как убрать подчеркивание у ссылки?", answers: ["text-decoration: none", "underline: none", "text-underline: none", "decoration: none"], correct: 0 },
        { question: "Какое свойство задает межстрочный интервал?", answers: ["line-height", "font-size", "text-spacing", "line-spacing"], correct: 0 }
    ]
};

// ==============================================
// ПЕРЕМЕННЫЕ СОСТОЯНИЯ
// ==============================================

let currentCategory = 'js';
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timerInterval;
let timeLeft = 30;

// ==============================================
// DOM ЭЛЕМЕНТЫ
// ==============================================

const welcomeContainer = document.getElementById('welcome-container');
const categoryContainer = document.getElementById('category-container');
const quizContainer = document.getElementById('quiz-container');
const resultContainer = document.getElementById('result-container');

const questionElement = document.getElementById('question');
const answersContainer = document.getElementById('answers');
const nextButton = document.getElementById('next');
const restartButton = document.getElementById('restart');
const backToCategories = document.getElementById('back-to-categories');
const backFromCategory = document.getElementById('back-from-category');

const timerElement = document.getElementById('time');
const currentQuestionNum = document.getElementById('current-question-num');
const totalQuestions = document.getElementById('total-questions');
const categoryBadge = document.getElementById('category-badge');

const resultScore = document.getElementById('result-score');
const resultMessage = document.getElementById('result-message');

// ==============================================
// ОБРАБОТЧИКИ СОБЫТИЙ
// ==============================================

// Кнопка "Начать"
document.getElementById('start-btn').addEventListener('click', () => {
    welcomeContainer.classList.add('hidden');
    categoryContainer.classList.remove('hidden');
});

// Выбор категории
document.getElementById('category-js').addEventListener('click', () => startQuiz('js'));
document.getElementById('category-html').addEventListener('click', () => startQuiz('html'));
document.getElementById('category-css').addEventListener('click', () => startQuiz('css'));

// Кнопки "Назад"
backFromCategory.addEventListener('click', () => {
    categoryContainer.classList.add('hidden');
    welcomeContainer.classList.remove('hidden');
});

backToCategories.addEventListener('click', () => {
    resultContainer.classList.add('hidden');
    categoryContainer.classList.remove('hidden');
    clearInterval(timerInterval);
});

// Перезапуск викторины (пройти заново)
restartButton.addEventListener('click', () => {
    resultContainer.classList.add('hidden');
    startQuiz(currentCategory);
});

// Следующий вопрос
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuestions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

// ==============================================
// ОСНОВНЫЕ ФУНКЦИИ
// ==============================================

function startQuiz(category) {
    currentCategory = category;
    currentQuestions = questionBank[category];
    currentQuestionIndex = 0;
    score = 0;
    
    // Обновляем название категории
    const categoryNames = { js: 'JavaScript', html: 'HTML', css: 'CSS' };
    categoryBadge.textContent = categoryNames[category];
    
    // Обновляем общее количество вопросов
    totalQuestions.textContent = currentQuestions.length;
    
    // Переключаем экраны
    categoryContainer.classList.add('hidden');
    quizContainer.classList.remove('hidden');
    resultContainer.classList.add('hidden');
    
    // Загружаем первый вопрос
    loadQuestion();
}

function loadQuestion() {
    // Очищаем предыдущий таймер
    if (timerInterval) clearInterval(timerInterval);
    
    // Получаем текущий вопрос
    const current = currentQuestions[currentQuestionIndex];
    questionElement.textContent = current.question;
    
    // Обновляем номер текущего вопроса
    currentQuestionNum.textContent = currentQuestionIndex + 1;
    
    // Очищаем контейнер ответов
    answersContainer.innerHTML = "";
    
    // Сброс таймера
    timeLeft = 30;
    timerElement.textContent = timeLeft;
    startTimer();
    
    // Создаем кнопки ответов
    current.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.textContent = answer;
        button.classList.add("answer");
        button.setAttribute('data-index', index);
        button.onclick = () => checkAnswer(index);
        answersContainer.appendChild(button);
    });
    
    // Скрываем кнопку "Следующий вопрос"
    nextButton.style.display = "none";
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timerElement.textContent = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeout();
        }
    }, 1000);
}

function handleTimeout() {
    const buttons = document.querySelectorAll(".answer");
    buttons.forEach(button => button.disabled = true);
    
    const correctIndex = currentQuestions[currentQuestionIndex].correct;
    buttons[correctIndex].classList.add("correct");
    buttons[correctIndex].innerHTML += ' <span class="icon">✅</span>';
    
    nextButton.style.display = "block";
}

function checkAnswer(index) {
    // Останавливаем таймер
    clearInterval(timerInterval);
    
    const buttons = document.querySelectorAll(".answer");
    buttons.forEach(button => button.disabled = true);
    
    const correctIndex = currentQuestions[currentQuestionIndex].correct;
    
    // Добавляем иконки
    if (index === correctIndex) {
        buttons[index].classList.add("correct");
        buttons[index].innerHTML += ' <span class="icon">✅</span>';
        score++;
    } else {
        buttons[index].classList.add("wrong");
        buttons[index].innerHTML += ' <span class="icon">❌</span>';
        buttons[correctIndex].classList.add("correct");
        buttons[correctIndex].innerHTML += ' <span class="icon">✅</span>';
    }
    
    nextButton.style.display = "block";
}

function showResult() {
    clearInterval(timerInterval);
    
    quizContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");
    
    // Отображаем результат
    resultScore.textContent = `${score}/${currentQuestions.length}`;
    
    // Персонализированное сообщение
    const percentage = (score / currentQuestions.length) * 100;
    
    if (percentage === 100) {
        resultMessage.textContent = "🎉 Идеально! Ты настоящий мастер!";
    } else if (percentage >= 80) {
        resultMessage.textContent = "🔥 Отличный результат! Так держать!";
    } else if (percentage >= 60) {
        resultMessage.textContent = "👍 Хорошо! Но есть куда расти.";
    } else if (percentage >= 40) {
        resultMessage.textContent = "📚 Неплохо, но стоит повторить теорию.";
    } else {
        resultMessage.textContent = "💪 Не сдавайся! Попробуй ещё раз.";
    }
}

// ==============================================
// ИНИЦИАЛИЗАЦИЯ
// ==============================================

// Показываем приветственный экран при загрузке
welcomeContainer.classList.remove("hidden");
categoryContainer.classList.add("hidden");
quizContainer.classList.add("hidden");
resultContainer.classList.add("hidden");