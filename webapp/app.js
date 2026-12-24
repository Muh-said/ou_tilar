const telegramWebApp = window.Telegram?.WebApp;
if (telegramWebApp) {
  telegramWebApp.ready();
  telegramWebApp.expand();
  telegramWebApp.setHeaderColor?.("#eef4ed");
  telegramWebApp.setBackgroundColor?.("#eef4ed");
}

const I18N = {
  uz: {
    navAbout: "Kafedra haqida", navResearch: "Tadqiqot", navPrograms: "Yo‘nalishlar", navContact: "Murojaat",
    heroEyebrow: "ORIENTAL UNIVERSITETI · TILLAR-2", heroTitle: "Til o‘rganish orqali dunyo eshiklarini oching",
    heroCopy: "Zamonaviy metodlar, tajribali ustozlar va xalqaro standartlarga mos ta’lim dasturlari bilan kelajakka poydevor qo‘ying.",
    heroPrimary: "Yo‘nalishlarni ko‘rish", heroSecondary: "Bog‘lanish",
    statsTeachers: "Professor-o‘qituvchilar", statsPrograms: "Yo‘nalishlar", statsPublications: "Ilmiy nashrlar",
    aboutEyebrow: "KAFEDRA MUDIRI", aboutTitle: "Tillar-2 kafedrasi", aboutCopy: "Zamonaviy ta’lim, professional o‘qituvchilar va xalqaro tajriba bilan kelajakni birga quramiz.",
    leaderRole: "Oriental Universiteti Tillar-2 kafedrasi mudiri", leaderDegree: "Filologiya fanlari bo‘yicha falsafa doktori (PhD)",
    researchEyebrow: "TADQIQOT PORTALI", researchTitle: "Ilmiy izlanish uchun zamonaviy vositalar", researchCopy: "Tilshunoslik, tarjima va metodika bo‘yicha raqamli resurslarga tezkor kirish.",
    research1: "Tarjima laboratoriyasi", research2: "Terminologiya bazasi", research3: "Learning Platform", research4: "Til aspektlari", research5: "Lingvistika laboratoriyasi", research6: "AI Til o‘rgatuvchi",
    programsEyebrow: "TA’LIM YO‘NALISHLARI", programsTitle: "O‘zingizga mos yo‘nalishni tanlang",
    benefitsEyebrow: "NEGA AYNAN BIZ?", benefitsTitle: "Sifatli ta’lim — ishonchli kelajak",
    benefit1Title: "Zamonaviy ta’lim", benefit1Copy: "Eng so‘nggi o‘quv dasturlari va innovatsion yondashuvlar.", benefit2Title: "Xalqaro aloqalar", benefit2Copy: "Yetakchi universitetlar bilan hamkorlik va talaba almashinuvi.", benefit3Title: "Professional jamoa", benefit3Copy: "Tajribali professorlar va o‘qituvchilar jamoasi.", benefit4Title: "Sertifikatlangan dasturlar", benefit4Copy: "Xalqaro tan olingan diplomlar va sertifikatlar.",
    contactEyebrow: "KELAJAKINGIZNI BUGUN BOSHLANG", contactTitle: "Bizning jamoamiz bilan bog‘laning", contactCopy: "O‘zingizga mos ta’lim dasturini tanlashda yordam oling.",
    nameLabel: "Ismingiz", phoneLabel: "Telefon raqamingiz", courseLabel: "Yo‘nalish", formatLabel: "Format", submitLabel: "Murojaat yuborish",
    courseButton: "Murojaat qilish", success: "Murojaatingiz qabul qilindi. Tez orada bog‘lanamiz.", error: "Xatolik yuz berdi. Qayta urinib ko‘ring.",
    assistantTitle: "Tillar-2 AI Assistant", assistantHello: "Assalomu alaykum! Qanday yordam bera olaman?", assistantPrograms: "Yo‘nalishlar", assistantContact: "Aloqa", assistantSchedule: "Dars jadvali",
    assistantProgramsReply: "Yo‘nalishlar bo‘limida ingliz, rus, koreys, nemis va arab tillari dasturlarini ko‘rishingiz mumkin.", assistantContactReply: "Telefon: +998 99 022 52 22. Elektron pochta: dilshodjonnasirov821@gmail.com", assistantScheduleReply: "Dars jadvali uchun kafedra bilan bog‘laning yoki /start buyrug‘ini yuboring."
  },
  ru: {
    navAbout: "О кафедре", navResearch: "Исследования", navPrograms: "Направления", navContact: "Контакты",
    heroEyebrow: "ОРИЕНТАЛЬНЫЙ УНИВЕРСИТЕТ · КАФЕДРА ЯЗЫКОВ-2", heroTitle: "Откройте мир через изучение языков",
    heroCopy: "Современные методы, опытные преподаватели и международные стандарты для вашего будущего.", heroPrimary: "Смотреть направления", heroSecondary: "Связаться",
    statsTeachers: "Профессоров и преподавателей", statsPrograms: "Направлений", statsPublications: "Научных публикаций",
    aboutEyebrow: "ЗАВЕДУЮЩИЙ КАФЕДРОЙ", aboutTitle: "Кафедра языков-2", aboutCopy: "Современное образование, профессиональная команда и международный опыт.", leaderRole: "Заведующий кафедрой языков-2", leaderDegree: "Доктор философии (PhD) по филологии",
    researchEyebrow: "ИССЛЕДОВАТЕЛЬСКИЙ ПОРТАЛ", researchTitle: "Современные инструменты для науки", researchCopy: "Быстрый доступ к цифровым ресурсам по языкознанию, переводу и методике.",
    research1: "Лаборатория перевода", research2: "База терминологии", research3: "Learning Platform", research4: "Аспекты языка", research5: "Лингвистическая лаборатория", research6: "AI-преподаватель",
    programsEyebrow: "НАПРАВЛЕНИЯ", programsTitle: "Выберите подходящее направление", benefitsEyebrow: "ПОЧЕМУ МЫ?", benefitsTitle: "Качественное образование — надёжное будущее",
    benefit1Title: "Современное обучение", benefit1Copy: "Новые программы и инновационные подходы.", benefit2Title: "Международные связи", benefit2Copy: "Сотрудничество и академическая мобильность.", benefit3Title: "Профессиональная команда", benefit3Copy: "Опытные профессора и преподаватели.", benefit4Title: "Сертифицированные программы", benefit4Copy: "Международно признанные дипломы и сертификаты.",
    contactEyebrow: "НАЧНИТЕ СВОЁ БУДУЩЕЕ СЕГОДНЯ", contactTitle: "Свяжитесь с нашей командой", contactCopy: "Мы помогуем выбрать подходящую образовательную программу.", nameLabel: "Ваше имя", phoneLabel: "Номер телефона", courseLabel: "Направление", formatLabel: "Формат", submitLabel: "Отправить заявку", courseButton: "Оставить заявку", success: "Заявка принята. Мы скоро свяжемся с вами.", error: "Произошла ошибка. Попробуйте ещё раз.",
    assistantTitle: "AI-помощник", assistantHello: "Здравствуйте! Чем могу помочь?", assistantPrograms: "Направления", assistantContact: "Контакты", assistantSchedule: "Расписание", assistantProgramsReply: "В разделе направлений доступны программы английского, русского, корейского, немецкого и арабского языков.", assistantContactReply: "Телефон: +998 99 022 52 22. Email: dilshodjonnasirov821@gmail.com", assistantScheduleReply: "Для получения расписания свяжитесь с кафедрой или отправьте /start."
  },
  en: {
    navAbout: "About", navResearch: "Research", navPrograms: "Programs", navContact: "Contact",
    heroEyebrow: "ORIENTAL UNIVERSITY · LANGUAGES-2", heroTitle: "Open the world through language learning",
    heroCopy: "Modern methods, experienced teachers and internationally aligned programs for your future.", heroPrimary: "View programs", heroSecondary: "Get in touch",
    statsTeachers: "Faculty members", statsPrograms: "Programs", statsPublications: "Publications",
    aboutEyebrow: "DEPARTMENT HEAD", aboutTitle: "Languages-2 Department", aboutCopy: "Modern education, a professional team and international experience.", leaderRole: "Head of Languages-2 Department", leaderDegree: "Doctor of Philosophy (PhD) in Philology",
    researchEyebrow: "RESEARCH PORTAL", researchTitle: "Modern tools for academic research", researchCopy: "Fast access to digital resources for linguistics, translation and methodology.",
    research1: "Translation Laboratory", research2: "Terminology Database", research3: "Learning Platform", research4: "Language Aspects", research5: "Linguistics Laboratory", research6: "AI Language Tutor",
    programsEyebrow: "ACADEMIC PROGRAMS", programsTitle: "Choose your path", benefitsEyebrow: "WHY US?", benefitsTitle: "Quality education for a confident future",
    benefit1Title: "Modern education", benefit1Copy: "Current curricula and innovative approaches.", benefit2Title: "International links", benefit2Copy: "Global partnerships and student exchange.", benefit3Title: "Professional team", benefit3Copy: "Experienced professors and instructors.", benefit4Title: "Certified programs", benefit4Copy: "Internationally recognized diplomas and certificates.",
    contactEyebrow: "START YOUR FUTURE TODAY", contactTitle: "Connect with our team", contactCopy: "We help you choose the right educational program.", nameLabel: "Your name", phoneLabel: "Phone number", courseLabel: "Program", formatLabel: "Format", submitLabel: "Submit request", courseButton: "Apply", success: "Your request was received. We will contact you soon.", error: "Something went wrong. Please try again.",
    assistantTitle: "AI Assistant", assistantHello: "Hello! How can I help?", assistantPrograms: "Programs", assistantContact: "Contact", assistantSchedule: "Schedule", assistantProgramsReply: "The programs section includes English, Russian, Korean, German and Arabic courses.", assistantContactReply: "Phone: +998 99 022 52 22. Email: dilshodjonnasirov821@gmail.com", assistantScheduleReply: "For the schedule, contact the department or send /start."
  },
  zh: {
    navAbout: "关于学院", navResearch: "研究", navPrograms: "课程", navContact: "联系",
    heroEyebrow: "东方大学 · 语言学院2", heroTitle: "通过语言学习开启世界之门", heroCopy: "现代教学方法、经验丰富的教师和国际标准课程。", heroPrimary: "查看课程", heroSecondary: "联系我们",
    statsTeachers: "教授与教师", statsPrograms: "课程方向", statsPublications: "学术出版物", aboutEyebrow: "院长", aboutTitle: "语言学院2", aboutCopy: "现代教育、专业团队和国际经验。", leaderRole: "语言学院2院长", leaderDegree: "语言学哲学博士（PhD）",
    researchEyebrow: "研究门户", researchTitle: "现代学术研究工具", researchCopy: "快速访问语言学、翻译和教学法资源。", research1: "翻译实验室", research2: "术语库", research3: "学习平台", research4: "语言方面", research5: "语言学实验室", research6: "AI语言导师",
    programsEyebrow: "课程方向", programsTitle: "选择适合您的方向", benefitsEyebrow: "为什么选择我们", benefitsTitle: "优质教育，可靠未来", benefit1Title: "现代教育", benefit1Copy: "最新课程和创新方法。", benefit2Title: "国际联系", benefit2Copy: "全球合作与学生交流。", benefit3Title: "专业团队", benefit3Copy: "经验丰富的教授和教师。", benefit4Title: "认证课程", benefit4Copy: "国际认可的文凭与证书。",
    contactEyebrow: "今天开始未来", contactTitle: "与我们的团队联系", contactCopy: "我们帮助您选择合适的课程。", nameLabel: "姓名", phoneLabel: "电话号码", courseLabel: "课程", formatLabel: "形式", submitLabel: "提交申请", courseButton: "申请", success: "申请已收到，我们会尽快联系您。", error: "发生错误，请重试。", assistantTitle: "AI助手", assistantHello: "您好！需要什么帮助？", assistantPrograms: "课程", assistantContact: "联系", assistantSchedule: "课程表", assistantProgramsReply: "课程部分包含英语、俄语、韩语、德语和阿拉伯语。", assistantContactReply: "电话：+998 99 022 52 22。邮箱：dilshodjonnasirov821@gmail.com", assistantScheduleReply: "请联系学院获取课程表或发送 /start。"
  },
  ko: {
    navAbout: "학과 소개", navResearch: "연구", navPrograms: "전공", navContact: "문의",
    heroEyebrow: "오리엔탈 대학 · 언어학과-2", heroTitle: "언어 학습으로 세계의 문을 열다", heroCopy: "현대적 방법, 경험 많은 교수진, 국제 표준 교육 과정.", heroPrimary: "전공 보기", heroSecondary: "문의하기",
    statsTeachers: "교수진", statsPrograms: "전공", statsPublications: "학술 논문", aboutEyebrow: "학과장", aboutTitle: "언어학과-2", aboutCopy: "현대 교육, 전문 팀, 국제 경험을 함께합니다.", leaderRole: "언어학과-2 학과장", leaderDegree: "언어학 철학박사(PhD)", researchEyebrow: "연구 포털", researchTitle: "학술 연구를 위한 현대 도구", researchCopy: "언어학, 번역, 교육 방법론 자료에 빠르게 접근하세요.", research1: "번역 연구실", research2: "용어 데이터베이스", research3: "Learning Platform", research4: "언어 측면", research5: "언어학 연구실", research6: "AI 언어 튜터",
    programsEyebrow: "교육 과정", programsTitle: "맞춤 전공을 선택하세요", benefitsEyebrow: "왜 우리인가", benefitsTitle: "질 높은 교육과 믿음직한 미래", benefit1Title: "현대적 교육", benefit1Copy: "최신 커리큘럼과 혁신적 접근법.", benefit2Title: "국제 교류", benefit2Copy: "글로벌 협력과 학생 교류.", benefit3Title: "전문 팀", benefit3Copy: "경험 많은 교수진.", benefit4Title: "인증 과정", benefit4Copy: "국제적으로 인정받는 학위와 자격증.", contactEyebrow: "오늘 미래를 시작하세요", contactTitle: "우리 팀과 연결하세요", contactCopy: "맞춤 교육 과정 선택을 도와드립니다.", nameLabel: "이름", phoneLabel: "전화번호", courseLabel: "전공", formatLabel: "형식", submitLabel: "문의 보내기", courseButton: "지원", success: "문의가 접수되었습니다. 곧 연락드리겠습니다.", error: "오류가 발생했습니다. 다시 시도하세요.", assistantTitle: "AI 도우미", assistantHello: "안녕하세요! 무엇을 도와드릴까요?", assistantPrograms: "전공", assistantContact: "연락처", assistantSchedule: "시간표", assistantProgramsReply: "전공에서 영어, 러시아어, 한국어, 독일어, 아랍어 과정을 볼 수 있습니다.", assistantContactReply: "전화: +998 99 022 52 22. 이메일: dilshodjonnasirov821@gmail.com", assistantScheduleReply: "시간표는 학과에 문의하거나 /start를 보내주세요."
  },
  de: {
    navAbout: "Über uns", navResearch: "Forschung", navPrograms: "Programme", navContact: "Kontakt",
    heroEyebrow: "ORIENTAL UNIVERSITY · SPRACHEN-2", heroTitle: "Die Welt durch Sprachenlernen öffnen", heroCopy: "Moderne Methoden, erfahrene Lehrkräfte und international ausgerichtete Programme.", heroPrimary: "Programme ansehen", heroSecondary: "Kontakt",
    statsTeachers: "Lehrende", statsPrograms: "Programme", statsPublications: "Publikationen", aboutEyebrow: "ABTEILUNGSLEITER", aboutTitle: "Sprachen-2 Abteilung", aboutCopy: "Moderne Bildung, professionelles Team und internationale Erfahrung.", leaderRole: "Leiter der Sprachen-2 Abteilung", leaderDegree: "Doktor der Philosophie (PhD) in Philologie",
    researchEyebrow: "FORSCHUNGSPORTAL", researchTitle: "Moderne Werkzeuge für die Forschung", researchCopy: "Schneller Zugriff auf Ressourcen für Linguistik, Übersetzung und Methodik.", research1: "Übersetzungslabor", research2: "Terminologiedatenbank", research3: "Learning Platform", research4: "Sprachaspekte", research5: "Linguistiklabor", research6: "KI-Sprachtutor",
    programsEyebrow: "STUDIENGÄNGE", programsTitle: "Wählen Sie Ihren Weg", benefitsEyebrow: "WARUM WIR?", benefitsTitle: "Qualität Bildung für eine sichere Zukunft", benefit1Title: "Moderne Bildung", benefit1Copy: "Aktuelle Curricula und innovative Ansätze.", benefit2Title: "Internationale Kontakte", benefit2Copy: "Globale Partnerschaften und Austausch.", benefit3Title: "Professionelles Team", benefit3Copy: "Erfahrene Professoren und Lehrkräfte.", benefit4Title: "Zertifizierte Programme", benefit4Copy: "International anerkannte Abschlüsse.", contactEyebrow: "STARTEN SIE HEUTE", contactTitle: "Verbinden Sie sich mit unserem Team", contactCopy: "Wir helfen Ihnen, das richtige Programm zu wählen.", nameLabel: "Ihr Name", phoneLabel: "Telefonnummer", courseLabel: "Programm", formatLabel: "Format", submitLabel: "Anfrage senden", courseButton: "Bewerben", success: "Ihre Anfrage wurde angenommen. Wir melden uns bald.", error: "Ein Fehler ist aufgetreten. Bitte erneut versuchen.", assistantTitle: "KI-Assistent", assistantHello: "Hallo! Wie kann ich helfen?", assistantPrograms: "Programme", assistantContact: "Kontakt", assistantSchedule: "Stundenplan", assistantProgramsReply: "Die Programme umfassen Englisch, Russisch, Koreanisch, Deutsch und Arabisch.", assistantContactReply: "Telefon: +998 99 022 52 22. E-Mail: dilshodjonnasirov821@gmail.com", assistantScheduleReply: "Für den Stundenplan wenden Sie sich an die Abteilung oder senden Sie /start."
  }
};

