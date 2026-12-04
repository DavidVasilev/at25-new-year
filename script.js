const questions = [
  { text: 'Какой запах официально включает режим «ну всё, скоро праздник»?', answers: ['Мандариновая кожура и слегка панические дедлайны', 'Запах нового филамента', 'Холодный воздух с улицы и обещание «я на пять минут»', 'Любой запах, если рядом уже поставили ёлку'], hint: 'У каждого свой праздничный триггер.' },
  { text: 'Что Дед Мороз напечатает на 3D-принтере в первую очередь?', answers: ['Запасной нос для снеговика', 'Идеальную кнопку «сдать все зачёты»', 'Миниатюрную копию оленя. На всякий случай', 'Подставку для мандаринов — высокотехнологичную'], hint: 'Главное — правильная калибровка волшебства.' },
  { text: 'Если бы новогоднее желание было материалом для печати, какое выбираешь?', answers: ['PLA: добрый, надёжный и пахнет надеждой', 'Гибкий TPU, чтобы легко выкрутиться из дедлайна', 'Прозрачный: пусть сбудется всё, что задумал', 'Золото. Желание должно выглядеть дорого'], hint: 'Выбор материала — уже половина успеха.' },
  { text: 'Сколько мандаринов нужно для идеального Нового года?', answers: ['Ровно столько, сколько помещается на столе', 'На один больше, чем вчера', 'Пока не появится запах праздника', 'Ответ засекречен группой АТ-25'], hint: 'Мы тоже не нашли точную формулу.' }
];

const intro = document.querySelector('#intro');
const quiz = document.querySelector('#quiz');
const finale = document.querySelector('#finale');
const celebration = document.querySelector('#celebration');
const answers = document.querySelector('#answers');
const questionText = document.querySelector('#question-text');
const counter = document.querySelector('#question-counter');
const fill = document.querySelector('#progress-fill');
const hint = document.querySelector('#quiz-hint');
const video = document.querySelector('#greeting-video');
const placeholder = document.querySelector('#video-placeholder');
let questionIndex = 0;

function showQuestion() {
  const question = questions[questionIndex];
  counter.textContent = `ВОПРОС ${String(questionIndex + 1).padStart(2, '0')} / 04`;
  fill.style.width = `${((questionIndex + 1) / questions.length) * 100}%`;
  questionText.textContent = question.text;
  hint.textContent = question.hint;
  answers.replaceChildren(...question.answers.map((answer, index) => {
    const button = document.createElement('button');
    button.className = 'answer-button';
    button.type = 'button';
    button.innerHTML = `<span>${['А', 'Б', 'В', 'Г'][index]}</span>${answer}`;
    button.addEventListener('click', () => {
      questionIndex += 1;
      if (questionIndex === questions.length) showFinale();
      else showQuestion();
    });
    return button;
  }));
}

let finaleTimer;
function showCelebration() {
  finale.hidden = true;
  celebration.hidden = false;
  celebration.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function showFinale() {
  quiz.hidden = true;
  finale.hidden = false;
  finale.scrollIntoView({ behavior: 'smooth', block: 'center' });
  const source = video.querySelector('source').getAttribute('src');
  if (source !== 'assets/greeting.mp4') {
    video.play().catch(() => {});
  } else {
    placeholder.hidden = false;
  }
}

document.querySelector('#start-button').addEventListener('click', () => {
  startQuiz();
});

function startQuiz() {
  intro.hidden = true;
  finale.hidden = true;
  celebration.hidden = true;
  quiz.hidden = false;
  questionIndex = 0;
  showQuestion();
  quiz.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

if (new URLSearchParams(window.location.search).get('quiz') === '1') {
  startQuiz();
}

function replay() {
  clearTimeout(finaleTimer);
  questionIndex = 0;
  celebration.hidden = true;
  finale.hidden = true;
  intro.hidden = false;
  video.pause();
  video.currentTime = 0;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelector('#replay-button').addEventListener('click', replay);
document.querySelector('#skip-video-button').addEventListener('click', () => {
  video.pause();
  finaleTimer = setTimeout(showCelebration, 2000);
});

video.addEventListener('loadedmetadata', () => { placeholder.hidden = true; });
video.addEventListener('error', () => { placeholder.hidden = false; });
video.addEventListener('ended', () => { finaleTimer = setTimeout(showCelebration, 2000); });
