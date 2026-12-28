"use strict";

// Generates 14 offline-downloadable A4 PDFs via local headless Chrome (zero npm deps):
//   - 7 Top-10 Answer Books (6 subject PDFs + 1 Master PDF) w/ Bangla guides & tricks
//   - 6 Subject-Wise 3-4 Year Past-Paper Full-Solved PDFs (148 Qs total!)
//   - 1 Printable 60-Day Full-Syllabus Study Routine PDF
// Usage: node scripts/build-pdfs.js

const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const PDF_DIR = path.join(ROOT, "pdfs");
const CHROME_CANDIDATES = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe"
];

function findBrowser() {
  for (const bin of CHROME_CANDIDATES) {
    if (fs.existsSync(bin)) return bin;
  }
  throw new Error("No Chromium/Chrome/Edge binary found for PDF rendering.");
}

function escapeHtml(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatRichText(val) {
  return escapeHtml(val)
    .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`\n]+)`/g, "<code class=\"inline-code\">$1</code>")
    .replace(/\n/g, "<br>");
}

function starString(n) {
  const count = Math.max(1, Math.min(5, Number(n) || 3));
  return "★".repeat(count) + "☆".repeat(5 - count);
}

function starLabel(n) {
  if (n >= 5) return "Must-Do (5/5)";
  if (n === 4) return "High Chance (4/5)";
  if (n === 3) return "Important (3/5)";
  return "Backup (2/5)";
}

function loadData() {
  const ctx = { console };
  vm.createContext(ctx);
  const files = [
    "data/curriculum.js",
    "data/radar-part1.js",
    "data/radar-part2.js",
    "data/answers-cs1.js",
    "data/answers-cs2.js",
    "data/answers-stat-acco.js",
    "data/top10-guides.js",
    "data/papers-cse2121.js",
    "data/papers-cse2111.js",
    "data/papers-cse2131.js",
    "data/papers-math2131.js",
    "data/papers-stat2111.js",
    "data/papers-acco2111.js",
    "data/routine60.js"
  ];
  for (const rel of files) {
    const code = fs.readFileSync(path.join(ROOT, rel), "utf8");
    const wrapped = code.replace(/^(const|let)\s+(\w+)\s*=/gm, "globalThis.$2 =");
    vm.runInContext(wrapped, ctx, { filename: rel });
  }
  return {
    curriculum: ctx.CURRICULUM_DATA,
    radar: Object.assign({}, ctx.RADAR_PART_1, ctx.RADAR_PART_2),
    answers: Object.assign({}, ctx.ANSWERS_CS1, ctx.ANSWERS_CS2, ctx.ANSWERS_STAT_ACCO),
    guides: ctx.TOP10_GUIDES || {},
    papers: {
      CSE2121: ctx.PAPERS_CSE2121,
      CSE2111: ctx.PAPERS_CSE2111,
      CSE2131: ctx.PAPERS_CSE2131,
      MATH2131: ctx.PAPERS_MATH2131,
      STAT2111: ctx.PAPERS_STAT2111,
      ACCO2111: ctx.PAPERS_ACCO2111
    },
    routine: ctx.ROUTINE_60
  };
}

function renderGuideBox(k3, trick, tip) {
  if (!k3 && !trick && !tip) return "";
  return `
    <div class="guide-box">
      ${k3 ? `<div class="guide-row"><strong>কী · কেন · কীভাবে:</strong> ${formatRichText(k3)}</div>` : ""}
      ${trick ? `<div class="guide-row guide-trick"><strong>মনে রাখার ট্রিক:</strong> ${formatRichText(trick)}</div>` : ""}
      ${tip ? `<div class="guide-row guide-marks"><strong>ফুল মার্কস চেকলিস্ট:</strong> ${formatRichText(tip)}</div>` : ""}
    </div>
  `;
}

