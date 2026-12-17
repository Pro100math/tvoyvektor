const quizQuestions = [
  {
    q: "1. Какое занятие приносит тебе больше всего удовольствия?",
    options: [
      { text: "Решать логические задачи, писать код или разбираться в кибербезопасности", cat: "IT и цифра" },
      { text: "Помогать людям, изучать химию, биологию и медицину", cat: "Медицина" },
      { text: "Работать с техникой, электроникой, транспортом или строить здания", cat: "Инженерия" },
      { text: "Изучать иностранные языки, право, экономику или организовывать процессы", cat: "Экономика и право" }
    ]
  },
  {
    q: "2. Какой формат работы тебе ближе всего?",
    options: [
      { text: "Современный IT-офис, стартап или удаленная разработка", cat: "IT и цифра" },
      { text: "Клиника, диагностический центр, лаборатория или аптека", cat: "Медицина" },
      { text: "Работа с детьми, обучение, психология или творческая студия", cat: "Педагогика" },
      { text: "Природа, агротехнологии, ветеринария, туризм или энергетика", cat: "Агро и ветеринария" }
    ]
  },
  {
    q: "3. Какие школьные предметы даются тебе легче всего?",
    options: [
      { text: "Математика, информатика, физика", cat: "IT и цифра" },
      { text: "Химия, биология", cat: "Медицина" },
      { text: "Обществоведение, история Беларуси, иностранный язык", cat: "Право и безопасность" },
      { text: "Рисунок, черчение, литература, трудовое обучение", cat: "Дизайн и медиа" }
    ]
  },
  {
    q: "4. Что для тебя главное в будущей профессии?",
    options: [
      { text: "Высокий доход, технологии и быстрый карьерный рост", cat: "IT и цифра" },
      { text: "Реальная помощь людям и спасение жизней", cat: "Медицина" },
      { text: "Защита закона, порядок, служба или управление бизнесом", cat: "Право и безопасность" },
      { text: "Творчество, дизайн, медиа или гостеприимство", cat: "Сервис и туризм" }
    ]
  }
];

const trackerSteps = {
  9: [
    { id: "t9_1", period: "Январь – Март", title: "Выбор профиля и дня открытых дверей", desc: "Посети дни открытых дверей в выбранных колледжах/техникумах и оцени проходные баллы прошлых лет." },
    { id: "t9_2", period: "Апрель – Май", title: "Медицинская справка (форма 1 здр/у-10)", desc: "Пройди медкомиссию в поликлинике по месту жительства с обязательным указанием выбранной специальности." },
    { id: "t9_3", period: "Май – Июнь", title: "Подтяжка среднего балла свидетельства", desc: "Каждый десятый балл в свидетельстве за 9 класс решает судьбу бюджета в колледже." },
    { id: "t9_4", period: "Июнь", title: "Оформление целевого договора (при желании)", desc: "Обратись в организацию-заказчик кадров (больницу, завод, школу) для заключения договора на целевую подготовку." },
    { id: "t9_5", period: "20 июля – 3 августа", title: "Подача документов в приемную комиссию колледжа", desc: "Подай оригинал свидетельства об общем базовом образовании, медсправку, 6 фото (3×4) и заявление." },
    { id: "t9_6", period: "До 10 августа", title: "Зачисление и списки поступивших", desc: "Проверь приказы о зачислении на бюджет или заключи договор на платное обучение." }
  ],
  11: [
    { id: "t11_1", period: "Октябрь – Апрель", title: "Репетиционное тестирование (1, 2 и 3 этапы РТ)", desc: "Пройди все 3 этапа РТ в РИКЗ, чтобы привыкнуть к бланкам и отследить динамику баллов." },
    { id: "t11_2", period: "До 1 апреля", title: "Медкомиссия и заявление в силовые вузы (если актуально)", desc: "Для поступления в Академию МВД, ВА РБ, УГЗ МЧС или БГАА подай заявление и пройди профотбор заранее." },
    { id: "t11_3", period: "9 – 22 апреля", title: "Регистрация на ЦТ (Централизованное тестирование)", desc: "Зарегистрируйся на профильный предмет ЦТ в дополнение к двум обязательным ЦЭ." },
    { id: "t11_4", period: "Конец мая – Июнь", title: "Сдача двух ЦЭ и одного ЦТ + получение аттестата", desc: "Получи сертификаты ЦЭ и ЦТ, а также аттестат об общем среднем образовании." },
    { id: "t11_5", period: "Конец июня – Начало июля", title: "Подача документов на целевой набор", desc: "Отдельный этап для целевиков: подача документов и сдача одного внутреннего устного экзамена в вузе." },
    { id: "t11_6", period: "12 – 17 июля", title: "Основной этап подачи документов в вузы", desc: "Мониторь ход подачи заявлений на сайтах вузов каждые 3 часа в последний день приёма!" }
  ]
};

