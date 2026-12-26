"use strict";

// ============================================================================
// RU CSE 2·1 Exam Radar — Application Logic (v4.0)
// Pure ES6, zero var, strict equality, full HTML escaping, IME-safe listeners.
// ============================================================================

const RADAR_DATA = Object.assign({}, RADAR_PART_1, RADAR_PART_2);
const THEORY_CODES = CURRICULUM_DATA.courses.filter(c => c.type === "theory").map(c => c.code);
const LAB_CODES = LABS_DATA.map(l => l.code);
const STORAGE_KEY = "ru_cse_21_radar_v4";

const DEFAULT_STATE = {
  theme: "dark",
  activeTab: "overview",
  selectedSubject: "CSE2121",
  radarSubTab: "matrix",
  onlyHot202425: false,
  tierFilter: "all",
  archiveYear: "all",
  archiveSearch: "",
  selectedLab: "CSE2122",
  resourceFilter: "all",
  masteredTopics: {},
  donePredictions: {},
  donePastQs: {},
  doneLabs: {},
  customQuestions: [],
  courseNotes: {},
  sgpaMarks: {
    CSE2121: 80, CSE2122: 85, CSE2111: 80, CSE2112: 85,
    CSE2131: 78, MATH2131: 80, STAT2111: 82, ACCO2111: 82, CSE2142: 88
  }
};

let state = loadState();
let toastTimer = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    const merged = Object.assign({}, DEFAULT_STATE, parsed);
    if (!Array.isArray(merged.customQuestions)) merged.customQuestions = [];
    if (typeof merged.sgpaMarks !== "object" || merged.sgpaMarks === null) {
      merged.sgpaMarks = Object.assign({}, DEFAULT_STATE.sgpaMarks);
    }
    return merged;
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
  updateProgressChips();
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  if (toastTimer !== null) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2500);
}

function applyTheme() {
  const isLight = state.theme === "light";
  document.documentElement.setAttribute("data-theme", isLight ? "light" : "dark");
  const icon = document.getElementById("themeIcon");
  const label = document.getElementById("themeLabel");
  if (icon) icon.textContent = isLight ? "☾" : "☀";
  if (label) label.textContent = isLight ? "ডার্ক" : "লাইট";
}

function getCourseStats(code) {
  if (RADAR_DATA[code]) {
    const d = RADAR_DATA[code];
    const total = d.matrix.length + d.top10.length;
    let done = 0;
    d.matrix.forEach(m => { if (state.masteredTopics[m.id]) done++; });
    d.top10.forEach(p => { if (state.donePredictions[p.id]) done++; });
    return { done, total, pct: total > 0 ? Math.round((done / total) * 100) : 0 };
  }
  const lab = LABS_DATA.find(l => l.code === code);
  if (lab) {
    const total = lab.items.length;
    let done = 0;
    lab.items.forEach(it => { if (state.doneLabs[it.id]) done++; });
    return { done, total, pct: total > 0 ? Math.round((done / total) * 100) : 0 };
  }
  return { done: 0, total: 0, pct: 0 };
}

function updateProgressChips() {
  let done = 0;
  let total = 0;
  CURRICULUM_DATA.courses.forEach(c => {
    const s = getCourseStats(c.code);
    done += s.done;
    total += s.total;
  });
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const pctEl = document.getElementById("globalProgressPct");
  const fillEl = document.getElementById("globalProgressFill");
  if (pctEl) pctEl.textContent = `${pct}%`;
  if (fillEl) fillEl.style.width = `${pct}%`;

  const subStats = document.getElementById("radarSubjectStats");
  if (subStats) {
    const cs = getCourseStats(state.selectedSubject);
    subStats.textContent = `${cs.done}/${cs.total} (${cs.pct}%) সম্পন্ন`;
  }
}

function switchTab(tabId) {
  state.activeTab = tabId;
  document.querySelectorAll(".tab-panel").forEach(panel => {
    panel.classList.toggle("hidden", panel.id !== `tab-${tabId}`);
  });
  document.querySelectorAll(".nav-tab").forEach(btn => {
    btn.classList.toggle("is-active", btn.getAttribute("data-tab") === tabId);
  });
  if (tabId === "overview") renderOverview();
  else if (tabId === "radar") renderRadar();
  else if (tabId === "labs") renderLabs();
  else if (tabId === "resources") renderResources();
  else if (tabId === "tools") renderTools();
  saveState();
}

