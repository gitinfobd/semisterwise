"use strict";

// ============================================================================
// RU CSE 2·1 Exam Radar — Application Logic (v7.0)
// 208 Easy-English exam-script answers w/ Bangla guides (কী·কেন·কীভাবে & ট্রিক),
// Dynamic 60-day full-syllabus routine (direct Book PDFs + real playlist class numbers + deep practice jumps),
// 14 A4 PDFs, verified playlists & PDF bookmarks. Pure ES6, zero var, strict equality, full HTML escaping.
// ============================================================================

const RADAR_DATA = Object.assign({}, RADAR_PART_1, RADAR_PART_2);
const ANSWERS_DATA = Object.assign(
  {},
  typeof ANSWERS_CS1 !== "undefined" ? ANSWERS_CS1 : {},
  typeof ANSWERS_CS2 !== "undefined" ? ANSWERS_CS2 : {},
  typeof ANSWERS_STAT_ACCO !== "undefined" ? ANSWERS_STAT_ACCO : {}
);
const GUIDES_DATA = typeof TOP10_GUIDES !== "undefined" ? TOP10_GUIDES : {};
const PAPERS_DATA = {
  CSE2121: typeof PAPERS_CSE2121 !== "undefined" ? PAPERS_CSE2121 : [],
  CSE2111: typeof PAPERS_CSE2111 !== "undefined" ? PAPERS_CSE2111 : [],
  CSE2131: typeof PAPERS_CSE2131 !== "undefined" ? PAPERS_CSE2131 : [],
  MATH2131: typeof PAPERS_MATH2131 !== "undefined" ? PAPERS_MATH2131 : [],
  STAT2111: typeof PAPERS_STAT2111 !== "undefined" ? PAPERS_STAT2111 : [],
  ACCO2111: typeof PAPERS_ACCO2111 !== "undefined" ? PAPERS_ACCO2111 : []
};
const ROUTINE_DATA = typeof ROUTINE_60 !== "undefined" ? ROUTINE_60 : { phases: [], days: [] };
const THEORY_CODES = CURRICULUM_DATA.courses.filter(c => c.type === "theory").map(c => c.code);
const LAB_CODES = LABS_DATA.map(l => l.code);
const STORAGE_KEY = "ru_cse_21_radar_v4"; // kept for seamless backward compatibility

