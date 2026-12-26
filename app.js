// ============================================================================
// ১. স্টেট ম্যানেজমেন্ট ও লোকাল স্টোরেজ
// ============================================================================
const STORAGE_KEY = "ru_cse_2_1_mastery_v3_state";

let appState = {
  completedTopics: {},
  completedDays: {},
  completedLabs: {},
  completedQuestions: {},
  customQuestions: [],
  courseNotes: {},
  sgpaMarks: {
    CSE2121: 82, CSE2122: 85, CSE2111: 80, CSE2112: 84,
    CSE2131: 81, MATH2131: 78, STAT2111: 80, ACCO2111: 82, CSE2142: 88
  },
  selectedCourseCode: "CSE2121",
  showOnlyIncompleteDays: false,
  theme: "dark"
};

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      appState = Object.assign({}, appState, parsed);
      if (!Array.isArray(appState.customQuestions)) appState.customQuestions = [];
    }
  } catch (e) {
    console.warn("State load warning:", e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {
    console.warn("State save warning:", e);
  }
  updateGlobalProgressUI();
}

const engToBanDigits = { '0':'০', '1':'১', '2':'২', '3':'৩', '4':'৪', '5':'৫', '6':'৬', '7':'৭', '8':'৮', '9':'৯' };
function toBanNum(num) {
  return String(num).replace(/[0-9]/g, d => engToBanDigits[d] || d);
}

function showToast(msg) {
  const box = document.getElementById("toastBox");
  const text = document.getElementById("toastMessage");
  if (!box || !text) return;
  text.textContent = msg;
  box.classList.remove("hidden");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => box.classList.add("hidden"), 2600);
}

// ============================================================================
// ২. ডার্ক ও লাইট থিম হ্যান্ডলার (100% কাজ করার পূর্ণাঙ্গ সমাধান)
// ============================================================================
function applyTheme() {
  const root = document.documentElement;
  const label = document.getElementById("themeToggleText");
  const icon = document.getElementById("themeToggleIcon");
  
  if (appState.theme === "light") {
    root.setAttribute("data-theme", "light");
    root.classList.remove("dark");
    root.classList.add("light");
    if (label) label.textContent = "ডার্ক থিম";
    if (icon) icon.textContent = "🌙";
  } else {
    root.setAttribute("data-theme", "dark");
    root.classList.remove("light");
    root.classList.add("dark");
    if (label) label.textContent = "লাইট থিম";
    if (icon) icon.textContent = "☀️";
  }
}

function toggleTheme() {
  appState.theme = appState.theme === "dark" ? "light" : "dark";
  applyTheme();
  saveState();
  showToast(appState.theme === "light" ? "লাইট থিম চালু হয়েছে!" : "ডার্ক থিম চালু হয়েছে!");
}

function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast("সম্পূর্ণ কোড ক্লিপবোর্ডে কপি হয়েছে!");
  } catch (err) {
    showToast("কপি করা যায়নি, অনুগ্রহ করে সিলেক্ট করে কপি করুন।");
  }
  document.body.removeChild(ta);
}

function getAllQuestions() {
  return [...appState.customQuestions, ...questionBankData];
}

// ============================================================================
// ৩. সামগ্রিক অগ্রগতি ও ড্যাশবোর্ড রেন্ডারিং
// ============================================================================
function getCourseProgress(course) {
  let total = 0, done = 0;
  course.modules.forEach((m, mIdx) => {
    m.topics.forEach((_, tIdx) => {
      total++;
      if (appState.completedTopics[`${course.code}_${mIdx}_${tIdx}`]) done++;
    });
  });
  return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
}

function updateGlobalProgressUI() {
  let totalItems = 0, doneItems = 0;
  coursesData.forEach(c => {
    const p = getCourseProgress(c);
    totalItems += p.total;
    doneItems += p.done;
  });
  totalItems += dailyPlanData.length;
  dailyPlanData.forEach(d => { if (appState.completedDays[d.day]) doneItems++; });

  labExperimentsData.forEach(g => {
    g.experiments.forEach(e => {
      totalItems++;
      if (appState.completedLabs[e.id]) doneItems++;
    });
  });

  const pct = totalItems ? Math.round((doneItems / totalItems) * 100) : 0;
  const hText = document.getElementById("headerProgressText");
  const hBar = document.getElementById("headerProgressBar");
  if (hText) hText.textContent = `${toBanNum(pct)}% সম্পন্ন`;
  if (hBar) hBar.style.width = pct + "%";

  // Planner progress
  let daysDone = 0;
  dailyPlanData.forEach(d => { if (appState.completedDays[d.day]) daysDone++; });
  const dayPct = Math.round((daysDone / dailyPlanData.length) * 100);
  const pText = document.getElementById("plannerStatsText");
  const pBar = document.getElementById("plannerProgressBar");
  if (pText) pText.textContent = `${toBanNum(daysDone)} / ${toBanNum(dailyPlanData.length)} দিন সম্পন্ন (${toBanNum(dayPct)}%)`;
  if (pBar) pBar.style.width = dayPct + "%";

  // Qbank progress
  const allQs = getAllQuestions();
  let qDone = 0;
  allQs.forEach(q => { if (appState.completedQuestions[q.id]) qDone++; });
  const qPct = allQs.length ? Math.round((qDone / allQs.length) * 100) : 0;
  const qText = document.getElementById("qbankStatsText");
  const qBar = document.getElementById("qbankProgressBar");
  if (qText) qText.textContent = `${toBanNum(qDone)} / ${toBanNum(allQs.length)} প্রশ্ন সম্পন্ন (${toBanNum(qPct)}%)`;
  if (qBar) qBar.style.width = qPct + "%";
}