function renderSection(sec) {
  const head = sec.heading ? `<h4 class="sec-h">${escapeHtml(sec.heading)}</h4>` : "";
  if (sec.type === "text") {
    return `<div class="sec-block">${head}<p class="sec-text">${formatRichText(sec.content)}</p></div>`;
  }
  if (sec.type === "steps") {
    const items = (sec.items || []).map(it => `<li>${formatRichText(it)}</li>`).join("");
    return `<div class="sec-block">${head}<ol class="sec-steps">${items}</ol></div>`;
  }
  if (sec.type === "table") {
    const ths = (sec.headers || []).map(h => `<th>${escapeHtml(h)}</th>`).join("");
    const trs = (sec.rows || []).map(r => `<tr>${r.map(c => `<td>${formatRichText(c)}</td>`).join("")}</tr>`).join("");
    return `<div class="sec-block">${head}<table class="ans-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
  }
  if (sec.type === "code") {
    return `<div class="sec-block">${head}<pre class="sec-code"><code>${escapeHtml(sec.content)}</code></pre></div>`;
  }
  return "";
}

function renderQuestionCard(pred, ans, guide) {
  const stars = ans ? ans.stars : (pred.tier === "S" ? 5 : pred.tier === "A" ? 4 : 3);
  const starClass = stars >= 5 ? "st-5" : stars === 4 ? "st-4" : stars === 3 ? "st-3" : "st-2";
  const secsHtml = ans && Array.isArray(ans.sections) ? ans.sections.map(renderSection).join("") : `<p class="sec-text">${escapeHtml(pred.solutionKey)}</p>`;
  const videoLine = ans?.video ? `<a href="${escapeHtml(ans.video.url)}">▶ ক্লাস (${escapeHtml(ans.video.lang)}): ${escapeHtml(ans.video.title)}</a>` : "";
  const plLine = ans?.playlist ? `<a href="${escapeHtml(ans.playlist.url)}">📚 প্লেলিস্ট (${escapeHtml(ans.playlist.lang)}): ${escapeHtml(ans.playlist.title)}</a>` : "";

  return `
    <article class="q-card">
      <div class="q-head">
        <div class="q-head-left">
          <span class="q-rank">#${String(pred.rank).padStart(2, "0")}</span>
          <span class="q-marks">${escapeHtml(ans?.marksSplit || `${pred.marks} নম্বর`)}</span>
        </div>
        <span class="star-pill ${starClass}">${starString(stars)} · ${escapeHtml(starLabel(stars))}</span>
      </div>
      <h3 class="q-prompt">${escapeHtml(pred.question)}</h3>
      <div class="q-meta-box"><strong>কেন আসবে:</strong> ${escapeHtml(pred.reason)}</div>
      <div class="q-answer">
        <div class="ans-banner">Exam-Script Answer (Easy English — Ready for Full Marks)</div>
        ${secsHtml}
      </div>
      ${renderGuideBox(guide?.kiKenoKivabe, guide?.memorizeTrick, ans?.examTip)}
      ${(videoLine || plLine) ? `<div class="q-links">${videoLine}${plLine}</div>` : ""}
    </article>
  `;
}

function renderPaperPart(part) {
  let tableHtml = "";
  if (part.table && Array.isArray(part.table.headers)) {
    const ths = part.table.headers.map(h => `<th>${escapeHtml(h)}</th>`).join("");
    const trs = (part.table.rows || []).map(r => `<tr>${r.map(c => `<td>${formatRichText(c)}</td>`).join("")}</tr>`).join("");
    tableHtml = `<table class="ans-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
  }
  const codeHtml = part.code ? `<pre class="sec-code"><code>${escapeHtml(part.code)}</code></pre>` : "";
  return `
    <div class="sec-block">
      <h4 class="sec-h"><span class="part-tag">${escapeHtml(part.label)}</span> ${escapeHtml(part.title)}</h4>
      ${part.body ? `<p class="sec-text">${formatRichText(part.body)}</p>` : ""}
      ${tableHtml}
      ${codeHtml}
    </div>
  `;
}