const languageNames = { uz: "O‘zbekcha", ru: "Русский", en: "English", zh: "中文", ko: "한국어", de: "Deutsch" };
const languageCodes = { uz: "UZ", ru: "RU", en: "EN", zh: "ZH", ko: "KO", de: "DE" };
let currentLang = localStorage.getItem("ou-tillar-lang") || "uz";
let courses = [];

function applyI18n() {
  const dictionary = I18N[currentLang] || I18N.uz;
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = dictionary[element.dataset.i18n];
    if (value) element.textContent = value;
  });
  document.querySelector("#language-code").textContent = languageCodes[currentLang];
  document.querySelector("#language-name").textContent = languageNames[currentLang];
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === currentLang);
  });
  renderCourses();
}

function renderCourses() {
  const grid = document.querySelector("#courses-grid");
  const select = document.querySelector("#course_id");
  const dictionary = I18N[currentLang] || I18N.uz;
  grid.replaceChildren();
  select.replaceChildren();
  courses.forEach((course, index) => {
    const card = document.createElement("article");
    card.className = "course-card";
    const indexEl = document.createElement("span");
    indexEl.className = "course-index";
    indexEl.textContent = String(index + 1).padStart(2, "0");
    const title = document.createElement("h3");
    title.textContent = course.title;
    const description = document.createElement("p");
    description.textContent = course.description;
    const meta = document.createElement("div");
    meta.className = "course-meta";
    const price = document.createElement("strong");
    price.textContent = course.price;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = dictionary.courseButton;
    button.addEventListener("click", () => {
      select.value = course.id;
      document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
    });
    meta.append(price, button);
    card.append(indexEl, title, description, meta);
    grid.append(card);

    const option = document.createElement("option");
    option.value = course.id;
    option.textContent = `${course.title} · ${course.price}`;
    select.append(option);
  });
}

