const RAW_QUESTIONS = [
  {
    "q": "Современный герб России отличается от герба Российской империи геральдическими признаками:",
    "options": [
      "формой",
      "цветом",
      "изображением",
      "содержанием"
    ],
    "correct": 1
  },
  {
    "q": "Правитель, при котором в России впервые появился двуглавый орел в качестве изображения герба:",
    "options": [
      "при Иване III",
      "при Иване IV",
      "при Алексее Михайловиче",
      "при Федоре Иоанновиче"
    ],
    "correct": 0
  },
  {
    "q": "Появление в России двуглавого орла в качестве герба символизировало:",
    "options": [
      "закрепление статуса «Москвы как третьего Рима»",
      "закрепление географического положения России",
      "закрепление могущества царской власти",
      "закрепление величия России"
    ],
    "correct": 1
  },
  {
    "q": "Изображение скипетра и державы в лапах у орла на гербе Российского государства означало:",
    "options": [
      "символы императорской власти",
      "символы московского княжества",
      "символы евразийского географического положения России",
      "символы российского централизованного государства"
    ],
    "correct": 0
  },
  {
    "q": "Изображение на гербе Российской Федерации над головами орла трех корон символизирует:",
    "options": [
      "конституционные формы Российского государства: правовое, социальное, светское",
      "три ветви власти: законодательную, исполнительную, судебную",
      "конституционные принципы Российского государства: народовластие, многопартийность, федерализм",
      "конституционные принципы федерализма: равноправие народов, равенства субъектов, единство территории"
    ],
    "correct": 1
  },
  {
    "q": "В правление кого был утвержден трехцветный флаг, идентичный государственному флагу Российской Федерации:",
    "options": [
      "царя Алексея Михайловича",
      "царя Петра I",
      "Екатерины II",
      "Елизаветы Петровны"
    ],
    "correct": 1
  },
  {
    "q": "Самодержец, в период правления которого в России впервые появился официально утвержденный государственный гимн:",
    "options": [
      "в период правления Петра I",
      "в период правления Александра I",
      "в период правления Николая I",
      "в период правления Павла I"
    ],
    "correct": 1
  },
  {
    "q": "Авторами музыки и слов государственного гимна Российской Федерации были:",
    "options": [
      "Г. Эль-Регистан, А. Александров",
      "А. Александров, С. Михалков",
      "А. Львов, С. Михалков",
      "А. Александров, А. Львов"
    ],
    "correct": 1
  },
  {
    "q": "Слова государственного гимна Российской Федерации переписывались:",
    "options": [
      "один раз",
      "три раза",
      "четыре раза",
      "два раза"
    ],
    "correct": 1
  },
  {
    "q": "Первый гимн Советского государства назывался:",
    "options": [
      "Прощание Славянке",
      "Интернационал",
      "Варшавянка",
      "Вперед, заре навстречу"
    ],
    "correct": 1
  },
  {
    "q": "Нормативно-правовой акт, установивший Государственный герб и гимн Российской Федерации, его описание и порядок официального использования:",
    "options": [
      "12 декабря 1993 года",
      "17 августа 1998 года",
      "25 декабря 2000 года",
      "12 июня 2000 года"
    ],
    "correct": 2
  },
  {
    "q": "Ледовое побоище произошло в …",
    "options": [
      "1242 г.",
      "1249 г.",
      "1252 г.",
      "1238 г."
    ],
    "correct": 0
  },
  {
    "q": "Итогом внешней политики Петра I было:",
    "options": [
      "Освоение русскими Дальнего Востока.",
      "Присоединение к России Средней Азии.",
      "Завоевание Россией Казанского, Астраханского и Сибирского ханств",
      "Завоевание Россией выхода к Балтийскому морю."
    ],
    "correct": 3
  },
  {
    "q": "Правление какой русской императрицы вошло в историю как «эпоха просвещенного абсолютизма»:",
    "options": [
      "Екатерины II",
      "Елизаветы Петровны",
      "Анны Иоанновны",
      "Анны Леопольдовны"
    ],
    "correct": 0
  },
  {
    "q": "Внешнюю политику Екатерины II характеризует стремление:",
    "options": [
      "Заключить вечный мир с Турцией.",
      "Получить выход к Балтийскому морю.",
      "Подавить революционное движение в Европе.",
      "Создать Священный союз европейских монархий."
    ],
    "correct": 2
  },
  {
    "q": "До 1905 г. Российская империя была:",
    "options": [
      "Самодержавной монархией",
      "Конституционной монархией",
      "Социалистической республикой",
      "Демократической республикой"
    ],
    "correct": 0
  },
  {
    "q": "По характеру общественных изменений, на которые она была направлена, революция 1905–1907 гг. была:",
    "options": [
      "Буржуазной",
      "Буржуазно-демократической",
      "Пролетарской",
      "Социал-демократической"
    ],
    "correct": 1
  },
  {
    "q": "Накануне Первой мировой войны Россия входила в военно-политический блок, называвшийся:",
    "options": [
      "Четверной союз",
      "Союз трех императоров",
      "Балканский Союз",
      "Антанта"
    ],
    "correct": 3
  },
  {
    "q": "Николай II подписал отречение от престола:",
    "options": [
      "2 марта 1917 года",
      "28 февраля 1917 года",
      "4 марта 1917 года",
      "10 марта 1917 года"
    ],
    "correct": 0
  },
  {
    "q": "После 25 октября (7 ноября) 1917 г. Россия стала:",
    "options": [
      "Самодержавной монархией",
      "Конституционной монархией",
      "Социалистической республикой",
      "Демократической республикой"
    ],
    "correct": 2
  },
  {
    "q": "После прихода к власти большевики установили в стране:",
    "options": [
      "Парламентскую республику",
      "Народную демократию",
      "Диктатуру пролетариата",
      "Общенародное государство"
    ],
    "correct": 2
  },
  {
    "q": "Председателем первого Советского правительства был:",
    "options": [
      "Г. Е. Зиновьев",
      "Н. И. Бухарин",
      "В. И. Ленин",
      "И. В. Сталин"
    ],
    "correct": 2
  },
  {
    "q": "Брестский мир с Германией Советская Россия подписала …. в 1918 г.",
    "options": [
      "Феврале",
      "Марте",
      "Июле",
      "Сентябре"
    ],
    "correct": 1
  },
  {
    "q": "Коллективизация, проводившаяся в СССР в 1930-е годы, предусматривала:",
    "options": [
      "Ликвидацию кулачества как класса",
      "Возрождение традиций патриархальной общины",
      "Создание передовых фермерских хозяйств",
      "Обеспечение села дополнительной рабочей силой"
    ],
    "correct": 0
  },
  {
    "q": "Проведение индустриализации в СССР характеризует преимущественное развитие:",
    "options": [
      "Легкой и пищевой промышленности",
      "Тяжелой промышленности",
      "Сельского хозяйства",
      "Внешней торговли"
    ],
    "correct": 1
  },
  {
    "q": "Советско-германский договор «О дружбе и границах» был подписан:",
    "options": [
      "30 сентября 1938 г.",
      "23 августа 1939 г.",
      "28 сентября 1939 г.",
      "25 августа 1939 г."
    ],
    "correct": 2
  },
  {
    "q": "Событие, относящееся к 1941 г.:",
    "options": [
      "Сталинградская битва",
      "Битва под Москвой",
      "Сражение на Курской дуге",
      "Окончательная ликвидация блокады Ленинграда"
    ],
    "correct": 1
  },
  {
    "q": "Событие, относящееся к 1943 г.:",
    "options": [
      "Сталинградская битва",
      "Битва под Москвой",
      "Сражение на Курской дуге",
      "Взятие Берлина"
    ],
    "correct": 2
  },
  {
    "q": "Событие, относящееся к 1944 г.:",
    "options": [
      "Сталинградская битва",
      "Битва под Москвой",
      "Сражение на Курской дуге",
      "Окончательная ликвидация блокады Ленинграда"
    ],
    "correct": 3
  },
  {
    "q": "Событие Великой Отечественной войны, относящееся к 1945 г.:",
    "options": [
      "Снятие блокады Ленинграда",
      "Освобождение Крыма",
      "Битва за Берлин",
      "Освобождение Минска"
    ],
    "correct": 2
  },
  {
    "q": "Битва Великой Отечественной войны, ознаменовавшая коренной перелом в ходе войны:",
    "options": [
      "Сталинградская битва",
      "битва под Москвой",
      "Курская битва",
      "оборона Севастополя"
    ],
    "correct": 0
  },
  {
    "q": "В результате Второй мировой войны:",
    "options": [
      "США стали единственной сверхдержавой",
      "Сформировалась двухполюсная политическая система мира",
      "Рухнула мировая система колониализма",
      "Сузилась сфера влияния СССР в мире"
    ],
    "correct": 1
  },
  {
    "q": "«Холодная война» — это:",
    "options": [
      "мирное сосуществование государств с противоположным общественно-политическим строем",
      "противостояние стран капиталистического и социалистического лагерей на международной арене, балансирование на грани войны",
      "конкуренция стран различных религиозно-цивилизационных направлений в военной области"
    ],
    "correct": 1
  },
  {
    "q": "Название, которое использовалось для обозначения границы между «западным» капиталистическим и «восточным» социалистическим блоками:",
    "options": [
      "«Невидимый фронт»",
      "«Железный занавес»",
      "«Линия Керзона»",
      "«санитарный кордон»"
    ],
    "correct": 1
  },
  {
    "q": "Событие, относящееся к 1961 г.:",
    "options": [
      "Первый полет человека в космос",
      "ХХ съезд КПСС",
      "Запуск первого искусственного спутника Земли",
      "Карибский кризис"
    ],
    "correct": 0
  },
  {
    "q": "Решению жилищной проблемы в 1960-х гг. способствовало:",
    "options": [
      "Массовое перемещение населения в малозаселенные восточные районы страны",
      "Увеличение количества коммунальных квартир",
      "Массовое индустриальное производство стройматериалов",
      "Строительства жилья в сельской местности"
    ],
    "correct": 2
  },
  {
    "q": "Событие, относящееся к 1962 г.:",
    "options": [
      "Первый полет человека в космос",
      "ХХ съезд КПСС",
      "Запуск первого искусственного спутника Земли",
      "Карибский кризис"
    ],
    "correct": 3
  },
  {
    "q": "Экономическая реформа в СССР второй половины 1960-х гг. предполагала:",
    "options": [
      "Замену министерств совнархозами",
      "Ликвидацию Госплана и отмену директивного планирования",
      "Поощрение создания кооперативов",
      "Введение хозрасчета"
    ],
    "correct": 3
  },
  {
    "q": "Одной из основных задач экономической политики 1970-х — первой половины 1980-х гг. провозглашалась (ось):",
    "options": [
      "Поддержка предпринимательской деятельности",
      "Развитие индивидуальной трудовой деятельности",
      "Интенсификация промышленного производства",
      "Освоение целинных земель"
    ],
    "correct": 2
  },
  {
    "q": "Введение госприемки во второй половине 1980-х гг. повлекло за собой:",
    "options": [
      "Увеличение производительности",
      "Достижение мировых стандартов качества товаров",
      "Укрепление трудовой дисциплины",
      "Увеличение бюрократического аппарата"
    ],
    "correct": 3
  },
  {
    "q": "Событие внешней политики СССР 1980-х гг.:",
    "options": [
      "Вывод советских войск в Афганистан",
      "Создание Совета экономической взаимопомощи",
      "Ввод советских войск в Венгрию",
      "Военный конфликт с Китаем"
    ],
    "correct": 0
  },
  {
    "q": "Основная причина перехода в СССР к политике перестройки в середине 1980 гг.:",
    "options": [
      "Резкое обострение международной обстановки",
      "Необходимость освоения территорий Сибири и Дальнего Востока",
      "Затяжной экономический и политический кризис в стране",
      "Массовые демонстрации населения"
    ],
    "correct": 2
  },
  {
    "q": "К последствиям политики гласности в СССР в 1985–1991 гг. относится:",
    "options": [
      "Начало реабилитации жертв сталинских репрессий",
      "Падение интереса к истории социалистического общества",
      "Отмена секретности государственных тайн",
      "Осознание сущности тоталитарной системы"
    ],
    "correct": 3
  },
  {
    "q": "12 июня в РФ является государственным праздником, так как в этот день произошло событие:",
    "options": [
      "Принятие новой Конституции",
      "Провозглашение государственного суверенитета РФ",
      "Отмена 6-й статьи Конституции СССР",
      "Первые выборы в Государственную Думу РФ"
    ],
    "correct": 1
  },
  {
    "q": "Российская Федерация по форме правления является:",
    "options": [
      "Парламентской республикой",
      "Содружеством республик, а не республикой",
      "Президентской республикой",
      "Парламентской республикой"
    ],
    "correct": 2
  },
  {
    "q": "Первым Президентом России стал:",
    "options": [
      "В. В. Путин",
      "Е. Т. Гайдар",
      "Н. И. Рыжков",
      "Б. Н. Ельцин"
    ],
    "correct": 3
  },
  {
    "q": "Начало практического осуществления мер по стабилизации экономики с начала 1992 г. было названо:",
    "options": [
      "«Большим скачком»",
      "«Торжеством либерализма»",
      "«Шоковой терапией»",
      "«Революцией роз»"
    ],
    "correct": 2
  },
  {
    "q": "Финансово-экономический кризис в августе 1998 г. был связан с:",
    "options": [
      "переходом на новую валюту – «евро»",
      "резким повышением мировых цен на нефть и газ",
      "началом военных действий на Балканах",
      "резким снижением мировых цен на нефть и газ"
    ],
    "correct": 1
  },
  {
    "q": "Дефолт – это:",
    "options": [
      "катастрофическое падение курса национальной валюты по отношению к иностранной",
      "прекращение платежей по обязательствам",
      "отказ государства от своих обязательств перед гражданами страны",
      "нежелание государства платить по своим обязательствам"
    ],
    "correct": 0
  },
  {
    "q": "Изменения в Конституция РФ были внесены:",
    "options": [
      "1989 г.",
      "1991 г.",
      "2020 г.",
      "1996 г."
    ],
    "correct": 2
  },
  {
    "q": "Президентом РФ В.В. Путиным для реализации ключевых направлений политики России был подписан пакет указов, получивших название «майских»:",
    "options": [
      "в 2000 г.",
      "2006",
      "2007",
      "2012"
    ],
    "correct": 3
  }
];