// ============================================================================
// TAB 1: OVERVIEW
// ============================================================================
function renderOverview() {
  const grid = document.getElementById("overviewCoursesGrid");
  if (grid) {
    grid.innerHTML = CURRICULUM_DATA.courses.map(c => {
      const s = getCourseStats(c.code);
      const isLab = c.type === "lab";
      return `
        <button type="button" class="course-card" data-open-course="${escapeHtml(c.code)}" data-course-type="${escapeHtml(c.type)}">
          <div>
            <div class="card-top-row">
              <span class="code-badge ${isLab ? "is-lab" : ""}">${escapeHtml(c.code)}</span>
              <span class="muted small mono">${c.credits.toFixed(1)} Cr · ${c.marks}m</span>
            </div>
            <h3>${escapeHtml(c.title)}</h3>
            <div class="bn-name">${escapeHtml(c.bnTitle)}</div>
            <p class="alert-line">${escapeHtml(c.alert)}</p>
          </div>
          <div>
            <div class="card-foot">
              <span>${escapeHtml(c.examYearsAnalyzed)}</span>
              <strong class="mono">${s.pct}%</strong>
            </div>
            <div class="mini-progress"><div style="width:${s.pct}%"></div></div>
          </div>
        </button>
      `;
    }).join("");
  }

  const rmGrid = document.getElementById("semesterRoadmapGrid");
  if (rmGrid) {
    rmGrid.innerHTML = CURRICULUM_DATA.semesterRoadmap.map(r => `
      <article class="roadmap-card">
        <span class="roadmap-target">${escapeHtml(r.target)}</span>
        <h3>${escapeHtml(r.phase)}</h3>
        <p class="muted small">${escapeHtml(r.desc)}</p>
        <ul class="clean-list">
          ${r.items.map(item => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </article>
    `).join("");
  }

  const rulesBox = document.getElementById("examRulesList");
  if (rulesBox) {
    rulesBox.innerHTML = CURRICULUM_DATA.examRules.map(r => `
      <div class="rule-item">
        <div class="rule-head">
          <span>${escapeHtml(r.label)}</span>
          <span class="mono" style="color:var(--accent)">${escapeHtml(r.total)}</span>
        </div>
        <div class="muted small">${escapeHtml(r.courses)}</div>
        <div>${escapeHtml(r.final)}</div>
        <div class="muted small">${escapeHtml(r.ca)}</div>
      </div>
    `).join("");
  }

  const cleanupList = document.getElementById("cleanupNoticeList");
  if (cleanupList) {
    cleanupList.innerHTML = CURRICULUM_DATA.removedClutterNotice.map(t => `<li>${escapeHtml(t)}</li>`).join("");
  }
}

// ============================================================================
// TAB 2: EXAM RADAR (MATRIX / TOP 10 / ARCHIVE / ROADMAP)
// ============================================================================
function renderRadar() {
  const pills = document.getElementById("radarSubjectPills");
  if (pills) {
    pills.innerHTML = THEORY_CODES.map(code => {
      const c = CURRICULUM_DATA.courses.find(x => x.code === code);
      const active = code === state.selectedSubject;
      return `<button type="button" class="pill ${active ? "is-active" : ""}" data-select-subject="${escapeHtml(code)}">${escapeHtml(code)} · ${escapeHtml(c ? c.bnTitle : code)}</button>`;
    }).join("");
  }

  const data = RADAR_DATA[state.selectedSubject];
  const course = CURRICULUM_DATA.courses.find(c => c.code === state.selectedSubject);
  const banner = document.getElementById("radarSummaryBanner");
  if (banner && data && course) {
    banner.innerHTML = `
      <h3>${escapeHtml(course.code)}: ${escapeHtml(data.summary.headline)}</h3>
      <p>${escapeHtml(data.summary.shiftAlert)}</p>
      <p class="insight-skip"><strong>বাদ দেওয়া/কম গুরুত্বের টপিক:</strong> ${escapeHtml(data.summary.skipNote)}</p>
    `;
  }

  document.querySelectorAll(".subtab").forEach(btn => {
    btn.classList.toggle("is-active", btn.getAttribute("data-subtab") === state.radarSubTab);
  });

  const container = document.getElementById("radarSubContent");
  if (!container || !data) return;

  if (state.radarSubTab === "matrix") renderMatrixSubTab(container, data);
  else if (state.radarSubTab === "top10") renderTop10SubTab(container, data);
  else if (state.radarSubTab === "archive") renderArchiveSubTab(container, data);
  else if (state.radarSubTab === "roadmap") renderRoadmapSubTab(container, data);

  updateProgressChips();
}