function renderDashboard() {
  const grid = document.getElementById("dashboardCourseGrid");
  if (!grid) return;
  grid.innerHTML = coursesData.map(c => {
    const prog = getCourseProgress(c);
    return `
      <div class="bg-slate-900 border border-slate-800 hover:border-indigo-500/40 rounded-2xl p-5 flex flex-col justify-between space-y-4 transition shadow-lg">
        <div class="space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">${c.banCode} (${c.code})</span>
            <span class="text-xs font-semibold text-slate-400">${c.credits}</span>
          </div>
          <h4 class="text-base font-bold text-white">${c.title}</h4>
          <p class="text-xs text-slate-300 leading-relaxed">${c.overview}</p>
        </div>
        <div class="space-y-3 pt-2 border-t border-slate-800">
          <div class="flex justify-between text-xs">
            <span class="text-slate-400">টপিক সম্পন্ন: ${toBanNum(prog.done)}/${toBanNum(prog.total)}</span>
            <span class="font-bold text-emerald-400">${toBanNum(prog.pct)}%</span>
          </div>
          <div class="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div class="h-full bg-indigo-500 transition-all" style="width:${prog.pct}%"></div>
          </div>
          <button data-open-course="${c.code}" class="open-course-btn w-full py-2.5 rounded-xl bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white text-xs font-bold transition">
            📖 ইন-পেজ নোট, সূত্র ও কোড দেখুন →
          </button>
        </div>
      </div>
    `;
  }).join("");
}

// ============================================================================
// ৪. বিষয়ভিত্তিক ইন-পেজ নোট ও টপিক চেকলিস্ট
// ============================================================================
function renderSubjectsTab() {
  const pillsBox = document.getElementById("subjectSelectorPills");
  const container = document.getElementById("selectedCourseContainer");
  const searchVal = (document.getElementById("topicSearchInput")?.value || "").trim().toLowerCase();

  if (pillsBox) {
    pillsBox.innerHTML = coursesData.map(c => {
      const active = c.code === appState.selectedCourseCode;
      return `
        <button data-select-course="${c.code}" class="select-course-pill whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
          active ? "bg-indigo-600 text-white border-indigo-400 shadow-lg" : "bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800"
        }">
          ${c.banCode}: ${c.title.split("(")[0]}
        </button>
      `;
    }).join("");
  }

  if (!container) return;

  const coursesToRender = searchVal
    ? coursesData
    : coursesData.filter(c => c.code === appState.selectedCourseCode);

  container.innerHTML = coursesToRender.map(course => {
    const prog = getCourseProgress(course);
    const modulesHtml = course.modules.map((m, mIdx) => {
      const matchesSearch = !searchVal ||
        m.title.toLowerCase().includes(searchVal) ||
        (m.inPageNoteHtml && m.inPageNoteHtml.toLowerCase().includes(searchVal)) ||
        m.topics.some(t => t.toLowerCase().includes(searchVal));
      if (!matchesSearch) return "";

      const topicsHtml = m.topics.map((t, tIdx) => {
        const key = `${course.code}_${mIdx}_${tIdx}`;
        const checked = !!appState.completedTopics[key];
        return `
          <label class="flex items-start gap-3 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-indigo-500/40 cursor-pointer transition">
            <input type="checkbox" data-topic-key="${key}" class="topic-checkbox mt-0.5" ${checked ? "checked" : ""}>
            <span class="topic-text text-xs sm:text-sm ${checked ? "line-through text-slate-500" : "text-slate-200"} leading-relaxed">${t}</span>
          </label>
        `;
      }).join("");

      const resourcesHtml = (m.resources || []).map(r => `
        <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 hover:border-indigo-400 text-xs font-semibold text-indigo-300 transition">
          <span>🔗 ${r.type}:</span>
          <span class="text-white underline">${r.name} ↗</span>
        </a>
      `).concat([
        `<a href="https://www.youtube.com/results?search_query=${encodeURIComponent(m.title + ' ' + course.title)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-slate-600 text-xs font-medium text-slate-400 hover:text-white transition" title="ইউটিউবে আরও ক্লাস খুঁজুন">
          <span>🔍 আরও ক্লাস ↗</span>
        </a>`
      ]).join("");

      return `
        <div class="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg">
          <div class="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-3">
            <div>
              <h4 class="text-base sm:text-lg font-bold text-indigo-300">${m.title}</h4>
              ${typeof modulePriorityData !== "undefined" && modulePriorityData[m.id] ? `<p class="text-xs font-bold mt-1 ${modulePriorityData[m.id].tier === 1 ? "text-rose-300" : modulePriorityData[m.id].tier === 2 ? "text-amber-300" : "text-slate-400"}">🎯 প্রশ্ন-প্যাটার্ন অগ্রাধিকার: টিয়ার-${toBanNum(modulePriorityData[m.id].tier)} — ${modulePriorityData[m.id].note}</p>` : ""}
              <p class="text-xs text-amber-300 font-medium mt-1">📖 পাঠ্যবই ও পৃষ্ঠা: ${m.bookRef}</p>
            </div>
            <div class="flex flex-wrap gap-2">
              ${m.pdfUrl ? `<a href="${m.pdfUrl}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold hover:bg-amber-500/30 transition">${m.pdfLabel || "📕 বইয়ের পৃষ্ঠা খুলুন ↗"}</a>` : ""}
              ${m.altPdfUrl ? `<a href="${m.altPdfUrl}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold hover:bg-emerald-500/30 transition">${m.altPdfLabel} ↗</a>` : ""}
            </div>
          </div>

          <div class="space-y-2">
            <div class="text-xs font-bold text-slate-400">✅ সিলেবাসের সুনির্দিষ্ট টপিকসমূহ (পড়া শেষ হলে টিক দিন):</div>
            <div class="grid grid-cols-1 gap-2">${topicsHtml}</div>
          </div>

          ${m.inPageNoteHtml ? `
            <div class="bg-slate-950 border border-indigo-500/30 rounded-xl p-4 space-y-2">
              ${m.inPageNoteHtml}
            </div>
          ` : ""}

          <div class="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5 space-y-2">
            <p class="text-xs text-emerald-300 leading-relaxed"><strong>🎯 কীভাবে মাস্টার করবেন:</strong> ${m.masterySteps || "নোটগুলো পড়ে খাতায় লিখুন ও অনুশীলন করুন।"}</p>
            <div class="flex flex-wrap gap-2 pt-1">${resourcesHtml}</div>
          </div>
        </div>
      `;
    }).join("");

    if (!modulesHtml) return "";

    return `
      <div class="space-y-4">
        <div class="bg-slate-900 border border-indigo-500/30 rounded-2xl p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="text-xs font-bold text-indigo-400">${course.banCode} (${course.code}) • ${course.credits} • ${course.marks}</span>
              <h3 class="text-xl font-bold text-white mt-0.5">${course.title}</h3>
            </div>
            <div id="courseBadge_${course.code}" class="text-xs font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-3 py-1.5 rounded-xl">
              সম্পন্ন: ${toBanNum(prog.done)} / ${toBanNum(prog.total)} টপিক (${toBanNum(prog.pct)}%)
            </div>
          </div>
          <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${course.overview}</p>
          <div class="text-xs text-slate-400">
            <strong>📚 অনুমোদিত রেফারেন্স বই:</strong> ${course.books.join(" | ")}
          </div>
        </div>
        <div class="space-y-4">${modulesHtml}</div>
      </div>
    `;
  }).join("");
}