let activeQuestions = [];
let checkMode = 'instant'; // 'instant' | 'end'
let isSubmitted = false;
let onlyErrorsFilter = false;

const quizContainer = document.getElementById('quizContainer');
const shuffleQuestionsEl = document.getElementById('shuffleQuestions');
const shuffleOptionsEl = document.getElementById('shuffleOptions');
const modeInstantBtn = document.getElementById('modeInstant');
const modeEndBtn = document.getElementById('modeEnd');
const restartBtn = document.getElementById('restartBtn');
const finishBtn = document.getElementById('finishBtn');
const progressText = document.getElementById('progressText');
const liveScoreText = document.getElementById('liveScoreText');
const progressFill = document.getElementById('progressFill');
const resultSection = document.getElementById('resultSection');
const gradeCircle = document.getElementById('gradeCircle');
const gradeTitle = document.getElementById('gradeTitle');
const resultStats = document.getElementById('resultStats');
const reviewErrorsBtn = document.getElementById('reviewErrorsBtn');
const retryFromResultBtn = document.getElementById('retryFromResultBtn');

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuizData() {
  const shouldShuffleQ = shuffleQuestionsEl.checked;
  const shouldShuffleO = shuffleOptionsEl.checked;

  let prepared = RAW_QUESTIONS.map((item, idx) => {
    let mappedOptions = item.options.map((text, optIdx) => ({
      text,
      isCorrect: optIdx === item.correct
    }));

    if (shouldShuffleO) {
      mappedOptions = shuffleArray(mappedOptions);
    }

    return {
      id: idx + 1,
      q: item.q,
      options: mappedOptions,
      selectedIndex: null
    };
  });

  if (shouldShuffleQ) {
    prepared = shuffleArray(prepared);
  }

  activeQuestions = prepared;
  isSubmitted = false;
  onlyErrorsFilter = false;
  resultSection.classList.add('hidden');
  reviewErrorsBtn.textContent = 'Показать только ошибки';
  renderQuiz();
  updateProgress();
}

