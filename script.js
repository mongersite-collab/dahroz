/* =====================================================
   UTILITIES
   ===================================================== */
const FA_DIGITS = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
function fa(n){ return String(n).replace(/[0-9]/g, d => FA_DIGITS[d]); }
function pad2(n){ return n < 10 ? '0'+n : ''+n; }

function timeToMinutes(t){
  const [h,m] = t.split(':').map(Number);
  return h*60+m;
}

/* =====================================================
   SUBJECTS
   ===================================================== */
const SUBJECTS = {
  math:     { name:'ریاضی',              varName:'--subj-math' },
  science:  { name:'علوم',                varName:'--subj-science' },
  persian:  { name:'فارسی',               varName:'--subj-persian' },
  english:  { name:'انگلیسی',             varName:'--subj-english' },
  arabic:   { name:'عربی',                varName:'--subj-arabic' },
  social:   { name:'مطالعات اجتماعی',      varName:'--subj-social' },
  religion: { name:'دینی',                varName:'--subj-religion' },
  quran:    { name:'قرآن',                varName:'--subj-quran' },
  exam:     { name:'امتحان آزمایشی',       varName:'--subj-exam' },
  mixed:    { name:'مرور ترکیبی',          varName:'--subj-social' },
  break:    { name:'استراحت',             varName:'--subj-break' },
};
function subjColor(key){
  return getComputedStyle(document.documentElement).getPropertyValue(SUBJECTS[key]?.varName || '--subj-break').trim();
}

/* =====================================================
   STUDY PLAN DATA (10 days, 06:00–20:00, 3h breaks/day)
   ===================================================== */
const STUDY_SLOTS = ['06:00-08:00','08:30-10:30','11:00-13:00','14:00-16:00','16:30-18:30','19:00-20:00'];
const BREAKS = [
  { time:'08:00-08:30', title:'صبحانه و استراحت' },
  { time:'10:30-11:00', title:'پیاده‌روی و استراحت کوتاه' },
  { time:'13:00-14:00', title:'ناهار و نماز ظهر' },
  { time:'16:00-16:30', title:'استراحت و آرام‌سازی ذهن' },
  { time:'18:30-19:00', title:'نماز مغرب و استراحت' },
];

function buildDay(dayNum, title, six, examLabel){
  const sessions = [];
  six.forEach((s, i) => {
    sessions.push({ time: STUDY_SLOTS[i], subject:s.subject, title:s.title, type:s.type || 'study' });
    if (i < 5) sessions.push({ time: BREAKS[i].time, subject:'break', title: BREAKS[i].title, type:'break' });
  });
  return { day:dayNum, title, isExam: !!examLabel, examLabel: examLabel || null, sessions };
}