function buildPastPaperHtml(course, yearSets) {
  const totalQs = yearSets.reduce((s, y) => s + y.questions.length, 0);
  const yearBlocks = yearSets.map((set, idx) => {
    const qsHtml = set.questions.map(q => {
      const starClass = q.stars >= 5 ? "st-5" : q.stars === 4 ? "st-4" : q.stars === 3 ? "st-3" : "st-2";
      const partsHtml = (q.parts || []).map(renderPaperPart).join("");
      return `
        <article class="q-card">
          <div class="q-head">
            <div class="q-head-left">
              <span class="q-rank">${escapeHtml(set.year)} · ${escapeHtml(q.qNo)}</span>
              <span class="rep-pill">${escapeHtml(q.repeatBadge)}</span>
            </div>
            <span class="star-pill ${starClass}">${starString(q.stars)} · ${q.stars}/5</span>
          </div>
          <h3 class="q-prompt">${escapeHtml(q.question)}</h3>
          <div class="q-answer">
            <div class="ans-banner">Exam-Script Answer (Easy English — Ready for Full Marks)</div>
            ${partsHtml}
          </div>
          ${renderGuideBox(q.guide?.kiKenoKivabe, q.guide?.memorizeTrick, q.guide?.fullMarksTip)}
        </article>
      `;
    }).join("");

    return `
      <section class="year-section ${idx > 0 ? "page-break" : ""}">
        <div class="year-banner">
          <strong>${escapeHtml(course.code)} · ${escapeHtml(set.year)} প্রশ্নপত্র ও পূর্ণ সমাধান</strong>
          <span>${escapeHtml(set.meta)} (${set.questions.length}টি প্রশ্ন)</span>
        </div>
        ${qsHtml}
      </section>
    `;
  }).join("");

  const header = `
    <header class="course-banner">
      <div class="cb-top">
        <span class="cb-code">${escapeHtml(course.code)} · ${escapeHtml(course.banCode)}</span>
        <span class="cb-meta">বিগত ৩–৪ বছরের পূর্ণ সমাধান · মোট ${totalQs}টি প্রশ্ন</span>
      </div>
      <h2 class="cb-title">${escapeHtml(course.title)} — সেটভিত্তিক সম্পূর্ণ প্রশ্নোত্তর</h2>
      <p class="cb-note">খাতায় লেখার জন্য সহজ ইংরেজি (Easy English) উত্তর + নিচে বাংলায় কী·কেন·কীভাবে, মনে রাখার ট্রিক ও ফুল মার্কস চেকলিস্ট।</p>
    </header>
  `;
  return wrapHtmlDoc(`${course.code} Past Papers Solved — RU CSE 2·1 Exam Radar`, header + yearBlocks);
}