function renderQuiz() {
  quizContainer.innerHTML = '';
  const letters = ['А', 'Б', 'В', 'Г', 'Д'];

  activeQuestions.forEach((item, qIndex) => {
    const isAnswered = item.selectedIndex !== null;
    const isCorrectSelected = isAnswered && item.options[item.selectedIndex].isCorrect;
    const showFeedback = (checkMode === 'instant' && isAnswered) || isSubmitted;

    if (onlyErrorsFilter && isSubmitted && isCorrectSelected) {
      return;
    }

    const card = document.createElement('article');
    card.className = 'question-card';
    if (showFeedback && isAnswered) {
      card.classList.add(isCorrectSelected ? 'answered-correct' : 'answered-wrong');
    }

    const header = document.createElement('div');
    header.className = 'question-header';
    header.innerHTML = `<span class="q-num">${qIndex + 1}</span><div class="q-text">${item.q}</div>`;
    card.appendChild(header);

    const optionsList = document.createElement('div');
    optionsList.className = 'options-list';

    item.options.forEach((opt, optIndex) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';

      if (showFeedback) {
        if (opt.isCorrect) {
          btn.classList.add('correct');
        } else if (item.selectedIndex === optIndex) {
          btn.classList.add('wrong');
        }
        btn.disabled = true;
      } else if (item.selectedIndex === optIndex) {
        btn.classList.add('selected');
      }

      btn.innerHTML = `<span class="option-letter">${letters[optIndex] || (optIndex + 1)}.</span><span>${opt.text}</span>`;
      btn.addEventListener('click', () => handleSelectOption(qIndex, optIndex));
      optionsList.appendChild(btn);
    });

    card.appendChild(optionsList);
    quizContainer.appendChild(card);
  });
}