const PLAN = [
  buildDay(1, 'مرور پایه و شناخت نقاط ضعف', [
    { subject:'math', title:'ریاضی — مرور کلی و حل تست' },
    { subject:'science', title:'علوم — مرور فصل‌های اصلی' },
    { subject:'persian', title:'فارسی — مرور قواعد و متن‌ها' },
    { subject:'english', title:'انگلیسی — مرور لغات و گرامر' },
    { subject:'arabic', title:'عربی — مرور افعال و ترجمه' },
    { subject:'quran', title:'قرآن — مرور تجوید و حفظ' },
  ]),
  buildDay(2, 'تثبیت دروس عمومی', [
    { subject:'social', title:'مطالعات اجتماعی — تاریخ و جغرافیا' },
    { subject:'religion', title:'دینی — مرور مفاهیم' },
    { subject:'math', title:'ریاضی — حل مسئله' },
    { subject:'science', title:'علوم — آزمایش‌ها و مفاهیم' },
    { subject:'persian', title:'فارسی — انشا و املا' },
    { subject:'arabic', title:'عربی — مرور سریع' },
  ]),
  buildDay(3, 'تمرکز فشرده ریاضی و علوم', [
    { subject:'math', title:'ریاضی — جبر و معادلات' },
    { subject:'math', title:'ریاضی — هندسه' },
    { subject:'science', title:'علوم — فیزیک و شیمی' },
    { subject:'science', title:'علوم — زیست‌شناسی' },
    { subject:'math', title:'ریاضی — حل نمونه سوال' },
    { subject:'science', title:'علوم — جمع‌بندی' },
  ]),
  buildDay(4, 'امتحان آزمایشی ۱ — ریاضی و علوم', [
    { subject:'math', title:'ریاضی — فرمول‌ها و نکات کلیدی' },
    { subject:'science', title:'مرور نهایی ریاضی و علوم پیش از امتحان', type:'review' },
    { subject:'exam', title:'امتحان آزمایشی ۱ — ریاضی و علوم', type:'exam' },
    { subject:'science', title:'بررسی و رفع اشکال امتحان اول', type:'review' },
    { subject:'persian', title:'فارسی — آماده‌سازی مرحله بعد' },
    { subject:'english', title:'انگلیسی — مرور سبک' },
  ], 'ریاضی و علوم'),
  buildDay(5, 'تمرکز فشرده فارسی و انگلیسی', [
    { subject:'persian', title:'فارسی — شعر و ادبیات' },
    { subject:'persian', title:'فارسی — دستور زبان' },
    { subject:'english', title:'انگلیسی — Reading & Grammar' },
    { subject:'english', title:'انگلیسی — Vocabulary & Writing' },
    { subject:'persian', title:'فارسی — حل نمونه سوال' },
    { subject:'english', title:'انگلیسی — تمرین شنیداری' },
  ]),
  buildDay(6, 'تمرکز فشرده عربی و مطالعات اجتماعی', [
    { subject:'arabic', title:'عربی — قواعد و ترجمه' },
    { subject:'arabic', title:'عربی — متن‌خوانی' },
    { subject:'social', title:'مطالعات اجتماعی — تاریخ' },
    { subject:'social', title:'مطالعات اجتماعی — جغرافیا و مدنی' },
    { subject:'arabic', title:'عربی — حل تمرین' },
    { subject:'social', title:'مطالعات اجتماعی — جمع‌بندی' },
  ]),
  buildDay(7, 'امتحان آزمایشی ۲ — فارسی، انگلیسی و عربی', [
    { subject:'persian', title:'فارسی — مرور نکات کلیدی' },
    { subject:'english', title:'مرور نهایی فارسی، انگلیسی و عربی پیش از امتحان', type:'review' },
    { subject:'exam', title:'امتحان آزمایشی ۲ — فارسی، انگلیسی و عربی', type:'exam' },
    { subject:'arabic', title:'بررسی و رفع اشکال امتحان دوم', type:'review' },
    { subject:'religion', title:'دینی — آماده‌سازی' },
    { subject:'quran', title:'قرآن — مرور' },
  ], 'فارسی، انگلیسی و عربی'),
  buildDay(8, 'تمرکز فشرده دینی، قرآن و مطالعات اجتماعی', [
    { subject:'religion', title:'دینی — مفاهیم و مبانی' },
    { subject:'quran', title:'قرآن — تجوید و مفاهیم' },
    { subject:'social', title:'مطالعات اجتماعی — مرور کامل' },
    { subject:'religion', title:'دینی — پرسش و پاسخ' },
    { subject:'quran', title:'قرآن — حفظ و روخوانی' },
    { subject:'social', title:'مطالعات اجتماعی — تست‌زنی' },
  ]),
  buildDay(9, 'مرور جامع و رفع اشکال', [
    { subject:'math', title:'ریاضی — رفع اشکال' },
    { subject:'science', title:'علوم — رفع اشکال' },
    { subject:'mixed', title:'فارسی و عربی — مرور ترکیبی' },
    { subject:'english', title:'انگلیسی — مرور ترکیبی' },
    { subject:'mixed', title:'دینی و قرآن — مرور ترکیبی' },
    { subject:'social', title:'مطالعات اجتماعی — جمع‌بندی نهایی' },
  ]),
  buildDay(10, 'امتحان آزمایشی ۳ و جمع‌بندی نهایی', [
    { subject:'social', title:'مطالعات اجتماعی — مرور نهایی' },
    { subject:'religion', title:'مرور نهایی دینی و قرآن پیش از امتحان', type:'review' },
    { subject:'exam', title:'امتحان آزمایشی ۳ — مطالعات اجتماعی، دینی و قرآن', type:'exam' },
    { subject:'social', title:'بررسی نهایی و جمع‌بندی کل دوره', type:'review' },
    { subject:'mixed', title:'مرور آزاد و تثبیت نقاط قوت' },
    { subject:'mixed', title:'استراحت ذهنی و آماده‌سازی روانی برای امتحانات مدرسه' },
  ], 'مطالعات اجتماعی، دینی و قرآن'),
];