async function loadCourses() {
  try {
    const response = await fetch("/api/courses", { cache: "no-store" });
    if (!response.ok) throw new Error("Courses unavailable");
    courses = await response.json();
  } catch (error) {
    console.error(error);
  }
  renderCourses();
}

function setLanguage(language) {
  currentLang = I18N[language] ? language : "uz";
  localStorage.setItem("ou-tillar-lang", currentLang);
  document.querySelector("#language-menu").hidden = true;
  document.querySelector("#language-trigger").setAttribute("aria-expanded", "false");
  applyI18n();
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("ou-tillar-theme", theme);
  document.querySelector("#theme-toggle").textContent = theme === "dark" ? "☾" : "☼";
}

const languageTrigger = document.querySelector("#language-trigger");
languageTrigger.addEventListener("click", () => {
  const menu = document.querySelector("#language-menu");
  menu.hidden = !menu.hidden;
  languageTrigger.setAttribute("aria-expanded", String(!menu.hidden));
});
document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".language-picker")) {
    document.querySelector("#language-menu").hidden = true;
    languageTrigger.setAttribute("aria-expanded", "false");
  }
});

const menuButton = document.querySelector("#menu-button");
menuButton.addEventListener("click", () => {
  const navigation = document.querySelector("#mobile-nav");
  navigation.hidden = !navigation.hidden;
  menuButton.setAttribute("aria-expanded", String(!navigation.hidden));
});
document.querySelectorAll("#mobile-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector("#mobile-nav").hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#theme-toggle").addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

const form = document.querySelector("#enroll-form");
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const status = document.querySelector("#form-status");
  const dictionary = I18N[currentLang] || I18N.uz;
  status.className = "form-status";
  status.textContent = "";
  const payload = {
    full_name: form.elements.full_name.value.trim(),
    phone: form.elements.phone.value.trim(),
    course_id: form.elements.course_id.value,
    format: form.elements.format.value,
  };
  const headers = { "Content-Type": "application/json" };
  if (telegramWebApp?.initData) headers["X-Telegram-Init-Data"] = telegramWebApp.initData;
  try {
    const response = await fetch("/api/enroll", {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Request failed");
    status.textContent = dictionary.success;
    form.reset();
    try {
      telegramWebApp?.HapticFeedback?.notificationOccurred("success");
      telegramWebApp?.showAlert?.(dictionary.success);
    } catch {
      // Older Telegram clients may not support these optional methods.
    }
  } catch (error) {
    status.className = "form-status error";
    status.textContent = dictionary.error;
    try {
      telegramWebApp?.HapticFeedback?.notificationOccurred("error");
    } catch {
      // Older Telegram clients may not support haptic feedback.
    }
  }
});

const assistantButton = document.querySelector("#assistant-button");
const assistantPanel = document.querySelector("#assistant-panel");
assistantButton.addEventListener("click", () => {
  assistantPanel.hidden = !assistantPanel.hidden;
});
document.querySelector("#assistant-close").addEventListener("click", () => {
  assistantPanel.hidden = true;
});
document.querySelectorAll("[data-assistant]").forEach((button) => {
  button.addEventListener("click", () => {
    const dictionary = I18N[currentLang] || I18N.uz;
    const messages = document.querySelector("#assistant-messages");
    const userMessage = document.createElement("p");
    userMessage.className = "user";
    userMessage.textContent = button.textContent;
    const reply = document.createElement("p");
    const key = `assistant${button.dataset.assistant[0].toUpperCase()}${button.dataset.assistant.slice(1)}Reply`;
    reply.textContent = dictionary[key];
    messages.append(userMessage, reply);
    messages.scrollTop = messages.scrollHeight;
  });
});

setTheme(localStorage.getItem("ou-tillar-theme") || "light");
applyI18n();
loadCourses();