function buildRoutineHtml(routine) {
  const header = `
    <header class="course-banner">
      <div class="cb-top">
        <span class="cb-code">RU CSE 2·1 · v7.0</span>
        <span class="cb-meta">৯টি কোর্স (৬ থিওরি + ৩ ল্যাব) · ১৯ ক্রেডিট · ৪৭৫ নম্বর</span>
      </div>
      <h2 class="cb-title">৬০ দিনের ডাইনামিক সিলেবাস রুটিন (বই PDF + আসল ক্লাস নম্বরসহ)</h2>
      <p class="cb-note">Phase 1 (৫★ Core — ১টি ফোকাসড বিষয়) → Phase 2 (৪★ High-Yield) → Phase 3 (বাকি সিলেবাস ও ল্যাব) → Phase 4 (টাইমড মক)</p>
    </header>
  `;

  const blocks = routine.phases.map((ph, idx) => {
    const days = routine.days.filter(d => d.phase === ph.id);
    const rows = days.map(d => {
      const pA = d.parts?.A || { task: d.partA || "" };
      const pB = d.parts?.B || { task: d.partB || "", classes: [] };
      const pC = d.parts?.C || { task: d.partC || "", practice: [] };
      const bookLink = pA.book?.url ? `<div class="pdf-res"><a href="${escapeHtml(pA.book.url)}">📖 ${escapeHtml(pA.book.label)}</a></div>` : "";
      const classLinks = (pB.classes || []).map(cl => `<div class="pdf-res"><a href="${escapeHtml(cl.url)}">▶ ${escapeHtml(cl.label)}${cl.lang ? ` [${escapeHtml(cl.lang)}]` : ""}</a></div>`).join("");
      const pracTags = (pC.practice || []).map(pr => `<span class="pdf-tag">${escapeHtml(pr.label)}</span>`).join(" ");
      return `
        <tr>
          <td style="white-space:nowrap"><strong>Day ${String(d.day).padStart(2, "0")}</strong><br><span class="muted">${escapeHtml(d.priority)} · ${escapeHtml(d.estHours)}</span><br><span class="muted">${escapeHtml((d.subjects || []).join(", "))}</span></td>
          <td><strong>${escapeHtml(d.title)}</strong></td>
          <td>${escapeHtml(pA.task)}${bookLink}</td>
          <td>${escapeHtml(pB.task)}${classLinks}</td>
          <td>${escapeHtml(pC.task)}${pracTags ? `<div class="pdf-res">${pracTags}</div>` : ""}</td>
          <td style="text-align:center">☐</td>
        </tr>
      `;
    }).join("");

    return `
      <section class="routine-phase ${idx > 0 ? "page-break" : ""}">
        <div class="year-banner">
          <strong>${escapeHtml(ph.title)} — ${escapeHtml(ph.subtitle)}</strong>
          <span>${escapeHtml(ph.desc)}</span>
        </div>
        <table class="ans-table routine-table">
          <thead>
            <tr>
              <th>দিন / কোর্স</th>
              <th>ফোকাসড টপিক</th>
              <th>Part A · Book PDF</th>
              <th>Part B · Playlist &amp; Classes</th>
              <th>Part C · Practice (EN)</th>
              <th>✔</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </section>
    `;
  }).join("");

  return wrapHtmlDoc("RU CSE 2·1 — 60-Day Dynamic Study Routine (v7.0)", header + blocks);
}

function buildCourseBlock(course, rData, answers, guides, pageBreakBefore) {
  const qs = rData.top10.map(p => renderQuestionCard(p, answers[p.id], guides[p.id])).join("");
  return `
    <section class="course-section ${pageBreakBefore ? "page-break" : ""}">
      <header class="course-banner">
        <div class="cb-top">
          <span class="cb-code">${escapeHtml(course.code)} · ${escapeHtml(course.banCode)}</span>
          <span class="cb-meta">${course.credits.toFixed(1)} Credits · পূর্ণমান ${course.marks} (ফাইনাল ${course.finalMarks})</span>
        </div>
        <h2 class="cb-title">${escapeHtml(course.title)} — ${escapeHtml(course.bnTitle)}</h2>
        <p class="cb-note">${escapeHtml(rData.summary.headline)} (${escapeHtml(course.examYearsAnalyzed)})</p>
      </header>
      ${qs}
    </section>
  `;
}