const QUOTES = [
  'هر روزی که مرور می‌کنی، فردایت را آرام‌تر می‌کند.',
  'پیشرفت کوچک هم پیشرفت است؛ فقط ادامه بده.',
  'امتحان آزمایشی، فرصتی برای اشتباه کردن بی‌خطر است.',
  'تمرکز چند دقیقه‌ای، بهتر از نگرانی چند ساعته است.',
  'هر درسی که امروز مرور کنی، فردا سبک‌ترت می‌کند.',
  'آرام باش؛ مسیر ده‌روزه با قدم‌های کوچک طی می‌شود.',
  'استراحت بین مطالعه، بخشی از یادگیری است نه وقفه در آن.',
  'بهترین زمان برای مرور، همین ساعتی‌ست که در آنی.',
  'نمره عالی از تمرین منظم می‌آید، نه از شب امتحان.',
  'نفس بکش، برنامه را نگاه کن، و قدم بعدی را بردار.',
];

/* =====================================================
   STATE
   ===================================================== */
const STORAGE_KEY = 'studyAppState_v1';
function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return Object.assign(defaultState(), JSON.parse(raw));
  }catch(e){}
  return defaultState();
}
function defaultState(){
  return { theme:'light', todayDay:1, plannerDay:1, completed:{}, sessionsByDay:{} };
}
let state = loadState();
function saveState(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }

function isDone(day, idx){ return !!state.completed[day+'_'+idx]; }
function toggleDone(day, idx){
  const key = day+'_'+idx;
  state.completed[key] = !state.completed[key];
  saveState();
}

/* =====================================================
   THEME
   ===================================================== */
function applyTheme(){
  document.documentElement.setAttribute('data-theme', state.theme);
  document.getElementById('themeIconUse').setAttribute('href', state.theme === 'dark' ? '#icon-moon' : '#icon-sun');
}
document.getElementById('themeToggle').addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  saveState();
  applyTheme();
  renderAll();
});

/* =====================================================
   NAV / VIEW ROUTING
   ===================================================== */
const VIEW_META = {
  dashboard: { title:'نمای کلی', sub:'وضعیت امروز از مسیر ده‌روزه‌ات' },
  planner:   { title:'برنامه مطالعه', sub:'کل برنامه ده‌روزه، روز به روز' },
  timer:     { title:'تایمر تمرکز', sub:'روش پومودورو برای تمرکز بهتر' },
  analytics: { title:'تحلیل پیشرفت', sub:'نمودارها و آمار مسیر مطالعه' },
  calendar:  { title:'تقویم ده‌روزه', sub:'مرور سریع همه روزها و امتحان‌ها' },
};
function switchView(name){
  document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('is-active', b.dataset.view === name));
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('is-active', v.id === 'view-'+name));
  document.getElementById('viewTitle').textContent = VIEW_META[name].title;
  document.getElementById('viewSubtitle').textContent = VIEW_META[name].sub;
  closeSidebar();
}
document.querySelectorAll('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebarOverlay');
function openSidebar(){ sidebar.classList.add('is-open'); overlay.classList.add('is-open'); }
function closeSidebar(){ sidebar.classList.remove('is-open'); overlay.classList.remove('is-open'); }
document.getElementById('menuBtn').addEventListener('click', openSidebar);
overlay.addEventListener('click', closeSidebar);

