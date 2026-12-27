# RU CSE 2·1 Exam Radar (v6.0)

**University of Rajshahi (Affiliated Colleges) — Department of Computer Science & Engineering**  
**2nd Year, 1st Semester (3rd Semester / Part-II Odd) · Curriculum Session 2024–2025 (Exam 2026)**

A focused, distraction-free exam preparation dashboard built directly from **actual deduplicated RU past question papers (2017–2025)** and the **official 2024–2025 RU CSE Curriculum**.

---

## What's New in v6.0

1. **148 Solved Questions from Recent 3–4 Years (Subject-Wise & Set-Wise)**
   - Complete exam-script-ready multi-part answers (`(a)`, `(b)`, `(c)`, `(d)`) for every single question of:
     - `CSE2121` (2025, 2024, 2023, 2022 — **32 Qs**)
     - `CSE2111` (2025, 2024, 2023, 2022 — **32 Qs**)
     - `CSE2131` (2024, 2023, 2022 — **24 Qs**, *2025 absent from merged PDF*)
     - `MATH2131` (2025, 2024, 2023 — **24 Qs**)
     - `STAT2111` (2025, 2024, 2023 — **18 Qs**)
     - `ACCO2111` (2025, 2024 [40m & 35m], 2023 — **18 Qs**)
   - Each question carries a repetition- & recency-weighted **Star Rating (`★★★★★` down to `★★☆☆☆`)** and explicit `repeatBadge`.
2. **Bangla Deep Intuition & Memory Tricks Under EVERY Answer (208 Total Guides)**
   - Both all **148 past-paper solutions** and all **60 Top-10 predictions** include a dedicated Bangla study guide box:
     - **কী · কেন · কীভাবে** (plain-Bangla concept & solving logic)
     - **মনে রাখার ট্রিক** (catchy mnemonics, shortcuts & exam traps)
     - **ফুল মার্কস চেকলিস্ট** (exact scoring items examiners check)
3. **Complete 60-Day Full-Syllabus Day-by-Day Routine (`৬০ দিনের রুটিন` Tab)**
   - Maps **100% of the official 2024–2025 curriculum** (all **9 courses**: 6 Theory + 3 Labs `CSE2122`, `CSE2112`, `CSE2142`) into 4 Phases & 60 structured days (`Part A: সকাল`, `Part B: বিকেল`, `Part C: রাত — খাতা প্র্যাকটিস`), with auto "আজকের টার্গেট" tracking, filters & verified class links.
4. **14 Offline-Downloadable A4 PDFs (`pdfs/`)**
   - `RU-CSE-2-1-Master-Answer-Book.pdf` (60 Top-10 Q&A + Bangla Guides + TOC)
   - `RU-CSE-2-1-60-Day-Routine.pdf` (Printable 60-Day Full-Syllabus Checklist)
   - 6 Subject-Wise **3–4 Year Past-Paper Full-Solved PDFs** (`<CODE>-Past-Papers-Solved.pdf`)
   - 6 Subject-Wise **Top-10 Suggestion PDFs** (`<CODE>-Answer-Book.pdf`)
5. **100% Live-Verified Bangla & Hindi YouTube Playlists + PDF Reading Bookmarks**
   - Every single playlist and video URL checked live via YouTube `oEmbed`, plus persistent last-page `#page=N` bookmarking on every book card.

---

## Official 9 Courses (19 Credits · 475 Marks)

| Code | Course Title | Credits | Marks | Type | Solved Recent Sets |
|---|---|---:|---:|---|---|
| `CSE2121` | Data Structure | 3.0 | 75 | Theory | 2022–2025 (32 Qs) |
| `CSE2111` | Digital System Design | 3.0 | 75 | Theory | 2022–2025 (32 Qs) |
| `CSE2131` | Discrete Mathematics | 3.0 | 75 | Theory | 2022–2024 (24 Qs)* |
| `MATH2131` | Differential Equations & Optimization | 3.0 | 75 | Theory | 2023–2025 (24 Qs) |
| `STAT2111` | Theory of Statistics | 2.0 | 50 | Theory | 2023–2025 (18 Qs) |
| `ACCO2111` | Industrial Management & Accountancy | 2.0 | 50 | Theory | 2023–2025 (18 Qs) |
| `CSE2122` | Data Structure Lab | 1.0 | 25 | Lab | 2022 & 2024 Finals |
| `CSE2112` | Digital System Design Lab | 1.0 | 25 | Lab | 2022 & 2024 Finals |
| `CSE2142` | Writing Professional Code Lab | 1.0 | 25 | Lab | 2022 & 2024 Finals |

*\*2025 `CSE2131` question paper was not present in the merged source PDF.*

## Regenerate All 14 PDFs

```bash
node scripts/build-pdfs.js
```

> **Disclaimer:** Past-paper analysis helps prioritize high-yield topics; always understand core syllabus concepts alongside past-paper patterns.