function renderMatrixSubTab(container, data) {
  const filtered = data.matrix.filter(row => {
    if (state.onlyHot202425 && !row.recentHot) return false;
    if (state.tierFilter !== "all" && row.tier !== state.tierFilter) return false;
    return true;
  });

  const filterBarHtml = `
    <div class="filter-bar">
      <div class="filter-group">
        <button type="button" class="toggle-chip ${state.onlyHot202425 ? "is-active" : ""}" id="toggleHotBtn">
          শুধু সাম্প্রতিক হট (২০২৩–২৫)
        </button>
        ${["all", "S", "A", "B"].map(t => `
          <button type="button" class="pill ${state.tierFilter === t ? "is-active" : ""}" data-tier-filter="${t}">
            ${t === "all" ? "সব টিয়ার" : `${t}-Tier`}
          </button>
        `).join("")}
      </div>
      <span class="muted small mono">${filtered.length} / ${data.matrix.length} টপিক</span>
    </div>
  `;

  if (filtered.length === 0) {
    container.innerHTML = filterBarHtml + `<div class="empty-state">এই ফিল্টারে কোনো টপিক নেই। ফিল্টার পরিবর্তন করুন।</div>`;
    return;
  }

  const headYears = data.years.map(y => {
    const isRecent = y.startsWith("2025") || y.startsWith("2024") || y.startsWith("2023");
    return `<th class="${isRecent ? "col-recent" : ""}">${escapeHtml(y)}</th>`;
  }).join("");

  const rowsHtml = filtered.map(row => {
    const done = !!state.masteredTopics[row.id];
    const yearCells = data.years.map(y => {
      const val = row.hits[y] || "—";
      const empty = val === "—";
      return `<td class="hit-cell ${empty ? "is-empty" : ""}">${escapeHtml(val)}</td>`;
    }).join("");
    return `
      <tr id="matrixRow_${escapeHtml(row.id)}" class="${done ? "is-done" : ""}">
        <td class="col-topic">
          <label class="topic-cell-inner" style="cursor:pointer">
            <input type="checkbox" class="matrix-check" data-topic-id="${escapeHtml(row.id)}" ${done ? "checked" : ""}>
            <div>
              <div class="topic-title">${escapeHtml(row.topic)}</div>
              <div class="topic-meta">
                <span class="tier tier-${escapeHtml(row.tier)}">${escapeHtml(row.tier)}-Tier</span>
                ${row.recentHot ? `<span class="tier tier-S">HOT</span>` : ""}
              </div>
              <div class="topic-note">${escapeHtml(row.note)}</div>
            </div>
          </label>
        </td>
        ${yearCells}
        <td class="total-cell">${escapeHtml(row.total)}</td>
      </tr>
    `;
  }).join("");

  container.innerHTML = filterBarHtml + `
    <div class="matrix-wrap">
      <table class="matrix-table">
        <thead>
          <tr>
            <th class="col-topic">টপিক (টিক দিয়ে ট্র্যাক করুন)</th>
            ${headYears}
            <th>মোট</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
  `;
}

function renderTop10SubTab(container, data) {
  container.innerHTML = `
    <div class="pred-grid">
      ${data.top10.map(p => {
        const done = !!state.donePredictions[p.id];
        return `
          <article id="predCard_${escapeHtml(p.id)}" class="pred-card ${done ? "is-done" : ""}">
            <div class="pred-head">
              <span class="rank-num">#${String(p.rank).padStart(2, "0")} সম্ভাব্য</span>
              <div style="display:flex;gap:0.4rem;align-items:center">
                <span class="muted small mono">${escapeHtml(p.marks)}m</span>
                <span class="tier tier-${escapeHtml(p.tier)}">${escapeHtml(p.tier)}-Tier</span>
              </div>
            </div>
            <p class="pred-q">${escapeHtml(p.question)}</p>
            <div class="pred-reason"><strong>কেন আসবে:</strong> ${escapeHtml(p.reason)}</div>
            <details class="sol-box">
              <summary>সমাধান সূত্র ও উত্তর কাঠামো দেখুন</summary>
              <div class="sol-content">${escapeHtml(p.solutionKey)}</div>
            </details>
            <label class="check-row ${done ? "is-checked" : ""}" id="predLabel_${escapeHtml(p.id)}">
              <input type="checkbox" class="pred-check" data-pred-id="${escapeHtml(p.id)}" ${done ? "checked" : ""}>
              <span>${done ? "অনুশীলন সম্পন্ন" : "খাতায় সমাধান হলে টিক দিন"}</span>
            </label>
          </article>
        `;
      }).join("")}
    </div>
  `;
}