/* =====================================================
   TODAY SELECT
   ===================================================== */
const todaySelect = document.getElementById('todaySelect');
PLAN.forEach(d => {
  const opt = document.createElement('option');
  opt.value = d.day;
  opt.textContent = fa(d.day);
  todaySelect.appendChild(opt);
});
todaySelect.value = state.todayDay;
todaySelect.addEventListener('change', () => {
  state.todayDay = Number(todaySelect.value);
  saveState();
  renderAll();
});

/* =====================================================
   RING HELPERS (dasharray computed from actual radius)
   ===================================================== */
function setRingProgress(circleEl, percent){
  const r = circleEl.r.baseVal.value;
  const c = 2 * Math.PI * r;
  circleEl.style.strokeDasharray = c;
  circleEl.style.strokeDashoffset = c - (Math.max(0, Math.min(100, percent)) / 100) * c;
}
function buildStarPoints(cx, cy, outerR, innerR, points){
  const pts = [];
  for (let i=0;i<points*2;i++){
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / points) * i - Math.PI/2;
    pts.push(`${cx + r*Math.cos(angle)},${cy + r*Math.sin(angle)}`);
  }
  return pts.join(' ');
}
document.getElementById('medallionStar').setAttribute('points', buildStarPoints(110,110,104,84,8));

/* =====================================================
   TIMELINE ITEM RENDERING
   ===================================================== */
function nowMinutes(){
  const d = new Date();
  return d.getHours()*60 + d.getMinutes();
}
function renderTimelineList(container, day, sessions, { withCurrent } = {}){
  container.innerHTML = '';
  const now = nowMinutes();
  sessions.forEach((s, idx) => {
    const [start, end] = s.time.split('-');
    const startM = timeToMinutes(start), endM = timeToMinutes(end);
    const li = document.createElement('li');
    li.className = 't-item';
    if (s.type === 'break') li.classList.add('is-break');
    if (s.type === 'exam') li.classList.add('is-exam');
    if (isDone(day, idx)) li.classList.add('is-done');
    if (withCurrent && now >= startM && now < endM) li.classList.add('is-current');

    const color = subjColor(s.subject);
    li.innerHTML = `
      <span class="t-time">${fa(start)}–${fa(end)}</span>
      <span class="t-bar" style="background:${color}"></span>
      <div class="t-body">
        <div class="t-title">${s.title}</div>
        <div class="t-tag">${s.type === 'exam' ? 'امتحان آزمایشی' : s.type === 'review' ? 'مرور' : s.type === 'break' ? 'استراحت' : SUBJECTS[s.subject]?.name || ''}</div>
      </div>
      <span class="t-check">✓</span>
    `;
    if (s.type !== 'break'){
      li.addEventListener('click', () => {
        toggleDone(day, idx);
        renderAll();
      });
    }
    container.appendChild(li);
  });
}

/* =====================================================
   DAY STATS HELPERS
   ===================================================== */
function taskIndices(sessions){
  const idxs = [];
  sessions.forEach((s, i) => { if (s.type !== 'break') idxs.push(i); });
  return idxs;
}
function dayCompletion(day){
  const d = PLAN[day-1];
  const idxs = taskIndices(d.sessions);
  if (!idxs.length) return 0;
  const done = idxs.filter(i => isDone(day, i)).length;
  return Math.round((done/idxs.length)*100);
}
function durationMinutes(session){
  const [s,e] = session.time.split('-');
  return timeToMinutes(e) - timeToMinutes(s);
}

/* =====================================================
   DASHBOARD
   ===================================================== */