// ============================================================================
// ৫. ৯০ দিনের ডেইলি প্ল্যানার (ক্লিকাবল ও নির্ভরযোগ্য চেকমার্ক)
// ============================================================================
function renderDailyPlanner() {
  const grid = document.getElementById("dailyPlannerGrid");
  const weekVal = document.getElementById("weekFilterSelect")?.value || "all";
  if (!grid) return;

  const filtered = dailyPlanData.filter(d => {
    if (weekVal !== "all" && String(d.week) !== String(weekVal)) return false;
    if (appState.showOnlyIncompleteDays && appState.completedDays[d.day]) return false;
    return true;
  });

  grid.innerHTML = filtered.map(d => {
    const done = !!appState.completedDays[d.day];
    return `
      <div id="dayCard_${d.day}" class="bg-slate-900 border ${done ? "border-emerald-500/40" : "border-slate-800"} rounded-2xl p-4 flex flex-col justify-between space-y-3 shadow-lg">
        <div class="space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              দিন ${toBanNum(d.day)} (সপ্তাহ ${toBanNum(d.week)})
            </span>
            <span class="text-xs font-semibold text-amber-300">${d.course}</span>
          </div>
          <h4 id="dayTitle_${d.day}" class="text-sm sm:text-base font-bold ${done ? "line-through text-slate-400" : "text-white"}">${d.title}</h4>
          <div class="text-xs text-emerald-300 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
            📖 <strong>পাঠ্যবই:</strong> ${d.book}
          </div>
          <p class="text-xs text-slate-300 leading-relaxed">${d.task}</p>
        </div>

        <div class="space-y-2 pt-2 border-t border-slate-800">
          <div class="flex flex-wrap items-center gap-1.5">
            <a href="${d.pdfUrl}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold hover:bg-amber-500/30 transition">
              📕 পিডিএফ পৃষ্ঠা ↗
            </a>
            ${d.videoUrl ? `<a href="${d.videoUrl}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-rose-500/15 text-rose-300 border border-rose-500/30 text-xs font-semibold hover:bg-rose-500/25 transition">▶️ ${d.videoName} ↗</a>` : ""}
            <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(d.title + ' ' + (d.course || ''))}" target="_blank" rel="noopener noreferrer" class="px-2 py-1 rounded-lg bg-slate-950 text-slate-400 hover:text-white border border-slate-800 text-xs font-medium hover:bg-slate-800 transition" title="ইউটিউবে আরও ক্লাস খুঁজুন">
              🔍 আরও ক্লাস ↗
            </a>
          </div>

          <label class="flex items-center justify-between p-2 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-500/40 cursor-pointer transition">
            <span id="dayStatusText_${d.day}" class="text-xs font-bold ${done ? "text-emerald-400" : "text-slate-400"}">
              ${done ? "✅ পড়া সম্পন্ন হয়েছে" : "⬜ পড়া শেষ হলে টিক দিন"}
            </span>
            <input type="checkbox" data-day-num="${d.day}" class="day-checkbox" ${done ? "checked" : ""}>
          </label>
        </div>
      </div>
    `;
  }).join("");
}

