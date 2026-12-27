# RU CSE 2·1 Exam Radar (v5.0)

**University of Rajshahi (Affiliated Colleges) — Department of Computer Science & Engineering**  
**2nd Year, 1st Semester (3rd Semester / Part-II Odd) · Curriculum Session 2024–2025 (Exam 2026)**

A focused, distraction-free exam preparation dashboard rebuilt directly from **actual deduplicated RU past question papers (2017–2025)** and the **official 2024–2025 RU CSE Curriculum**.

---

## What's New in v5.0

1. **60 Exam-Script-Ready ("খাতায় লেখার মতো") Full Answers + 5-Star Ratings**
   - Every Top-10 predicted question across all 6 theory courses (`CSE2121`, `CSE2111`, `CSE2131`, `MATH2131`, `STAT2111`, `ACCO2111`) now includes a complete structured answer (tables, numbered proofs/derivations, balanced accounting journals/cash books/trial balances, C/Verilog code, and exam writing tips).
   - Rated up to **5 stars** (`★★★★★ Must-Do`, `★★★★☆ High Chance`, `★★★☆☆ Backup`) with instant star filters and expand/collapse-all toggle.
2. **7 Offline-Downloadable A4 Answer Book PDFs (`pdfs/`)**
   - Generated cleanly via headless Chromium (`scripts/build-pdfs.js`) with Bengali + monospace fonts, star ratings, tables, code, and clickable YouTube links:
     - `pdfs/RU-CSE-2-1-Master-Answer-Book.pdf` (All 6 courses · 60 Q&A + Table of Contents)
     - `pdfs/CSE2121-Answer-Book.pdf` … `pdfs/ACCO2111-Answer-Book.pdf`
   - Plus a custom print option to print **only `★★★★★` answers**.
3. **100% Live-Verified Bangla & Hindi Full YouTube Course Playlists + Topic Classes**
   - Upgraded from single links to full **Bangla & Hindi YouTube playlists** + topic-exact class links verified live via YouTube `oEmbed`.
   - Inline `▶ ক্লাস` chips directly inside Matrix rows and Top-10 Answer cards, plus a language filter (`বাংলা অগ্রাধিকার` / `হিন্দি`) in the Resources tab.
4. **PDF Book Reading Bookmark & Last-Page Tracker**
   - Save your last read page and optional topic note on every book card (`localStorage` + included in JSON Backup/Import).
   - One-click **▶ #N থেকে পড়ুন ↗** button resumes direct PDFs right at `#page=N`.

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
├── index.html                  # Semantic UI shell (native dialogs, PDF download menu)
├── style.css                   # Dark/light design system + exam-table & print styles
├── app.js                      # Radar, 5★ answers, bookmarks, calculators & backup
├── data/
│   ├── curriculum.js           # 9 courses, PDF list, book IDs, Bangla/Hindi playlists
│   ├── radar-part1.js          # CSE2121, CSE2111, CSE2131 matrix, top 10 & papers
│   ├── radar-part2.js          # MATH2131, STAT2111, ACCO2111 matrix, top 10 & papers
│   ├── answers-cs1.js          # Full exam-script answers: CSE2121 & CSE2111
│   ├── answers-cs2.js          # Full exam-script answers: CSE2131 & MATH2131
│   ├── answers-stat-acco.js    # Full exam-script answers: STAT2111 & ACCO2111
│   └── labs.js                 # CSE2122, CSE2112, CSE2142 real lab exam code & Git
├── pdfs/                       # 7 pre-built downloadable A4 Answer Book PDFs
├── scripts/
│   └── build-pdfs.js           # Regenerate all 7 PDFs via headless Chrome
└── vercel.json                 # Static Vercel deployment config
```

## Regenerate PDFs

```bash
node scripts/build-pdfs.js
```

> **Disclaimer:** Frequency analysis helps prioritize high-yield topics when time is short; it is not a guarantee. Always understand core syllabus concepts alongside past-paper patterns.