function wrapHtmlDoc(title, bodyHtml) {
  return `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(title)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <style>
    @page { size: A4; margin: 12mm 11mm 13mm 11mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: 'Hind Siliguri', 'Nirmala UI', 'Vrinda', 'Segoe UI', Arial, sans-serif;
      color: #161b22;
      background: #ffffff;
      font-size: 9.2pt;
      line-height: 1.46;
    }
    .cover {
      border: 2px solid #0f766e;
      border-radius: 10px;
      padding: 18mm 13mm;
      background: linear-gradient(155deg, #f0fdfa 0%, #ffffff 55%, #f8fafc 100%);
      text-align: center;
      margin-bottom: 8mm;
      break-after: page;
    }
    .cover-badge {
      display: inline-block;
      background: #0f766e;
      color: #fff;
      font-weight: 700;
      font-size: 8.6pt;
      padding: 4px 12px;
      border-radius: 999px;
      letter-spacing: 0.04em;
      margin-bottom: 10px;
    }
    .cover h1 { margin: 8px 0 6px; font-size: 22pt; color: #0f172a; line-height: 1.2; }
    .cover-sub { font-size: 11pt; color: #334155; margin: 0 0 12px; }
    .legend { display: inline-flex; gap: 8px; flex-wrap: wrap; justify-content: center; margin: 10px 0 16px; }
    .toc-table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 8.8pt; text-align: left; }
    .toc-table th, .toc-table td { border: 1px solid #cbd5e1; padding: 5px 7px; }
    .toc-table th { background: #0f766e; color: #fff; }
    .page-break { break-before: page; }
    .inline-code { font-family: 'JetBrains Mono', 'Consolas', monospace; font-size: 0.9em; background: #f1f5f9; border: 1px solid #e2e8f0; border-radius: 3px; padding: 0 3px; color: #0f172a; }

    .course-banner {
      background: #0f766e;
      color: #fff;
      padding: 9px 12px;
      border-radius: 7px;
      margin-bottom: 8px;
      break-inside: avoid;
    }
    .cb-top { display: flex; justify-content: space-between; font-size: 8.2pt; opacity: 0.92; margin-bottom: 2px; }
    .cb-code { font-family: 'JetBrains Mono', 'Consolas', monospace; font-weight: 700; }
    .cb-title { margin: 0 0 2px; font-size: 13.5pt; line-height: 1.2; }
    .cb-note { margin: 0; font-size: 8.2pt; opacity: 0.92; }

    .year-banner {
      background: #f1f5f9;
      border-left: 4px solid #0f766e;
      padding: 6px 10px;
      margin: 8px 0 7px;
      border-radius: 0 5px 5px 0;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 4px;
      font-size: 8.8pt;
      color: #0f172a;
      break-inside: avoid;
    }
    .year-banner span { font-size: 7.9pt; color: #475569; }

    .q-card {
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 7px 9px;
      margin-bottom: 7px;
      background: #fff;
      break-inside: auto;
    }
    .q-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
      margin-bottom: 4px;
      padding-bottom: 3px;
      border-bottom: 1px solid #e2e8f0;
      break-inside: avoid;
      break-after: avoid;
    }
    .q-head-left { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .q-rank {
      background: #0f172a;
      color: #fff;
      font-family: 'JetBrains Mono', 'Consolas', monospace;
      font-size: 7.7pt;
      font-weight: 700;
      padding: 1px 6px;
      border-radius: 4px;
    }
    .rep-pill {
      background: #ecfeff;
      color: #0e7490;
      border: 1px solid #a5f3fc;
      font-size: 7.3pt;
      font-weight: 700;
      padding: 1px 6px;
      border-radius: 4px;
    }
    .q-marks { font-size: 7.8pt; color: #475569; font-weight: 600; }
    .star-pill { font-size: 7.8pt; font-weight: 700; padding: 1px 7px; border-radius: 999px; white-space: nowrap; }
    .st-5 { background: #fef3c7; color: #92400e; border: 1px solid #f59e0b; }
    .st-4 { background: #e0f2fe; color: #075985; border: 1px solid #38bdf8; }
    .st-3 { background: #f1f5f9; color: #334155; border: 1px solid #94a3b8; }
    .st-2 { background: #f8fafc; color: #64748b; border: 1px solid #cbd5e1; }

    .q-prompt { margin: 0 0 4px; font-size: 9.5pt; color: #0f172a; line-height: 1.36; break-after: avoid; }
    .q-meta-box {
      background: #f8fafc;
      border-left: 3px solid #0f766e;
      padding: 3px 7px;
      font-size: 7.9pt;
      color: #334155;
      margin-bottom: 4px;
      break-inside: avoid;
    }
    .ans-banner {
      display: inline-block;
      font-size: 7.4pt;
      font-weight: 700;
      color: #0f766e;
      letter-spacing: 0.02em;
      margin-bottom: 2px;
    }
    .part-tag {
      background: #0f766e;
      color: #fff;
      font-family: 'JetBrains Mono', monospace;
      font-size: 7.4pt;
      padding: 0 5px;
      border-radius: 3px;
      margin-right: 3px;
    }
    .sec-block { margin-bottom: 5px; break-inside: avoid; }
    .sec-h { margin: 3px 0 2px; font-size: 8.5pt; color: #0f172a; font-weight: 700; break-after: avoid; }
    .sec-text { margin: 0; font-size: 8.3pt; color: #1e293b; }
    .sec-steps { margin: 1px 0 0; padding-left: 15px; font-size: 8.3pt; color: #1e293b; }
    .sec-steps li { margin-bottom: 1.5px; }
    .ans-table { width: 100%; border-collapse: collapse; font-size: 7.6pt; margin-top: 2px; }
    .ans-table th, .ans-table td { border: 1px solid #cbd5e1; padding: 3px 4.5px; text-align: left; vertical-align: top; }
    .ans-table tr { break-inside: avoid; }
    .ans-table th { background: #f1f5f9; font-weight: 700; color: #0f172a; }
    .routine-table { font-size: 6.7pt; }
    .routine-table td { word-break: break-word; }
    .pdf-res { margin-top: 2px; font-size: 6.3pt; line-height: 1.3; }
    .pdf-res a { color: #0f766e; text-decoration: none; font-weight: 600; }
    .pdf-tag { display: inline-block; background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; border-radius: 3px; padding: 0 3px; margin: 1px 1px 0 0; font-size: 6.1pt; font-weight: 600; }
    .muted { color: #64748b; font-size: 6.6pt; }
    .sec-code {
      margin: 2px 0 0;
      padding: 5px 7px;
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 4px;
      font-family: 'JetBrains Mono', 'Consolas', monospace;
      font-size: 7.2pt;
      line-height: 1.38;
      white-space: pre-wrap;
      word-break: break-word;
      color: #0f172a;
    }
    .guide-box {
      margin-top: 5px;
      padding: 5px 8px;
      border-radius: 5px;
      background: #f0fdfa;
      border: 1px solid #99f6e4;
      font-size: 7.9pt;
      color: #134e4a;
      break-inside: avoid;
    }
    .guide-row { margin-bottom: 2px; line-height: 1.42; }
    .guide-row:last-child { margin-bottom: 0; }
    .guide-trick { color: #92400e; }
    .guide-marks { color: #065f46; }
    .q-links {
      margin-top: 4px;
      padding-top: 3px;
      border-top: 1px dashed #cbd5e1;
      display: flex;
      flex-wrap: wrap;
      gap: 3px 10px;
      font-size: 7.3pt;
      break-inside: avoid;
    }
    .q-links a { color: #0f766e; text-decoration: none; font-weight: 600; }
    .doc-footer {
      margin-top: 10px;
      padding-top: 5px;
      border-top: 1px solid #cbd5e1;
      text-align: center;
      font-size: 7.4pt;
      color: #64748b;
    }
  </style>
</head>
<body>
  ${bodyHtml}
  <div class="doc-footer">
    RU CSE 2·1 Exam Radar (v7.0) · Easy-English Exam Answers + Bangla Intuition/Tricks · Dynamic 60-Day Routine (Books + Playlist Classes)
  </div>
</body>
</html>`;
}