function renderDashboard(){
  const day = state.todayDay;
  const plan = PLAN[day-1];

  document.getElementById('heroDayLabel').textContent = `روز ${fa(day)} از ۱۰`;
  document.getElementById('heroDayTitle').textContent = plan.title;
  document.getElementById('dailyQuote').textContent = `« ${QUOTES[(day-1) % QUOTES.length]} »`;

  const pct = dayCompletion(day);
  document.getElementById('dashboardPercent').textContent = fa(pct) + '٪';
  setRingProgress(document.getElementById('dashboardRingProgress'), pct);

  // current / next task
  const now = nowMinutes();
  let current = null, next = null;
  plan.sessions.forEach((s, idx) => {
    const [start,end] = s.time.split('-');
    const sM = timeToMinutes(start), eM = timeToMinutes(end);
    if (now >= sM && now < eM) current = s;
    if (!next && now < sM) next = s;
  });
  document.getElementById('currentTaskText').textContent = current ? current.title : 'خارج از بازه مطالعه امروز';
  document.getElementById('nextTaskText').textContent = next ? `${next.title} (${fa(next.time.split('-')[0])})` : 'برنامه امروز به پایان رسیده — فردا ادامه بده';

  // stat cards
  let streak = 0;
  for (let d=1; d<=10; d++){
    if (dayCompletion(d) === 100) streak++; else break;
  }
  document.getElementById('statStreak').textContent = fa(streak);

  let totalTasks = 0, doneTasks = 0, totalMinutesDone = 0;
  PLAN.forEach(p => {
    taskIndices(p.sessions).forEach(i => {
      totalTasks++;
      if (isDone(p.day, i)){ doneTasks++; totalMinutesDone += durationMinutes(p.sessions[i]); }
    });
  });
  document.getElementById('statWeekly').textContent = fa(Math.round((doneTasks/totalTasks)*100)) + '٪';
  document.getElementById('statHours').textContent = fa(Math.round((totalMinutesDone/60)*10)/10);

  const examsDone = PLAN.filter(p => p.isExam).reduce((acc,p) => {
    const examIdx = p.sessions.findIndex(s => s.type === 'exam');
    return acc + (isDone(p.day, examIdx) ? 1 : 0);
  }, 0);
  document.getElementById('statExamsLeft').textContent = fa(3 - examsDone);

  document.getElementById('todayDateRange').textContent = '۰۶:۰۰ تا ۲۰:۰۰';
  renderTimelineList(document.getElementById('todayTimeline'), day, plan.sessions, { withCurrent:true });

  // sidebar exam countdown
  const nextExam = PLAN.find(p => p.isExam && dayCompletion(p.day) < 100 ) || PLAN.find(p=>p.isExam);
  if (nextExam){
    const diff = nextExam.day - day;
    let text;
    if (diff > 0) text = `${fa(diff)} روز تا امتحان آزمایشی (روز ${fa(nextExam.day)})`;
    else if (diff === 0) text = `امتحان آزمایشی امروز — ${nextExam.examLabel}`;
    else text = 'همه امتحان‌های آزمایشی برگزار شد';
    document.getElementById('sidebarExamText').textContent = text;
  }
}

/* =====================================================
   PLANNER
   ===================================================== */
function renderPlannerTabs(){
  const wrap = document.getElementById('plannerDayTabs');
  wrap.innerHTML = '';
  PLAN.forEach(p => {
    const btn = document.createElement('button');
    btn.className = 'day-tab' + (p.day === state.plannerDay ? ' is-active' : '') + (p.isExam ? ' is-exam' : '');
    btn.innerHTML = `روز ${fa(p.day)}<span>${p.isExam ? 'امتحان' : fa(dayCompletion(p.day))+'٪'}</span>`;
    btn.addEventListener('click', () => { state.plannerDay = p.day; saveState(); renderPlanner(); });
    wrap.appendChild(btn);
  });
}
function renderPlanner(){
  renderPlannerTabs();
  const plan = PLAN[state.plannerDay - 1];
  const pct = dayCompletion(plan.day);
  document.getElementById('plannerDayBar').style.width = pct + '%';
  document.getElementById('plannerDayPercent').textContent = fa(pct) + '٪';
  renderTimelineList(document.getElementById('plannerTimeline'), plan.day, plan.sessions, { withCurrent: plan.day === state.todayDay });

  const legend = document.getElementById('subjectLegend');
  if (!legend.dataset.built){
    legend.innerHTML = '';
    Object.entries(SUBJECTS).filter(([k]) => k !== 'break' && k !== 'mixed').forEach(([key, s]) => {
      const item = document.createElement('div');
      item.className = 'legend-item';
      item.innerHTML = `<span class="legend-swatch" style="background:${subjColor(key)}"></span>${s.name}`;
      legend.appendChild(item);
    });
    legend.dataset.built = '1';
  }
}