let currentGrade = 9;
let savedIds = JSON.parse(localStorage.getItem('profNavSaved') || '[]');
let completedSteps = JSON.parse(localStorage.getItem('profNavTracker') || '[]');
let quizStep = 0;
let quizScores = {};

function switchTab(tabId, btn) {
  const target = document.getElementById(tabId);
  if (!target) return;
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
  target.classList.add('active');
  if (btn) btn.classList.add('active');

  if (tabId === 'saved') renderSaved();
  if (tabId === 'quiz') renderQuiz();
  if (tabId === 'tracker') renderTracker();
  if (tabId === 'alphabet') renderAlphabet();
  if (tabId === 'guide2027') renderGuide2027();
}

function setGrade(grade) {
  currentGrade = grade;
  document.getElementById('btnClass9').classList.toggle('active', grade === 9);
  document.getElementById('btnClass11').classList.toggle('active', grade === 11);

  const is11 = grade === 11;
  document.getElementById('ce1Group').style.display = is11 ? 'block' : 'none';
  document.getElementById('ce2Group').style.display = is11 ? 'block' : 'none';

  const subjSelect = document.getElementById('filterSubject');
  if (subjSelect) {
    subjSelect.parentElement.style.display = is11 ? 'block' : 'none';
    if (!is11) subjSelect.value = 'all';
  }

  updateCalculator();
}

function updateCalculator() {
  const att = parseFloat(document.getElementById('rangeAttestat').value);
  document.getElementById('valAttestat').textContent = att.toFixed(1);

  if (currentGrade === 9) {
    document.getElementById('scoreModeText').textContent = "Средний балл аттестата:";
    document.getElementById('totalScoreDisplay').textContent = `${att.toFixed(1)} балла`;
  } else {
    const ce1 = parseInt(document.getElementById('rangeCe1').value);
    const ce2 = parseInt(document.getElementById('rangeCe2').value);
    document.getElementById('valCe1').textContent = ce1;
    document.getElementById('valCe2').textContent = ce2;

    const estimatedCt = Math.round((ce1 + ce2) / 2);
    const total = Math.round(att * 10 + ce1 + ce2 + estimatedCt);

    document.getElementById('scoreModeText').textContent = `Сумма баллов (Аттестат×10 + 2 ЦЭ + ЦТ ~${estimatedCt}):`;
    document.getElementById('totalScoreDisplay').textContent = `${total} из 400`;
  }

  renderCards();
}

function getUserScore() {
  const att = parseFloat(document.getElementById('rangeAttestat').value);
  if (currentGrade === 9) return att;
  const ce1 = parseInt(document.getElementById('rangeCe1').value);
  const ce2 = parseInt(document.getElementById('rangeCe2').value);
  return Math.round(att * 10 + ce1 + ce2 + (ce1 + ce2) / 2);
}