// ============================================================================
// ৬. প্রশ্নব্যাংক রেন্ডারিং ও কাস্টম প্রশ্ন ব্যবস্থাপনা
// ============================================================================
function renderQuestionBank() {
  const box = document.getElementById("qbankContainer");
  const courseFilter = document.getElementById("qbankCourseSelect")?.value || "all";
  if (!box) return;

  const allQs = getAllQuestions().filter(q => courseFilter === "all" || q.course === courseFilter);

  box.innerHTML = allQs.map(q => {
    const done = !!appState.completedQuestions[q.id];
    const isCustom = String(q.id).startsWith("custom_");
    return `
      <div id="qCard_${q.id}" class="bg-slate-900 border ${isCustom ? "border-emerald-500/50" : "border-slate-800"} rounded-2xl p-5 flex flex-col justify-between space-y-3 shadow-lg">
        <div class="space-y-2">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <span class="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">${q.courseName}</span>
            <span class="px-2.5 py-1 rounded-lg text-xs font-bold ${isCustom ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" : "bg-amber-500/20 text-amber-300 border border-amber-500/30"}">
              ${q.freq} • ${q.marks}
            </span>
          </div>
          <p id="qText_${q.id}" class="text-sm font-semibold ${done ? "line-through text-slate-400" : "text-white"} leading-relaxed">${q.question}</p>
          ${q.hint ? `<div class="text-xs text-emerald-300 bg-slate-950 p-3 rounded-xl border border-slate-800">💡 <strong>উত্তর নির্দেশিকা:</strong> ${q.hint}</div>` : ""}
        </div>
        <div class="flex items-center justify-between pt-2 border-t border-slate-800">
          <label class="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" data-q-id="${q.id}" class="qbank-checkbox" ${done ? "checked" : ""}>
            <span id="qStatus_${q.id}" class="text-xs font-bold ${done ? "text-emerald-400" : "text-slate-400"}">${done ? "✅ অনুশীলন সম্পন্ন" : "খাতায় লেখা হলে টিক দিন"}</span>
          </label>
          ${isCustom ? `<button data-del-custom="${q.id}" class="del-custom-q-btn text-xs text-rose-400 hover:underline">মুছে ফেলুন</button>` : ""}
        </div>
      </div>
    `;
  }).join("");
}