const MATRIX_CLASS_MAP = {
  // CSE2121
  ds_ll: { label: "বাংলা", url: "https://www.youtube.com/watch?v=4bp9xAqddao" },
  ds_graph_rep: { label: "বাংলা", url: "https://www.youtube.com/watch?v=0L6WPq3bT9w" },
  ds_bfs_dfs: { label: "বাংলা", url: "https://www.youtube.com/watch?v=shd5A35nAlQ" },
  ds_tree_trav: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=XRcC7bAtL3c" },
  ds_heap: { label: "বাংলা", url: "https://www.youtube.com/watch?v=9Qsgv--78L0" },
  ds_recursion: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=WVhyvblORNE" },
  ds_stack_polish: { label: "বাংলা", url: "https://www.youtube.com/watch?v=92TmPsNRjwk" },
  ds_hash: { label: "বাংলা", url: "https://www.youtube.com/watch?v=kWAkC198Mus" },
  ds_bst: { label: "বাংলা", url: "https://www.youtube.com/watch?v=hEa-TnV-tg0" },
  ds_warshall_huff: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=pgNE06YbDZ8" },
  ds_array_bs: { label: "বাংলা", url: "https://www.youtube.com/watch?v=RX1VFaDgz6A" },
  // CSE2111
  dsd_kmap: { label: "বাংলা", url: "https://www.youtube.com/watch?v=lL64e062PN4" },
  dsd_adder_bcd: { label: "বাংলা", url: "https://www.youtube.com/watch?v=fauYE4riy0s" },
  dsd_mux_enc: { label: "বাংলা", url: "https://www.youtube.com/watch?v=pN3EAYGKc1w" },
  dsd_hdl: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=SlAL_iGgG08" },
  dsd_counter: { label: "ক্লাস", url: "https://www.youtube.com/watch?v=dIianWwz-Fw" },
  dsd_shift: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=NjMX4hohyRI" },
  dsd_ff: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=IrbF3ew0Qxs" },
  dsd_code: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=V5Iu52tbZEQ" },
  dsd_mem_pla: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=-0gGLbXN9AY" },
  dsd_comp_mult: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=wysI90Xtxvc" },
  // CSE2131
  dm_poset: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=Fg8U7mb_SOo" },
  dm_warshall: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=Hu4pEt-TGJo" },
  dm_prop_quant: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=7zjhic8uTR4" },
  dm_euler_ham: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=FoiLXsV-bnI" },
  dm_graph_bip: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=Led6YwVxko0" },
  dm_tree_span: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=h6cUkkaKNHw" },
  dm_inference: { label: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgH5QX0i9K3rYy9DVhk28m8enSo8xxiZ3" },
  dm_rel_props: { label: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiH2wwES9vPWsEL6ipTaUSl3" },
  dm_fn_set: { label: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfJ27O0dvuMwafS3X8CecqUg" },
  dm_dnf_dijk: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=Gd92jSu_cZk" },
  // MATH2131
  m_ode_basic: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=bjJZKTrCBNw" },
  m_homog_exact: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=Ecc7SHqymPo" },
  m_power_series: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=qCottDAh07Q" },
  m_farm_sd: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=gLIyYFPoXpc" },
  m_higher_ode: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=bTeWAkfPbYY" },
  m_lpp_opt: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=2EvC1v1FI2k" },
  m_partial_grad: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=GrlqXl3xnPk" },
  m_extrema_lagr: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=XbfgdTX51yk" },
  m_convex_sqp: { label: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfLewoQPYjgg7SMBLjSV704v" },
  // STAT2111
  st_cont: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=-yyw-FT2iPM" },
  st_nonparam: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=eJHnA5aYk9E" },
  st_dist: { label: "বাংলা", url: "https://www.youtube.com/watch?v=Xb6ldBKUBMM" },
  st_est_mle: { label: "বাংলা", url: "https://www.youtube.com/watch?v=1y8ef8vViUI" },
  st_hypo: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=v6x5dTl1yaA" },
  // ACCO2111
  ac_biz: { label: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLnyJK8kcdCdvKDr0zbjZMBkkY2dah8P_l" },
  ac_journal: { label: "বাংলা", url: "https://www.youtube.com/watch?v=sryclr8C9sc" },
  ac_tb: { label: "বাংলা", url: "https://www.youtube.com/watch?v=MQ6xYhA4aMo" },
  ac_mgmt: { label: "বাংলা", url: "https://www.youtube.com/watch?v=XFvl868AclY" },
  ac_cashbook: { label: "বাংলা", url: "https://www.youtube.com/watch?v=LsgjJtzsWwg" },
  ac_worksheet: { label: "বাংলা", url: "https://www.youtube.com/watch?v=BlsZ0WdCzTY" },
  ac_layout: { label: "হিন্দি", url: "https://www.youtube.com/watch?v=IOEOyrPYrB0" },
  ac_cvp_cost: { label: "বাংলা", url: "https://www.youtube.com/watch?v=C1CABIAya5g" },
  ac_tabular: { label: "বাংলা", url: "https://www.youtube.com/watch?v=1Jf_lkXo1Uk" }
};

const DEFAULT_STATE = {
  theme: "dark",
  activeTab: "overview",
  selectedSubject: "CSE2121",
  radarSubTab: "top10",
  starFilter: "all",
  expandAllAnswers: false,
  onlyHot202425: false,
  tierFilter: "all",
  archiveYear: "all",
  archiveStarFilter: "all",
  expandAllArchive: false,
  archiveSearch: "",
  routinePhaseFilter: "all",
  routineCourseFilter: "all",
  routineOnlyPending: false,
  routineStartDate: "",
  routinePace: 1,
  selectedLab: "CSE2122",
  resourceFilter: "all",
  resourceLangFilter: "all",
  bookBookmarks: {},
  masteredTopics: {},
  donePredictions: {},
  donePastQs: {},
  doneDays60: {},
  doneRoutineParts: {},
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
    const merged = Object.assign(structuredClone(DEFAULT_STATE), parsed);
    if (!Array.isArray(merged.customQuestions)) merged.customQuestions = [];
    if (typeof merged.bookBookmarks !== "object" || merged.bookBookmarks === null) {
      merged.bookBookmarks = {};
    }
    if (typeof merged.doneDays60 !== "object" || merged.doneDays60 === null) {
      merged.doneDays60 = {};
    }
    if (typeof merged.doneRoutineParts !== "object" || merged.doneRoutineParts === null) {
      merged.doneRoutineParts = {};
    }
    if (![1, 2, 3].includes(Number(merged.routinePace))) {
      merged.routinePace = 1;
    }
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

function formatRichText(value) {
  return escapeHtml(value)
    .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`\n]+)`/g, "<code class=\"inline-code\">$1</code>")
    .replace(/\n/g, "<br>");
}

function renderStars(count) {
  const n = Math.max(1, Math.min(5, Number(count) || 3));
  return "★".repeat(n) + "☆".repeat(5 - n);
}

function starLabel(count) {
  if (count >= 5) return "Must-Do";
  if (count === 4) return "High";
  if (count === 3) return "Medium";
  return "Optional";
}

function starBadgeClass(count) {
  if (count >= 5) return "stars-5";
  if (count === 4) return "stars-4";
  if (count === 3) return "stars-3";
  return "stars-2";
}

function renderGuideBoxHtml(k3, trick, tip) {
  if (!k3 && !trick && !tip) return "";
  return `
    <div class="guide-box">
      ${k3 ? `<div class="guide-row guide-k3"><strong>কী · কেন · কীভাবে:</strong> ${formatRichText(k3)}</div>` : ""}
      ${trick ? `<div class="guide-row guide-trick"><strong>মনে রাখার ট্রিক:</strong> ${formatRichText(trick)}</div>` : ""}
      ${tip ? `<div class="guide-row guide-marks"><strong>ফুল মার্কস চেকলিস্ট:</strong> ${formatRichText(tip)}</div>` : ""}
    </div>
  `;
}

function langBadgeClass(lang) {
  if (String(lang).includes("বাংলা")) return "lang-bn";
  if (String(lang).includes("হিন্দি") || String(lang).includes("উর্দু")) return "lang-hi";
  return "lang-other";
}

function matchesLangFilter(lang) {
  if (state.resourceLangFilter === "all") return true;
  if (state.resourceLangFilter === "বাংলা") return String(lang).includes("বাংলা");
  if (state.resourceLangFilter === "হিন্দি") return String(lang).includes("হিন্দি") || String(lang).includes("উর্দু");
  return true;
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

  const rBadge = document.getElementById("routineStatsBadge");
  if (rBadge && Array.isArray(ROUTINE_DATA.days)) {
    const rTotal = ROUTINE_DATA.days.length || 60;
    const rDone = ROUTINE_DATA.days.filter(d => state.doneDays60[d.day]).length;
    const rPct = rTotal > 0 ? Math.round((rDone / rTotal) * 100) : 0;
    rBadge.textContent = `${rDone}/${rTotal} দিন (${rPct}%)`;
  }
}

function renderPdfDialogList() {
  const box = document.getElementById("pdfDownloadList");
  if (!box || !Array.isArray(CURRICULUM_DATA.pdfDownloads)) return;
  const groups = [
    { key: "master", label: "মাস্টার ও ৬০ দিনের রুটিন PDF" },
    { key: "past", label: "বিগত ৩–৪ বছরের পূর্ণ সমাধান PDF (১৪৮টি প্রশ্ন)" },
    { key: "top10", label: "টপ ১০ সাজেশন Answer Book PDF (৬০টি প্রশ্ন)" }
  ];
  box.innerHTML = groups.map(g => {
    const items = CURRICULUM_DATA.pdfDownloads.filter(it => (it.group || "top10") === g.key);
    if (items.length === 0) return "";
    return `
      <div class="pdf-group-label">${escapeHtml(g.label)}</div>
      ${items.map(item => `
        <a class="pdf-dl-item ${item.code === "MASTER" ? "is-master" : ""}" href="${escapeHtml(item.url)}" download>
          <div>
            <strong>${escapeHtml(item.title)}</strong>
            <div class="muted small">${escapeHtml(item.subtitle)}</div>
          </div>
          <span class="btn btn-primary btn-sm">⬇ PDF</span>
        </a>
      `).join("")}
    `;
  }).join("");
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
  else if (tabId === "routine") renderRoutine();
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
// TAB 2: EXAM RADAR (TOP 10 Q&A / MATRIX / ARCHIVE / ROADMAP)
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

function renderAnswerSections(sections) {
  return sections.map(sec => {
    const head = sec.heading ? `<div class="ans-heading">${escapeHtml(sec.heading)}</div>` : "";
    if (sec.type === "text") {
      return `<div class="ans-section">${head}<p class="ans-text">${formatRichText(sec.content)}</p></div>`;
    }
    if (sec.type === "steps") {
      const items = (sec.items || []).map(it => `<li>${formatRichText(it)}</li>`).join("");
      return `<div class="ans-section">${head}<ol class="ans-steps">${items}</ol></div>`;
    }
    if (sec.type === "table") {
      const ths = (sec.headers || []).map(h => `<th>${escapeHtml(h)}</th>`).join("");
      const trs = (sec.rows || []).map(r => `<tr>${r.map(c => `<td>${formatRichText(c)}</td>`).join("")}</tr>`).join("");
      return `<div class="ans-section">${head}<div class="ans-table-wrap"><table class="ans-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div></div>`;
    }
    if (sec.type === "code") {
      return `<div class="ans-section">${head}<pre class="code-block"><code>${escapeHtml(sec.content)}</code></pre></div>`;
    }
    return "";
  }).join("");
}

function renderTop10SubTab(container, data) {
  const code = state.selectedSubject;
  const pdfBanner = `
    <div class="pdf-banner">
      <div>
        <h3>${escapeHtml(code)} — খাতায় লেখার মতো Answer Book PDF (5★ রেটিংসহ)</h3>
        <p class="muted small">সব প্রমাণ, ছক, জাবেদা, সমাধান ও C/Verilog কোডসহ অফলাইন A4 PDF সরাসরি ডাউনলোড করুন।</p>
      </div>
      <div class="pdf-btn-row">
        <a class="btn btn-primary btn-sm" href="pdfs/${escapeHtml(code)}-Answer-Book.pdf" download>⬇ ${escapeHtml(code)} Answer PDF</a>
        <a class="btn btn-subtle btn-sm" href="pdfs/RU-CSE-2-1-Master-Answer-Book.pdf" download>⬇ সব ৬ কোর্স Master PDF</a>
      </div>
    </div>
  `;

  const withStars = data.top10.map(p => {
    const ans = ANSWERS_DATA[p.id];
    const stars = ans ? ans.stars : (p.tier === "S" ? 5 : p.tier === "A" ? 4 : 3);
    return { p, ans, stars };
  });

  const c5 = withStars.filter(x => x.stars === 5).length;
  const c4 = withStars.filter(x => x.stars === 4).length;
  const c3 = withStars.filter(x => x.stars === 3).length;

  const filtered = withStars.filter(x => state.starFilter === "all" || String(x.stars) === state.starFilter);

  const filterBar = `
    <div class="filter-bar">
      <div class="filter-group">
        <button type="button" class="pill ${state.starFilter === "all" ? "is-active" : ""}" data-star-filter="all">সব (${withStars.length})</button>
        <button type="button" class="pill ${state.starFilter === "5" ? "is-active" : ""}" data-star-filter="5">★★★★★ (${c5})</button>
        <button type="button" class="pill ${state.starFilter === "4" ? "is-active" : ""}" data-star-filter="4">★★★★☆ (${c4})</button>
        <button type="button" class="pill ${state.starFilter === "3" ? "is-active" : ""}" data-star-filter="3">★★★☆☆ (${c3})</button>
      </div>
      <button type="button" class="btn btn-subtle btn-sm" id="toggleExpandAllBtn">
        ${state.expandAllAnswers ? "সব উত্তর বন্ধ করুন" : "সব উত্তর একসাথে খুলুন"}
      </button>
    </div>
  `;

  if (filtered.length === 0) {
    container.innerHTML = pdfBanner + filterBar + `<div class="empty-state">এই স্টার রেটিংয়ে কোনো প্রশ্ন নেই।</div>`;
    return;
  }

  container.innerHTML = pdfBanner + filterBar + `
    <div class="pred-grid">
      ${filtered.map(({ p, ans, stars }) => {
        const done = !!state.donePredictions[p.id];
        const starCls = starBadgeClass(stars);
        const guide = GUIDES_DATA[p.id] || null;
        const bodyHtml = ans && Array.isArray(ans.sections)
          ? renderAnswerSections(ans.sections)
          : `<div class="ans-text">${escapeHtml(p.solutionKey)}</div>`;
        const guideHtml = renderGuideBoxHtml(guide?.kiKenoKivabe, guide?.memorizeTrick, ans?.examTip);
        const marksText = ans?.marksSplit || `${p.marks} নম্বর`;

        return `
          <article id="predCard_${escapeHtml(p.id)}" class="pred-card ${done ? "is-done" : ""}" data-stars="${stars}">
            <div class="pred-head">
              <div style="display:flex;gap:0.5rem;align-items:center;flex-wrap:wrap">
                <span class="rank-num">#${String(p.rank).padStart(2, "0")}</span>
                <span class="star-badge ${starCls}">${renderStars(stars)} ${stars}/5 · ${escapeHtml(starLabel(stars))}</span>
              </div>
              <div style="display:flex;gap:0.4rem;align-items:center">
                <span class="muted small mono">${escapeHtml(marksText)}</span>
                <span class="tier tier-${escapeHtml(p.tier)}">${escapeHtml(p.tier)}-Tier</span>
              </div>
            </div>
            <p class="pred-q">${escapeHtml(p.question)}</p>
            <div class="pred-reason">
              <div><strong>কেন আসবে:</strong> ${escapeHtml(p.reason)}</div>
            </div>
            <details class="sol-box answer-box" ${state.expandAllAnswers ? "open" : ""}>
              <summary>Exam-Script Answer (Easy English) + বাংলায় কী·কেন·কীভাবে ও ট্রিক দেখুন</summary>
              <div class="sol-content">${bodyHtml}${guideHtml}</div>
            </details>
            ${(ans?.video || ans?.playlist) ? `
              <div class="ans-video-row">
                ${ans.video ? `<a class="inline-class-chip" href="${escapeHtml(ans.video.url)}" target="_blank" rel="noopener noreferrer">▶ ক্লাস (${escapeHtml(ans.video.lang)}): ${escapeHtml(ans.video.title)} ↗</a>` : ""}
                ${ans.playlist ? `<a class="inline-class-chip is-playlist" href="${escapeHtml(ans.playlist.url)}" target="_blank" rel="noopener noreferrer">📚 ফুল প্লেলিস্ট (${escapeHtml(ans.playlist.lang)}): ${escapeHtml(ans.playlist.title)} ↗</a>` : ""}
              </div>
            ` : ""}
            <label class="check-row ${done ? "is-checked" : ""}" id="predLabel_${escapeHtml(p.id)}">
              <input type="checkbox" class="pred-check" data-pred-id="${escapeHtml(p.id)}" ${done ? "checked" : ""}>
              <span>${done ? "খাতায় সমাধান সম্পন্ন" : "খাতায় সমাধান হলে টিক দিন"}</span>
            </label>
          </article>
        `;
      }).join("")}
    </div>
  `;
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
    const cls = MATRIX_CLASS_MAP[row.id];
    const yearCells = data.years.map(y => {
      const val = row.hits[y] || "—";
      const empty = val === "—";
      return `<td class="hit-cell ${empty ? "is-empty" : ""}">${escapeHtml(val)}</td>`;
    }).join("");
    return `
      <tr id="matrixRow_${escapeHtml(row.id)}" class="${done ? "is-done" : ""}">
        <td class="col-topic">
          <div class="topic-cell-inner">
            <input type="checkbox" class="matrix-check" data-topic-id="${escapeHtml(row.id)}" ${done ? "checked" : ""} aria-label="${escapeHtml(row.topic)} সম্পন্ন">
            <div>
              <div class="topic-title">${escapeHtml(row.topic)}</div>
              <div class="topic-meta">
                <span class="tier tier-${escapeHtml(row.tier)}">${escapeHtml(row.tier)}-Tier</span>
                ${row.recentHot ? `<span class="tier tier-S">HOT</span>` : ""}
                ${cls ? `<a class="topic-class-chip" href="${escapeHtml(cls.url)}" target="_blank" rel="noopener noreferrer">▶ ${escapeHtml(cls.label)} ↗</a>` : ""}
              </div>
              <div class="topic-note">${escapeHtml(row.note)}</div>
            </div>
          </div>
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

function renderPaperPartsHtml(parts) {
  return (parts || []).map(part => {
    let tableHtml = "";
    if (part.table && Array.isArray(part.table.headers)) {
      const ths = part.table.headers.map(h => `<th>${escapeHtml(h)}</th>`).join("");
      const trs = (part.table.rows || []).map(r => `<tr>${r.map(c => `<td>${formatRichText(c)}</td>`).join("")}</tr>`).join("");
      tableHtml = `<div class="ans-table-wrap"><table class="ans-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
    }
    const codeHtml = part.code ? `<pre class="code-block"><code>${escapeHtml(part.code)}</code></pre>` : "";
    return `
      <div class="part-block">
        <div class="ans-heading"><span class="part-label">${escapeHtml(part.label)}</span>${escapeHtml(part.title)}</div>
        ${part.body ? `<p class="ans-text">${formatRichText(part.body)}</p>` : ""}
        ${tableHtml}
        ${codeHtml}
      </div>
    `;
  }).join("");
}

function renderArchiveSubTab(container, data) {
  if (!container || !data) return;
  const code = state.selectedSubject;
  const solvedSets = Array.isArray(PAPERS_DATA[code]) ? PAPERS_DATA[code] : [];
  const totalSolvedQs = solvedSets.reduce((sum, s) => sum + (s.questions?.length || 0), 0);
  const customForCourse = state.customQuestions.filter(q => q.course === code);

  const missing2025Note = code === "CSE2131"
    ? " · নোট: ২০২৫ প্রশ্নপত্র মূল PDF-এ ছিল না, তাই ২০২২–২০২৪ সেটভিত্তিক পূর্ণ সমাধান দেওয়া হয়েছে।"
    : "";

  const pdfBanner = `
    <div class="pdf-banner">
      <div>
        <h3>${escapeHtml(code)} — বিগত ৩–৪ বছরের পূর্ণ সমাধান (${totalSolvedQs}টি প্রশ্ন · বাংলা ট্রিকসহ)</h3>
        <p class="muted small">সেটভিত্তিক প্রতিটি প্রশ্নের খাতায় লেখার মতো উত্তর, রিপিটেশন স্টার রেটিং, কী·কেন·কীভাবে ও মনে রাখার ট্রিক${escapeHtml(missing2025Note)}</p>
      </div>
      <div class="pdf-btn-row">
        <a class="btn btn-primary btn-sm" href="pdfs/${escapeHtml(code)}-Past-Papers-Solved.pdf" download>⬇ ${escapeHtml(code)} Past-Paper PDF</a>
        <a class="btn btn-subtle btn-sm" href="pdfs/RU-CSE-2-1-Master-Answer-Book.pdf" download>⬇ Master Top-10 PDF</a>
      </div>
    </div>
  `;

  const allSolvedQs = solvedSets.flatMap(s => s.questions || []);
  const starCounts = {
    5: allSolvedQs.filter(q => q.stars === 5).length,
    4: allSolvedQs.filter(q => q.stars === 4).length,
    3: allSolvedQs.filter(q => q.stars === 3).length,
    2: allSolvedQs.filter(q => q.stars <= 2).length
  };

  const yearOpts = ["all", ...solvedSets.map(s => s.year)];
  if (customForCourse.length > 0) yearOpts.push("custom");
  const qLower = state.archiveSearch.trim().toLowerCase();

  const controlsHtml = `
    <div class="filter-bar">
      <div class="filter-group">
        <select id="archiveYearSelect" style="width:auto" aria-label="সাল নির্বাচন করুন">
          ${yearOpts.map(y => {
            const lbl = y === "all" ? `সকল বছর (${totalSolvedQs})` : y === "custom" ? `আমার কাস্টম (${customForCourse.length})` : escapeHtml(y);
            return `<option value="${escapeHtml(y)}" ${state.archiveYear === y ? "selected" : ""}>${lbl}</option>`;
          }).join("")}
        </select>
        <input id="archiveSearchInput" type="text" placeholder="প্রশ্ন, উত্তর বা ট্রিক খুঁজুন..." value="${escapeHtml(state.archiveSearch)}" style="width:14.5rem">
      </div>
      <button type="button" class="btn btn-subtle btn-sm" id="toggleExpandArchiveBtn">
        ${state.expandAllArchive ? "সব সমাধান বন্ধ করুন" : "সব সমাধান খুলুন"}
      </button>
    </div>
    <div class="filter-bar">
      <div class="filter-group">
        <button type="button" class="pill ${state.archiveStarFilter === "all" ? "is-active" : ""}" data-archive-star="all">সব (${totalSolvedQs})</button>
        <button type="button" class="pill ${state.archiveStarFilter === "5" ? "is-active" : ""}" data-archive-star="5">★★★★★ (${starCounts[5]})</button>
        <button type="button" class="pill ${state.archiveStarFilter === "4" ? "is-active" : ""}" data-archive-star="4">★★★★☆ (${starCounts[4]})</button>
        <button type="button" class="pill ${state.archiveStarFilter === "3" ? "is-active" : ""}" data-archive-star="3">★★★☆☆ (${starCounts[3]})</button>
        ${starCounts[2] > 0 ? `<button type="button" class="pill ${state.archiveStarFilter === "2" ? "is-active" : ""}" data-archive-star="2">★★☆☆☆ (${starCounts[2]})</button>` : ""}
      </div>
    </div>

    <div class="custom-q-form">
      <input id="customQTag" type="text" placeholder="সাল / CT (যেমন: CT-2)">
      <input id="customQText" type="text" placeholder="আপনার স্যার বা কলেজের নতুন প্রশ্ন এখানে যোগ করুন...">
      <button id="addCustomQBtn" type="button" class="btn btn-primary">প্রশ্ন যোগ করুন</button>
    </div>
  `;

  const customCardHtml = (customForCourse.length > 0 && (state.archiveYear === "all" || state.archiveYear === "custom"))
    ? (() => {
        const filteredCustom = customForCourse.filter(it => qLower === "" || it.text.toLowerCase().includes(qLower) || (it.tag || "").toLowerCase().includes(qLower));
        if (filteredCustom.length === 0) return "";
        return `
          <article class="archive-year-card">
            <div class="archive-year-head">
              <h3>আমার যোগ করা প্রশ্ন</h3>
              <span class="muted small">${filteredCustom.length}টি কাস্টম/CT প্রশ্ন</span>
            </div>
            <div class="archive-q-list">
              ${filteredCustom.map(q => {
                const done = !!state.donePastQs[q.id];
                return `
                  <div class="archive-q-item ${done ? "is-done" : ""}" id="pastItem_${escapeHtml(q.id)}">
                    <input type="checkbox" class="past-check" data-past-id="${escapeHtml(q.id)}" ${done ? "checked" : ""}>
                    <span style="flex:1"><strong style="color:var(--accent)">[${escapeHtml(q.tag)}]</strong> ${escapeHtml(q.text)}</span>
                    <button type="button" class="btn btn-danger-outline btn-sm del-custom-btn" data-del-id="${escapeHtml(q.id)}">মুছুন</button>
                  </div>
                `;
              }).join("")}
            </div>
          </article>
        `;
      })()
    : "";

  const filteredSets = solvedSets.filter(s => state.archiveYear === "all" || s.year === state.archiveYear).map(s => {
    const qs = (s.questions || []).filter(q => {
      if (state.archiveStarFilter !== "all") {
        const want = Number(state.archiveStarFilter);
        if (want === 2 ? q.stars > 2 : q.stars !== want) return false;
      }
      if (qLower === "") return true;
      const blob = [
        q.qNo, q.question, q.repeatBadge,
        ...(q.parts || []).map(p => `${p.title} ${p.body || ""}`),
        q.guide?.kiKenoKivabe || "", q.guide?.memorizeTrick || "", q.guide?.fullMarksTip || ""
      ].join(" ").toLowerCase();
      return blob.includes(qLower);
    });
    return { year: s.year, meta: s.meta, qs };
  }).filter(s => s.qs.length > 0);

  const solvedHtml = filteredSets.map(set => `
    <article class="archive-year-card">
      <div class="archive-year-head">
        <h3>${escapeHtml(code)} · ${escapeHtml(set.year)} প্রশ্নপত্র ও পূর্ণ সমাধান</h3>
        <span class="muted small">${escapeHtml(set.meta)} · ${set.qs.length}টি প্রশ্ন</span>
      </div>
      <div class="archive-q-list">
        ${set.qs.map(q => {
          const done = !!state.donePastQs[q.id];
          const stars = Math.max(1, Math.min(5, Number(q.stars) || 3));
          const starCls = starBadgeClass(stars);
          const partsHtml = renderPaperPartsHtml(q.parts);
          const guideHtml = renderGuideBoxHtml(q.guide?.kiKenoKivabe, q.guide?.memorizeTrick, q.guide?.fullMarksTip);
          return `
            <div class="paper-q-card ${done ? "is-done" : ""}" id="pastItem_${escapeHtml(q.id)}">
              <div class="pred-head">
                <div style="display:flex;gap:0.45rem;align-items:center;flex-wrap:wrap">
                  <span class="rank-num">${escapeHtml(set.year)} · ${escapeHtml(q.qNo)}</span>
                  <span class="repeat-badge">${escapeHtml(q.repeatBadge)}</span>
                </div>
                <span class="star-badge ${starCls}">${renderStars(stars)} ${stars}/5</span>
              </div>
              <p class="pred-q">${escapeHtml(q.question)}</p>
              <details class="sol-box answer-box" ${state.expandAllArchive ? "open" : ""}>
                <summary>Exam-Script Answer (Easy English) + বাংলায় কী·কেন·কীভাবে ও ট্রিক দেখুন</summary>
                <div class="sol-content">${partsHtml}${guideHtml}</div>
              </details>
              <label class="check-row ${done ? "is-checked" : ""}" id="pastLabel_${escapeHtml(q.id)}">
                <input type="checkbox" class="past-check" data-past-id="${escapeHtml(q.id)}" ${done ? "checked" : ""}>
                <span>${done ? "খাতায় অনুশীলন সম্পন্ন" : "সমাধান অনুশীলন হলে টিক দিন"}</span>
              </label>
            </div>
          `;
        }).join("")}
      </div>
    </article>
  `).join("");

  if (!customCardHtml && !solvedHtml) {
    container.innerHTML = pdfBanner + controlsHtml + `<div class="empty-state">এই ফিল্টারে কোনো প্রশ্ন পাওয়া যায়নি। সাল, স্টার বা সার্চ পরিবর্তন করুন।</div>`;
    return;
  }

  container.innerHTML = pdfBanner + controlsHtml + customCardHtml + solvedHtml;
}

// ============================================================================
// TAB: DYNAMIC 60-DAY FULL-SYLLABUS ROUTINE (BOOKS + CLASSES + DEEP LINKS)
// ============================================================================
function getEffectiveStartDate() {
  if (state.routineStartDate && /^\d{4}-\d{2}-\d{2}$/.test(state.routineStartDate)) {
    const [y, m, d] = state.routineStartDate.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function toIsoDate(dt) {
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, "0");
  const d = String(dt.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatDayDateBn(startDate, dayNum, pace) {
  const dt = new Date(startDate.getTime());
  const offsetDays = Math.floor((dayNum - 1) / pace);
  dt.setDate(dt.getDate() + offsetDays);
  try {
    return dt.toLocaleDateString("bn-BD", { day: "numeric", month: "short" });
  } catch {
    return toIsoDate(dt);
  }
}

function openDeepLink(type, course, id) {
  if (!type || !course || !id) return;
  if (type === "paper") {
    state.selectedSubject = course;
    state.radarSubTab = "archive";
    state.archiveYear = "all";
    state.archiveStarFilter = "all";
    state.archiveSearch = "";
    switchTab("radar");
    const card = document.getElementById(`pastItem_${id}`);
    if (card) {
      const det = card.querySelector("details");
      if (det) det.open = true;
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.remove("is-highlight");
      void card.offsetWidth;
      card.classList.add("is-highlight");
    }
  } else if (type === "top10") {
    state.selectedSubject = course;
    state.radarSubTab = "top10";
    state.starFilter = "all";
    switchTab("radar");
    const card = document.getElementById(`predCard_${id}`);
    if (card) {
      const det = card.querySelector("details");
      if (det) det.open = true;
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.remove("is-highlight");
      void card.offsetWidth;
      card.classList.add("is-highlight");
    }
  } else if (type === "lab") {
    state.selectedLab = course;
    switchTab("labs");
    const card = document.getElementById(`labCard_${id}`);
    if (card) {
      const det = card.querySelector("details");
      if (det) det.open = true;
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.remove("is-highlight");
      void card.offsetWidth;
      card.classList.add("is-highlight");
    }
  }
}

function updateRoutineBanner(todayDayObj) {
  const banner = document.getElementById("routineBannerBox");
  if (!banner) return;
  if (!todayDayObj) {
    banner.innerHTML = `
      <div>
        <strong>অভিনন্দন! ৬০ দিনের পুরো সিলেবাস সম্পন্ন!</strong>
        <div class="muted small">সব ৯টি কোর্সের ৬০ দিন শেষ হয়েছে — এবার পরীক্ষার আগের রাতে Easy-English সূত্র ও বাংলা ট্রিকগুলো চোখ বুলিয়ে নিন।</div>
      </div>
      <a class="btn btn-primary btn-sm" href="pdfs/RU-CSE-2-1-60-Day-Routine.pdf" download>⬇ ৬০ দিনের রুটিন PDF</a>
    `;
    return;
  }
  const pace = Number(state.routinePace) || 1;
  const startDt = getEffectiveStartDate();
  const dateLbl = formatDayDateBn(startDt, todayDayObj.day, pace);
  banner.innerHTML = `
    <div>
      <strong>আজকের টার্গেট (${escapeHtml(dateLbl)}): Day ${String(todayDayObj.day).padStart(2, "0")} — ${escapeHtml(todayDayObj.title)}</strong>
      <div class="muted small">${escapeHtml(todayDayObj.subjects.join(", "))} · ${escapeHtml(todayDayObj.priority)} · আনুমানিক ${escapeHtml(todayDayObj.estHours)}</div>
    </div>
    <div class="pdf-btn-row">
      <button type="button" class="btn btn-subtle btn-sm" id="jumpTodayBtn" data-jump-day="${todayDayObj.day}">↓ আজকের দিনে যান</button>
      <a class="btn btn-primary btn-sm" href="pdfs/RU-CSE-2-1-60-Day-Routine.pdf" download>⬇ ৬০ দিনের রুটিন PDF</a>
    </div>
  `;
}

function renderPartBoxHtml(dayNum, partKey, label, partData) {
  const isDone = !!state.doneRoutineParts[`${dayNum}_${partKey}`];
  const taskText = partData?.task || "";
  let resHtml = "";
  if (partKey === "A" && partData?.book?.url) {
    resHtml = `<div class="part-resource-list"><a class="res-mini-chip is-book" href="${escapeHtml(partData.book.url)}" target="_blank" rel="noopener noreferrer">📖 ${escapeHtml(partData.book.label)} ↗</a></div>`;
  } else if (partKey === "B" && Array.isArray(partData?.classes) && partData.classes.length > 0) {
    resHtml = `<div class="part-resource-list">${partData.classes.map(cl => `
      <a class="res-mini-chip is-class" href="${escapeHtml(cl.url)}" target="_blank" rel="noopener noreferrer">
        <span>▶ ${escapeHtml(cl.label)}</span>
        ${cl.lang ? `<span class="chip-lang">${escapeHtml(cl.lang)}</span>` : ""}
      </a>
    `).join("")}</div>`;
  } else if (partKey === "C" && Array.isArray(partData?.practice) && partData.practice.length > 0) {
    resHtml = `<div class="part-resource-list">${partData.practice.map(pr => {
      if (pr.type === "pdf" && pr.url) {
        return `<a class="res-mini-chip is-pdf" href="${escapeHtml(pr.url)}" download>⬇ ${escapeHtml(pr.label)}</a>`;
      }
      return `<button type="button" class="res-mini-chip is-practice" data-deep-type="${escapeHtml(pr.type)}" data-deep-course="${escapeHtml(pr.course)}" data-deep-id="${escapeHtml(pr.id)}">✍ ${escapeHtml(pr.label)} →</button>`;
    }).join("")}</div>`;
  }

  return `
    <div class="day-part-item ${isDone ? "is-part-done" : ""}" id="partBox_${dayNum}_${partKey}">
      <div class="part-head-row">
        <span class="part-pill">${escapeHtml(label)}</span>
        <label class="part-mini-check">
          <input type="checkbox" class="part-check" data-day="${dayNum}" data-part="${partKey}" ${isDone ? "checked" : ""}>
          <span>Done</span>
        </label>
      </div>
      <div>${escapeHtml(taskText)}</div>
      ${resHtml}
    </div>
  `;
}

function renderRoutine() {
  const days = Array.isArray(ROUTINE_DATA.days) ? ROUTINE_DATA.days : [];
  const phases = Array.isArray(ROUTINE_DATA.phases) ? ROUTINE_DATA.phases : [];
  const firstPending = days.find(d => !state.doneDays60[d.day]) || null;
  const todayNum = firstPending ? firstPending.day : -1;
  const pace = [1, 2, 3].includes(Number(state.routinePace)) ? Number(state.routinePace) : 1;
  const startDt = getEffectiveStartDate();
  const startIso = state.routineStartDate || toIsoDate(startDt);
  const finishDt = new Date(startDt.getTime());
  finishDt.setDate(finishDt.getDate() + Math.ceil(days.length / pace) - 1);
  let finishLbl = toIsoDate(finishDt);
  try {
    finishLbl = finishDt.toLocaleDateString("bn-BD", { day: "numeric", month: "short", year: "numeric" });
  } catch { /* fallback ISO */ }

  updateRoutineBanner(firstPending);

  const controlsBox = document.getElementById("routineControlsBox");
  if (controlsBox) {
    controlsBox.innerHTML = `
      <label class="date-field">
        <span>শুরুর তারিখ:</span>
        <input type="date" id="routineStartDateInput" value="${escapeHtml(startIso)}">
      </label>
      <div class="pace-group">
        <span class="muted small">গতি (Pace):</span>
        ${[[1, "60 দিন (1/দিন)"], [2, "30 দিন (2/দিন)"], [3, "20 দিন (3/দিন)"]].map(([p, lbl]) => `
          <button type="button" class="pill ${pace === p ? "is-active" : ""}" data-routine-pace="${p}">${lbl}</button>
        `).join("")}
      </div>
      <span class="target-date-pill">🎯 শেষ হবে: ${escapeHtml(finishLbl)}</span>
    `;
  }

  const courseChips = document.getElementById("routineCourseChips");
  if (courseChips) {
    courseChips.innerHTML = CURRICULUM_DATA.courses.map(c => {
      const cDays = days.filter(d => (d.subjects || []).includes(c.code));
      const cDone = cDays.filter(d => state.doneDays60[d.day]).length;
      const active = state.routineCourseFilter === c.code;
      return `<button type="button" class="pill ${active ? "is-active" : ""}" data-chip-course="${escapeHtml(c.code)}">${escapeHtml(c.code)} <span class="mono">${cDone}/${cDays.length}</span></button>`;
    }).join("");
  }

  const filterBox = document.getElementById("routineFiltersBox");
  if (filterBox) {
    const phaseBtns = [
      `<button type="button" class="pill ${state.routinePhaseFilter === "all" ? "is-active" : ""}" data-routine-phase="all">সব ফেজ (৬০)</button>`,
      ...phases.map(ph => {
        const cnt = days.filter(d => d.phase === ph.id).length;
        return `<button type="button" class="pill ${state.routinePhaseFilter === String(ph.id) ? "is-active" : ""}" data-routine-phase="${ph.id}">Phase ${ph.id} (${cnt})</button>`;
      })
    ].join("");

    const courseOpts = [
      `<option value="all" ${state.routineCourseFilter === "all" ? "selected" : ""}>সকল ৯ কোর্স</option>`,
      ...CURRICULUM_DATA.courses.map(c => `<option value="${escapeHtml(c.code)}" ${state.routineCourseFilter === c.code ? "selected" : ""}>${escapeHtml(c.code)} · ${escapeHtml(c.bnTitle)}</option>`)
    ].join("");

    filterBox.innerHTML = `
      <div class="filter-group">${phaseBtns}</div>
      <div class="filter-group">
        <select id="routineCourseSelect" style="width:auto" aria-label="কোর্স অনুযায়ী ফিল্টার">${courseOpts}</select>
        <button type="button" class="toggle-chip ${state.routineOnlyPending ? "is-active" : ""}" id="toggleRoutinePendingBtn">শুধু বাকি দিন</button>
      </div>
    `;
  }

  const grid = document.getElementById("routineGrid");
  if (!grid) return;

  const filtered = days.filter(d => {
    if (state.routinePhaseFilter !== "all" && String(d.phase) !== state.routinePhaseFilter) return false;
    if (state.routineCourseFilter !== "all" && !(d.subjects || []).includes(state.routineCourseFilter)) return false;
    if (state.routineOnlyPending && state.doneDays60[d.day]) return false;
    return true;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">এই ফিল্টারে কোনো দিন নেই। ফিল্টার পরিবর্তন করে দেখুন।</div>`;
    updateProgressChips();
    return;
  }

  let html = "";
  let lastPhase = -1;
  filtered.forEach(d => {
    if (d.phase !== lastPhase) {
      lastPhase = d.phase;
      const ph = phases.find(p => p.id === d.phase);
      if (ph) {
        html += `
          <div class="phase-divider">
            <h3>${escapeHtml(ph.title)} — ${escapeHtml(ph.subtitle)}</h3>
            <p>${escapeHtml(ph.desc)}</p>
          </div>
        `;
      }
    }
    const done = !!state.doneDays60[d.day];
    const isToday = d.day === todayNum;
    const dateLbl = formatDayDateBn(startDt, d.day, pace);
    const pStars = String(d.priority || "").includes("5") ? "stars-5" : String(d.priority || "").includes("4") ? "stars-4" : "stars-3";
    const partA = d.parts?.A || { task: d.partA || "" };
    const partB = d.parts?.B || { task: d.partB || "" };
    const partC = d.parts?.C || { task: d.partC || "" };

    html += `
      <article class="day-card ${isToday ? "is-today" : ""} ${done ? "is-done" : ""}" id="dayCard_${d.day}">
        <div class="day-head">
          <div style="display:flex;gap:0.45rem;align-items:center;flex-wrap:wrap">
            <span class="day-num-badge">Day ${String(d.day).padStart(2, "0")}</span>
            <span class="day-date-badge">${escapeHtml(dateLbl)}</span>
            ${isToday ? `<span class="tier tier-S">আজকের টার্গেট</span>` : ""}
            <span class="day-title">${escapeHtml(d.title)}</span>
          </div>
          <div style="display:flex;gap:0.35rem;align-items:center;flex-wrap:wrap">
            ${(d.subjects || []).map(sc => `<span class="code-badge ${LAB_CODES.includes(sc) ? "is-lab" : ""}" style="font-size:0.7rem;padding:0.12rem 0.42rem">${escapeHtml(sc)}</span>`).join("")}
            <span class="star-badge ${pStars}">${escapeHtml(d.priority)} · ${escapeHtml(d.estHours)}</span>
          </div>
        </div>
        <div class="day-parts">
          ${renderPartBoxHtml(d.day, "A", "Part A · Book PDF", partA)}
          ${renderPartBoxHtml(d.day, "B", "Part B · Playlist & Classes", partB)}
          ${renderPartBoxHtml(d.day, "C", "Part C · Easy-English Practice", partC)}
        </div>
        <div class="day-foot">
          <span class="muted small">সকল ৩টি অংশ (A, B, C) টিক দিলে দিনটি স্বয়ংক্রিয়ভাবে সম্পন্ন হবে।</span>
          <label class="check-row ${done ? "is-checked" : ""}" id="dayLabel_${d.day}" style="margin:0">
            <input type="checkbox" class="day-check" data-day="${d.day}" ${done ? "checked" : ""}>
            <span>${done ? "সম্পন্ন" : "দিনটি শেষ হলে টিক দিন"}</span>
          </label>
        </div>
      </article>
    `;
  });

  grid.innerHTML = html;
  updateProgressChips();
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
// TAB 4: VERIFIED RESOURCES (BOOKMARKS + BANGLA/HINDI PLAYLISTS + TOPIC VIDEOS)
// ============================================================================
function buildBookTargetUrl(book, page) {
  const num = Number(page);
  if (book.isPdf && num >= 1) return `${book.url}#page=${num}`;
  return book.url;
}

function handleSaveBookmark(bookId) {
  const pageInput = document.querySelector(`.bm-page-input[data-book-id="${bookId}"]`);
  const noteInput = document.querySelector(`.bm-note-input[data-book-id="${bookId}"]`);
  const page = Number(pageInput?.value || 0);
  const note = (noteInput?.value || "").trim();
  if (!Number.isInteger(page) || page < 1) {
    showToast("সঠিক পৃষ্ঠা নম্বর লিখুন (যেমন: 45)");
    return;
  }
  const existing = state.bookBookmarks[bookId] || { lastPage: page, updatedAt: "", notes: [] };
  if (!Array.isArray(existing.notes)) existing.notes = [];
  existing.lastPage = page;
  existing.updatedAt = new Date().toLocaleDateString("bn-BD");
  existing.notes.unshift({ id: `bm_${Date.now()}`, page, note: note || `পৃষ্ঠা #${page}` });
  if (existing.notes.length > 10) existing.notes = existing.notes.slice(0, 10);
  state.bookBookmarks[bookId] = existing;
  saveState();
  renderResources();
  showToast(`বুকমার্ক সেভ হয়েছে: পৃষ্ঠা #${page}`);
}

function renderResources() {
  const keys = Object.keys(CURRICULUM_DATA.verifiedResources);
  const pills = document.getElementById("resourceFilterPills");
  if (pills) {
    const subjHtml = [`<button type="button" class="pill ${state.resourceFilter === "all" ? "is-active" : ""}" data-res-filter="all">সব বিষয়</button>`]
      .concat(keys.map(k => `<button type="button" class="pill ${state.resourceFilter === k ? "is-active" : ""}" data-res-filter="${escapeHtml(k)}">${escapeHtml(k)}</button>`))
      .join("");
    const langHtml = [
      ["all", "সব ভাষা"],
      ["বাংলা", "বাংলা অগ্রাধিকার"],
      ["হিন্দি", "হিন্দি"]
    ].map(([val, lbl]) => `<button type="button" class="toggle-chip ${state.resourceLangFilter === val ? "is-active" : ""}" data-lang-filter="${escapeHtml(val)}">${escapeHtml(lbl)}</button>`).join("");
    pills.innerHTML = subjHtml + `<span style="width:0.5rem"></span>` + langHtml;
  }

  const box = document.getElementById("resourcesContent");
  if (!box) return;
  const activeKeys = state.resourceFilter === "all" ? keys : keys.filter(k => k === state.resourceFilter);

  box.innerHTML = `
    <div class="res-grid">
      ${activeKeys.map(code => {
        const c = CURRICULUM_DATA.courses.find(x => x.code === code);
        const r = CURRICULUM_DATA.verifiedResources[code];
        const playlists = (r.playlists || []).filter(p => matchesLangFilter(p.lang));
        const videos = (r.videos || []).filter(v => matchesLangFilter(v.lang));
        return `
          <article class="res-card">
            <div class="card-top-row">
              <span class="code-badge ${c && c.type === "lab" ? "is-lab" : ""}">${escapeHtml(code)}</span>
              <span class="muted small">${escapeHtml(c ? c.bnTitle : "")}</span>
            </div>

            <div>
              <div class="res-section-label">বই ও PDF রিডিং বুকমার্ক ট্র্যাকার</div>
              <div class="res-link-list">
                ${r.books.map(b => {
                  const bm = b.id ? state.bookBookmarks[b.id] : null;
                  const savedNotes = bm && Array.isArray(bm.notes) ? bm.notes : [];
                  return `
                    <div class="book-card-item">
                      <a class="res-link" href="${escapeHtml(b.url)}" target="_blank" rel="noopener noreferrer">
                        <span>${escapeHtml(b.title)}</span>
                        <span class="mono small" style="color:var(--accent)">${escapeHtml(b.type)} ↗</span>
                      </a>
                      ${b.pages.length > 0 ? `
                        <div class="res-chip-row">
                          ${b.pages.map(pg => `<a class="res-chip" href="${escapeHtml(b.url)}#page=${pg.p}" target="_blank" rel="noopener noreferrer">${escapeHtml(pg.label)}</a>`).join("")}
                        </div>
                      ` : ""}
                      ${b.id ? `
                        <div class="bookmark-box">
                          <div class="bm-header">
                            <span class="bm-status">${bm?.lastPage ? `🔖 শেষ পড়া: পৃষ্ঠা #${escapeHtml(bm.lastPage)}` : "🔖 কোথায় থেমেছিলেন সেভ করুন"}</span>
                            ${bm?.lastPage ? `<a class="bm-resume-btn" href="${escapeHtml(buildBookTargetUrl(b, bm.lastPage))}" target="_blank" rel="noopener noreferrer">▶ #${escapeHtml(bm.lastPage)} থেকে পড়ুন ↗</a>` : ""}
                          </div>
                          <div class="bm-form">
                            <input type="number" min="1" class="bm-page-input mono" data-book-id="${escapeHtml(b.id)}" placeholder="পৃষ্ঠা #" value="${bm?.lastPage ? escapeHtml(bm.lastPage) : ""}" aria-label="${escapeHtml(b.title)} পৃষ্ঠা নম্বর">
                            <input type="text" class="bm-note-input" data-book-id="${escapeHtml(b.id)}" placeholder="টপিক নোট (যেমন: Linked List)">
                            <button type="button" class="btn btn-subtle btn-sm save-bm-btn" data-book-id="${escapeHtml(b.id)}">সেভ</button>
                          </div>
                          ${savedNotes.length > 0 ? `
                            <div class="bm-saved-list">
                              ${savedNotes.map(sn => `
                                <span class="bm-chip">
                                  <a href="${escapeHtml(buildBookTargetUrl(b, sn.page))}" target="_blank" rel="noopener noreferrer">#${escapeHtml(sn.page)} · ${escapeHtml(sn.note)}</a>
                                  <button type="button" class="bm-del-btn" data-bm-book="${escapeHtml(b.id)}" data-bm-id="${escapeHtml(sn.id)}" aria-label="বুকমার্ক মুছুন">×</button>
                                </span>
                              `).join("")}
                            </div>
                          ` : ""}
                        </div>
                      ` : ""}
                    </div>
                  `;
                }).join("")}
              </div>
            </div>

            ${playlists.length > 0 ? `
              <div>
                <div class="res-section-label">📚 পূর্ণাঙ্গ YouTube কোর্স প্লেলিস্ট (বাংলা ও হিন্দি)</div>
                <div class="res-link-list">
                  ${playlists.map(p => `
                    <a class="res-link playlist-link" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">
                      <span>${escapeHtml(p.title)}</span>
                      <span class="lang-badge ${langBadgeClass(p.lang)}">${escapeHtml(p.lang)} ↗</span>
                    </a>
                  `).join("")}
                </div>
              </div>
            ` : ""}

            ${videos.length > 0 ? `
              <div>
                <div class="res-section-label">▶ টপিক-ভিত্তিক ভেরিফায়েড ক্লাস</div>
                <div class="res-link-list">
                  ${videos.map(v => `
                    <a class="res-link" href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer">
                      <span>${v.topic ? `<strong style="color:var(--accent)">[${escapeHtml(v.topic)}]</strong> ` : ""}${escapeHtml(v.title)}</span>
                      <span class="lang-badge ${langBadgeClass(v.lang)}">${escapeHtml(v.lang)} ↗</span>
                    </a>
                  `).join("")}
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
  renderPdfDialogList();
  updateProgressChips();
  switchTab(state.activeTab || "overview");

  window.addEventListener("afterprint", () => {
    document.body.classList.remove("print-5star-only");
  });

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
    showToast("সব অগ্রগতি ও বুকমার্ক রিসেট করা হয়েছে");
  });

  // JSON Export & Import (includes bookBookmarks!)
  document.getElementById("exportJsonBtn")?.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ru-cse-21-exam-radar-backup.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("ব্যাকআপ JSON (বুকমার্কসহ) ডাউনলোড হয়েছে");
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
        if (typeof state.bookBookmarks !== "object" || state.bookBookmarks === null) state.bookBookmarks = {};
        if (typeof state.doneDays60 !== "object" || state.doneDays60 === null) state.doneDays60 = {};
        if (typeof state.doneRoutineParts !== "object" || state.doneRoutineParts === null) state.doneRoutineParts = {};
        if (![1, 2, 3].includes(Number(state.routinePace))) state.routinePace = 1;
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

    const jumpRadarSub = e.target.closest("[data-jump-radar-sub]");
    if (jumpRadarSub) {
      state.radarSubTab = jumpRadarSub.getAttribute("data-jump-radar-sub");
      switchTab("radar");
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
      const only5 = printBtn.getAttribute("data-print-5star") === "1";
      printDialog?.close();
      if (target === "radar") state.radarSubTab = "top10";
      document.body.classList.toggle("print-5star-only", only5);
      switchTab(target);
      setTimeout(() => {
        window.print();
        setTimeout(() => document.body.classList.remove("print-5star-only"), 1000);
      }, 220);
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

    const starBtn = e.target.closest("[data-star-filter]");
    if (starBtn) {
      state.starFilter = starBtn.getAttribute("data-star-filter");
      saveState();
      renderRadar();
      return;
    }

    if (e.target.closest("#toggleExpandAllBtn")) {
      state.expandAllAnswers = !state.expandAllAnswers;
      saveState();
      renderRadar();
      return;
    }

    const archiveStarBtn = e.target.closest("[data-archive-star]");
    if (archiveStarBtn) {
      state.archiveStarFilter = archiveStarBtn.getAttribute("data-archive-star");
      saveState();
      renderArchiveSubTab(document.getElementById("radarSubContent"), RADAR_DATA[state.selectedSubject]);
      return;
    }

    if (e.target.closest("#toggleExpandArchiveBtn")) {
      state.expandAllArchive = !state.expandAllArchive;
      saveState();
      renderArchiveSubTab(document.getElementById("radarSubContent"), RADAR_DATA[state.selectedSubject]);
      return;
    }

    const routinePhaseBtn = e.target.closest("[data-routine-phase]");
    if (routinePhaseBtn) {
      state.routinePhaseFilter = routinePhaseBtn.getAttribute("data-routine-phase");
      saveState();
      renderRoutine();
      return;
    }

    const paceBtn = e.target.closest("[data-routine-pace]");
    if (paceBtn) {
      state.routinePace = Number(paceBtn.getAttribute("data-routine-pace")) || 1;
      saveState();
      renderRoutine();
      return;
    }

    const chipCourseBtn = e.target.closest("[data-chip-course]");
    if (chipCourseBtn) {
      const code = chipCourseBtn.getAttribute("data-chip-course");
      state.routineCourseFilter = state.routineCourseFilter === code ? "all" : code;
      saveState();
      renderRoutine();
      return;
    }

    const deepBtn = e.target.closest("[data-deep-type]");
    if (deepBtn) {
      openDeepLink(
        deepBtn.getAttribute("data-deep-type"),
        deepBtn.getAttribute("data-deep-course"),
        deepBtn.getAttribute("data-deep-id")
      );
      return;
    }

    if (e.target.closest("#toggleRoutinePendingBtn")) {
      state.routineOnlyPending = !state.routineOnlyPending;
      saveState();
      renderRoutine();
      return;
    }

    const jumpTodayBtn = e.target.closest("#jumpTodayBtn");
    if (jumpTodayBtn) {
      const targetDay = jumpTodayBtn.getAttribute("data-jump-day");
      let card = document.getElementById(`dayCard_${targetDay}`);
      if (!card) {
        state.routinePhaseFilter = "all";
        state.routineCourseFilter = "all";
        state.routineOnlyPending = false;
        saveState();
        renderRoutine();
        card = document.getElementById(`dayCard_${targetDay}`);
      }
      card?.scrollIntoView({ behavior: "smooth", block: "center" });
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

    const langPill = e.target.closest("[data-lang-filter]");
    if (langPill) {
      state.resourceLangFilter = langPill.getAttribute("data-lang-filter");
      saveState();
      renderResources();
      return;
    }

    const saveBmBtn = e.target.closest(".save-bm-btn");
    if (saveBmBtn) {
      handleSaveBookmark(saveBmBtn.getAttribute("data-book-id"));
      return;
    }

    const delBmBtn = e.target.closest(".bm-del-btn");
    if (delBmBtn) {
      const bookId = delBmBtn.getAttribute("data-bm-book");
      const bmId = delBmBtn.getAttribute("data-bm-id");
      const bm = state.bookBookmarks[bookId];
      if (bm && Array.isArray(bm.notes)) {
        bm.notes = bm.notes.filter(x => x.id !== bmId);
        bm.lastPage = bm.notes.length > 0 ? bm.notes[0].page : 0;
        if (!bm.lastPage) delete state.bookBookmarks[bookId];
        saveState();
        renderResources();
        showToast("বুকমার্ক মুছে ফেলা হয়েছে");
      }
      return;
    }
  });

  // Global delegated input & change handlers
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
    } else if (e.target.id === "routineStartDateInput") {
      state.routineStartDate = e.target.value || "";
      saveState();
      renderRoutine();
    } else if (e.target.id === "routineCourseSelect") {
      state.routineCourseFilter = e.target.value;
      saveState();
      renderRoutine();
    } else if (e.target.classList.contains("part-check")) {
      const dayNum = Number(e.target.getAttribute("data-day"));
      const partKey = e.target.getAttribute("data-part");
      const k = `${dayNum}_${partKey}`;
      if (e.target.checked) state.doneRoutineParts[k] = true;
      else delete state.doneRoutineParts[k];
      document.getElementById(`partBox_${dayNum}_${partKey}`)?.classList.toggle("is-part-done", e.target.checked);
      const all3 = ["A", "B", "C"].every(p => state.doneRoutineParts[`${dayNum}_${p}`]);
      if (all3) state.doneDays60[dayNum] = true;
      else delete state.doneDays60[dayNum];
      const dayCb = document.querySelector(`.day-check[data-day="${dayNum}"]`);
      if (dayCb) dayCb.checked = all3;
      document.getElementById(`dayCard_${dayNum}`)?.classList.toggle("is-done", all3);
      const lbl = document.getElementById(`dayLabel_${dayNum}`);
      if (lbl) {
        lbl.classList.toggle("is-checked", all3);
        const span = lbl.querySelector("span");
        if (span) span.textContent = all3 ? "সম্পন্ন" : "দিনটি শেষ হলে টিক দিন";
      }
      saveState();
      const firstPending = (ROUTINE_DATA.days || []).find(d => !state.doneDays60[d.day]) || null;
      document.querySelectorAll(".day-card.is-today").forEach(el => el.classList.remove("is-today"));
      if (firstPending) document.getElementById(`dayCard_${firstPending.day}`)?.classList.add("is-today");
      updateRoutineBanner(firstPending);
    } else if (e.target.classList.contains("day-check")) {
      const dayNum = Number(e.target.getAttribute("data-day"));
      if (e.target.checked) {
        state.doneDays60[dayNum] = true;
        ["A", "B", "C"].forEach(p => { state.doneRoutineParts[`${dayNum}_${p}`] = true; });
      } else {
        delete state.doneDays60[dayNum];
        ["A", "B", "C"].forEach(p => { delete state.doneRoutineParts[`${dayNum}_${p}`]; });
      }
      ["A", "B", "C"].forEach(p => {
        document.getElementById(`partBox_${dayNum}_${p}`)?.classList.toggle("is-part-done", e.target.checked);
        const pcb = document.querySelector(`.part-check[data-day="${dayNum}"][data-part="${p}"]`);
        if (pcb) pcb.checked = e.target.checked;
      });
      document.getElementById(`dayCard_${dayNum}`)?.classList.toggle("is-done", e.target.checked);
      const lbl = document.getElementById(`dayLabel_${dayNum}`);
      if (lbl) {
        lbl.classList.toggle("is-checked", e.target.checked);
        const span = lbl.querySelector("span");
        if (span) span.textContent = e.target.checked ? "সম্পন্ন" : "দিনটি শেষ হলে টিক দিন";
      }
      saveState();
      const firstPending = (ROUTINE_DATA.days || []).find(d => !state.doneDays60[d.day]) || null;
      document.querySelectorAll(".day-card.is-today").forEach(el => el.classList.remove("is-today"));
      if (firstPending) {
        document.getElementById(`dayCard_${firstPending.day}`)?.classList.add("is-today");
      }
      updateRoutineBanner(firstPending);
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
        if (span) span.textContent = e.target.checked ? "খাতায় সমাধান সম্পন্ন" : "খাতায় সমাধান হলে টিক দিন";
      }
      saveState();
    } else if (e.target.classList.contains("past-check")) {
      const id = e.target.getAttribute("data-past-id");
      state.donePastQs[id] = e.target.checked;
      document.getElementById(`pastItem_${id}`)?.classList.toggle("is-done", e.target.checked);
      const lbl = document.getElementById(`pastLabel_${id}`);
      if (lbl) {
        lbl.classList.toggle("is-checked", e.target.checked);
        const span = lbl.querySelector("span");
        if (span) span.textContent = e.target.checked ? "খাতায় অনুশীলন সম্পন্ন" : "সমাধান অনুশীলন হলে টিক দিন";
      }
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
    } else if (e.key === "Enter" && (e.target.classList.contains("bm-page-input") || e.target.classList.contains("bm-note-input"))) {
      e.preventDefault();
      const bookId = e.target.getAttribute("data-book-id");
      if (bookId) handleSaveBookmark(bookId);
    }
  });
});