function handleSelectOption(qIndex, optIndex) {
  const item = activeQuestions[qIndex];
  if (isSubmitted) return;
  if (checkMode === 'instant' && item.selectedIndex !== null) return;

  item.selectedIndex = optIndex;
  renderQuiz();
  updateProgress();
}

function updateProgress() {
  const total = activeQuestions.length;
  const answeredCount = activeQuestions.filter(q => q.selectedIndex !== null).length;
  const correctCount = activeQuestions.filter(
    q => q.selectedIndex !== null && q.options[q.selectedIndex].isCorrect
  ).length;

  progressText.textContent = `Отвечено: ${answeredCount} из ${total}`;
  const pct = total > 0 ? Math.round((answeredCount / total) * 100) : 0;
  progressFill.style.width = `${pct}%`;

  if (checkMode === 'instant' || isSubmitted) {
    liveScoreText.textContent = `Верно: ${correctCount}`;
  } else {
    liveScoreText.textContent = 'Проверка в конце';
  }
}

function calculateGrade(score) {
  if (score >= 44) return { grade: '5', title: 'Отлично! Зачет сдан', cls: 'grade-5' };
  if (score >= 38) return { grade: '4', title: 'Хорошо! Зачет сдан', cls: 'grade-4' };
  if (score >= 30) return { grade: '3', title: 'Удовлетворительно! Зачет сдан', cls: 'grade-3' };
  return { grade: '2', title: 'Неудовлетворительно (меньше 30 баллов)', cls: 'grade-2' };
}