// ============================================================================
// ৭. ল্যাব কোডবুক (২৮টি ল্যাব)
// ============================================================================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderLabsTab() {
  const box = document.getElementById("labsContainer");
  if (!box) return;

  box.innerHTML = labExperimentsData.map(group => {
    const expHtml = group.experiments.map(exp => {
      const done = !!appState.completedLabs[exp.id];
      return `
        <div class="bg-slate-950 border ${done ? "border-emerald-500/40" : "border-slate-800"} rounded-xl p-4 space-y-3">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <label class="flex items-start gap-3 cursor-pointer flex-1">
              <input type="checkbox" data-lab-id="${exp.id}" class="lab-checkbox mt-0.5" ${done ? "checked" : ""}>
              <div>
                <div class="text-sm font-bold ${done ? "line-through text-slate-400" : "text-white"}">${exp.name}</div>
                <div class="text-xs text-amber-300 mt-0.5">🛠️ পরিবেশ: ${exp.tool}</div>
              </div>
            </label>
            <div class="flex flex-wrap items-center gap-2">
              ${exp.pdfUrl ? `<a href="${exp.pdfUrl}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold hover:bg-amber-500/30 transition">📕 বইয়ের পাতা ↗</a>` : ""}
              <button data-toggle-code="${exp.id}" class="toggle-code-btn px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition">
                💻 কোড দেখুন / লুকান
              </button>
              <button data-copy-code="${exp.id}" class="copy-code-btn px-2.5 py-1 rounded-lg bg-emerald-600/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold hover:bg-emerald-500/30 transition">
                📋 কোড কপি
              </button>
            </div>
          </div>
          <div id="codebox_${exp.id}" class="space-y-1.5">
            <pre><code id="rawcode_${exp.id}">${escapeHtml(exp.codeBlock || "")}</code></pre>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg">
        <div>
          <h3 class="text-lg font-bold text-indigo-300">${group.title}</h3>
          <p class="text-xs text-slate-400 mt-1">${group.subtitle}</p>
        </div>
        <div class="space-y-3">${expHtml}</div>
      </div>
    `;
  }).join("");
}

// ============================================================================
// ৮. রাবি ক্যালকুলেটর ও এসজিপিএ সিমুলেটর
// ============================================================================
function calculateAttendance() {
  const fullMarks = parseFloat(document.getElementById("attCourseMarks")?.value || "75");
  const total = Math.max(1, parseInt(document.getElementById("attTotalClasses")?.value || "42", 10));
  const attended = Math.max(0, parseInt(document.getElementById("attAttendedClasses")?.value || "38", 10));
  const pct = Math.min(100, (attended / total) * 100);
  const maxAttMarks = fullMarks * 0.10;

  let marksFactor = 0;
  if (pct >= 90) marksFactor = 1.0;
  else if (pct >= 85) marksFactor = 0.9;
  else if (pct >= 80) marksFactor = 0.8;
  else if (pct >= 75) marksFactor = 0.7;
  else if (pct >= 70) marksFactor = 0.6;
  else if (pct >= 65) marksFactor = 0.5;
  else if (pct >= 60) marksFactor = 0.4;
  else marksFactor = 0.0;

  const earnedMarks = (maxAttMarks * marksFactor).toFixed(2);
  let statusHtml = "";
  if (pct >= 75) {
    statusHtml = `<span class="text-emerald-400 font-bold">✅ নিয়মিত (Collegiate) — পরীক্ষায় বসার সম্পূর্ণ যোগ্য!</span>`;
  } else if (pct >= 60) {
    statusHtml = `<span class="text-amber-300 font-bold">⚠️ নন-কলেজিয়েট (৬০%–৭৪%) — জরিমানা দিয়ে পরীক্ষায় বসতে হবে।</span>`;
  } else {
    statusHtml = `<span class="text-rose-400 font-bold">❌ ডিস-কলেজিয়েট (&lt;৬০%) — রাবি নিয়ম অনুযায়ী পরীক্ষায় অযোগ্য।</span>`;
  }

  const box = document.getElementById("attResultBox");
  if (box) {
    box.innerHTML = `
      <div>উপস্থিতির হার: <strong class="text-indigo-400">${toBanNum(pct.toFixed(1))}%</strong> (${toBanNum(attended)}/${toBanNum(total)} ক্লাস)</div>
      <div>উপস্থিতির নম্বর: <strong class="text-emerald-400">${toBanNum(earnedMarks)} / ${toBanNum(maxAttMarks)}</strong></div>
      <div>পরীক্ষার যোগ্যতা: ${statusHtml}</div>
    `;
  }
}

function marksToGradePoint(pct) {
  if (pct >= 80) return { gp: 4.00, lg: "A+" };
  if (pct >= 75) return { gp: 3.75, lg: "A" };
  if (pct >= 70) return { gp: 3.50, lg: "A-" };
  if (pct >= 65) return { gp: 3.25, lg: "B+" };
  if (pct >= 60) return { gp: 3.00, lg: "B" };
  if (pct >= 55) return { gp: 2.75, lg: "B-" };
  if (pct >= 50) return { gp: 2.50, lg: "C+" };
  if (pct >= 45) return { gp: 2.25, lg: "C" };
  if (pct >= 40) return { gp: 2.00, lg: "D" };
  return { gp: 0.00, lg: "F" };
}

const sgpaCourseCredits = [
  { code: "CSE2121", name: "সিএসই ২১২১: ডাটা স্ট্রাকচার", cr: 3.0 },
  { code: "CSE2122", name: "সিএসই ২১২২: ডাটা স্ট্রাকচার ল্যাব", cr: 1.0 },
  { code: "CSE2111", name: "সিএসই ২১১১: ডিজিটাল সিস্টেম ডিজাইন", cr: 3.0 },
  { code: "CSE2112", name: "সিএসই ২১১২: ডিজিটাল ডিজাইন ল্যাব", cr: 1.0 },
  { code: "CSE2131", name: "সিএসই ২১৩১: ডিসক্রিট ম্যাথমেটিক্স", cr: 3.0 },
  { code: "MATH2131", name: "ম্যাথ ২১৩১: ODE & অপটিমাইজেশন", cr: 3.0 },
  { code: "STAT2111", name: "স্ট্যাট ২১১১: থিওরি অব স্ট্যাটিস্টিকস", cr: 2.0 },
  { code: "ACCO2111", name: "এসিসিও ২১১১: ম্যানেজমেন্ট ও একাউন্টিং", cr: 2.0 },
  { code: "CSE2142", name: "সিএসই ২১৪২: প্রফেশনাল কোড ল্যাব", cr: 1.0 }
];

function renderSgpaSimulator() {
  const box = document.getElementById("sgpaCoursesInputs");
  if (!box) return;
  box.innerHTML = sgpaCourseCredits.map(c => {
    const val = appState.sgpaMarks[c.code] ?? 80;
    const g = marksToGradePoint(val);
    return `
      <div class="flex items-center justify-between gap-3 bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-xs">
        <div class="flex-1">
          <div class="font-bold text-slate-200">${c.name}</div>
          <div class="text-slate-400">${toBanNum(c.cr)} ক্রেডিট</div>
        </div>
        <input type="number" min="0" max="100" value="${val}" data-sgpa-course="${c.code}" class="sgpa-input w-16 px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 text-center text-white font-bold">
        <span id="gradeBadge_${c.code}" class="w-20 text-right font-bold text-emerald-400">${g.lg} (${toBanNum(g.gp.toFixed(2))})</span>
      </div>
    `;
  }).join("");
  updateSgpaTotal();
}

function updateSgpaTotal() {
  let totalCr = 0, weightedGp = 0;
  sgpaCourseCredits.forEach(c => {
    const pct = parseFloat(appState.sgpaMarks[c.code] ?? 80);
    const g = marksToGradePoint(pct);
    totalCr += c.cr;
    weightedGp += c.cr * g.gp;
    const badge = document.getElementById(`gradeBadge_${c.code}`);
    if (badge) badge.textContent = `${g.lg} (${toBanNum(g.gp.toFixed(2))})`;
  });
  const sgpa = totalCr ? (weightedGp / totalCr).toFixed(3) : "0.000";
  const disp = document.getElementById("sgpaDisplayValue");
  if (disp) disp.textContent = toBanNum(sgpa);
}

// ============================================================================
// ৯. স্টাডি নোটবুক ও পোমোডোরো টাইমার
// ============================================================================
function initNotebook() {
  const sel = document.getElementById("noteCourseSelect");
  const area = document.getElementById("courseNoteTextarea");
  if (!sel || !area) return;
  sel.innerHTML = coursesData.map(c => `<option value="${c.code}">${c.banCode}: ${c.title}</option>`).join("");
  area.value = appState.courseNotes[sel.value] || "";
  sel.addEventListener("change", () => {
    area.value = appState.courseNotes[sel.value] || "";
  });
  area.addEventListener("input", () => {
    appState.courseNotes[sel.value] = area.value;
    saveState();
  });
}

let timerSeconds = 25 * 60;
let timerRunning = false;
let timerInterval = null;

function updateTimerDisplay() {
  const mins = Math.floor(timerSeconds / 60);
  const secs = timerSeconds % 60;
  const str = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  const disp = document.getElementById("timerDisplay");
  if (disp) disp.textContent = toBanNum(str);
}

// ============================================================================
// ১০. প্রধান ট্যাব নেভিগেশন (১০০% নির্ভরযোগ্য সমাধান)
// ============================================================================

// ============================================================================
// প্রশ্ন-প্যাটার্ন ট্যাব রেন্ডার (বিগত বছরের প্রশ্নপত্র বিশ্লেষণ)
// ============================================================================
function renderExamPattern() {
  const box = document.getElementById("examPatternContainer");
  if (!box || typeof examPatternData === "undefined") return;
  const tierStyle = [
    "border-rose-500/40 bg-rose-500/10 text-rose-200",
    "border-amber-500/40 bg-amber-500/10 text-amber-200",
    "border-slate-600 bg-slate-800/60 text-slate-300"
  ];
  box.innerHTML = `
    <div class="bg-slate-900 border border-rose-500/30 rounded-2xl p-5 space-y-2">
      <h3 class="text-xl font-bold text-white">🎯 প্রশ্ন-প্যাটার্ন ও টপিক অগ্রাধিকার</h3>
      <p class="text-xs sm:text-sm text-slate-300 leading-relaxed"><strong>উৎস:</strong> ${examPatternMeta.source} • আপডেট: ${examPatternMeta.updated}</p>
      <p class="text-xs sm:text-sm text-slate-300 leading-relaxed"><strong>পদ্ধতি:</strong> ${examPatternMeta.method}</p>
      <p class="text-xs sm:text-sm text-amber-300 leading-relaxed">⚠️ ${examPatternMeta.warning}</p>
    </div>
  ` + examPatternData.map(c => `
    <div class="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg">
      <div class="border-b border-slate-800 pb-3">
        <span class="text-xs font-bold text-indigo-400">${c.code}</span>
        <h4 class="text-lg font-bold text-white">${c.title}</h4>
        <p class="text-xs text-slate-400 mt-1">📄 বিশ্লেষণ করা পেপার: ${c.papers}</p>
        <p class="text-xs sm:text-sm text-amber-200 mt-2 leading-relaxed">${c.recentShift}</p>
      </div>
      ${c.tiers.map((t, i) => `
        <div class="border rounded-xl p-4 space-y-2 ${tierStyle[i] || tierStyle[2]}">
          <div class="text-sm font-bold">${t.tier}</div>
          <ul class="list-disc list-inside space-y-1 text-xs sm:text-sm leading-relaxed">
            ${t.items.map(it => `<li>${it}</li>`).join("")}
          </ul>
        </div>
      `).join("")}
      <div class="bg-slate-950 border border-emerald-500/30 rounded-xl p-4 space-y-2">
        <div class="text-sm font-bold text-emerald-300">🔮 সবচেয়ে সম্ভাব্য প্রশ্ন (পুনরাবৃত্তি অনুযায়ী)</div>
        <ol class="list-decimal list-inside space-y-1 text-xs sm:text-sm text-slate-200 leading-relaxed">
          ${c.topPredicted.map(q => `<li>${q}</li>`).join("")}
        </ol>
      </div>
    </div>
  `).join("");
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-panel").forEach(sec => sec.classList.add("hidden"));
  const target = document.getElementById(`tab-${tabName}`);
  if (target) {
    target.classList.remove("hidden");
  }

  document.querySelectorAll(".nav-tab").forEach(btn => {
    if (btn.getAttribute("data-tab") === tabName) {
      btn.className = "nav-tab px-4 py-2 rounded-lg text-sm font-semibold transition whitespace-nowrap bg-indigo-600 text-white shadow";
    } else {
      btn.className = "nav-tab px-4 py-2 rounded-lg text-sm font-semibold transition whitespace-nowrap text-slate-300 hover:text-white hover:bg-slate-800";
    }
  });
}

function printSpecificSection(tabName) {
  const pdfModal = document.getElementById("pdfModal");
  if (pdfModal) pdfModal.classList.add("hidden");
  switchTab(tabName);
  setTimeout(() => window.print(), 250);
}

// ============================================================================
// ১১. ডম লোড ও ইভেন্ট লিসেনার ইনিশিয়ালাইজেশন
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  loadState();
  applyTheme();
  renderDashboard();
  renderSubjectsTab();
  renderDailyPlanner();
  renderQuestionBank();
  renderExamPattern();
  renderLabsTab();
  calculateAttendance();
  renderSgpaSimulator();
  initNotebook();
  updateTimerDisplay();
  updateGlobalProgressUI();

  // Navigation tab click handlers
  document.querySelectorAll(".nav-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-tab");
      if (tab) switchTab(tab);
    });
  });

  // Hero banner goto buttons
  document.querySelectorAll(".goto-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-goto");
      if (tab) switchTab(tab);
    });
  });

  // Theme toggle button
  document.getElementById("themeToggleBtn")?.addEventListener("click", toggleTheme);

  // Quick PDF Page Opener
  document.getElementById("openPdfPageBtn")?.addEventListener("click", () => {
    const baseUrl = document.getElementById("quickPdfBookSelect")?.value;
    const pageNum = Math.max(1, parseInt(document.getElementById("quickPdfPageInput")?.value || "1", 10));
    if (baseUrl) {
      window.open(`${baseUrl}#page=${pageNum}`, "_blank", "noopener,noreferrer");
    }
  });

  // PDF modal buttons
  document.getElementById("pdfExportBtn")?.addEventListener("click", () => {
    document.getElementById("pdfModal")?.classList.remove("hidden");
  });
  document.getElementById("closePdfModalBtn")?.addEventListener("click", () => {
    document.getElementById("pdfModal")?.classList.add("hidden");
  });
  document.querySelectorAll(".print-choice-btn").forEach(btn => {
    btn.addEventListener("click", () => printSpecificSection(btn.getAttribute("data-print-tab")));
  });
  document.getElementById("printRoutineDirectBtn")?.addEventListener("click", () => printSpecificSection("planner"));
  document.getElementById("printQbankDirectBtn")?.addEventListener("click", () => printSpecificSection("qbank"));

  // Backup JSON download
  document.getElementById("exportBtn")?.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(appState, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ru_cse_2_1_mastery_backup.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("ব্যাকআপ ডাউনলোড সম্পন্ন হয়েছে!");
  });

  // Reset confirmation modal
  document.getElementById("resetProgressBtn")?.addEventListener("click", () => {
    document.getElementById("confirmModal")?.classList.remove("hidden");
  });
  document.getElementById("cancelResetBtn")?.addEventListener("click", () => {
    document.getElementById("confirmModal")?.classList.add("hidden");
  });
  document.getElementById("confirmResetBtn")?.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  });

  // Filters & search
  document.getElementById("topicSearchInput")?.addEventListener("input", renderSubjectsTab);
  document.getElementById("weekFilterSelect")?.addEventListener("change", renderDailyPlanner);
  document.getElementById("filterIncompleteDaysBtn")?.addEventListener("click", (e) => {
    appState.showOnlyIncompleteDays = !appState.showOnlyIncompleteDays;
    e.currentTarget.textContent = appState.showOnlyIncompleteDays ? "সকল দিন দেখুন" : "শুধু অসমাপ্ত দিনগুলো";
    renderDailyPlanner();
  });
  document.getElementById("qbankCourseSelect")?.addEventListener("change", renderQuestionBank);

  // Add Real RU question
  document.getElementById("addCustomQBtn")?.addEventListener("click", () => {
    const course = document.getElementById("customQCourse")?.value || "CSE2121";
    const yearInput = document.getElementById("customQYear");
    const textInput = document.getElementById("customQText");
    const yearStr = (yearInput?.value || "").trim() || "রাবি বিগত বছরের প্রশ্ন";
    const qStr = (textInput?.value || "").trim();
    if (!qStr) {
      showToast("অনুগ্রহ করে প্রশ্নটি লিখুন!");
      return;
    }
    const courseObj = coursesData.find(c => c.code === course);
    appState.customQuestions.unshift({
      id: "custom_" + Date.now(),
      course: course,
      courseName: courseObj ? `${courseObj.banCode}: ${courseObj.title.split("(")[0]}` : course,
      marks: "রাবি প্রশ্ন",
      freq: yearStr,
      question: qStr,
      hint: "আসল রাবি বিগত বছরের প্রশ্ন।"
    });
    if (yearInput) yearInput.value = "";
    if (textInput) textInput.value = "";
    saveState();
    renderQuestionBank();
    showToast("প্রশ্নব্যাংকে সংরক্ষিত হয়েছে!");
  });

  // Attendance calculator & notes
  document.getElementById("calcAttendanceBtn")?.addEventListener("click", calculateAttendance);
  document.getElementById("saveNoteManualBtn")?.addEventListener("click", () => {
    saveState();
    showToast("নোট সংরক্ষিত হয়েছে!");
  });

  // Pomodoro Timer controls
  document.querySelectorAll(".timer-preset").forEach(btn => {
    btn.addEventListener("click", () => {
      const mins = parseInt(btn.getAttribute("data-mins") || "25", 10);
      clearInterval(timerInterval);
      timerRunning = false;
      timerSeconds = mins * 60;
      updateTimerDisplay();
      const startBtn = document.getElementById("timerStartPauseBtn");
      if (startBtn) startBtn.textContent = "শুরু করুন";
    });
  });
  document.getElementById("timerStartPauseBtn")?.addEventListener("click", (e) => {
    if (timerRunning) {
      clearInterval(timerInterval);
      timerRunning = false;
      e.currentTarget.textContent = "পুনরায় শুরু";
    } else {
      timerRunning = true;
      e.currentTarget.textContent = "বিরতি দিন";
      timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
          timerSeconds--;
          updateTimerDisplay();
        } else {
          clearInterval(timerInterval);
          timerRunning = false;
          showToast("ফোকাস সেশন সমাপ্ত!");
        }
      }, 1000);
    }
  });
  document.getElementById("timerResetBtn")?.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerRunning = false;
    timerSeconds = 25 * 60;
    updateTimerDisplay();
    const startBtn = document.getElementById("timerStartPauseBtn");
    if (startBtn) startBtn.textContent = "শুরু করুন";
  });

  // Delegated clicks
  document.body.addEventListener("click", (e) => {
    const openCourseBtn = e.target.closest(".open-course-btn");
    if (openCourseBtn) {
      appState.selectedCourseCode = openCourseBtn.getAttribute("data-open-course");
      renderSubjectsTab();
      switchTab("subjects");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const pillBtn = e.target.closest(".select-course-pill");
    if (pillBtn) {
      appState.selectedCourseCode = pillBtn.getAttribute("data-select-course");
      renderSubjectsTab();
      return;
    }

    const toggleCodeBtn = e.target.closest(".toggle-code-btn");
    if (toggleCodeBtn) {
      const id = toggleCodeBtn.getAttribute("data-toggle-code");
      const box = document.getElementById(`codebox_${id}`);
      if (box) box.classList.toggle("hidden");
      return;
    }

    const copyCodeBtn = e.target.closest(".copy-code-btn");
    if (copyCodeBtn) {
      const id = copyCodeBtn.getAttribute("data-copy-code");
      const rawEl = document.getElementById(`rawcode_${id}`);
      if (rawEl) {
        const text = rawEl.textContent || "";
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(() => {
            showToast("সম্পূর্ণ কোড ক্লিপবোর্ডে কপি হয়েছে!");
          }).catch(() => fallbackCopy(text));
        } else {
          fallbackCopy(text);
        }
      }
      return;
    }

    const delCustomBtn = e.target.closest(".del-custom-q-btn");
    if (delCustomBtn) {
      const id = delCustomBtn.getAttribute("data-del-custom");
      appState.customQuestions = appState.customQuestions.filter(q => q.id !== id);
      saveState();
      renderQuestionBank();
      showToast("প্রশ্নটি মুছে ফেলা হয়েছে।");
      return;
    }
  });

  // Delegated change events (Instant in-place UI update without re-rendering flicker!)
  document.body.addEventListener("change", (e) => {
    if (e.target.classList.contains("topic-checkbox")) {
      const key = e.target.getAttribute("data-topic-key");
      appState.completedTopics[key] = e.target.checked;
      saveState();
      const label = e.target.closest("label");
      const span = label?.querySelector(".topic-text");
      if (span) {
        if (e.target.checked) {
          span.classList.add("line-through", "text-slate-500");
          span.classList.remove("text-slate-200");
        } else {
          span.classList.remove("line-through", "text-slate-500");
          span.classList.add("text-slate-200");
        }
      }
      renderDashboard();
    } else if (e.target.classList.contains("day-checkbox")) {
      const day = e.target.getAttribute("data-day-num");
      appState.completedDays[day] = e.target.checked;
      saveState();
      
      const card = document.getElementById(`dayCard_${day}`);
      const title = document.getElementById(`dayTitle_${day}`);
      const statusText = document.getElementById(`dayStatusText_${day}`);
      
      if (e.target.checked) {
        if (card) {
          card.classList.remove("border-slate-800");
          card.classList.add("border-emerald-500/40");
        }
        if (title) {
          title.classList.add("line-through", "text-slate-400");
          title.classList.remove("text-white");
        }
        if (statusText) {
          statusText.textContent = "✅ পড়া সম্পন্ন হয়েছে";
          statusText.classList.remove("text-slate-400");
          statusText.classList.add("text-emerald-400");
        }
      } else {
        if (card) {
          card.classList.add("border-slate-800");
          card.classList.remove("border-emerald-500/40");
        }
        if (title) {
          title.classList.remove("line-through", "text-slate-400");
          title.classList.add("text-white");
        }
        if (statusText) {
          statusText.textContent = "⬜ পড়া শেষ হলে টিক দিন";
          statusText.classList.remove("text-emerald-400");
          statusText.classList.add("text-slate-400");
        }
      }

      if (appState.showOnlyIncompleteDays && e.target.checked && card) {
        card.classList.add("hidden");
      }
    } else if (e.target.classList.contains("qbank-checkbox")) {
      const qid = e.target.getAttribute("data-q-id");
      appState.completedQuestions[qid] = e.target.checked;
      saveState();

      const qText = document.getElementById(`qText_${qid}`);
      const qStatus = document.getElementById(`qStatus_${qid}`);
      if (e.target.checked) {
        if (qText) {
          qText.classList.add("line-through", "text-slate-400");
          qText.classList.remove("text-white");
        }
        if (qStatus) {
          qStatus.textContent = "✅ অনুশীলন সম্পন্ন";
          qStatus.classList.remove("text-slate-400");
          qStatus.classList.add("text-emerald-400");
        }
      } else {
        if (qText) {
          qText.classList.remove("line-through", "text-slate-400");
          qText.classList.add("text-white");
        }
        if (qStatus) {
          qStatus.textContent = "খাতায় লেখা হলে টিক দিন";
          qStatus.classList.remove("text-emerald-400");
          qStatus.classList.add("text-slate-400");
        }
      }
    } else if (e.target.classList.contains("lab-checkbox")) {
      const lid = e.target.getAttribute("data-lab-id");
      appState.completedLabs[lid] = e.target.checked;
      saveState();
    } else if (e.target.classList.contains("sgpa-input")) {
      const c = e.target.getAttribute("data-sgpa-course");
      appState.sgpaMarks[c] = parseFloat(e.target.value || "0");
      saveState();
      updateSgpaTotal();
    }
  });
});