/* =====================================================
   TIMER (POMODORO)
   ===================================================== */
const TIMER_MODES = { focus:{ label:'جلسه تمرکز', minutes:25 }, short:{ label:'استراحت کوتاه', minutes:5 }, long:{ label:'استراحت بلند', minutes:15 } };
let timerMode = 'focus';
let timerRemaining = TIMER_MODES.focus.minutes * 60;
let timerTotal = timerRemaining;
let timerRunning = false;
let timerHandle = null;

const timerTimeEl = document.getElementById('timerTime');
const timerRingEl = document.getElementById('timerRingProgress');
const focusTimeEl = document.getElementById('focusTime');
const focusRingEl = document.getElementById('focusRingProgress');
const timerStartBtn = document.getElementById('timerStart');

function formatMMSS(totalSeconds){
  const m = Math.floor(totalSeconds/60), s = totalSeconds%60;
  return fa(pad2(m)) + ':' + fa(pad2(s));
}
function renderTimer(){
  const text = formatMMSS(timerRemaining);
  timerTimeEl.textContent = text;
  focusTimeEl.textContent = text;
  const pct = 100 - (timerRemaining/timerTotal)*100;
  setRingProgress(timerRingEl, pct);
  setRingProgress(focusRingEl, pct);
  document.getElementById('timerModeLabel').textContent = TIMER_MODES[timerMode].label;
  document.getElementById('focusCaption').textContent = TIMER_MODES[timerMode].label + ' در حال اجراست';
}
function setTimerMode(mode){
  timerMode = mode;
  timerRunning = false;
  clearInterval(timerHandle);
  timerStartBtn.textContent = 'شروع';
  timerRemaining = TIMER_MODES[mode].minutes * 60;
  timerTotal = timerRemaining;
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('is-active', b.dataset.mode === mode));
  renderTimer();
}
document.querySelectorAll('.mode-btn').forEach(b => b.addEventListener('click', () => setTimerMode(b.dataset.mode)));

function tick(){
  timerRemaining--;
  if (timerRemaining <= 0){
    clearInterval(timerHandle);
    timerRunning = false;
    timerStartBtn.textContent = 'شروع';
    if (timerMode === 'focus'){
      const key = 'sessions_' + state.todayDay;
      state.sessionsByDay[key] = (state.sessionsByDay[key] || 0) + 1;
      saveState();
      renderTimerSessionCount();
    }
    timerRemaining = 0;
  }
  renderTimer();
}
timerStartBtn.addEventListener('click', () => {
  if (timerRunning){
    timerRunning = false;
    clearInterval(timerHandle);
    timerStartBtn.textContent = 'ادامه';
  } else {
    timerRunning = true;
    timerStartBtn.textContent = 'توقف';
    timerHandle = setInterval(tick, 1000);
  }
});
document.getElementById('timerReset').addEventListener('click', () => setTimerMode(timerMode));

function renderTimerSessionCount(){
  const key = 'sessions_' + state.todayDay;
  document.getElementById('timerSessionCount').textContent = fa(state.sessionsByDay[key] || 0);
}