function renderArchiveSubTab(container, data) {
  const customForCourse = state.customQuestions.filter(q => q.course === state.selectedSubject);
  const allPapers = customForCourse.length > 0
    ? [{ year: "আমার যোগ করা প্রশ্ন", meta: `${customForCourse.length}টি কাস্টম/CT প্রশ্ন`, isCustom: true, questions: customForCourse }, ...data.pastPapers]
    : data.pastPapers;

  const yearOpts = ["all", ...allPapers.map(p => p.year)];
  const qLower = state.archiveSearch.trim().toLowerCase();

  const filteredPapers = allPapers.filter(p => state.archiveYear === "all" || p.year === state.archiveYear).map(p => {
    const qs = p.questions.map((item, idx) => {
      if (p.isCustom) return { id: item.id, text: item.text, meta: item.tag, isCustom: true };
      return { id: `${state.selectedSubject}_${p.year}_${idx}`, text: item, meta: "", isCustom: false };
    }).filter(x => qLower === "" || x.text.toLowerCase().includes(qLower) || x.meta.toLowerCase().includes(qLower));
    return { year: p.year, meta: p.meta, qs };
  }).filter(p => p.qs.length > 0);

  const controlsHtml = `
    <div class="filter-bar">
      <div class="filter-group">
        <select id="archiveYearSelect" style="width:auto">
          ${yearOpts.map(y => `<option value="${escapeHtml(y)}" ${state.archiveYear === y ? "selected" : ""}>${y === "all" ? "সকল বছর" : escapeHtml(y)}</option>`).join("")}
        </select>
        <input id="archiveSearchInput" type="text" placeholder="প্রশ্ন খুঁজুন..." value="${escapeHtml(state.archiveSearch)}" style="width:14rem">
      </div>
    </div>

    <div class="custom-q-form">
      <input id="customQTag" type="text" placeholder="সাল / CT (যেমন: CT-2)">
      <input id="customQText" type="text" placeholder="আপনার স্যার বা কলেজের নতুন প্রশ্ন এখানে যোগ করুন...">
      <button id="addCustomQBtn" type="button" class="btn btn-primary">প্রশ্ন যোগ করুন</button>
    </div>
  `;

  if (filteredPapers.length === 0) {
    container.innerHTML = controlsHtml + `<div class="empty-state">মিলে যাওয়ার মতো কোনো প্রশ্ন পাওয়া যায়নি।</div>`;
    return;
  }

  container.innerHTML = controlsHtml + filteredPapers.map(p => `
    <article class="archive-year-card">
      <div class="archive-year-head">
        <h3>${escapeHtml(p.year)}</h3>
        <span class="muted small">${escapeHtml(p.meta)}</span>
      </div>
      <div class="archive-q-list">
        ${p.qs.map(q => {
          const done = !!state.donePastQs[q.id];
          return `
            <div class="archive-q-item ${done ? "is-done" : ""}" id="pastItem_${escapeHtml(q.id)}">
              <input type="checkbox" class="past-check" data-past-id="${escapeHtml(q.id)}" ${done ? "checked" : ""}>
              <span style="flex:1">${q.meta ? `<strong style="color:var(--accent)">[${escapeHtml(q.meta)}]</strong> ` : ""}${escapeHtml(q.text)}</span>
              ${q.isCustom ? `<button type="button" class="btn btn-danger-outline btn-sm del-custom-btn" data-del-id="${escapeHtml(q.id)}">মুছুন</button>` : ""}
            </div>
          `;
        }).join("")}
      </div>
    </article>
  `).join("");
}

function renderRoadmapSubTab(container, data) {
  container.innerHTML = `
    <div class="step-list">
      ${data.roadmap.map(step => `
        <article class="step-card">
          <div class="step-num">${step.step}</div>
          <div>
            <div class="step-head">
              <h3>${escapeHtml(step.title)}</h3>
              <div style="display:flex;gap:0.4rem;align-items:center">
                <span class="tier tier-${escapeHtml(step.tier)}">${escapeHtml(step.tier)}-Tier</span>
                <span class="muted small mono">${escapeHtml(step.estHours)}</span>
              </div>
            </div>
            <p class="small" style="color:var(--text-sec);margin-bottom:0.25rem"><strong>কেন আগে পড়বেন:</strong> ${escapeHtml(step.whyFirst)}</p>
            <p class="muted small"><strong>যা যা কভার করবেন:</strong> ${escapeHtml(step.topicsCovered)}</p>
          </div>
        </article>
      `).join("")}
    </div>
  `;
}

