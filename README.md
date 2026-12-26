# RU CSE 2·1 Exam Radar

**University of Rajshahi (Affiliated Colleges) — Department of Computer Science & Engineering**  
**2nd Year, 1st Semester (3rd Semester / Part-II Odd) · Curriculum Session 2024–2025 (Exam 2026)**

A focused, distraction-free exam preparation dashboard rebuilt directly from **actual deduplicated RU past question papers (2017–2025)** and the **official 2024–2025 RU CSE Curriculum**.

---

## What Changed in This Clean Rebrand (v4.0)

- Rebranded cleanly as **RU CSE 2·1 Exam Radar** with a crisp dark/light design (no cluttered widgets or stray files).
- Fixed official course code **`CSE2142` (Writing Professional Code Lab)** — removed the old incorrect `CSE2114`.
- Removed out-of-syllabus / unasked topics (Discrete Counting & Recurrence, Statistics CRLB / Neyman-Pearson / ANOVA, Math PDE / KKT, ACCO EOQ / Financial Ratios).
- Replaced the old generic 90-day calendar with **evidence-based exam intelligence**:
  1. **Topic × Year × Question-Number Frequency Matrix** (recent 2023–2025 patterns weighted highest).
  2. **Top 10 Highest-Probability Predictions** per theory course (60 total), each with its exact reason/evidence and expandable concise solution key.
  3. **Real Past Questions Archive** (deduplicated 60/52.5 and 40/35 mark variants counted once) + custom CT/exam question logger.
  4. **Short-Time Priority Study Roadmap** (`S-Tier → A-Tier → B-Tier`).
  5. **Real RU Lab Final Exam Guide** for `CSE2122`, `CSE2112`, and `CSE2142` (2022 & 2024 real exam problems + copyable C, Verilog, Java & Git workflows).
  6. **100% Verified Working Books & Topic-Accurate YouTube Classes** (replaced dead `Ross` & `Mood` PDFs and mismatched video links).

---

## Official 9 Courses (19 Credits · 475 Marks)

| Code | Course Title | Credits | Marks | Type | Data Analyzed |
|---|---|---:|---:|---|---|
| `CSE2121` | Data Structure | 3.0 | 75 | Theory | 2018–2025 (8 unique years) |
| `CSE2111` | Digital System Design | 3.0 | 75 | Theory | 2017–2025 (9 unique years) |
| `CSE2131` | Discrete Mathematics | 3.0 | 75 | Theory | 2017–2024 (7 unique years)* |
| `MATH2131` | Differential Equations & Optimization | 3.0 | 75 | Theory | 2021–2025 (5 unique years) |
| `STAT2111` | Theory of Statistics | 2.0 | 50 | Theory | 2018–2025 (8 unique years) |
| `ACCO2111` | Industrial Management & Accountancy | 2.0 | 50 | Theory | 2017–2025 (10 sets) |
| `CSE2122` | Data Structure Lab | 1.0 | 25 | Lab | 2022 & 2024 Finals |
| `CSE2112` | Digital System Design Lab | 1.0 | 25 | Lab | 2022 & 2024 Finals |
| `CSE2142` | Writing Professional Code Lab | 1.0 | 25 | Lab | 2022 & 2024 Finals |

*\*2025 `CSE2131` question paper was not present in the merged source PDF.*

---

## Structure

```text
├── index.html          # Semantic UI shell (native dialogs, accessible tabs)
├── style.css           # Modern dark/light CSS design system + print stylesheet
├── app.js              # Interactive radar, labs, resources, calculators & backup
├── data/
│   ├── curriculum.js   # Official 9 courses, rules, roadmap & verified links
│   ├── radar-part1.js  # CSE2121, CSE2111, CSE2131 matrix, top 10 & past papers
│   ├── radar-part2.js  # MATH2131, STAT2111, ACCO2111 matrix, top 10 & past papers
│   └── labs.js         # CSE2122, CSE2112, CSE2142 real lab exam code & Git guide
└── vercel.json         # Static Vercel deployment config
```

## Run Locally

No build step or dependencies required. Open `index.html` directly in any modern browser, or serve statically.

> **Disclaimer:** Frequency analysis helps prioritize high-yield topics when time is short; it is not a guarantee. Always understand core syllabus concepts alongside past-paper patterns.