const focusOverlay = document.getElementById('focusOverlay');
document.getElementById('timerFocusMode').addEventListener('click', () => focusOverlay.classList.add('is-active'));
document.getElementById('focusExit').addEventListener('click', () => focusOverlay.classList.remove('is-active'));

/* =====================================================
   ANALYTICS
   ===================================================== */
function renderAnalytics(){
  // aggregate minutes per subject
  const totals = {};
  let totalMinutes = 0, doneMinutes = 0, totalTasks = 0, doneTasks = 0;
  const dayPct = [];

  PLAN.forEach(p => {
    let dTasks = 0, dDone = 0;
    p.sessions.forEach((s, idx) => {
      if (s.type === 'break') return;
      const mins = durationMinutes(s);
      const key = s.type === 'exam' ? 'exam' : s.subject;
      totals[key] = (totals[key] || 0) + mins;
      totalMinutes += mins;
      dTasks++; totalTasks++;
      if (isDone(p.day, idx)){ doneMinutes += mins; dDone++; doneTasks++; }
    });
    dayPct.push({ day:p.day, pct: dTasks ? Math.round((dDone/dTasks)*100) : 0 });
  });

  document.getElementById('anaTotalHours').textContent = fa(Math.round((totalMinutes/60)*10)/10);
  document.getElementById('anaCompletion').textContent = fa(Math.round((doneTasks/totalTasks)*100)) + '٪';
  const best = dayPct.reduce((a,b) => b.pct > a.pct ? b : a, dayPct[0]);
  document.getElementById('anaBestDay').textContent = best.pct > 0 ? `روز ${fa(best.day)}` : '—';

  drawBarChart(totals);
  drawLineChart(dayPct);
  drawHeatmap();
}

function drawBarChart(totals){
  const svg = document.getElementById('subjectBarChart');
  svg.innerHTML = '';
  const order = ['math','science','persian','english','arabic','social','religion','quran','exam'];
  const W = 640, H = 260, padL = 36, padB = 60, padT = 16;
  const chartW = W - padL - 20, chartH = H - padB - padT;
  const max = Math.max(1, ...order.map(k => totals[k] || 0));
  const barW = chartW / order.length * 0.6;
  const gap = chartW / order.length;

  order.forEach((key, i) => {
    const val = totals[key] || 0;
    const barH = (val/max) * chartH;
    const x = padL + i*gap + (gap-barW)/2;
    const y = padT + chartH - barH;
    const rect = document.createElementNS('http://www.w3.org/2000/svg','rect');
    rect.setAttribute('x', x); rect.setAttribute('y', y);
    rect.setAttribute('width', barW); rect.setAttribute('height', barH);
    rect.setAttribute('rx', 6);
    rect.setAttribute('fill', subjColor(key));
    svg.appendChild(rect);

    const label = document.createElementNS('http://www.w3.org/2000/svg','text');
    label.setAttribute('x', x + barW/2);
    label.setAttribute('y', H - padB + 20);
    label.setAttribute('text-anchor','middle');
    label.setAttribute('font-size','11');
    label.setAttribute('fill', 'var(--text-muted)');
    label.textContent = SUBJECTS[key].name;
    svg.appendChild(label);

    const valLabel = document.createElementNS('http://www.w3.org/2000/svg','text');
    valLabel.setAttribute('x', x + barW/2);
    valLabel.setAttribute('y', y - 6);
    valLabel.setAttribute('text-anchor','middle');
    valLabel.setAttribute('font-size','11');
    valLabel.setAttribute('font-family','JetBrains Mono, monospace');
    valLabel.setAttribute('fill', 'var(--text)');
    valLabel.textContent = fa(Math.round(val/60*10)/10);
    svg.appendChild(valLabel);
  });
}