function getChanceStatus(item, userScore) {
  const isTarget = document.getElementById('chkTarget')?.checked;
  const isProfile = document.getElementById('chkProfile')?.checked;
  const isTechno = document.getElementById('chkTechno')?.checked;

  if (isTechno && (item.category === "IT и цифра" || item.category === "Инженерия")) {
    return { label: "🟣 Без экзаменов (Технопарк/Олимп.)", cls: "chance-high" };
  }
  if (isProfile && (item.category === "Педагогика" || item.category === "Инженерия" || item.category === "Агро и ветеринария")) {
    return { label: "🟣 По собеседованию (Проф. класс)", cls: "chance-high" };
  }
  if (isTarget) {
    return { label: "🔵 Целевой конкурс (1 внутр. экзамен)", cls: "chance-mid" };
  }

  if (userScore >= item.passBudget) {
    return { label: "🟢 Высокий шанс (Бюджет)", cls: "chance-high" };
  } else if (userScore >= item.passPaid) {
    return { label: "🟡 Погранично / Платное", cls: "chance-mid" };
  } else {
    return { label: "🔴 Нужно подтянуть баллы", cls: "chance-low" };
  }
}
function renderCards() {
  const container = document.getElementById('cardsContainer');
  const cat = document.getElementById('filterCategory').value;
  const city = document.getElementById('filterCity').value;
  const subj = document.getElementById('filterSubject') ? document.getElementById('filterSubject').value : 'all';
  const query = document.getElementById('searchInput').value.toLowerCase().trim();
  const userScore = getUserScore();

  const filtered = database.filter(item => {
    if (item.grade !== currentGrade) return false;
    if (cat !== 'all' && item.category !== cat) return false;
    if (city !== 'all' && item.city !== city) return false;
    if (subj !== 'all') {
      const ex = item.exams.toLowerCase();
      if (subj === "Математика + Физика" && !(ex.includes("математика") && ex.includes("физика"))) return false;
      if (subj === "Химия + Биология" && !(ex.includes("химия") && ex.includes("биология"))) return false;
      if (subj === "Математика + Иностранный" && !(ex.includes("математика") && ex.includes("иностран"))) return false;
      if (subj === "Обществоведение" && !ex.includes("обществоведение")) return false;
      if (subj === "История Беларуси" && !ex.includes("история беларуси")) return false;
      if (subj === "Химия + Математика" && !(ex.includes("химия") && ex.includes("математика"))) return false;
      if (subj === "Творческий" && !ex.includes("творческий")) return false;
    }

    if (query && !item.title.toLowerCase().includes(query) && !item.institution.toLowerCase().includes(query) && !item.desc.toLowerCase().includes(query)) return false;
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state"><h3>По выбранным фильтрам вариантов пока не найдено</h3><p>Попробуйте выбрать «Все 12 отраслей» или «Вся Беларусь».</p></div>`;
    return;
  }

  container.innerHTML = filtered.map(item => createCardHTML(item, userScore)).join('');
}

function quickCat(cat, btn) {
  document.getElementById('filterCategory').value = cat;
  document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderCards();
}

function createCardHTML(item, userScore) {
  const chance = getChanceStatus(item, userScore);
  const isSaved = savedIds.includes(item.id);
  const unit = item.grade === 9 ? "балла" : "баллов";
    const diff = item.grade === 11
    ? Math.max(1, Math.round(item.passBudget - userScore))
    : Math.max(0.1, (item.passBudget - userScore)).toFixed(1);

  let antiStressTip = '';
  if (chance.cls === 'chance-low') {
    antiStressTip = `<div class="lifehack-box" style="margin-top: 10px; font-size: 12.5px;">
      <strong>💡 Антистресс-совет:</strong> не хватает ~${diff} ${unit}? 
      ${item.grade === 11 
        ? 'Можно поступить сюда <strong>по целевому договору</strong> (один устный экзамен без ЦЭ/ЦТ) или выбрать родственную специальность в <strong>колледже (ССО)</strong> по аттестату!' 
        : 'Рассмотри <strong>целевое направление</strong> от предприятия или поступление на смежную специальность <strong>ПТО</strong> без конкурса!'}
    </div>`;
  }


  // Расчет процента заполнения шкалы вероятности
  let pct = 50;
  let barColor = "#f59e0b";
  if (chance.cls === "chance-high") {
    pct = Math.min(100, Math.round(82 + (userScore - item.passBudget) * (item.grade === 9 ? 15 : 0.8)));
    barColor = "#10b981";
  } else if (chance.cls === "chance-mid") {
    pct = 62;
    barColor = "#f59e0b";
  } else {
    pct = Math.max(18, Math.round((userScore / (item.passBudget || 1)) * 75));
    barColor = "#f43f5e";
  }

  return `
    <div class="card">
      <div>
        <div class="card-header">
          <span class="category-tag">${item.category} • г. ${item.city}</span>
          <span class="chance-badge ${chance.cls}">${chance.label}</span>
        </div>
        <h3>${item.title}</h3>
        <div class="institution">🏛️ ${item.institution}</div>
        <p class="card-desc">${item.desc}</p>
      </div>
      <div>
        <div class="chance-meter">
          <div class="chance-meter-top">
            <span style="color: #94a3b8;">Индекс поступления:</span>
            <span style="color: ${barColor};">${pct}%</span>
          </div>
          <div class="chance-track">
            <div class="chance-fill" style="width: ${pct}%; background: ${barColor};"></div>
          </div>
        </div>
        ${antiStressTip}
        <div class="meta-list">
          <div class="meta-item"><span>Проходной (бюджет):</span><span>от ${item.passBudget} ${unit}</span></div>
          <div class="meta-item"><span>Проходной (платное):</span><span>от ${item.passPaid} ${unit}</span></div>
          <div class="meta-item"><span>Доход на старте:</span><span>${item.salary}</span></div>
        </div>
        <div class="card-actions">
          <button class="btn btn-outline" onclick="openModal(${item.id})">Подробнее</button>
          <button class="btn ${isSaved ? 'btn-saved' : 'btn-primary'}" onclick="toggleSave(${item.id})">
            ${isSaved ? '✓ В маршруте' : '+ В маршрут'}
          </button>
        </div>
      </div>
    </div>
  `;
}
function openModal(id) {
  const item = database.find(x => x.id === id);
  if (!item) return;

  document.getElementById('modalBody').innerHTML = `
    <span class="category-tag">${item.category} • После ${item.grade} класса</span>
    <h2 style="margin: 10px 0 6px;">${item.title}</h2>
    <div class="institution" style="font-size: 15px;">🏛️ ${item.institution} (г. ${item.city})</div>
    <p style="margin: 12px 0; color: var(--text-muted);">${item.desc}</p>
    <div class="meta-list">
      <div class="meta-item"><span>Что сдавать:</span><span>${item.exams}</span></div>
      <div class="meta-item"><span>Срок обучения:</span><span>${item.duration}</span></div>
      <div class="meta-item"><span>Ориентир бюджет:</span><span>${item.passBudget}</span></div>
      <div class="meta-item"><span>Ориентир платное:</span><span>${item.passPaid}</span></div>
      <div class="meta-item"><span>Зарплата выпускника:</span><span>${item.salary}</span></div>
    </div>
    <div class="day-in-life-box"><strong>🕒 Один день из жизни специалиста:</strong><br>${item.dayInLife}</div>
    <div class="lifehack-box"><strong>💡 Лайфхак абитуриента:</strong> ${item.lifehack}</div>
  `;

  document.getElementById('detailModal').classList.add('open');
}

function closeModal() {
  document.getElementById('detailModal').classList.remove('open');
}

function toggleSave(id) {
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter(x => x !== id);
  } else {
    savedIds.push(id);
  }
  localStorage.setItem('profNavSaved', JSON.stringify(savedIds));
  updateSavedBadge();
  renderCards();
  if (document.getElementById('saved').classList.contains('active')) renderSaved();
}