function printHtmlToPdf(browserBin, htmlContent, outPdfPath) {
  const tmpFile = path.join(os.tmpdir(), `ru-cse-pdf-${Date.now()}-${Math.random().toString(36).slice(2)}.html`);
  fs.writeFileSync(tmpFile, htmlContent, "utf8");
  try {
    const fileUrl = "file:///" + tmpFile.replace(/\\/g, "/");
    execFileSync(browserBin, [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--no-pdf-header-footer",
      "--virtual-time-budget=5000",
      `--print-to-pdf=${outPdfPath}`,
      fileUrl
    ], { stdio: "pipe", timeout: 90000 });
  } finally {
    if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
  }
}

function main() {
  const browser = findBrowser();
  const { curriculum, radar, answers, guides, papers, routine } = loadData();
  fs.mkdirSync(PDF_DIR, { recursive: true });
  const theoryCourses = curriculum.courses.filter(c => c.type === "theory");
  const masterBlocks = [];
  console.log(`Using browser: ${browser}`);

  // 1. 6 Top-10 Answer Books + Master
  for (const course of theoryCourses) {
    const rData = radar[course.code];
    const block = buildCourseBlock(course, rData, answers, guides, false);
    const outPdf = path.join(PDF_DIR, `${course.code}-Answer-Book.pdf`);
    printHtmlToPdf(browser, wrapHtmlDoc(`${course.code} Top-10 Answer Book`, block), outPdf);
    console.log(`Generated: pdfs/${course.code}-Answer-Book.pdf (${Math.round(fs.statSync(outPdf).size / 1024)} KB)`);
    masterBlocks.push(buildCourseBlock(course, rData, answers, guides, true));
  }

  const tocRows = theoryCourses.map(c => `
    <tr>
      <td><strong>${escapeHtml(c.code)}</strong></td>
      <td>${escapeHtml(c.title)} (${escapeHtml(c.bnTitle)})</td>
      <td>${c.credits.toFixed(1)} Cr / ${c.marks}m</td>
      <td>${escapeHtml(c.examYearsAnalyzed)}</td>
      <td>10 Q&amp;A (5★ + বাংলা ট্রিক)</td>
    </tr>
  `).join("");
  const masterCover = `
    <div class="cover">
      <span class="cover-badge">RU CSE 2·1 EXAM RADAR · v7.0</span>
      <h1>মাস্টার Top-10 Answer Book</h1>
      <p class="cover-sub">রাজশাহী বিশ্ববিদ্যালয় (অধিভুক্ত কলেজ) · ২য় বর্ষ ১ম সেমিস্টার · সেশন ২০২৪–২০২৫<br>৬০টি সহজ ইংরেজি (Easy English) উত্তর + নিচে বাংলায় কী·কেন·কীভাবে ও মনে রাখার ট্রিক</p>
      <div class="legend">
        <span class="star-pill st-5">★★★★★ Must-Do</span>
        <span class="star-pill st-4">★★★★☆ High Chance</span>
        <span class="star-pill st-3">★★★☆☆ Backup</span>
      </div>
      <table class="toc-table">
        <thead><tr><th>কোর্স কোড</th><th>বিষয়ের নাম</th><th>ক্রেডিট / মান</th><th>বিশ্লেষিত সাল</th><th>উত্তর সংখ্যা</th></tr></thead>
        <tbody>${tocRows}</tbody>
      </table>
      <p style="margin-top:14px;font-size:8.3pt;color:#475569;">দ্রষ্টব্য: মার্জড PDF-এ <strong>CSE2131</strong>-এর ২০২৫ প্রশ্নপত্র ছিল না (২০১৭–২০২৪ বিশ্লেষিত)।</p>
    </div>
  `;
  const masterPdf = path.join(PDF_DIR, "RU-CSE-2-1-Master-Answer-Book.pdf");
  printHtmlToPdf(browser, wrapHtmlDoc("RU CSE 2·1 Master Answer Book (v7.0)", masterCover + masterBlocks.join("")), masterPdf);
  console.log(`Generated: pdfs/RU-CSE-2-1-Master-Answer-Book.pdf (${Math.round(fs.statSync(masterPdf).size / 1024)} KB)`);

  // 2. 6 Subject-Wise 3-4 Year Past-Paper Full-Solved PDFs (148 Qs)
  for (const course of theoryCourses) {
    const sets = papers[course.code];
    if (!sets) throw new Error(`Missing papers for ${course.code}`);
    const outPdf = path.join(PDF_DIR, `${course.code}-Past-Papers-Solved.pdf`);
    printHtmlToPdf(browser, buildPastPaperHtml(course, sets), outPdf);
    console.log(`Generated: pdfs/${course.code}-Past-Papers-Solved.pdf (${Math.round(fs.statSync(outPdf).size / 1024)} KB)`);
  }

  // 3. Printable 60-Day Full-Syllabus Study Routine PDF
  const routinePdf = path.join(PDF_DIR, "RU-CSE-2-1-60-Day-Routine.pdf");
  printHtmlToPdf(browser, buildRoutineHtml(routine), routinePdf);
  console.log(`Generated: pdfs/RU-CSE-2-1-60-Day-Routine.pdf (${Math.round(fs.statSync(routinePdf).size / 1024)} KB)`);
}

main();