function drawLineChart(dayPct){
  const svg = document.getElementById('progressLineChart');
  svg.innerHTML = '';
  const W = 640, H = 220, padL = 36, padB = 30, padT = 16, padR = 20;
  const chartW = W - padL - padR, chartH = H - padB - padT;
  const stepX = chartW / (dayPct.length - 1);

  // grid lines
  [0,25,50,75,100].forEach(g => {
    const y = padT + chartH - (g/100)*chartH;
    const line = document.createElementNS('http://www.w3.org/2000/svg','line');
    line.setAttribute('x1', padL); line.setAttribute('x2', W-padR);
    line.setAttribute('y1', y); line.setAttribute('y2', y);
    line.setAttribute('stroke', 'var(--border)');
    line.setAttribute('stroke-width', '1');
    svg.appendChild(line);
  });

  let points = dayPct.map((d,i) => {
    const x = padL + i*stepX;
    const y = padT + chartH - (d.pct/100)*chartH;
    return [x,y];
  });

  const path = document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d', points.map((p,i) => (i===0?'M':'L')+p[0]+','+p[1]).join(' '));
  path.setAttribute('fill','none');
  path.setAttribute('stroke','var(--primary)');
  path.setAttribute('stroke-width','2.5');
  path.setAttribute('stroke-linecap','round');
  path.setAttribute('stroke-linejoin','round');
  svg.appendChild(path);

  points.forEach((p,i) => {
    const c = document.createElementNS('http://www.w3.org/2000/svg','circle');
    c.setAttribute('cx', p[0]); c.setAttribute('cy', p[1]); c.setAttribute('r', PLAN[i].isExam ? 5.5 : 4);
    c.setAttribute('fill', PLAN[i].isExam ? subjColor('exam') : 'var(--primary)');
    svg.appendChild(c);

    const label = document.createElementNS('http://www.w3.org/2000/svg','text');
    label.setAttribute('x', p[0]); label.setAttribute('y', H-8);
    label.setAttribute('text-anchor','middle'); label.setAttribute('font-size','10');
    label.setAttribute('fill','var(--text-muted)');
    label.textContent = fa(i+1);
    svg.appendChild(label);
  });
}

function drawHeatmap(){
  const wrap = document.getElementById('heatmap');
  wrap.innerHTML = '';
  wrap.style.gridAutoFlow = 'column';
  wrap.style.gridTemplateRows = 'repeat(6, 1fr)';
  wrap.style.gridTemplateColumns = 'none';
  PLAN.forEach(p => {
    taskIndices(p.sessions).forEach(i => {
      const s = p.sessions[i];
      const cell = document.createElement('div');
      cell.className = 'heat-cell';
      cell.title = `روز ${p.day} — ${s.title}`;
      if (isDone(p.day, i)) cell.style.background = subjColor(s.type === 'exam' ? 'exam' : s.subject);
      if (s.type === 'exam') cell.style.boxShadow = 'inset 0 0 0 2px ' + subjColor('exam');
      wrap.appendChild(cell);
    });
  });
}

/* =====================================================
   CALENDAR
   ===================================================== */
function renderCalendar(){
  const grid = document.getElementById('calendarGrid');
  grid.innerHTML = '';
  PLAN.forEach(p => {
    const pct = dayCompletion(p.day);
    const card = document.createElement('div');
    card.className = 'cal-card' + (p.isExam ? ' is-exam' : '') + (p.day === state.todayDay ? ' is-today' : '');
    card.innerHTML = `
      <span class="cal-day">روز ${fa(p.day)}</span>
      <span class="cal-title">${p.title}</span>
      <div class="cal-progress"><span style="width:${pct}%"></span></div>
    `;
    card.addEventListener('click', () => {
      state.plannerDay = p.day;
      saveState();
      switchView('planner');
      renderPlanner();
    });
    grid.appendChild(card);
  });
}

/* =====================================================
   GLOBAL RENDER
   ===================================================== */
function renderAll(){
  renderDashboard();
  renderPlanner();
  renderAnalytics();
  renderCalendar();
  renderTimerSessionCount();
}

applyTheme();
setTimerMode('focus');
renderAll();

// keep dashboard "current task" fresh + timer ring accurate over time
setInterval(renderDashboard, 30000);