function updateSavedBadge() {
  document.getElementById('savedCount').textContent = savedIds.length;
}

function renderSaved() {
  const container = document.getElementById('savedContainer');
  const items = database.filter(x => savedIds.includes(x.id));
  if (items.length === 0) {
    container.innerHTML = `<div class="empty-state"><h3>Ваш образовательный маршрут пока пуст</h3><p>Нажмите «+ В маршрут» на понравившихся профессиях в конструкторе.</p></div>`;
    return;
  }
  container.innerHTML = items.map(item => createCardHTML(item, item.grade === 9 ? 8.5 : 330)).join('');
}
async function renderQuiz() {
  const container = document.getElementById('quizContainer');
  if (quizStep >= quizQuestions.length) {
    let topCat = "IT и цифра";
    let maxVal = -1;
    for (const [cat, val] of Object.entries(quizScores)) {
      if (val > maxVal) { maxVal = val; topCat = cat; }
    }

    container.innerHTML = `
      <div style="text-align: center; padding: 20px 0;">
        <span class="category-tag" style="font-size: 13px;">🤖 Нейросеть анализирует твои ответы...</span>
        <h3 style="margin: 16px 0;">Подбираем персональный профиль и траекторию в Беларуси...</h3>
      </div>
    `;

    let aiAdvice = `На основе твоих ответов тебе отлично подходит сфера <strong>${topCat}</strong>. Рекомендуем рассмотреть профильные колледжи и вузы Беларуси в этом направлении.`;
         try {
      const prompt = `Ты — эксперт-профориентолог в Беларуси. Школьник прошел тест и набрал больше всего баллов в сфере "${topCat}" (детали: ${JSON.stringify(quizScores)}). Напиши короткий, вдохновляющий персональный разбор (3-4 предложения на русском языке): какие 3 конкретные профессии в Беларуси ему подойдут и на какие предметы ЦЭ/ЦТ или балл аттестата сделать упор.`;
      const res = await fetch("/.netlify/functions/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.reply && data.reply.length > 20) {
          aiAdvice = data.reply.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
        }
      }
    } catch (e) {}
    container.innerHTML = `
      <div style="text-align: center; padding: 10px 0;">
        <span class="category-tag" style="font-size: 14px;">✨ Персональный ИИ-разбор готов</span>
        <h2 style="margin: 14px 0 12px;">Твой главный вектор:<br><span style="color: var(--primary);">${topCat}</span></h2>
        <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 14px; padding: 16px; text-align: left; font-size: 14.5px; line-height: 1.6; margin-bottom: 20px; color: #0f172a;">
          ${aiAdvice}
        </div>
        <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
          <button class="btn btn-primary" style="max-width: 240px;" onclick="applyQuizFilter('${topCat}')">Посмотреть вузы и колледжи</button>
          <button class="btn btn-outline" style="max-width: 160px;" onclick="resetQuiz()">Пройти заново</button>
        </div>
      </div>
    `;
    return;
  }

  const qObj = quizQuestions[quizStep];
  const progress = ((quizStep + 1) / quizQuestions.length) * 100;
  container.innerHTML = `
    <div class="quiz-progress"><div class="quiz-progress-bar" style="width: ${progress}%;"></div></div>
    <h3 style="margin-bottom: 18px;">${qObj.q}</h3>
    <div>${qObj.options.map(opt => `<button class="quiz-option" onclick="answerQuiz('${opt.cat}')">${opt.text}</button>`).join('')}</div>
  `;
}