// ============================================================================
// TAB 3: LABS
// ============================================================================
function renderLabs() {
  const pills = document.getElementById("labPills");
  if (pills) {
    pills.innerHTML = LABS_DATA.map(l => `
      <button type="button" class="pill ${l.code === state.selectedLab ? "is-active" : ""}" data-select-lab="${escapeHtml(l.code)}">
        ${escapeHtml(l.code)} · ${escapeHtml(l.banCode)}
      </button>
    `).join("");
  }

  const lab = LABS_DATA.find(l => l.code === state.selectedLab) || LABS_DATA[0];
  const content = document.getElementById("labContent");
  if (!content || !lab) return;

  content.innerHTML = `
    <div class="insight-banner">
      <h3>${escapeHtml(lab.code)}: ${escapeHtml(lab.title)} — ${escapeHtml(lab.marks)}</h3>
      <p>${escapeHtml(lab.summary)}</p>
    </div>
    <div class="lab-list">
      ${lab.items.map(it => {
        const done = !!state.doneLabs[it.id];
        return `
          <article class="lab-card ${done ? "is-done" : ""}" id="labCard_${escapeHtml(it.id)}">
            <div class="lab-head">
              <div>
                <span class="lab-tag">${escapeHtml(it.tag)}</span>
                <h3 style="margin-top:0.35rem">${escapeHtml(it.title)}</h3>
                <p class="muted small">${escapeHtml(it.meta)}</p>
              </div>
              <button type="button" class="btn btn-subtle btn-sm copy-code-btn" data-copy-id="${escapeHtml(it.id)}">কোড কপি</button>
            </div>
            <details class="sol-box" open>
              <summary>${escapeHtml(it.lang.toUpperCase())} কোড / ওয়ার্কফ্লো</summary>
              <pre class="code-block"><code id="labCode_${escapeHtml(it.id)}">${escapeHtml(it.code)}</code></pre>
            </details>
            <label class="check-row ${done ? "is-checked" : ""}" id="labLabel_${escapeHtml(it.id)}">
              <input type="checkbox" class="lab-check" data-lab-id="${escapeHtml(it.id)}" ${done ? "checked" : ""}>
              <span>${done ? "প্র্যাকটিস সম্পন্ন" : "কোড রান/বোঝা হলে টিক দিন"}</span>
            </label>
          </article>
        `;
      }).join("")}
    </div>
  `;
}