function finishQuiz() {
  const unanswered = activeQuestions.filter(q => q.selectedIndex === null).length;
  if (unanswered > 0 && !isSubmitted) {
    const proceed = confirm(`Вы ответили не на все вопросы (осталось: ${unanswered}). Все равно завершить тест?`);
    if (!proceed) return;
  }

  isSubmitted = true;
  renderQuiz();
  updateProgress();

  const total = activeQuestions.length;
  const score = activeQuestions.filter(
    q => q.selectedIndex !== null && q.options[q.selectedIndex].isCorrect
  ).length;
  const percent = Math.round((score / total) * 100);
  const res = calculateGrade(score);

  gradeCircle.textContent = res.grade;
  gradeCircle.className = `grade-circle ${res.cls}`;
  gradeTitle.textContent = res.title;
  resultStats.textContent = `Правильных ответов: ${score} из ${total} (${percent}%)`;

  resultSection.classList.remove('hidden');
  resultSection.scrollIntoView({ behavior: 'smooth' });
}

modeInstantBtn.addEventListener('click', () => {
  if (checkMode === 'instant') return;
  checkMode = 'instant';
  modeInstantBtn.classList.add('active');
  modeEndBtn.classList.remove('active');
  renderQuiz();
  updateProgress();
});

modeEndBtn.addEventListener('click', () => {
  if (checkMode === 'end') return;
  checkMode = 'end';
  modeEndBtn.classList.add('active');
  modeInstantBtn.classList.remove('active');
  renderQuiz();
  updateProgress();
});

restartBtn.addEventListener('click', buildQuizData);
retryFromResultBtn.addEventListener('click', () => {
  buildQuizData();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

finishBtn.addEventListener('click', finishQuiz);

reviewErrorsBtn.addEventListener('click', () => {
  onlyErrorsFilter = !onlyErrorsFilter;
  reviewErrorsBtn.textContent = onlyErrorsFilter ? 'Показать все вопросы' : 'Показать только ошибки';
  renderQuiz();
  quizContainer.scrollIntoView({ behavior: 'smooth' });
});

buildQuizData();