function answerQuiz(cat) {
  quizScores[cat] = (quizScores[cat] || 0) + 1;
  quizStep++;
  renderQuiz();
}

function resetQuiz() {
  quizStep = 0;
  quizScores = {};
  renderQuiz();
}

function applyQuizFilter(cat) {
  document.getElementById('filterCategory').value = cat;
  switchTab('catalog', document.querySelectorAll('.pill-btn')[0]);
  renderCards();
}
function renderTracker() {
  const container = document.getElementById('trackerContainer');
  const steps = trackerSteps[currentGrade] || trackerSteps[11];
  const doneCount = steps.filter(s => completedSteps.includes(s.id)).length;
  const percent = Math.round((doneCount / steps.length) * 100);

  let html = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:10px;">
      <span class="category-tag">План для выпускника ${currentGrade} класса</span>
      <strong style="color:var(--primary);">Выполнено: ${doneCount} из ${steps.length} (${percent}%)</strong>
    </div>
    <div class="quiz-progress" style="margin-bottom:20px;">
      <div class="quiz-progress-bar" style="width:${percent}%;"></div>
    </div>
    <div style="display:flex; flex-direction:column; gap:12px;">
  `;

  for (let i = 0; i < steps.length; i++) {
    const s = steps[i];
    const done = completedSteps.includes(s.id);
    html += `
      <label style="display:flex; gap:14px; padding:16px; border-radius:14px; border:1px solid ${done ? 'var(--green)' : 'var(--border)'}; background:${done ? 'var(--green-soft)' : 'var(--bg)'}; cursor:pointer;">
        <input type="checkbox" ${done ? 'checked' : ''} onchange="toggleTrackerStep('${s.id}')" style="width:20px; height:20px; margin-top:3px; accent-color:var(--green);">
        <div>
          <div style="font-size:12px; font-weight:800; color:var(--primary); text-transform:uppercase;">${s.period}</div>
          <div style="font-weight:800; font-size:15px; text-decoration:${done ? 'line-through' : 'none'}; margin:2px 0 4px;">${s.title}</div>
          <div style="font-size:13.5px; color:var(--text-muted);">${s.desc}</div>
        </div>
      </label>
    `;
  }

  html += `</div>`;
  container.innerHTML = html;
}

function toggleTrackerStep(id) {
  if (completedSteps.includes(id)) {
    completedSteps = completedSteps.filter(x => x !== id);
  } else {
    completedSteps.push(id);
  }
  localStorage.setItem('profNavTracker', JSON.stringify(completedSteps));
  renderTracker();
}

function sendQuickPrompt(text) {
  document.getElementById('chatInput').value = text;
  handleChatSend();
}

let aiChatHistory = [];
async function handleChatSend() {
  const input = document.getElementById('chatInput');
  const box = document.getElementById('chatMessages');
  const text = input.value.trim();
  if (!text) return;

  box.innerHTML += `
    <div style="align-self: flex-end; background: var(--primary); color: white; padding: 12px 16px; border-radius: 14px; max-width: 80%; font-size: 14px;">
      ${text}
    </div>
  `;
  input.value = '';

  const loadingId = 'aiLoad_' + Date.now();
  box.innerHTML += `
    <div id="${loadingId}" style="background: white; padding: 14px 16px; border-radius: 14px; border: 1px solid var(--border); max-width: 88%; font-size: 14px; color: #64748b;">
      🤖 <em>Нейросеть «ТвойВектор.BY» печатает ответ...</em>
    </div>
  `;
  box.scrollTop = box.scrollHeight;

  let reply = "";
  let rawReply = "";
  try {
    const res = await fetch("/.netlify/functions/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: text, history: aiChatHistory })
    });
    if (res.ok) {
      const data = await res.json();
      if (data.reply) {
        rawReply = data.reply;
        aiChatHistory.push({ role: "user", content: text });
        aiChatHistory.push({ role: "assistant", content: rawReply });
        reply = rawReply
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/\*(.*?)\*/g, '<em>$1</em>')
          .replace(/\n/g, '<br>');
      }
    }
  } catch (e) {}

  if (!reply) {
    reply = "Не удалось соединиться с нейросетью. Попробуй отправить вопрос ещё раз через 3 секунды.";
  }

  const loadEl = document.getElementById(loadingId);
  if (loadEl) {
    loadEl.style.color = "#0f172a";
    loadEl.innerHTML = `<strong>🤖 ИИ-Навигатор:</strong> ${reply}`;
  }
  box.scrollTop = box.scrollHeight;
}
updateSavedBadge();
setGrade(9);
(function initFloatingIcons() {
  const bg = document.getElementById('floatingBg');
  if (!bg) return;
  const icons = ['🚀', '💻', '🩺', '⚙️', '🎓', '⚖️', '🎨', '🌾', '⚡', '🏗️', '🧬', '📊'];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('div');
    el.className = 'float-item';
    el.textContent = icons[i % icons.length];
    el.style.left = Math.random() * 96 + '%';
    el.style.fontSize = (22 + Math.random() * 18) + 'px';
    el.style.animationDuration = (11 + Math.random() * 12) + 's';
    el.style.animationDelay = (-Math.random() * 15) + 's';
    bg.appendChild(el);
  }
})();


let selectedAlphaLetter = 'ALL';

function setAlphaLetter(letter) {
  selectedAlphaLetter = letter;
  renderAlphabet();
}

function renderAlphabet() {
  const lettersBar = document.getElementById('alphaLettersBar');
  const container = document.getElementById('alphabetContainer');
  if (!lettersBar || !container || typeof alphabetSpecialtiesRB === 'undefined') return;

  const letters = ['ALL', ...new Set(alphabetSpecialtiesRB.map(item => item.letter))];
  lettersBar.innerHTML = letters.map(l => `
    <button class="cat-chip ${selectedAlphaLetter === l ? 'active' : ''}" 
            style="padding: 6px 12px; font-size: 13px; border-radius: 10px;"
            onclick="setAlphaLetter('${l}')">
      ${l === 'ALL' ? 'Все (А–Я)' : l}
    </button>
  `).join('');

  const q = (document.getElementById('alphaSearchInput')?.value || '').toLowerCase().trim();

  const filtered = alphabetSpecialtiesRB.filter(item => {
    if (selectedAlphaLetter !== 'ALL' && item.letter !== selectedAlphaLetter) return false;
    if (q) {
      const hay = (item.title + ' ' + item.code + ' ' + item.about + ' ' + item.study + ' ' + item.work).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state"><h3>По вашему запросу специальность не найдена</h3><p>Попробуйте сбросить букву на «Все (А–Я)» или изменить поисковый запрос.</p></div>`;
    return;
  }

  container.innerHTML = filtered.map(item => `
    <div class="card">
      <div>
        <div class="card-header">
          <span class="category-tag">Буква «${item.letter}» • ${item.level}</span>
          <span class="chance-badge chance-high" style="font-size: 11px;">ОКРБ: ${item.code}</span>
        </div>
        <h3>${item.title}</h3>
        <p class="card-desc" style="margin-bottom: 12px;"><strong>Что это за специальность:</strong> ${item.about}</p>
        <div class="meta-list">
          <div class="meta-item" style="flex-direction: column; gap: 4px;">
            <span style="color: #4f46e5; font-weight: 800;">👨‍💻 Чем занимается специалист:</span>
            <span style="text-align: left; font-weight: 500;">${item.duties}</span>
          </div>
          <div class="meta-item" style="flex-direction: column; gap: 4px; border-top: 1px solid #e2e8f0; padding-top: 8px;">
            <span style="color: #4f46e5; font-weight: 800;">🏛️ Где отучиться в Беларуси:</span>
            <span style="text-align: left; font-weight: 500;">${item.study}</span>
          </div>
          <div class="meta-item" style="flex-direction: column; gap: 4px; border-top: 1px solid #e2e8f0; padding-top: 8px;">
            <span style="color: #059669; font-weight: 800;">💼 Где работать после обучения:</span>
            <span style="text-align: left; font-weight: 500;">${item.work}</span>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

function renderGuide2027() {
  const container = document.getElementById('guide2027Container');
  if (!container || typeof admissionGuideRB2027 === 'undefined') return;

  const t = admissionGuideRB2027.targetAdmission;
  const o = admissionGuideRB2027.olympiadsAndOpenDays;
  const l = admissionGuideRB2027.lowScoresStrategy;

  container.innerHTML = `
    <div class="info-card">
      <span class="compare-badge">Постановление Совмина РБ № 123 от 16.03.2026</span>
      <h3>${t.title}</h3>
      <p style="margin-bottom: 14px; font-size: 14.5px;"><strong>Что это такое:</strong> ${t.whatIsIt}</p>
      <div class="compare-grid" style="margin-bottom: 14px;">
        <div class="meta-list">
          <strong style="color: #4f46e5; font-size: 14px;">✅ Зачем брать целевое направление:</strong>
          <ul class="compare-list" style="margin-top: 6px;">
            ${t.whyNeeded.map(p => `<li>• ${p}</li>`).join('')}
          </ul>
        </div>
        <div class="meta-list">
          <strong style="color: #059669; font-size: 14px;">📍 Где его можно получить:</strong>
          <ul class="compare-list" style="margin-top: 6px;">
            ${t.whereToGet.map(p => `<li>• ${p}</li>`).join('')}
          </ul>
        </div>
      </div>
      <div class="lifehack-box"><strong>⚠️ Важное условие:</strong> ${t.obligations}</div>
    </div>

    <div class="info-card">
      <span class="compare-badge badge-purple">Приказ Минобразования № 396 и Постановление № 192</span>
      <h3>${o.title}</h3>
      <div class="compare-grid" style="margin-bottom: 18px;">
        <div class="meta-list">
          <strong style="color: #4f46e5; font-size: 14px;">🎓 Университетские (региональные) олимпиады (21 вуз РБ):</strong>
          <ul class="compare-list" style="margin-top: 6px;">
            ${o.univOlympiads.map(p => `<li>• ${p}</li>`).join('')}
          </ul>
        </div>
        <div class="meta-list">
          <strong style="color: #4f46e5; font-size: 14px;">🇧🇾 Республиканская олимпиада по учебным предметам:</strong>
          <ul class="compare-list" style="margin-top: 6px;">
            ${o.repOlympiads.map(p => `<li>• ${p}</li>`).join('')}
          </ul>
        </div>
      </div>
      <div class="meta-list">
        <strong style="color: #0f172a; font-size: 14.5px; margin-bottom: 6px;">📅 Официальные Дни открытых дверей в вузах (декабрь 2026 – весна 2027):</strong>
        ${o.openDays.map(d => `
          <div class="meta-item" style="border-bottom: 1px solid #e2e8f0; padding: 6px 0; flex-wrap: wrap;">
            <span><strong>${d.uni}</strong> — <a href="${d.url}" target="_blank" style="color: #4f46e5; text-decoration: underline;">сайт вуза ↗</a></span>
            <span style="color: #059669;">${d.date}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="info-card">
      <span class="compare-badge">Постановление Минобразования № 16 • ПТО, ССО и вузы</span>
      <h3>${l.title}</h3>
      <p style="margin-bottom: 16px; font-size: 14.5px;">${l.intro}</p>
      <div class="compare-grid">
        ${l.routes.map(r => `
          <div class="meta-list">
            <strong style="color: #4f46e5; font-size: 14px;">${r.name}</strong>
            <p style="font-size: 13.5px; color: #334155; margin-top: 4px;">${r.text}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