// ============================================================================
// TAB 4: VERIFIED RESOURCES
// ============================================================================
function renderResources() {
  const keys = Object.keys(CURRICULUM_DATA.verifiedResources);
  const pills = document.getElementById("resourceFilterPills");
  if (pills) {
    pills.innerHTML = [`<button type="button" class="pill ${state.resourceFilter === "all" ? "is-active" : ""}" data-res-filter="all">সব বিষয়</button>`]
      .concat(keys.map(k => `<button type="button" class="pill ${state.resourceFilter === k ? "is-active" : ""}" data-res-filter="${escapeHtml(k)}">${escapeHtml(k)}</button>`))
      .join("");
  }

  const box = document.getElementById("resourcesContent");
  if (!box) return;
  const activeKeys = state.resourceFilter === "all" ? keys : keys.filter(k => k === state.resourceFilter);

  box.innerHTML = `
    <div class="res-grid">
      ${activeKeys.map(code => {
        const c = CURRICULUM_DATA.courses.find(x => x.code === code);
        const r = CURRICULUM_DATA.verifiedResources[code];
        return `
          <article class="res-card">
            <div class="card-top-row">
              <span class="code-badge ${c && c.type === "lab" ? "is-lab" : ""}">${escapeHtml(code)}</span>
              <span class="muted small">${escapeHtml(c ? c.bnTitle : "")}</span>
            </div>

            <div>
              <div class="res-section-label">বই ও ওপেন স্টাডি পোর্টাল</div>
              <div class="res-link-list">
                ${r.books.map(b => `
                  <div>
                    <a class="res-link" href="${escapeHtml(b.url)}" target="_blank" rel="noopener noreferrer">
                      <span>${escapeHtml(b.title)}</span>
                      <span class="mono small" style="color:var(--accent)">${escapeHtml(b.type)} ↗</span>
                    </a>
                    ${b.pages.length > 0 ? `
                      <div class="res-chip-row">
                        ${b.pages.map(pg => `<a class="res-chip" href="${escapeHtml(b.url)}#page=${pg.p}" target="_blank" rel="noopener noreferrer">${escapeHtml(pg.label)}</a>`).join("")}
                      </div>
                    ` : ""}
                  </div>
                `).join("")}
              </div>
            </div>

            ${r.videos.length > 0 ? `
              <div>
                <div class="res-section-label">টপিক-ভেরিফায়েড YouTube ক্লাস</div>
                <div class="res-link-list">
                  ${r.videos.map(v => `
                    <a class="res-link" href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer">
                      <span>${escapeHtml(v.title)}</span>
                      <span class="small muted">${escapeHtml(v.lang)} ↗</span>
                    </a>
                  `).join("")}
                </div>
              </div>
            ` : ""}

            ${r.searches.length > 0 ? `
              <div>
                <div class="res-section-label">অতিরিক্ত দ্রুত YouTube সার্চ</div>
                <div class="res-chip-row">
                  ${r.searches.map(s => `<a class="res-chip search-chip" href="https://www.youtube.com/results?search_query=${encodeURIComponent(s.q)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)} ↗</a>`).join("")}
                </div>
              </div>
            ` : ""}
          </article>
        `;
      }).join("")}
    </div>
  `;
}

// ============================================================================
// TAB 5: TOOLS (ATTENDANCE, SGPA, NOTES, BACKUP)
// ============================================================================
function calcAttendance() {
  const full = Number(document.getElementById("attFullMarks")?.value || 75);
  const total = Math.max(1, Number(document.getElementById("attTotal")?.value || 42));
  const present = Math.max(0, Math.min(total, Number(document.getElementById("attPresent")?.value || 0)));
  const pct = (present / total) * 100;
  const maxMarks = full * 0.1;

  let factor = 0;
  if (pct >= 90) factor = 1.0;
  else if (pct >= 85) factor = 0.9;
  else if (pct >= 80) factor = 0.8;
  else if (pct >= 75) factor = 0.7;
  else if (pct >= 70) factor = 0.6;
  else if (pct >= 65) factor = 0.5;
  else if (pct >= 60) factor = 0.4;

  const earned = (maxMarks * factor).toFixed(2);
  let status = "ডিস-কলেজিয়েট (<৬০%) — ফাইনাল পরীক্ষায় অযোগ্য";
  let statusColor = "var(--hot)";
  if (pct >= 75) {
    status = "নিয়মিত (Collegiate) — পরীক্ষায় বসার যোগ্য";
    statusColor = "var(--ok)";
  } else if (pct >= 60) {
    status = "নন-কলেজিয়েট (৬০–৭৪%) — জরিমানা দিয়ে পরীক্ষায় বসা যাবে";
    statusColor = "var(--warn)";
  }

  const out = document.getElementById("attOutput");
  if (out) {
    out.innerHTML = `
      <div>উপস্থিতির হার: <strong class="mono">${pct.toFixed(1)}%</strong> (${present}/${total} ক্লাস)</div>
      <div>প্রাপ্ত নম্বর: <strong class="mono" style="color:var(--accent)">${earned} / ${maxMarks.toFixed(1)}</strong></div>
      <div style="color:${statusColor};font-weight:700">${escapeHtml(status)}</div>
    `;
  }
}

function marksToGrade(pct) {
  if (pct >= 80) return { lg: "A+", gp: 4.0 };
  if (pct >= 75) return { lg: "A", gp: 3.75 };
  if (pct >= 70) return { lg: "A-", gp: 3.5 };
  if (pct >= 65) return { lg: "B+", gp: 3.25 };
  if (pct >= 60) return { lg: "B", gp: 3.0 };
  if (pct >= 55) return { lg: "B-", gp: 2.75 };
  if (pct >= 50) return { lg: "C+", gp: 2.5 };
  if (pct >= 45) return { lg: "C", gp: 2.25 };
  if (pct >= 40) return { lg: "D", gp: 2.0 };
  return { lg: "F", gp: 0.0 };
}

function updateSgpaReadout() {
  let crSum = 0;
  let weighted = 0;
  CURRICULUM_DATA.courses.forEach(c => {
    const val = Math.max(0, Math.min(100, Number(state.sgpaMarks[c.code] ?? 80)));
    const g = marksToGrade(val);
    crSum += c.credits;
    weighted += c.credits * g.gp;
    const badge = document.getElementById(`grade_${c.code}`);
    if (badge) badge.textContent = `${g.lg} (${g.gp.toFixed(2)})`;
  });
  // Ordinance 14.5: SGPA reported to 3 decimal places
  const sgpa = crSum > 0 ? (weighted / crSum).toFixed(3) : "0.000";
  const el = document.getElementById("sgpaValue");
  if (el) el.textContent = sgpa;
}

function renderTools() {
  calcAttendance();

  const sgpaList = document.getElementById("sgpaInputs");
  if (sgpaList) {
    sgpaList.innerHTML = CURRICULUM_DATA.courses.map(c => {
      const val = Number(state.sgpaMarks[c.code] ?? 80);
      const g = marksToGrade(val);
      return `
        <div class="sgpa-row">
          <span><strong>${escapeHtml(c.code)}</strong> · ${escapeHtml(c.bnTitle)} <span class="muted">(${c.credits.toFixed(1)})</span></span>
          <input type="number" min="0" max="100" value="${val}" class="sgpa-input mono" data-sgpa-code="${escapeHtml(c.code)}" aria-label="${escapeHtml(c.code)} শতাংশ নম্বর">
          <span class="sgpa-grade" id="grade_${escapeHtml(c.code)}">${g.lg} (${g.gp.toFixed(2)})</span>
        </div>
      `;
    }).join("");
    updateSgpaReadout();
  }

  const sel = document.getElementById("noteCourseSelect");
  const area = document.getElementById("noteTextarea");
  if (sel && area && sel.options.length === 0) {
    sel.innerHTML = CURRICULUM_DATA.courses.map(c => `<option value="${escapeHtml(c.code)}">${escapeHtml(c.code)}: ${escapeHtml(c.bnTitle)}</option>`).join("");
  }
  if (sel && area) {
    area.value = state.courseNotes[sel.value] || "";
  }
}

function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => showToast("কোড ক্লিপবোর্ডে কপি হয়েছে"))
      .catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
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
    showToast("কোড ক্লিপবোর্ডে কপি হয়েছে");
  } catch {
    showToast("কপি করা যায়নি, অনুগ্রহ করে ম্যানুয়ালি সিলেক্ট করুন");
  }
  document.body.removeChild(ta);
}

function handleAddCustomQuestion() {
  const tagInput = document.getElementById("customQTag");
  const textInput = document.getElementById("customQText");
  const text = (textInput?.value || "").trim();
  const tag = (tagInput?.value || "").trim() || "Custom";
  if (text === "") {
    showToast("প্রশ্নটি আগে লিখুন");
    return;
  }
  state.customQuestions.unshift({
    id: `cq_${Date.now()}`,
    course: state.selectedSubject,
    tag,
    text
  });
  saveState();
  renderRadar();
  showToast("কাস্টম প্রশ্ন সংরক্ষিত হয়েছে");
}

// ============================================================================
// INIT & EVENT WIRING
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  updateProgressChips();
  switchTab(state.activeTab || "overview");

  // Theme toggle
  document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
    saveState();
  });

  // Dialogs
  const printDialog = document.getElementById("printDialog");
  const resetDialog = document.getElementById("resetDialog");

  document.getElementById("openPrintDialogBtn")?.addEventListener("click", () => {
    if (printDialog && typeof printDialog.showModal === "function") printDialog.showModal();
    else window.print();
  });
  document.getElementById("openResetDialogBtn")?.addEventListener("click", () => {
    if (resetDialog && typeof resetDialog.showModal === "function") resetDialog.showModal();
  });
  document.getElementById("confirmResetBtn")?.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    state = structuredClone(DEFAULT_STATE);
    applyTheme();
    resetDialog?.close();
    switchTab("overview");
    showToast("সব অগ্রগতি রিসেট করা হয়েছে");
  });

  // JSON Export & Import
  document.getElementById("exportJsonBtn")?.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ru-cse-21-exam-radar-backup.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("ব্যাকআপ JSON ডাউনলোড হয়েছে");
  });

  document.getElementById("importJsonInput")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        if (typeof parsed !== "object" || parsed === null) throw new Error("invalid");
        state = Object.assign(structuredClone(DEFAULT_STATE), parsed);
        applyTheme();
        saveState();
        switchTab(state.activeTab || "overview");
        showToast("ব্যাকআপ ইমপোর্ট সম্পন্ন হয়েছে");
      } catch {
        showToast("ভুল JSON ফাইল — ইমপোর্ট করা যায়নি");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  // Attendance inputs
  ["attFullMarks", "attTotal", "attPresent"].forEach(id => {
    document.getElementById(id)?.addEventListener("input", calcAttendance);
    document.getElementById(id)?.addEventListener("change", calcAttendance);
  });

  // Notes auto-save
  document.getElementById("noteCourseSelect")?.addEventListener("change", (e) => {
    const area = document.getElementById("noteTextarea");
    if (area) area.value = state.courseNotes[e.target.value] || "";
  });
  document.getElementById("noteTextarea")?.addEventListener("input", (e) => {
    const sel = document.getElementById("noteCourseSelect");
    if (!sel) return;
    state.courseNotes[sel.value] = e.target.value;
    saveState();
    const st = document.getElementById("noteSaveStatus");
    if (st) st.textContent = `সেভ হয়েছে (${sel.value})`;
  });

  // Global delegated click handler
  document.body.addEventListener("click", (e) => {
    const navBtn = e.target.closest(".nav-tab");
    if (navBtn) {
      switchTab(navBtn.getAttribute("data-tab"));
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const jumpBtn = e.target.closest("[data-jump-tab]");
    if (jumpBtn) {
      switchTab(jumpBtn.getAttribute("data-jump-tab"));
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const printBtn = e.target.closest("[data-print-target]");
    if (printBtn) {
      const target = printBtn.getAttribute("data-print-target");
      printDialog?.close();
      switchTab(target);
      setTimeout(() => window.print(), 200);
      return;
    }

    const courseCard = e.target.closest("[data-open-course]");
    if (courseCard) {
      const code = courseCard.getAttribute("data-open-course");
      const type = courseCard.getAttribute("data-course-type");
      if (type === "lab") {
        state.selectedLab = code;
        switchTab("labs");
      } else {
        state.selectedSubject = code;
        state.archiveYear = "all";
        state.archiveSearch = "";
        switchTab("radar");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const subPill = e.target.closest("[data-select-subject]");
    if (subPill) {
      state.selectedSubject = subPill.getAttribute("data-select-subject");
      state.archiveYear = "all";
      state.archiveSearch = "";
      saveState();
      renderRadar();
      return;
    }

    const subTab = e.target.closest("[data-subtab]");
    if (subTab) {
      state.radarSubTab = subTab.getAttribute("data-subtab");
      saveState();
      renderRadar();
      return;
    }

    if (e.target.closest("#toggleHotBtn")) {
      state.onlyHot202425 = !state.onlyHot202425;
      saveState();
      renderRadar();
      return;
    }

    const tierBtn = e.target.closest("[data-tier-filter]");
    if (tierBtn) {
      state.tierFilter = tierBtn.getAttribute("data-tier-filter");
      saveState();
      renderRadar();
      return;
    }

    if (e.target.closest("#addCustomQBtn")) {
      handleAddCustomQuestion();
      return;
    }

    const delBtn = e.target.closest(".del-custom-btn");
    if (delBtn) {
      const id = delBtn.getAttribute("data-del-id");
      state.customQuestions = state.customQuestions.filter(q => q.id !== id);
      delete state.donePastQs[id];
      saveState();
      renderRadar();
      showToast("প্রশ্ন মুছে ফেলা হয়েছে");
      return;
    }

    const labPill = e.target.closest("[data-select-lab]");
    if (labPill) {
      state.selectedLab = labPill.getAttribute("data-select-lab");
      saveState();
      renderLabs();
      return;
    }

    const copyBtn = e.target.closest(".copy-code-btn");
    if (copyBtn) {
      const id = copyBtn.getAttribute("data-copy-id");
      const codeEl = document.getElementById(`labCode_${id}`);
      if (codeEl) copyTextToClipboard(codeEl.textContent || "");
      return;
    }

    const resPill = e.target.closest("[data-res-filter]");
    if (resPill) {
      state.resourceFilter = resPill.getAttribute("data-res-filter");
      saveState();
      renderResources();
      return;
    }
  });

  // Global delegated input & change handlers (in-place DOM updates!)
  document.body.addEventListener("input", (e) => {
    if (e.target.id === "archiveSearchInput") {
      state.archiveSearch = e.target.value;
      const cursor = e.target.selectionStart;
      renderArchiveSubTab(document.getElementById("radarSubContent"), RADAR_DATA[state.selectedSubject]);
      const next = document.getElementById("archiveSearchInput");
      if (next) {
        next.focus();
        next.setSelectionRange(cursor, cursor);
      }
    } else if (e.target.classList.contains("sgpa-input")) {
      const code = e.target.getAttribute("data-sgpa-code");
      state.sgpaMarks[code] = Number(e.target.value || 0);
      saveState();
      updateSgpaReadout();
    }
  });

  document.body.addEventListener("change", (e) => {
    if (e.target.id === "archiveYearSelect") {
      state.archiveYear = e.target.value;
      renderArchiveSubTab(document.getElementById("radarSubContent"), RADAR_DATA[state.selectedSubject]);
    } else if (e.target.classList.contains("matrix-check")) {
      const id = e.target.getAttribute("data-topic-id");
      state.masteredTopics[id] = e.target.checked;
      document.getElementById(`matrixRow_${id}`)?.classList.toggle("is-done", e.target.checked);
      saveState();
    } else if (e.target.classList.contains("pred-check")) {
      const id = e.target.getAttribute("data-pred-id");
      state.donePredictions[id] = e.target.checked;
      document.getElementById(`predCard_${id}`)?.classList.toggle("is-done", e.target.checked);
      const lbl = document.getElementById(`predLabel_${id}`);
      if (lbl) {
        lbl.classList.toggle("is-checked", e.target.checked);
        const span = lbl.querySelector("span");
        if (span) span.textContent = e.target.checked ? "অনুশীলন সম্পন্ন" : "খাতায় সমাধান হলে টিক দিন";
      }
      saveState();
    } else if (e.target.classList.contains("past-check")) {
      const id = e.target.getAttribute("data-past-id");
      state.donePastQs[id] = e.target.checked;
      document.getElementById(`pastItem_${id}`)?.classList.toggle("is-done", e.target.checked);
      saveState();
    } else if (e.target.classList.contains("lab-check")) {
      const id = e.target.getAttribute("data-lab-id");
      state.doneLabs[id] = e.target.checked;
      document.getElementById(`labCard_${id}`)?.classList.toggle("is-done", e.target.checked);
      const lbl = document.getElementById(`labLabel_${id}`);
      if (lbl) {
        lbl.classList.toggle("is-checked", e.target.checked);
        const span = lbl.querySelector("span");
        if (span) span.textContent = e.target.checked ? "প্র্যাকটিস সম্পন্ন" : "কোড রান/বোঝা হলে টিক দিন";
      }
      saveState();
    }
  });

  // IME-safe Enter key handler (safe for Bengali Avro keyboard!)
  document.body.addEventListener("keydown", (e) => {
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === "Enter" && (e.target.id === "customQText" || e.target.id === "customQTag")) {
      e.preventDefault();
      handleAddCustomQuestion();
    }
  });
});
