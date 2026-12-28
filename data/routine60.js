"use strict";

// RU CSE 2-1 Exam Radar (v7.0) — Truly Dynamic 60-Day Full-Syllabus Study Routine
// Focused single-subject (or Theory + paired Lab) days covering 100% of Official 2024–2025 Curriculum (ALL 9 Courses).
// EVERY day has:
//   - Part A: Direct HTTP-200-verified Book PDF link at exact chapter/page (#page=N)
//   - Part B: 1–2 verified YouTube Playlists/Videos with REAL lecture/class numbers (#X–#Y)
//   - Part C: Direct one-click practice jumps to exact solved Past-Paper Qs, Top-10 Qs, Labs, or Solved PDFs

const R60_BK = {
  LIPS: "https://media.githubusercontent.com/media/rising-flare/books/main/CSE%203/Schaum%27s%20Outline%20of%20Theory%20and%20Problems%20of%20Data%20Structures%20-%20Seymour%20Lipschutz.pdf",
  SUBEEN: "https://www.banglabookshelf.com/computer/Bangla/All/1/Complete/Computer%20Programming%20(C)%20-%20by%20Tamim%20Shahriar%20Subeen.pdf",
  MANO: "https://dpvipracollege.in/wp-content/uploads/2023/01/Digital-Logic-Computer-Design.pdf",
  ROSEN: "https://faculty.ksu.edu.sa/sites/default/files/mcgraw.hill_.discrete.mathematics.and_.its_.applications.7th.edition.jun_.2011_1.pdf",
  TREMBLAY: "https://teachmint.storage.googleapis.com/public/224619601/StudyMaterial/35957954-ed0c-4c03-9772-f1b2a3dfc756.pdf",
  ROSS: "https://archive.org/download/DifferentialEquations3rdEditionShepleyL.Ross/Differential%20equations%203rd%20edition%20Shepley%20L.Ross.pdf",
  PAUL_DE: "https://tutorial.math.lamar.edu/pdf/DiffEQ.pdf",
  PAUL_CALC: "https://tutorial.math.lamar.edu/pdf/Calculus.pdf",
  STAT_OS: "https://d3bxy9euw4e147.cloudfront.net/oscms-prodcms/media/documents/IntroductoryStatistics-OP_i6tAI7e.pdf",
  STAT_OI: "https://www.openintro.org/go/?id=os4_tablet&referrer=/book/os/index.php",
  ACC_FIN: "https://ia601504.us.archive.org/11/items/principles-of-accounting-volume-1-financial-accounting/Principles%20of%20Accounting%2C%20Volume%201%20-%20Financial%20Accounting.pdf",
  ACC_MGR: "https://ia601800.us.archive.org/5/items/principles-of-accounting-volume-2-managerial-accounting/Principles%20of%20Accounting%2C%20Volume%202%20-%20Managerial%20Accounting.pdf",
  CLEAN: "https://book.northwind.ir/bookfiles/clean-code-a-handbook-of-agile-software-craftsmanship/Clean.Code.A.Handbook.of.Agile.Software.Craftsmanship.pdf"
};

// Watch-in-playlist helper (uses REAL videoId, playlistId & 1-based lecture index verified from YouTube!)
function r60yt(vid, listId, idx) {
  return `https://www.youtube.com/watch?v=${vid}&list=${listId}&index=${idx}`;
}
function r60v(vid) {
  return `https://www.youtube.com/watch?v=${vid}`;
}

const R60_PL = {
  DS_FARHAN: "PLgrAmbRAezugf1uH-OmJF43TEHdi5dg8w",
  DS_ANISUL: "PLgH5QX0i9K3ob1SBz8HhxgfwPnJG3DX6y",
  DS_BCT: "PLdl6zXgLsy3zpZgSWQBnftDnv0aWO7ryD",
  DS_GS: "PLxCzCOWd7aiEwaANNt3OqJPVIxwp2ebiT",
  DS_JENNY: "PLdo5W4Nhv31bbKJzrsKfMpo_grxuLl8LU",
  DSD_FARHAN: "PLgrAmbRAezujzfQ6DZQkq9jOhCF3RPUgH",
  DSD_SAYEF: "PLKiZXxQe7OiCpRWjor5buLxwVAUfu6oEY",
  DSD_VLSI: "PL_3xKnVkfI2hB9gBEsv5QGB4LRscGAQl9",
  DM_ANISUL: "PLgH5QX0i9K3rYy9DVhk28m8enSo8xxiZ3",
  DM_GS: "PLxCzCOWd7aiH2wwES9vPWsEL6ipTaUSl3",
  DM_GP: "PLU6SqdYcYsfJ27O0dvuMwafS3X8CecqUg",
  M_ODE2: "PLU6SqdYcYsfIuZVt20v-eNZBfFLENrM1F",
  M_ODE1: "PLU6SqdYcYsfJ73RjAojkPl9FHIRPK6JrV",
  M_CALC2: "PLU6SqdYcYsfLlRGC9VM7bYVhXhxULZydQ",
  M_LPP: "PLU6SqdYcYsfLewoQPYjgg7SMBLjSV704v",
  ST_ALGO: "PL-fqJwobrXB-4pQW4-jBiEs0LwpW9zji3",
  ST_EST: "PLHRHy1-UoGh2pdh2hqTAUKtb0bCjttby8",
  ST_HYP: "PLHRHy1-UoGh0aG_btaonKsgQhDv9Vwbhq",
  ST_PAR: "PLHRHy1-UoGh2ZuynSMWQt4r7CwxjttFH1",
  AC_BBA: "PLhr_wrF4nH5O13dTM_FJ0TSFJX2Cd4SVe",
  AC_MOST: "PLEwuLQAH1k24jdtDtcJyCB4mfrhPZbsAg",
  AC_WS: "PLEwuLQAH1k26cIW1WL-lMmEC6a83JUMHT",
  AC_TB: "PLlH0F5G8D8-kG4lncVtnwL9Vblq6-SQyk",
  AC_MGMT: "PLnyJK8kcdCduDmIupzsKHiZ9lXH5uWald",
  AC_BIZ: "PLnyJK8kcdCdvKDr0zbjZMBkkY2dah8P_l",
  AC_FIN: "PLnyJK8kcdCds1A98RB9Qh9jtbXN-q7cwB",
  GIT_ANISUL: "PLgH5QX0i9K3qAW8DT6I0XOxC23qnA4FL-",
  JAVA_SAYEF: "PLKiZXxQe7OiDrcUL2p6V8kUlXQrWziln_"
};

const ROUTINE_60 = {
  phases: [
    { id: 1, title: "Phase 1 · Days 1–24", subtitle: "★★★★★ Core S-Tier (একদিনে ১টি ফোকাসড বিষয়)", desc: "প্রতিটি থিওরি বিষয়ের জন্য ৪ দিন করে টানা ফোকাস + পেয়ার্ড ল্যাব সেটআপ। এই ২৪ দিনেই ~৬৫% নিশ্চিত নম্বর সুরক্ষিত!" },
    { id: 2, title: "Phase 2 · Days 25–40", subtitle: "★★★★☆ High-Yield ও ২০২৫ প্যাটার্ন শিফট", desc: "একদিনে ১টি বিষয় করে সব ৪-স্টার টপিক, ২০২৫-এর নতুন প্রশ্ন ও ৩টি ল্যাবের সব মূল এক্সপেরিমেন্ট শেষ করুন।" },
    { id: 3, title: "Phase 3 · Days 41–50", subtitle: "★★★☆☆ বাকি সিলেবাস ও ল্যাব ফাইনাল ড্রিল", desc: "অফিসিয়াল ২০২৪–২৫ সিলেবাসের বাকি সব টপিক + ৩টি ল্যাব ফাইনালের সম্পূর্ণ প্র্যাকটিস।" },
    { id: 4, title: "Phase 4 · Days 51–60", subtitle: "টাইমড মক টেস্ট ও ফাইনাল সুইপ", desc: "প্রতিদিন ১টি বিষয়ের ঘড়ি-ধরা পূর্ণ মক টেস্ট, নিজে খাতা মূল্যায়ন এবং শেষ ২ দিনে সব সূত্র ও বাংলা ট্রিক রিভিশন।" }
  ],
  days: [
    // ==================== PHASE 1: DAYS 1–24 (FOCUSED 4-DAY BLOCKS PER SUBJECT) ====================
    {
      day: 1, phase: 1, week: 1, course: "CSE2121", subjects: ["CSE2121"], priority: "5★", estHours: "3.5h",
      title: "DS Basics, ADT, Arrays & Binary Search",
      parts: {
        A: { task: "Read DS vs ADT, Static vs Dynamic, Array memory formula & Binary Search logic.", book: { label: "Lipschutz DS PDF — Ch.1 & Ch.4 Array (#75)", url: `${R60_BK.LIPS}#page=75` } },
        B: { task: "Watch focused Bangla foundation classes on DS, Arrays, Big-O & Binary Search.", classes: [
          { label: "Anisul Islam (DSA) — Class #13–#14 (DS & Array)", lang: "বাংলা", url: r60yt("rskHUGNRZsc", R60_PL.DS_ANISUL, 13) },
          { label: "Anisul Islam (DSA) — Class #20–#21 (Binary Search)", lang: "বাংলা", url: r60yt("G7fhHewzcLg", R60_PL.DS_ANISUL, 20) }
        ]},
        C: { task: "Write crisp Easy-English answers for 2025 Q1 & Top-10 #5 (tables + examples).", practice: [
          { label: "CSE2121 2025 Q1", type: "paper", course: "CSE2121", id: "cse2121_2025_q1" },
          { label: "Top-10 #5", type: "top10", course: "CSE2121", id: "ds_p5" },
          { label: "CSE2121 Solved PDF", type: "pdf", url: "pdfs/CSE2121-Past-Papers-Solved.pdf" }
        ]}
      }
    },
    {
      day: 2, phase: 1, week: 1, course: "CSE2121", subjects: ["CSE2121", "CSE2122"], priority: "5★", estHours: "4h",
      title: "Linked Lists (4 Types) & C Implementation",
      parts: {
        A: { task: "Study Singly, Doubly, Circular LL node structures & Array vs LL trade-offs.", book: { label: "Lipschutz DS PDF — Ch.5 Linked List (#121)", url: `${R60_BK.LIPS}#page=121` } },
        B: { task: "Follow step-by-step C coding for Create, Insert, Delete & Reverse SLL.", classes: [
          { label: "Bangla Coding Tutor — Class #4, #7–#10 (LL in C)", lang: "বাংলা", url: r60yt("Zm1buToH438", R60_PL.DS_BCT, 4) },
          { label: "Jenny's Lectures — Class #8 & #14 (4 Types & Reverse)", lang: "হিন্দি/ইং", url: r60yt("DWpVGpNfDmM", R60_PL.DS_JENNY, 8) }
        ]},
        C: { task: "Dry-run Reverse SLL pointer flip (S-F-P-C) and write C code for Delete at Pos.", practice: [
          { label: "CSE2121 2025 Q3", type: "paper", course: "CSE2121", id: "cse2121_2025_q3" },
          { label: "CSE2121 2025 Q5", type: "paper", course: "CSE2121", id: "cse2121_2025_q5" },
          { label: "Top-10 #1", type: "top10", course: "CSE2121", id: "ds_p1" }
        ]}
      }
    },
    {
      day: 3, phase: 1, week: 1, course: "CSE2121", subjects: ["CSE2121"], priority: "5★", estHours: "4h",
      title: "Graph Representation, Memory Math, BFS & DFS",
      parts: {
        A: { task: "Read Adjacency Matrix vs List, Sparse graph memory calculation & BFS/DFS STATUS.", book: { label: "Lipschutz DS PDF — Ch.8 Graphs (#275)", url: `${R60_BK.LIPS}#page=275` } },
        B: { task: "Watch Farhan Hossan's exact sequential graph lecture block (5 Bangla classes).", classes: [
          { label: "Farhan Hossan (DS) — Class #38–#40 (Matrix & Adj List)", lang: "বাংলা", url: r60yt("9QTHtlAVhmU", R60_PL.DS_FARHAN, 38) },
          { label: "Farhan Hossan (DS) — Class #41–#42 (BFS & DFS)", lang: "বাংলা", url: r60yt("bgLecRSOWNM", R60_PL.DS_FARHAN, 41) }
        ]},
        C: { task: "Solve 10k V / 15k E memory comparison (KB vs MB) & trace BFS/DFS on paper.", practice: [
          { label: "CSE2121 2025 Q2", type: "paper", course: "CSE2121", id: "cse2121_2025_q2" },
          { label: "CSE2121 2025 Q8", type: "paper", course: "CSE2121", id: "cse2121_2025_q8" },
          { label: "Top-10 #2 & #4", type: "top10", course: "CSE2121", id: "ds_p2" }
        ]}
      }
    },
    {
      day: 4, phase: 1, week: 1, course: "CSE2121", subjects: ["CSE2121", "CSE2122"], priority: "5★", estHours: "4h",
      title: "Binary Trees, Traversals & Max-Heap Sort",
      parts: {
        A: { task: "Study Binary Tree terms, 1-indexed array rep, Pre/In/Postorder & Heapify.", book: { label: "Lipschutz DS PDF — Ch.7 Trees (#220)", url: `${R60_BK.LIPS}#page=220` } },
        B: { task: "Watch tree basics, traversals & Heap Sort (Bangla).", classes: [
          { label: "Farhan Hossan (DS) — Class #1, #4, #11–#13 (Trees & Trav)", lang: "বাংলা", url: r60yt("T-W-Hg8juLU", R60_PL.DS_FARHAN, 1) },
          { label: "Farhan Hossan — Heap Sort & Heapify (Bangla)", lang: "বাংলা", url: r60v("9Qsgv--78L0") }
        ]},
        C: { task: "Trace Build Max-Heap + Heap Sort on [25,17,31,13,2,8,19] and check Lab code.", practice: [
          { label: "CSE2121 2025 Q4", type: "paper", course: "CSE2121", id: "cse2121_2025_q4" },
          { label: "CSE2121 2025 Q7", type: "paper", course: "CSE2121", id: "cse2121_2025_q7" },
          { label: "CSE2122 Heap Lab", type: "lab", course: "CSE2122", id: "lab2122_core_heap" }
        ]}
      }
    },
    {
      day: 5, phase: 1, week: 1, course: "CSE2111", subjects: ["CSE2111"], priority: "5★", estHours: "3.5h",
      title: "Boolean Laws, 4-NAND XOR & K-Map (w/ Don't Care)",
      parts: {
        A: { task: "Read canonical SOP/POS, Boolean simplification, De Morgan & K-Map rules.", book: { label: "Morris Mano PDF — Ch.2–Ch.3 K-Map (#78)", url: `${R60_BK.MANO}#page=78` } },
        B: { task: "Watch Farhan Hossan's DLD Bangla block for universal gates & K-Maps.", classes: [
          { label: "Farhan Hossan (DLD) — Class #17, #28–#29 (XOR-NAND & Laws)", lang: "বাংলা", url: r60yt("Ax7Zsbnh3BA", R60_PL.DSD_FARHAN, 17) },
          { label: "Farhan Hossan (DLD) — Class #34, #37, #41 (K-Map & DC)", lang: "বাংলা", url: r60yt("lL64e062PN4", R60_PL.DSD_FARHAN, 34) }
        ]},
        C: { task: "Draw 4-NAND XOR proof & solve 4-variable K-Map with don't care cells.", practice: [
          { label: "CSE2111 2025 Q1", type: "paper", course: "CSE2111", id: "cse2111_2025_q1" },
          { label: "CSE2111 2024 Q2", type: "paper", course: "CSE2111", id: "cse2111_2024_q2" },
          { label: "Top-10 #1", type: "top10", course: "CSE2111", id: "dsd_p1" }
        ]}
      }
    },
    {
      day: 6, phase: 1, week: 1, course: "CSE2111", subjects: ["CSE2111", "CSE2112"], priority: "5★", estHours: "4h",
      title: "Full Adder, CLA Adder & BCD (+6) Adder",
      parts: {
        A: { task: "Study FA from 2 HAs, Carry Look-Ahead (Pi, Gi) equations & BCD +6 correction.", book: { label: "Morris Mano PDF — Ch.4–Ch.5 Adders (#166)", url: `${R60_BK.MANO}#page=166` } },
        B: { task: "Watch sequential Bangla Adder classes + BCD Adder Hindi circuit walkthrough.", classes: [
          { label: "Farhan Hossan (DLD) — Class #43–#47 (HA, FA, Ripple, CLA)", lang: "বাংলা", url: r60yt("4ZzIZ6SF0UI", R60_PL.DSD_FARHAN, 43) },
          { label: "MKG Study — BCD Adder Circuit & +6 Rule", lang: "হিন্দি", url: r60v("10wmwGY3Ado") }
        ]},
        C: { task: "Derive C1–C4 CLA formulas & draw BCD Adder block diagram.", practice: [
          { label: "CSE2111 2025 Q2", type: "paper", course: "CSE2111", id: "cse2111_2025_q2" },
          { label: "CSE2111 2025 Q3", type: "paper", course: "CSE2111", id: "cse2111_2025_q3" },
          { label: "CSE2112 Exp 1", type: "lab", course: "CSE2112", id: "lab2112_1" }
        ]}
      }
    },
    {
      day: 7, phase: 1, week: 1, course: "CSE2111", subjects: ["CSE2111"], priority: "5★", estHours: "4h",
      title: "MUX, Priority Encoder & Verilog HDL (3 Styles)",
      parts: {
        A: { task: "Read 8:1 MUX tree, Priority Encoder truth table & Verilog modeling styles.", book: { label: "Morris Mano PDF — Ch.8 HDL (#315)", url: `${R60_BK.MANO}#page=315` } },
        B: { task: "Watch Sayef Reyadh (MUX/Encoder Bangla) + VLSI POINT Verilog classes.", classes: [
          { label: "Sayef Reyadh (DLD) — Class #13–#15 (DEMUX, Enc, MUX)", lang: "বাংলা", url: r60yt("ET2hvFAvy7Q", R60_PL.DSD_SAYEF, 13) },
          { label: "VLSI POINT (Verilog) — Class #2, #5, #12–#14 (3 Styles)", lang: "হিন্দি", url: r60yt("f_6fMjOI_Co", R60_PL.DSD_VLSI, 2) }
        ]},
        C: { task: "Write Verilog code for Half Adder, 4:1 MUX & JK-FF in all 3 modeling styles.", practice: [
          { label: "CSE2111 2025 Q4", type: "paper", course: "CSE2111", id: "cse2111_2025_q4" },
          { label: "CSE2111 2025 Q8", type: "paper", course: "CSE2111", id: "cse2111_2025_q8" },
          { label: "Top-10 #4", type: "top10", course: "CSE2111", id: "dsd_p4" }
        ]}
      }
    },
    {
      day: 8, phase: 1, week: 2, course: "CSE2111", subjects: ["CSE2111", "CSE2112"], priority: "5★", estHours: "4h",
      title: "Shift Registers, Ripple & JK Sync Counters",
      parts: {
        A: { task: "Read 4-bit bidirectional shift register, MOD-N counters & JK excitation design.", book: { label: "Morris Mano PDF — Ch.7 Counters (#254)", url: `${R60_BK.MANO}#page=254` } },
        B: { task: "Watch JK Counter Bangla + Shift Register & Sync Counter lectures.", classes: [
          { label: "Sayef Reyadh (DLD) — Class #19–#20 (JK Up Counter)", lang: "বাংলা", url: r60yt("ZsQvVbFSt10", R60_PL.DSD_SAYEF, 19) },
          { label: "Gate Smashers — Shift Registers (SISO/SIPO/PISO/PIPO)", lang: "হিন্দি", url: r60v("NjMX4hohyRI") }
        ]},
        C: { task: "Solve custom sequence counter (000→010→100→110) with K-Maps & circuit.", practice: [
          { label: "CSE2111 2025 Q6", type: "paper", course: "CSE2111", id: "cse2111_2025_q6" },
          { label: "CSE2111 2025 Q7", type: "paper", course: "CSE2111", id: "cse2111_2025_q7" },
          { label: "Top-10 #5", type: "top10", course: "CSE2111", id: "dsd_p5" }
        ]}
      }
    },
    {
      day: 9, phase: 1, week: 2, course: "CSE2131", subjects: ["CSE2131"], priority: "5★", estHours: "3.5h",
      title: "Propositional Logic, Equivalences & Quantifiers",
      parts: {
        A: { task: "Study truth tables, Tautology/Contradiction, De Morgan & ∀/∃ translations.", book: { label: "Rosen Discrete Math PDF — Ch.1 Logic (#22)", url: `${R60_BK.ROSEN}#page=22` } },
        B: { task: "Watch Anisul Islam's crystal-clear Bangla Logic & Quantifiers classes.", classes: [
          { label: "Anisul Islam (DM) — Class #15, #19, #21 (Equivalence)", lang: "বাংলা", url: r60yt("vwhZ1k2BDKE", R60_PL.DM_ANISUL, 15) },
          { label: "Anisul Islam (DM) — Class #24–#27 (Predicate & Quantifiers)", lang: "বাংলা", url: r60yt("NXujzt8NEPo", R60_PL.DM_ANISUL, 24) }
        ]},
        C: { task: "Translate 6 English statements into ∀/∃ logic and prove De Morgan laws.", practice: [
          { label: "CSE2131 2024 Q1", type: "paper", course: "CSE2131", id: "cse2131_2024_q1" },
          { label: "Top-10 #3", type: "top10", course: "CSE2131", id: "dm_p3" },
          { label: "CSE2131 Solved PDF", type: "pdf", url: "pdfs/CSE2131-Past-Papers-Solved.pdf" }
        ]}
      }
    },
    {
      day: 10, phase: 1, week: 2, course: "CSE2131", subjects: ["CSE2131"], priority: "5★", estHours: "4h",
      title: "POSET, Hasse Diagram & Warshall's Closure",
      parts: {
        A: { task: "Read partial order (Refl, Antisym, Trans), Hasse extrema & Warshall W0→Wn.", book: { label: "Rosen Discrete Math PDF — Ch.9 POSET (#594)", url: `${R60_BK.ROSEN}#page=594` } },
        B: { task: "Watch POSET/Hasse + Warshall Transitive Closure step-by-step trace.", classes: [
          { label: "Dr. GP (DM) — Class #5–#6 (POSET & Hasse Diagram)", lang: "হিন্দি", url: r60yt("qC2reWAo2mc", R60_PL.DM_GP, 5) },
          { label: "KnowledgeGATE — Warshall's Transitive Closure", lang: "হিন্দি", url: r60v("Hu4pEt-TGJo") }
        ]},
        C: { task: "Draw Hasse for {2,4,5,6,10,12,20,25} & compute Warshall W0→W4 matrix.", practice: [
          { label: "CSE2131 2024 Q5", type: "paper", course: "CSE2131", id: "cse2131_2024_q5" },
          { label: "CSE2131 2022 Q6", type: "paper", course: "CSE2131", id: "cse2131_2022_q6" },
          { label: "Top-10 #1 & #2", type: "top10", course: "CSE2131", id: "dm_p1" }
        ]}
      }
    },
    {
      day: 11, phase: 1, week: 2, course: "CSE2131", subjects: ["CSE2131"], priority: "5★", estHours: "3.5h",
      title: "Handshaking Theorem, Bipartite & Euler/Hamilton",
      parts: {
        A: { task: "Study graph degree sums, 2-coloring bipartite test, Euler & Hamilton criteria.", book: { label: "Rosen Discrete Math PDF — Ch.10 Graphs (#662)", url: `${R60_BK.ROSEN}#page=662` } },
        B: { task: "Watch Dr. GP's Graph Theory classes + Handshaking proof.", classes: [
          { label: "Dr. GP (DM) — Class #17–#18 & #21 (Bipartite, Euler/Ham)", lang: "হিন্দি", url: r60yt("HipVU5vz3Q8", R60_PL.DM_GP, 17) },
          { label: "Gate Smashers — Handshaking Theorem Proof", lang: "হিন্দি", url: r60v("Led6YwVxko0") }
        ]},
        C: { task: "Write Handshaking proof + odd-degree vertex corollary + Euler vs Hamilton table.", practice: [
          { label: "CSE2131 2024 Q6", type: "paper", course: "CSE2131", id: "cse2131_2024_q6" },
          { label: "CSE2131 2024 Q7", type: "paper", course: "CSE2131", id: "cse2131_2024_q7" },
          { label: "Top-10 #4 & #5", type: "top10", course: "CSE2131", id: "dm_p4" }
        ]}
      }
    },
    {
      day: 12, phase: 1, week: 2, course: "CSE2131", subjects: ["CSE2131"], priority: "5★", estHours: "3.5h",
      title: "Trees (n−1 Proof), Full m-ary & DFS Spanning Tree",
      parts: {
        A: { task: "Study induction proof for e = n−1, full m-ary leaf formula & DFS tree.", book: { label: "Rosen Discrete Math PDF — Ch.11 Trees (#767)", url: `${R60_BK.ROSEN}#page=767` } },
        B: { task: "Watch Spanning Tree & MST basics from Dr. GP & Gate Smashers.", classes: [
          { label: "Dr. GP (DM) — Class #24–#25 (Spanning Tree, Kruskal/Prim)", lang: "হিন্দি", url: r60yt("sx8BVee3k2c", R60_PL.DM_GP, 24) },
          { label: "Gate Smashers — Spanning Tree w/ Examples", lang: "হিন্দি", url: r60v("h6cUkkaKNHw") }
        ]},
        C: { task: "Prove e = n−1 by induction and build a DFS spanning tree on paper.", practice: [
          { label: "CSE2131 2024 Q8", type: "paper", course: "CSE2131", id: "cse2131_2024_q8" },
          { label: "Top-10 #6", type: "top10", course: "CSE2131", id: "dm_p6" }
        ]}
      }
    },
    {
      day: 13, phase: 1, week: 3, course: "MATH2131", subjects: ["MATH2131"], priority: "5★", estHours: "4h",
      title: "ODE Order/Degree, Forming ODE & Homogeneous",
      parts: {
        A: { task: "Read ODE order/degree rules, eliminating constants & y=vx substitution.", book: { label: "Shepley Ross PDF — Ch.1–Ch.2 ODE (#16)", url: `${R60_BK.ROSS}#page=16` } },
        B: { task: "Watch Dr. GP ODE 2.0 Classes #1–#5 sequentially (covers 100% of Day 13).", classes: [
          { label: "Dr. GP (ODE 2.0) — Class #1–#3 (Order, Forming, Sep)", lang: "হিন্দি", url: r60yt("bjJZKTrCBNw", R60_PL.M_ODE2, 1) },
          { label: "Dr. GP (ODE 2.0) — Class #5 (Homogeneous ODE)", lang: "হিন্দি", url: r60yt("f0fc6BK2GJo", R60_PL.M_ODE2, 5) }
        ]},
        C: { task: "Solve all 4 order/degree ODEs (2025 Q1b) and (x³+y³)dx − 3xy²dy = 0 by hand.", practice: [
          { label: "MATH2131 2025 Q1", type: "paper", course: "MATH2131", id: "math2131_2025_q1" },
          { label: "MATH2131 2025 Q2", type: "paper", course: "MATH2131", id: "math2131_2025_q2" },
          { label: "MATH2131 Solved PDF", type: "pdf", url: "pdfs/MATH2131-Past-Papers-Solved.pdf" }
        ]}
      }
    },
    {
      day: 14, phase: 1, week: 3, course: "MATH2131", subjects: ["MATH2131"], priority: "5★", estHours: "4h",
      title: "Exact ODE (IVP), Integrating Factor & Bernoulli",
      parts: {
        A: { task: "Read M_y = N_x proof, IF = 1/(Mx−Ny) & Bernoulli z = y^(1−n) method.", book: { label: "Paul's DiffEQ PDF — Exact & Bernoulli (#38)", url: `${R60_BK.PAUL_DE}#page=38` } },
        B: { task: "Watch Dr. GP ODE 2.0 Classes #7–#10 (Linear, Bernoulli, Exact, Reducible).", classes: [
          { label: "Dr. GP (ODE 2.0) — Class #7–#8 (Linear & Bernoulli)", lang: "হিন্দি", url: r60yt("jyD3uKKxI0g", R60_PL.M_ODE2, 7) },
          { label: "Dr. GP (ODE 2.0) — Class #9–#10 (Exact & Reducible)", lang: "হিন্দি", url: r60yt("Ecc7SHqymPo", R60_PL.M_ODE2, 9) }
        ]},
        C: { task: "Solve Exact IVP y(0)=2, non-exact IF = 1/(2x²y²) & Bernoulli y'+xy=xy².", practice: [
          { label: "MATH2131 2025 Q4", type: "paper", course: "MATH2131", id: "math2131_2025_q4" },
          { label: "Top-10 #3", type: "top10", course: "MATH2131", id: "m_p3" }
        ]}
      }
    },
    {
      day: 15, phase: 1, week: 3, course: "MATH2131", subjects: ["MATH2131"], priority: "5★", estHours: "4h",
      title: "Regular Singular Point & Power Series ODE",
      parts: {
        A: { task: "Study ordinary vs regular singular points & power series recurrence method.", book: { label: "Paul's DiffEQ PDF — Series Solutions (#215)", url: `${R60_BK.PAUL_DE}#page=215` } },
        B: { task: "Watch Dr. GP ODE 2.0 Classes #35–#37 back-to-back.", classes: [
          { label: "Dr. GP (ODE 2.0) — Class #35–#36 (Singular & Power Series)", lang: "হিন্দি", url: r60yt("8vtajQs2mek", R60_PL.M_ODE2, 35) },
          { label: "Dr. GP (ODE 2.0) — Class #37 (Frobenius Method)", lang: "হিন্দি", url: r60yt("qCottDAh07Q", R60_PL.M_ODE2, 37) }
        ]},
        C: { task: "Check x=0 regularity and solve y'' + xy' + (x²+2)y = 0 without peeking.", practice: [
          { label: "MATH2131 2025 Q5", type: "paper", course: "MATH2131", id: "math2131_2025_q5" },
          { label: "MATH2131 2024 Q4", type: "paper", course: "MATH2131", id: "math2131_2024_q4" },
          { label: "Top-10 #4", type: "top10", course: "MATH2131", id: "m_p4" }
        ]}
      }
    },
    {
      day: 16, phase: 1, week: 3, course: "MATH2131", subjects: ["MATH2131"], priority: "5★", estHours: "4h",
      title: "Farm Profit Maximization & Steepest Descent",
      parts: {
        A: { task: "Read Hessian 2nd-derivative test & Steepest Descent X_{k+1} = X_k − α∇f.", book: { label: "Paul's Calculus PDF — Extrema (#795)", url: `${R60_BK.PAUL_CALC}#page=795` } },
        B: { task: "Watch Maxima/Minima (Dr. GP) + Steepest Descent numerical iteration.", classes: [
          { label: "Dr. GP (Calc 2.0) — Class #31 (Maxima & Minima)", lang: "হিন্দি", url: r60yt("gLIyYFPoXpc", R60_PL.M_CALC2, 31) },
          { label: "PrepStudio — Steepest Descent Numerical Method", lang: "হিন্দি/ইং", url: r60v("NlLnJjNhKao") }
        ]},
        C: { task: "Solve Farm Profit & 2 Steepest Descent iterations TWICE until zero mistakes.", practice: [
          { label: "MATH2131 2025 Q8", type: "paper", course: "MATH2131", id: "math2131_2025_q8" },
          { label: "Top-10 #1 & #2", type: "top10", course: "MATH2131", id: "m_p1" }
        ]}
      }
    },
    {
      day: 17, phase: 1, week: 3, course: "STAT2111", subjects: ["STAT2111"], priority: "5★", estHours: "4h",
      title: "χ², Student's t & F Distributions (PDFs & Proofs)",
      parts: {
        A: { task: "Read χ² PDF/mean/var, t PDF, F PDF & t²_n = F_{1,n} relationship.", book: { label: "OpenStax Stat PDF — Ch.11 & Ch.13 (#591)", url: `${R60_BK.STAT_OS}#page=591` } },
        B: { task: "Watch AlgoBangla29's full Bangla proof series for χ², t & F distributions!", classes: [
          { label: "AlgoBangla29 (Stat) — Class #1–#2, #4 (χ² PDF, Mean/Var)", lang: "বাংলা", url: r60yt("pAw-ivhNohY", R60_PL.ST_ALGO, 1) },
          { label: "AlgoBangla29 (Stat) — Class #12, #23, #26 (t, F & t²=F)", lang: "বাংলা", url: r60yt("yiYgmqeV-lA", R60_PL.ST_ALGO, 12) }
        ]},
        C: { task: "Write PDF of F, E(X)/Var(X) of χ²(10), and prove t²_n = F_{1,n}.", practice: [
          { label: "STAT2111 2025 Q1", type: "paper", course: "STAT2111", id: "stat2111_2025_q1" },
          { label: "STAT2111 2025 Q2", type: "paper", course: "STAT2111", id: "stat2111_2025_q2" },
          { label: "STAT2111 Solved PDF", type: "pdf", url: "pdfs/STAT2111-Past-Papers-Solved.pdf" }
        ]}
      }
    },
    {
      day: 18, phase: 1, week: 3, course: "STAT2111", subjects: ["STAT2111"], priority: "5★", estHours: "3.5h",
      title: "Contingency Tables & χ² Independence Test",
      parts: {
        A: { task: "Study r×c expected counts E_ij = (R_i C_j)/N, df=(r−1)(c−1) & 2×2 shortcut.", book: { label: "OpenIntro Stat PDF — Chi-Square (#235)", url: `${R60_BK.STAT_OI}#page=235` } },
        B: { task: "Watch Chi-Square Independence + all uses overview.", classes: [
          { label: "Dr. GP — Chi-Square Test of Independence", lang: "হিন্দি", url: r60v("-yyw-FT2iPM") },
          { label: "Maulik (Param) — Class #7 (All Uses of χ² Test)", lang: "হিন্দি", url: r60yt("CyQ5I-sN1zA", R60_PL.ST_PAR, 7) }
        ]},
        C: { task: "Solve both 2025 Q6(c) & 2024 Q5(c) Day/Night (χ² = 1.9608 < 3.841).", practice: [
          { label: "STAT2111 2025 Q6", type: "paper", course: "STAT2111", id: "stat2111_2025_q6" },
          { label: "STAT2111 2024 Q5", type: "paper", course: "STAT2111", id: "stat2111_2024_q5" },
          { label: "Top-10 #1", type: "top10", course: "STAT2111", id: "st_p1" }
        ]}
      }
    },
    {
      day: 19, phase: 1, week: 3, course: "STAT2111", subjects: ["STAT2111"], priority: "5★", estHours: "4h",
      title: "Unbiasedness, Consistency, MLE & Variance χ² Test",
      parts: {
        A: { task: "Read Point Estimation (E(X̄)=μ, Normal & Poisson MLE) & single-variance χ².", book: { label: "OpenStax Stat PDF — Ch.8 Estimation (#425)", url: `${R60_BK.STAT_OS}#page=425` } },
        B: { task: "Watch Maulik Analytics' sequential Estimation + Variance χ² classes.", classes: [
          { label: "Maulik (Estimation) — Class #6–#7, #13–#14 (MLE & Unbiased)", lang: "হিন্দি", url: r60yt("6KCF8krj168", R60_PL.ST_EST, 6) },
          { label: "Maulik (Param) — Class #8–#9 (Variance χ² Test)", lang: "হিন্দি", url: r60yt("1zz-IZGjFYA", R60_PL.ST_PAR, 8) }
        ]},
        C: { task: "Derive Poisson/Normal MLE & solve 2025 Q3–Q4 completely in English.", practice: [
          { label: "STAT2111 2025 Q3", type: "paper", course: "STAT2111", id: "stat2111_2025_q3" },
          { label: "STAT2111 2025 Q4", type: "paper", course: "STAT2111", id: "stat2111_2025_q4" },
          { label: "Top-10 #4 & #5", type: "top10", course: "STAT2111", id: "st_p4" }
        ]}
      }
    },
    {
      day: 20, phase: 1, week: 3, course: "STAT2111", subjects: ["STAT2111"], priority: "5★", estHours: "3.5h",
      title: "Hypothesis Testing, Type-I/II Errors & Sign Test",
      parts: {
        A: { task: "Read 5 steps of hypothesis testing, α/β errors & non-parametric Sign Test.", book: { label: "OpenStax Stat PDF — Ch.9 Hypothesis (#479)", url: `${R60_BK.STAT_OS}#page=479` } },
        B: { task: "Watch Maulik Hypothesis classes + Dr. Hakeem Sign Test lecture.", classes: [
          { label: "Maulik (Hypothesis) — Class #2, #4, #6 (H0/H1, Errors, Steps)", lang: "হিন্দি", url: r60yt("9m5TjdX6nyM", R60_PL.ST_HYP, 2) },
          { label: "Dr. Hakeem — Non-Parametric Sign & Wilcoxon Tests", lang: "হিন্দি/উর্দু", url: r60v("eJHnA5aYk9E") }
        ]},
        C: { task: "Solve 2025 Q5(c) Sign Test (remember: drop tie at 65!) & Type I/II table.", practice: [
          { label: "STAT2111 2025 Q5", type: "paper", course: "STAT2111", id: "stat2111_2025_q5" },
          { label: "Top-10 #2", type: "top10", course: "STAT2111", id: "st_p2" }
        ]}
      }
    },
    {
      day: 21, phase: 1, week: 4, course: "ACCO2111", subjects: ["ACCO2111"], priority: "5★", estHours: "3.5h",
      title: "Business/Company, Planning, Fayol & Maslow",
      parts: {
        A: { task: "Read Industry/Commerce/Business, Pvt vs Pub Ltd, Planning steps & Maslow.", book: { label: "OpenStax Accounting Vol.1 — Ch.1 Intro (#15)", url: `${R60_BK.ACC_FIN}#page=15` } },
        B: { task: "Watch Bangla Maslow + Accounting Seekho Mgmt & Biz Org lectures.", classes: [
          { label: "Educational Zone — Maslow's Hierarchy (Bangla)", lang: "বাংলা", url: r60v("XFvl868AclY") },
          { label: "Accounting Seekho (Mgmt) — Class #1–#2 (Fayol & Functions)", lang: "হিন্দি", url: r60yt("kH4K5dVX3iU", R60_PL.AC_MGMT, 1) },
          { label: "Accounting Seekho (BizOrg) — Class #6 & #21 (Industry, Co.)", lang: "হিন্দি", url: r60yt("h-7dwZcMNpQ", R60_PL.AC_BIZ, 6) }
        ]},
        C: { task: "Draw Maslow pyramid & write Pvt vs Public Ltd comparison table in English.", practice: [
          { label: "ACCO2111 2025 Q1", type: "paper", course: "ACCO2111", id: "acco2111_2025_q1" },
          { label: "ACCO2111 2025 Q2", type: "paper", course: "ACCO2111", id: "acco2111_2025_q2" },
          { label: "ACCO2111 Solved PDF", type: "pdf", url: "pdfs/ACCO2111-Past-Papers-Solved.pdf" }
        ]}
      }
    },
    {
      day: 22, phase: 1, week: 4, course: "ACCO2111", subjects: ["ACCO2111"], priority: "5★", estHours: "4h",
      title: "Golden Rules (DEAD/CLIR) & General Journalizing",
      parts: {
        A: { task: "Study Debit/Credit rules, Double-entry system & proper Journal column layout.", book: { label: "OpenStax Accounting Vol.1 — Journal (#137)", url: `${R60_BK.ACC_FIN}#page=137` } },
        B: { task: "Watch Bangla BBA 360 & Mostafizur Rahman Journal classes.", classes: [
          { label: "BBA 360 (Accounting) — Class #1 & #3 (Journal & Dr/Cr)", lang: "বাংলা", url: r60yt("DAvboX7jL9Q", R60_PL.AC_BBA, 1) },
          { label: "Mostafizur Rahman (FinAcc) — Class #25–#27 (Journal Entries)", lang: "বাংলা", url: r60yt("_dxuT9V43E8", R60_PL.AC_MOST, 25) }
        ]},
        C: { task: "Write Mr. Hamid 2025 Q4 Journal neatly with ruler & verify Dr == Cr.", practice: [
          { label: "ACCO2111 2025 Q4", type: "paper", course: "ACCO2111", id: "acco2111_2025_q4" },
          { label: "Top-10 #1", type: "top10", course: "ACCO2111", id: "ac_p1" }
        ]}
      }
    },
    {
      day: 23, phase: 1, week: 4, course: "ACCO2111", subjects: ["ACCO2111"], priority: "5★", estHours: "3.5h",
      title: "Trial Balance Rules & Correcting Unbalanced TB",
      parts: {
        A: { task: "Study Trial Balance debit/credit account types & items excluded from TB.", book: { label: "OpenStax Accounting Vol.1 — Trial Balance (#170)", url: `${R60_BK.ACC_FIN}#page=170` } },
        B: { task: "Watch Teachers BD complete Bangla Trial Balance playlist.", classes: [
          { label: "Teachers BD (TB) — Class #1–#2, #5 (Rules & Excluded)", lang: "বাংলা", url: r60yt("OqDAyzAt1AE", R60_PL.AC_TB, 1) },
          { label: "Mostafizur Rahman (FinAcc) — Class #22–#24 (TB Practice)", lang: "বাংলা", url: r60yt("KLKJzx4pzCY", R60_PL.AC_MOST, 22) }
        ]},
        C: { task: "Reconstruct balanced Trial Balance for 2025 Q5 & verify totals match.", practice: [
          { label: "ACCO2111 2025 Q5", type: "paper", course: "ACCO2111", id: "acco2111_2025_q5" },
          { label: "Top-10 #2", type: "top10", course: "ACCO2111", id: "ac_p2" }
        ]}
      }
    },
    {
      day: 24, phase: 1, week: 4, course: "ACCO2111", subjects: ["ACCO2111", "CSE2142"], priority: "5★", estHours: "4h",
      title: "Double-Column Cash Book & CSE2142 Git Setup",
      parts: {
        A: { task: "Read Accounting Cycle 9 steps, Contra ('C') entries & Cash/Bank balancing.", book: { label: "OpenStax Accounting Vol.1 — Cycle (#203)", url: `${R60_BK.ACC_FIN}#page=203` } },
        B: { task: "Watch Bangla Cash Book tutorial + Git setup & branch classes for CSE2142.", classes: [
          { label: "Kamruzzaman Sir — Double-Column Cash Book (Bangla)", lang: "বাংলা", url: r60v("LsgjJtzsWwg") },
          { label: "Anisul Islam (Git) — Class #4, #7–#10 (Setup, Init, Commit)", lang: "বাংলা", url: r60yt("vj5-nkhTRbo", R60_PL.GIT_ANISUL, 4) }
        ]},
        C: { task: "Solve 2025 Q6 Cash Book (Dr==Cr balances) & run git init/commit in a test folder.", practice: [
          { label: "ACCO2111 2025 Q6", type: "paper", course: "ACCO2111", id: "acco2111_2025_q6" },
          { label: "CSE2142 Git Lab", type: "lab", course: "CSE2142", id: "lab2142_git" },
          { label: "Master 60 Q&A PDF", type: "pdf", url: "pdfs/RU-CSE-2-1-Master-Answer-Book.pdf" }
        ]}
      }
    },

    // ==================== PHASE 2: DAYS 25–40 (FOCUSED 4★ HIGH-YIELD & 2025 SHIFT) ====================
    {
      day: 25, phase: 2, week: 4, course: "CSE2121", subjects: ["CSE2121"], priority: "4★", estHours: "4h",
      title: "Stack, Circular Queue, Infix↔Postfix & Recursion",
      parts: {
        A: { task: "Read Stack/Queue operations, Shunting-Yard precedence & Tower of Hanoi.", book: { label: "Lipschutz DS PDF — Ch.6 Stack/Queue (#170)", url: `${R60_BK.LIPS}#page=170` } },
        B: { task: "Watch Farhan Hossan's sequential Bangla Stack/Postfix/Queue classes.", classes: [
          { label: "Farhan Hossan (DS) — Class #49, #53, #59 (Postfix & Eval)", lang: "বাংলা", url: r60yt("UxohwEqua_s", R60_PL.DS_FARHAN, 49) },
          { label: "Farhan Hossan (DS) — Class #61–#63 (Stack, Queue, Circular)", lang: "বাংলা", url: r60yt("TkVjobVL6GA", R60_PL.DS_FARHAN, 61) }
        ]},
        C: { task: "Trace Infix→Postfix conversion table & evaluate postfix expression to 21.", practice: [
          { label: "CSE2121 2024 Q3", type: "paper", course: "CSE2121", id: "cse2121_2024_q3" },
          { label: "CSE2121 2023 Q5", type: "paper", course: "CSE2121", id: "cse2121_2023_q5" },
          { label: "Top-10 #7", type: "top10", course: "CSE2121", id: "ds_p7" }
        ]}
      }
    },
    {
      day: 26, phase: 2, week: 4, course: "CSE2121", subjects: ["CSE2121"], priority: "4★", estHours: "4h",
      title: "Hashing (Chaining/Probing) & BST Insert/Delete",
      parts: {
        A: { task: "Study Division/Mid-Square hash, load factor, Chaining & 3 BST delete cases.", book: { label: "Lipschutz DS PDF — Ch.9 Hashing (#320)", url: `${R60_BK.LIPS}#page=320` } },
        B: { task: "Watch Farhan Hossan's BST & Hashing Bangla lectures.", classes: [
          { label: "Farhan Hossan (DS) — Class #46–#48 (Hash, Collision, Double)", lang: "বাংলা", url: r60yt("kk4CXFS8uKk", R60_PL.DS_FARHAN, 46) },
          { label: "Farhan Hossan (DS) — Class #22–#23 (BST Insert & Delete)", lang: "বাংলা", url: r60yt("EE0nwK5Is64", R60_PL.DS_FARHAN, 22) }
        ]},
        C: { task: "Solve Plus-3 probing [null,5,12,13,15,2,3,null,18,23] & BST deletion.", practice: [
          { label: "CSE2121 2024 Q4", type: "paper", course: "CSE2121", id: "cse2121_2024_q4" },
          { label: "CSE2121 2024 Q5", type: "paper", course: "CSE2121", id: "cse2121_2024_q5" },
          { label: "Top-10 #8 & #9", type: "top10", course: "CSE2121", id: "ds_p8" }
        ]}
      }
    },
    {
      day: 27, phase: 2, week: 4, course: "CSE2111", subjects: ["CSE2111"], priority: "4★", estHours: "4h",
      title: "Flip-Flops, Master-Slave JK & State Reduction",
      parts: {
        A: { task: "Study Latch vs FF, SR/JK/D/T excitation tables & race-around condition.", book: { label: "Morris Mano PDF — Ch.6 Flip-Flops (#202)", url: `${R60_BK.MANO}#page=202` } },
        B: { task: "Watch Sayef Reyadh's Bangla Flip-Flop block + Master-Slave timing.", classes: [
          { label: "Sayef Reyadh (DLD) — Class #16–#18 (SR, JK, D & T FF)", lang: "বাংলা", url: r60yt("qfUv9G7HxmQ", R60_PL.DSD_SAYEF, 16) },
          { label: "Gate Smashers — Master-Slave JK Flip-Flop", lang: "হিন্দি", url: r60v("IrbF3ew0Qxs") }
        ]},
        C: { task: "Draw all 4 excitation tables + convert JK→T and D→T flip-flops.", practice: [
          { label: "CSE2111 2025 Q5", type: "paper", course: "CSE2111", id: "cse2111_2025_q5" },
          { label: "CSE2111 2023 Q1", type: "paper", course: "CSE2111", id: "cse2111_2023_q1" },
          { label: "Top-10 #7", type: "top10", course: "CSE2111", id: "dsd_p7" }
        ]}
      }
    },
    {
      day: 28, phase: 2, week: 4, course: "CSE2111", subjects: ["CSE2111"], priority: "4★", estHours: "4h",
      title: "SRAM/DRAM, ROM, PLA/PAL & Hamming/Gray Codes",
      parts: {
        A: { task: "Read SRAM vs DRAM cells, PLA vs PAL fuse maps & Hamming parity bits.", book: { label: "Morris Mano PDF — Ch.7 Memory & PLA (#285)", url: `${R60_BK.MANO}#page=285` } },
        B: { task: "Watch Bangla Gray/BCD codes + Hamming Code & SRAM/DRAM lectures.", classes: [
          { label: "Farhan Hossan (DLD) — Class #3 & #5 (BCD & Gray Code)", lang: "বাংলা", url: r60yt("a2tVsGwCk4M", R60_PL.DSD_FARHAN, 3) },
          { label: "Gate Smashers — Hamming Code Error Correction", lang: "হিন্দি", url: r60v("V5Iu52tbZEQ") },
          { label: "ASTHA — SRAM vs DRAM Working Principles", lang: "হিন্দি/ইং", url: r60v("-0gGLbXN9AY") }
        ]},
        C: { task: "Solve Hamming (101100011001) & draw PAL fuse map table.", practice: [
          { label: "CSE2111 2024 Q6", type: "paper", course: "CSE2111", id: "cse2111_2024_q6" },
          { label: "CSE2111 2023 Q3", type: "paper", course: "CSE2111", id: "cse2111_2023_q3" },
          { label: "Top-10 #8 & #9", type: "top10", course: "CSE2111", id: "dsd_p9" }
        ]}
      }
    },
    {
      day: 29, phase: 2, week: 5, course: "CSE2131", subjects: ["CSE2131"], priority: "4★", estHours: "3.5h",
      title: "Rules of Inference, Fallacies & Methods of Proof",
      parts: {
        A: { task: "Study MP, MT, HS, DS, UI/EG, fallacies & direct/contrapositive proof.", book: { label: "Rosen Discrete Math PDF — Inference (#84)", url: `${R60_BK.ROSEN}#page=84` } },
        B: { task: "Watch Anisul Islam's Bangla Rules of Inference 4-class block.", classes: [
          { label: "Anisul Islam (DM) — Class #32–#35 (Rules of Inference 1–4)", lang: "বাংলা", url: r60yt("_EaX8PjpUIY", R60_PL.DM_ANISUL, 32) },
          { label: "Dr. GP (DM) — Class #13 (Valid Arguments)", lang: "হিন্দি", url: r60yt("mqHWXeg03Ew", R60_PL.DM_GP, 13) }
        ]},
        C: { task: "Write Socrates/Rahim validity proofs + odd n² proof in easy English.", practice: [
          { label: "CSE2131 2024 Q2", type: "paper", course: "CSE2131", id: "cse2131_2024_q2" },
          { label: "CSE2131 2024 Q3", type: "paper", course: "CSE2131", id: "cse2131_2024_q3" },
          { label: "Top-10 #7", type: "top10", course: "CSE2131", id: "dm_p7" }
        ]}
      }
    },
    {
      day: 30, phase: 2, week: 5, course: "CSE2131", subjects: ["CSE2131"], priority: "4★", estHours: "4h",
      title: "Binary Relations, Matrix Ops & Functions",
      parts: {
        A: { task: "Read relation properties, reflexive count 2^(n²−n), f∘g & bit-strings.", book: { label: "Rosen Discrete Math PDF — Ch.2 Sets/Fn (#135)", url: `${R60_BK.ROSEN}#page=135` } },
        B: { task: "Watch Gate Smashers' sequential Relations & Functions lectures.", classes: [
          { label: "Gate Smashers (DM) — Class #4–#6, #10–#12 (Relations)", lang: "হিন্দি", url: r60yt("a81yyR60N3k", R60_PL.DM_GS, 4) },
          { label: "Gate Smashers (DM) — Class #22–#26 (Functions & Bijection)", lang: "হিন্দি", url: r60yt("CClqErMJ-38", R60_PL.DM_GS, 22) }
        ]},
        C: { task: "Check Sym/Antisym/Asym on 4 relations & compute f∘g, g∘f, A−B, A⊕B.", practice: [
          { label: "CSE2131 2024 Q4", type: "paper", course: "CSE2131", id: "cse2131_2024_q4" },
          { label: "CSE2131 2023 Q3", type: "paper", course: "CSE2131", id: "cse2131_2023_q3" },
          { label: "Top-10 #8 & #9", type: "top10", course: "CSE2131", id: "dm_p8" }
        ]}
      }
    },
    {
      day: 31, phase: 2, week: 5, course: "CSE2131", subjects: ["CSE2131"], priority: "4★", estHours: "3.5h",
      title: "Dijkstra Shortest Path, Expression Tree & MST",
      parts: {
        A: { task: "Read weighted shortest path table, ordered expression trees & Prim/Kruskal.", book: { label: "Rosen Discrete Math PDF — Shortest Path (#709)", url: `${R60_BK.ROSEN}#page=709` } },
        B: { task: "Watch Dijkstra & Kruskal/Prim walkthroughs.", classes: [
          { label: "Gate Smashers — Dijkstra's Shortest Path", lang: "হিন্দি", url: r60v("Gd92jSu_cZk") },
          { label: "Dr. GP (DM) — Class #22 & #25 (Weighted Path & MST)", lang: "হিন্দি", url: r60yt("iOu3PXv5L6w", R60_PL.DM_GP, 22) }
        ]},
        C: { task: "Trace Dijkstra iteration table + build an expression tree for prefix/postfix.", practice: [
          { label: "CSE2131 2022 Q8", type: "paper", course: "CSE2131", id: "cse2131_2022_q8" },
          { label: "Top-10 #10", type: "top10", course: "CSE2131", id: "dm_p10" }
        ]}
      }
    },
    {
      day: 32, phase: 2, week: 5, course: "MATH2131", subjects: ["MATH2131"], priority: "4★", estHours: "4h",
      title: "Higher-Order ODE: VoP & Undetermined Coefficients",
      parts: {
        A: { task: "Read CF + PI rules, Operator method & Variation of Parameters (Wronskian).", book: { label: "Paul's DiffEQ PDF — Higher Order ODE (#90)", url: `${R60_BK.PAUL_DE}#page=90` } },
        B: { task: "Watch Dr. GP ODE 2.0 Classes #17–#18 & #34 + Wronskian VoP.", classes: [
          { label: "Dr. GP (ODE 2.0) — Class #17–#18 (CF & PI)", lang: "হিন্দি", url: r60yt("FJlI7jsAuBA", R60_PL.M_ODE2, 17) },
          { label: "Dr. GP (ODE 1st) — Class #11 (VoP & Wronskian)", lang: "হিন্দি", url: r60yt("bTeWAkfPbYY", R60_PL.M_ODE1, 11) }
        ]},
        C: { task: "Solve y''+4y'+9y = x²+3x, y''+y = tan x & IF IVP y(2)=−1.", practice: [
          { label: "MATH2131 2025 Q3", type: "paper", course: "MATH2131", id: "math2131_2025_q3" },
          { label: "MATH2131 2024 Q3", type: "paper", course: "MATH2131", id: "math2131_2024_q3" },
          { label: "Top-10 #5", type: "top10", course: "MATH2131", id: "m_p5" }
        ]}
      }
    },
    {
      day: 33, phase: 2, week: 5, course: "MATH2131", subjects: ["MATH2131"], priority: "4★", estHours: "4h",
      title: "Multivariable Partials, Discontinuity & Gradient",
      parts: {
        A: { task: "Study y=mx discontinuity test, f_xy≠f_yx, total derivative & directional deriv.", book: { label: "Paul's Calculus PDF — Partials & Grad (#740)", url: `${R60_BK.PAUL_CALC}#page=740` } },
        B: { task: "Watch Dr. GP Diff Calculus 2.0 Classes #18, #21, #28 + Directional Deriv.", classes: [
          { label: "Dr. GP (Calc 2.0) — Class #18, #21, #28 (Partials, Taylor)", lang: "হিন্দি", url: r60yt("sMFLOxBm4jg", R60_PL.M_CALC2, 18) },
          { label: "Dr. GP — Gradient & Directional Derivative", lang: "হিন্দি", url: r60v("GrlqXl3xnPk") }
        ]},
        C: { task: "Prove f_x, f_y exist yet discontinuous at (0,0) & f_xy≠f_yx (2025 Q6).", practice: [
          { label: "MATH2131 2025 Q6", type: "paper", course: "MATH2131", id: "math2131_2025_q6" },
          { label: "Top-10 #7", type: "top10", course: "MATH2131", id: "m_p7" }
        ]}
      }
    },
    {
      day: 34, phase: 2, week: 5, course: "MATH2131", subjects: ["MATH2131"], priority: "4★", estHours: "4h",
      title: "Graphical LPP, Extrema & Lagrange Multipliers",
      parts: {
        A: { task: "Read corner-point LPP optimization, saddle points & constrained Lagrange.", book: { label: "Paul's Calculus PDF — Lagrange (#808)", url: `${R60_BK.PAUL_CALC}#page=808` } },
        B: { task: "Watch Dr. GP LPP Graphical Class #2 + Lagrange Class #32.", classes: [
          { label: "Dr. GP (LPP) — Class #1–#2 (LPP Graphical Method)", lang: "হিন্দি", url: r60yt("knZrhVkZ71Q", R60_PL.M_LPP, 1) },
          { label: "Dr. GP (Calc 2.0) — Class #32 (Lagrange Multipliers)", lang: "হিন্দি", url: r60yt("XbfgdTX51yk", R60_PL.M_CALC2, 32) }
        ]},
        C: { task: "Solve 2024 Q7(b) (4 stationary pts) & 2023 Q8(b) constrained min −496.", practice: [
          { label: "MATH2131 2024 Q7", type: "paper", course: "MATH2131", id: "math2131_2024_q7" },
          { label: "MATH2131 2023 Q8", type: "paper", course: "MATH2131", id: "math2131_2023_q8" },
          { label: "Top-10 #6 & #8", type: "top10", course: "MATH2131", id: "m_p6" }
        ]}
      }
    },
    {
      day: 35, phase: 2, week: 5, course: "STAT2111", subjects: ["STAT2111"], priority: "4★", estHours: "4h",
      title: "Mann-Whitney U, z-Test, 2-Sample t-Test & OLSE",
      parts: {
        A: { task: "Study U statistic ranking/ties, Student's vs Fisher's t & p-value rules.", book: { label: "OpenStax Stat PDF — Ch.10 Two Samples (#535)", url: `${R60_BK.STAT_OS}#page=535` } },
        B: { task: "Watch Maulik t-Test classes + Mann-Whitney U worked example.", classes: [
          { label: "Maulik (Param) — Class #1–#4 (1-Sample & 2-Sample t)", lang: "হিন্দি", url: r60yt("jo35DbrbbHM", R60_PL.ST_PAR, 1) },
          { label: "RENU Kaushik — Mann-Whitney U Worked Example", lang: "হিন্দি", url: r60v("t3z-djVWgVw") }
        ]},
        C: { task: "Solve 2024 Q6(c) Mann-Whitney U & 2024 Q4 hypothesis test completely.", practice: [
          { label: "STAT2111 2024 Q4", type: "paper", course: "STAT2111", id: "stat2111_2024_q4" },
          { label: "STAT2111 2024 Q6", type: "paper", course: "STAT2111", id: "stat2111_2024_q6" },
          { label: "Top-10 #6 & #7", type: "top10", course: "STAT2111", id: "st_p6" }
        ]}
      }
    },
    {
      day: 36, phase: 2, week: 6, course: "ACCO2111", subjects: ["ACCO2111"], priority: "4★", estHours: "4h",
      title: "Adjusting Entries, 10-Column Worksheet & Fin Stmt",
      parts: {
        A: { task: "Read 4 adjusting entries (Prepaid, Supplies, Dep, Accrued) & WS columns.", book: { label: "OpenStax Accounting Vol.1 — Adjustments (#225)", url: `${R60_BK.ACC_FIN}#page=225` } },
        B: { task: "Watch Mostafizur Rahman's Bangla Adjusting & 10-Col Worksheet series.", classes: [
          { label: "Mostafizur Rahman (FinAcc) — Class #30–#32 (Adjusting)", lang: "বাংলা", url: r60yt("wLUPC62Ne30", R60_PL.AC_MOST, 30) },
          { label: "Mostafizur Rahman (WS) — Class #1, #5–#7 (10-Col WS)", lang: "বাংলা", url: r60yt("eQ0HbgrL6J4", R60_PL.AC_WS, 1) }
        ]},
        C: { task: "Rule a 10-Column Worksheet cleanly and verify Net Income matches BS.", practice: [
          { label: "Top-10 #6 (Worksheet)", type: "top10", course: "ACCO2111", id: "ac_p6" },
          { label: "ACCO2111 2024 Q6", type: "paper", course: "ACCO2111", id: "acco2111_2024_q6" }
        ]}
      }
    },
    {
      day: 37, phase: 2, week: 6, course: "ACCO2111", subjects: ["ACCO2111"], priority: "4★", estHours: "3.5h",
      title: "CVP / Break-Even Point, Location & Plant Layout",
      parts: {
        A: { task: "Study CM, CM Ratio, BEP (Units & Tk), MoS, Target Profit & 4 Plant Layouts.", book: { label: "OpenStax Managerial Vol.2 — Ch.5 CVP/BEP (#273)", url: `${R60_BK.ACC_MGR}#page=273` } },
        B: { task: "Watch Bangla BEP tutorials + Plant Layout overview.", classes: [
          { label: "Edutubebd — Break-Even Point / CVP (Bangla)", lang: "বাংলা", url: r60v("C1CABIAya5g") },
          { label: "AK All Education — Types of Plant Layout", lang: "হিন্দি", url: r60v("IOEOyrPYrB0") }
        ]},
        C: { task: "Draw CVP chart, compute BEP/MoS & answer 2025 Q3 Plant Layout.", practice: [
          { label: "ACCO2111 2025 Q3", type: "paper", course: "ACCO2111", id: "acco2111_2025_q3" },
          { label: "Top-10 #7 & #8", type: "top10", course: "ACCO2111", id: "ac_p8" }
        ]}
      }
    },
    {
      day: 38, phase: 2, week: 6, course: "CSE2122", subjects: ["CSE2122"], priority: "4★", estHours: "4h",
      title: "CSE2122 Lab Experiments 1–9 (C Implementation)",
      parts: {
        A: { task: "Review Array insert/delete, Recursion, Circular Queue, SLL & BST C logic.", book: { label: "Subeen C Bangla PDF — Array & Recursion (#85)", url: `${R60_BK.SUBEEN}#page=85` } },
        B: { task: "Watch Bangla C DSA lectures for Stack, Queue & Linked List code.", classes: [
          { label: "Bangla Coding Tutor — Class #2–#3, #11–#12 (Stack/Q in C)", lang: "বাংলা", url: r60yt("HgM0_8DlzB4", R60_PL.DS_BCT, 2) },
          { label: "Anisul Islam (DSA) — Class #24–#25 (Bubble Sort in C)", lang: "বাংলা", url: r60yt("xAvBsu0xIvU", R60_PL.DS_ANISUL, 24) }
        ]},
        C: { task: "Compile & test 2024 Lab Final Q1–Q3 C programs (zero memory leaks!).", practice: [
          { label: "CSE2122 2024 Q1", type: "lab", course: "CSE2122", id: "lab2122_2024_1" },
          { label: "CSE2122 2024 Q2", type: "lab", course: "CSE2122", id: "lab2122_2024_2" },
          { label: "CSE2122 2024 Q3", type: "lab", course: "CSE2122", id: "lab2122_2024_3" }
        ]}
      }
    },
    {
      day: 39, phase: 2, week: 6, course: "CSE2112", subjects: ["CSE2112"], priority: "4★", estHours: "4h",
      title: "CSE2112 Lab Experiments 1–6 (IC & Verilog)",
      parts: {
        A: { task: "Review IC 7483, 7486, 7476 pin diagrams & BCD↔Excess-3 conversion logic.", book: { label: "Morris Mano PDF — Ch.5 & Ch.7 Counters (#265)", url: `${R60_BK.MANO}#page=265` } },
        B: { task: "Watch Verilog Testbench + BCD Ripple Counter lectures.", classes: [
          { label: "VLSI POINT (Verilog) — Class #12–#14, #17 (Test Bench)", lang: "হিন্দি", url: r60yt("twQ-KJzKZ6g", R60_PL.DSD_VLSI, 12) },
          { label: "ALL ABOUT ELECTRONICS — BCD Ripple Counter", lang: "ইংরেজি", url: r60v("OvOXRQiRzas") }
        ]},
        C: { task: "Trace & simulate Labs #1–#3 (Adder-Sub, BCD↔Ex-3, Mod-10/13).", practice: [
          { label: "CSE2112 Exp 1", type: "lab", course: "CSE2112", id: "lab2112_1" },
          { label: "CSE2112 Exp 2", type: "lab", course: "CSE2112", id: "lab2112_2" },
          { label: "CSE2112 Exp 3", type: "lab", course: "CSE2112", id: "lab2112_3" }
        ]}
      }
    },
    {
      day: 40, phase: 2, week: 6, course: "CSE2142", subjects: ["CSE2142"], priority: "4★", estHours: "3.5h",
      title: "CSE2142 Clean Code Refactoring (Tasks #0–#5)",
      parts: {
        A: { task: "Read Clean Code Ch.2–3 (Meaningful Names, Small Functions, Constants).", book: { label: "Clean Code PDF — Naming & Functions (#48)", url: `${R60_BK.CLEAN}#page=48` } },
        B: { task: "Watch Anisul Islam Git branch/merge + Sayef Reyadh Java Methods.", classes: [
          { label: "Anisul Islam (Git) — Class #18–#21 (Push, Branch, Merge)", lang: "বাংলা", url: r60yt("sLX2YWYpkAc", R60_PL.GIT_ANISUL, 18) },
          { label: "Sayef Reyadh (Java) — Class #14, #19, #28 (OOP & String)", lang: "বাংলা", url: r60yt("vTCRTdgSxMs", R60_PL.JAVA_SAYEF, 14) }
        ]},
        C: { task: "Implement StudentList.java Tasks #0–#5 + Constants.java on separate branches.", practice: [
          { label: "Task #0–#10 Checklist", type: "lab", course: "CSE2142", id: "lab2142_tasks" },
          { label: "Constants.java", type: "lab", course: "CSE2142", id: "lab2142_const" }
        ]}
      }
    },

    // ==================== PHASE 3: DAYS 41–50 (REMAINING SYLLABUS + FULL LAB DRILLS) ====================
    {
      day: 41, phase: 3, week: 6, course: "CSE2121", subjects: ["CSE2121"], priority: "3★", estHours: "3.5h",
      title: "DS Remaining: Sparse, 3D Maze, Huffman & B-Tree",
      parts: {
        A: { task: "Read Lower-Triangular Sparse Matrix, 3D Row/Col-Major, Symbol Tables & B-Tree.", book: { label: "Lipschutz DS PDF — Ch.7 Heap/Huffman (#250)", url: `${R60_BK.LIPS}#page=250` } },
        B: { task: "Watch 3D/Lower-Tri Addressing + B-Tree Bangla + Huffman.", classes: [
          { label: "Gate Smashers (DS) — Class #6–#8 (2D, 3D & Lower Tri)", lang: "হিন্দি", url: r60yt("BNA6Sb1wM8E", R60_PL.DS_GS, 6) },
          { label: "Farhan Hossan (DS) — Class #28–#29 (B-Tree Overview)", lang: "বাংলা", url: r60yt("Ys41UZK4izQ", R60_PL.DS_FARHAN, 28) },
          { label: "Gate Smashers — Huffman Coding", lang: "হিন্দি", url: r60v("uDS8AkTAcIU") }
        ]},
        C: { task: "Verify 3D Maze (=412), Huffman ('data structure'=44 bits) & Floyd-Warshall.", practice: [
          { label: "CSE2121 2023 Q3", type: "paper", course: "CSE2121", id: "cse2121_2023_q3" },
          { label: "CSE2121 2022 Q1", type: "paper", course: "CSE2121", id: "cse2121_2022_q1" },
          { label: "Top-10 #10", type: "top10", course: "CSE2121", id: "ds_p10" }
        ]}
      }
    },
    {
      day: 42, phase: 3, week: 6, course: "CSE2111", subjects: ["CSE2111"], priority: "3★", estHours: "3h",
      title: "DSD Remaining: Comparator, Multiplier & CPLD/FPGA",
      parts: {
        A: { task: "Read 1-bit/4-bit Comparator, 2×2 Multiplier, Parity Gen, Johnson Counter & FPGA.", book: { label: "Morris Mano PDF — Ch.4 & Ch.7 Misc (#145)", url: `${R60_BK.MANO}#page=145` } },
        B: { task: "Watch Parity Gen/Checker Bangla + Verilog Gate/Dataflow review.", classes: [
          { label: "Farhan Hossan (DLD) — Class #48–#49 (Parity Gen/Check)", lang: "বাংলা", url: r60yt("AQ8oyvA_n80", R60_PL.DSD_FARHAN, 48) },
          { label: "VLSI POINT (Verilog) — Class #13 (Dataflow Modeling)", lang: "হিন্দি", url: r60yt("nppeLcU8iZM", R60_PL.DSD_VLSI, 13) }
        ]},
        C: { task: "Write 2022 Q5 Comparator & Q7 overview + verify 2×2 multiplier diagram.", practice: [
          { label: "CSE2111 2022 Q5", type: "paper", course: "CSE2111", id: "cse2111_2022_q5" },
          { label: "CSE2111 2022 Q7", type: "paper", course: "CSE2111", id: "cse2111_2022_q7" },
          { label: "Top-10 #10", type: "top10", course: "CSE2111", id: "dsd_p10" }
        ]}
      }
    },
    {
      day: 43, phase: 3, week: 7, course: "CSE2131", subjects: ["CSE2131"], priority: "3★", estHours: "3.5h",
      title: "DM Remaining: DNF/CNF, Planar, Coloring & Groups",
      parts: {
        A: { task: "Read PDNF/PCNF, Euler v−e+r=2 planar test, coloring & Group/Monoid axioms.", book: { label: "Tremblay & Manohar PDF — Normal Forms (#50)", url: `${R60_BK.TREMBLAY}#page=50` } },
        B: { task: "Watch CNF/DNF, Isomorphism/Coloring & Algebraic Structures.", classes: [
          { label: "Dr. GP (DM) — Class #12, #20 & #23 (DNF/CNF, Iso, Color)", lang: "হিন্দি", url: r60yt("j018nHM-WSQ", R60_PL.DM_GP, 12) },
          { label: "Gate Smashers (DM) — Class #17–#20 (Monoid & Group)", lang: "হিন্দি", url: r60yt("_i_XRDXcCJY", R60_PL.DM_GS, 17) }
        ]},
        C: { task: "Solve 2023 Q2 (DNF/CNF) & 2023 Q6 (Planar K4/K5) completely.", practice: [
          { label: "CSE2131 2023 Q2", type: "paper", course: "CSE2131", id: "cse2131_2023_q2" },
          { label: "CSE2131 2023 Q6", type: "paper", course: "CSE2131", id: "cse2131_2023_q6" }
        ]}
      }
    },
    {
      day: 44, phase: 3, week: 7, course: "MATH2131", subjects: ["MATH2131"], priority: "3★", estHours: "3.5h",
      title: "MATH Remaining: PDE, Laplace, Convexity & SQP",
      parts: {
        A: { task: "Review Heat/Wave/Laplace PDE basics, strictly convex uniqueness & FONC/SQP.", book: { label: "Shepley Ross PDF — Ch.9 Laplace Intro (#425)", url: `${R60_BK.ROSS}#page=425` } },
        B: { task: "Watch ODE Complete One-Shot revision + Convex/Calc summary.", classes: [
          { label: "Dr. GP — Differential Equations Complete One Shot", lang: "হিন্দি", url: r60v("4uMoNei2rL0") },
          { label: "Dr. GP (Calc 2.0) — Class #25 (Concave, Convex, Inflexion)", lang: "হিন্দি", url: r60yt("_c7C0C4BecI", R60_PL.M_CALC2, 25) }
        ]},
        C: { task: "Write 2023 Q6–Q7 & 2024 Q5 convexity/optimality proofs in easy English.", practice: [
          { label: "MATH2131 2023 Q6", type: "paper", course: "MATH2131", id: "math2131_2023_q6" },
          { label: "MATH2131 2024 Q5", type: "paper", course: "MATH2131", id: "math2131_2024_q5" },
          { label: "Top-10 #9", type: "top10", course: "MATH2131", id: "m_p9" }
        ]}
      }
    },
    {
      day: 45, phase: 3, week: 7, course: "STAT2111", subjects: ["STAT2111"], priority: "3★", estHours: "3h",
      title: "STAT Remaining: Run Test, Fisher's Lemma & Median",
      parts: {
        A: { task: "Read One-Sample Run Test randomness, Median/Range dist & Neyman-Pearson concept.", book: { label: "OpenStax Stat PDF — Non-Parametric & Review (#645)", url: `${R60_BK.STAT_OS}#page=645` } },
        B: { task: "Watch AlgoBangla29 F/t properties + Maulik Neyman-Pearson overview.", classes: [
          { label: "AlgoBangla29 (Stat) — Class #9, #20, #31 (All Props)", lang: "বাংলা", url: r60yt("zkqnsp5isM0", R60_PL.ST_ALGO, 9) },
          { label: "Maulik (Hypothesis) — Class #5 & #12 (p-value & NP Lemma)", lang: "হিন্দি", url: r60yt("NoYi1qY1blo", R60_PL.ST_HYP, 5) }
        ]},
        C: { task: "Memorize df=(r−1)(c−1) proof, Run Test formula & Top-10 #8–#10.", practice: [
          { label: "STAT2111 2024 Q5", type: "paper", course: "STAT2111", id: "stat2111_2024_q5" },
          { label: "Top-10 #9 & #10", type: "top10", course: "STAT2111", id: "st_p9" }
        ]}
      }
    },
    {
      day: 46, phase: 3, week: 7, course: "ACCO2111", subjects: ["ACCO2111"], priority: "3★", estHours: "3.5h",
      title: "ACCO Remaining: Sole Prop, Union, COGM & Eq",
      parts: {
        A: { task: "Read Sole Prop vs Partnership, Trade Union/Conflict, COGM/COGS & A=L+OE.", book: { label: "OpenStax Managerial Vol.2 — Cost Terms (#85)", url: `${R60_BK.ACC_MGR}#page=85` } },
        B: { task: "Watch Sole Prop/Partnership + Accounting Equation Bangla series.", classes: [
          { label: "Accounting Seekho (BizOrg) — Class #13 & #16 (Sole, Part)", lang: "হিন্দি", url: r60yt("UiB1akZiJBM", R60_PL.AC_BIZ, 13) },
          { label: "Mostafizur Rahman (FinAcc) — Class #1–#3 (Accounting Eq)", lang: "বাংলা", url: r60yt("ESHo5xJdxqQ", R60_PL.AC_MOST, 1) }
        ]},
        C: { task: "Write 2024 Q5 & 2023 Q5 + tabular Accounting Equation summary.", practice: [
          { label: "ACCO2111 2024 Q5", type: "paper", course: "ACCO2111", id: "acco2111_2024_q5" },
          { label: "ACCO2111 2023 Q5", type: "paper", course: "ACCO2111", id: "acco2111_2023_q5" },
          { label: "Top-10 #9 & #10", type: "top10", course: "ACCO2111", id: "ac_p9" }
        ]}
      }
    },
    {
      day: 47, phase: 3, week: 7, course: "CSE2122", subjects: ["CSE2122"], priority: "5★", estHours: "4h",
      title: "CSE2122 Full Lab Final Timed Drill (2022 & 2024)",
      parts: {
        A: { task: "Review complexity (O(n) vs O(n²)) & edge cases for 2022/2024 lab finals.", book: { label: "Subeen C Bangla PDF — Pointers & Functions (#125)", url: `${R60_BK.SUBEEN}#page=125` } },
        B: { task: "Quickly revise Floyd-Warshall + Postfix eval logic.", classes: [
          { label: "Jenny's Lectures — Class #94 (Floyd-Warshall)", lang: "হিন্দি/ইং", url: r60yt("Gc4mWrmJBsw", R60_PL.DS_JENNY, 94) },
          { label: "Farhan Hossan (DS) — Class #59 (Postfix Evaluation)", lang: "বাংলা", url: r60yt("SHk8Lv9Sr4k", R60_PL.DS_FARHAN, 59) }
        ]},
        C: { task: "Write & test 2022 Set Q1–Q3 C programs under a 2.5h timer.", practice: [
          { label: "CSE2122 2022 Q1", type: "lab", course: "CSE2122", id: "lab2122_2022_1" },
          { label: "CSE2122 2022 Q2", type: "lab", course: "CSE2122", id: "lab2122_2022_2" },
          { label: "CSE2122 2022 Q3", type: "lab", course: "CSE2122", id: "lab2122_2022_3" }
        ]}
      }
    },
    {
      day: 48, phase: 3, week: 7, course: "CSE2112", subjects: ["CSE2112"], priority: "5★", estHours: "4h",
      title: "CSE2112 Full Lab Final Drill (6 Repeated Circuits)",
      parts: {
        A: { task: "Check IC 7483/7486/7476 pin-outs & truth tables for labs #4–#6.", book: { label: "Morris Mano PDF — Ch.7 Sync Design (#272)", url: `${R60_BK.MANO}#page=272` } },
        B: { task: "Watch Sync Counter & Verilog Complete review.", classes: [
          { label: "ALL ABOUT ELECTRONICS — Synchronous Counters", lang: "ইংরেজি", url: r60v("dIianWwz-Fw") },
          { label: "VLSI POINT (Verilog) — Class #1 (Complete Verilog)", lang: "হিন্দি", url: r60yt("wk7UvHIhExQ", R60_PL.DSD_VLSI, 1) }
        ]},
        C: { task: "Build & verify Exps #4–#6 (Up/Down, Structural JK, Custom Seq).", practice: [
          { label: "CSE2112 Exp 4", type: "lab", course: "CSE2112", id: "lab2112_4" },
          { label: "CSE2112 Exp 5", type: "lab", course: "CSE2112", id: "lab2112_5" },
          { label: "CSE2112 Exp 6", type: "lab", course: "CSE2112", id: "lab2112_6" }
        ]}
      }
    },
    {
      day: 49, phase: 3, week: 7, course: "CSE2142", subjects: ["CSE2142"], priority: "5★", estHours: "3.5h",
      title: "CSE2142 Full Lab Final Drill (Tasks #6–#10 & Viva)",
      parts: {
        A: { task: "Review Clean Code formatting, early returns & removing redundant temp vars.", book: { label: "Clean Code PDF — Functions & Comments (#65)", url: `${R60_BK.CLEAN}#page=65` } },
        B: { task: "Watch Git merge-conflict & collaboration classes (Bangla).", classes: [
          { label: "Anisul Islam (Git) — Class #24–#26 (FF, 3-Way, Conflicts)", lang: "বাংলা", url: r60yt("FbX_MpqSLfc", R60_PL.GIT_ANISUL, 24) },
          { label: "Learn with Sumit — Git & GitHub Crash (Bangla)", lang: "বাংলা", url: r60v("oe21Nlq8GS4") }
        ]},
        C: { task: "Complete Tasks #6–#10 in clean Java & inspect git log --oneline --graph.", practice: [
          { label: "Final Refactored Code", type: "lab", course: "CSE2142", id: "lab2142_refactored" },
          { label: "Git Workflow Lab", type: "lab", course: "CSE2142", id: "lab2142_git" }
        ]}
      }
    },
    {
      day: 50, phase: 3, week: 8, course: "ALL", subjects: ["CSE2121", "CSE2111", "CSE2131", "MATH2131", "STAT2111", "ACCO2111"], priority: "4★", estHours: "4h",
      title: "Weak-Topic Repair & Pre-Mock Audit (All 6 Theory)",
      parts: {
        A: { task: "List the 2 weakest formulas/diagrams per subject & re-read from PDFs.", book: { label: "Master 60 Q&A PDF (Quick Audit)", url: "pdfs/RU-CSE-2-1-Master-Answer-Book.pdf" } },
        B: { task: "Re-watch only the specific class numbers for your weakest topics.", classes: [
          { label: "Farhan Hossan (DS) — Full 63-Class Playlist", lang: "বাংলা", url: `https://www.youtube.com/playlist?list=${R60_PL.DS_FARHAN}` },
          { label: "Dr. GP (ODE 2.0) — Full 39-Class Playlist", lang: "হিন্দি", url: `https://www.youtube.com/playlist?list=${R60_PL.M_ODE2}` }
        ]},
        C: { task: "Check overall progress ≥ 75% and prepare pen, ruler & calculator for mocks.", practice: [
          { label: "60-Day Routine PDF", type: "pdf", url: "pdfs/RU-CSE-2-1-60-Day-Routine.pdf" },
          { label: "Master 60 Q&A PDF", type: "pdf", url: "pdfs/RU-CSE-2-1-Master-Answer-Book.pdf" }
        ]}
      }
    },

    // ==================== PHASE 4: DAYS 51–60 (TIMED FULL MOCKS & FINAL SWEEP) ====================
    {
      day: 51, phase: 4, week: 8, course: "CSE2121", subjects: ["CSE2121"], priority: "5★", estHours: "3.5h",
      title: "TIMED MOCK #1: CSE2121 (2025 Paper · 3 Hours)",
      parts: {
        A: { task: "Quickly glance at 5★ English key terms & C struct syntax (10 min).", book: { label: "CSE2121 Top-10 Easy-English PDF", url: "pdfs/CSE2121-Answer-Book.pdf" } },
        B: { task: "After mock, re-watch any single missed concept from the playlist.", classes: [
          { label: "Farhan Hossan (DS) — Full Playlist (63 Classes)", lang: "বাংলা", url: `https://www.youtube.com/playlist?list=${R60_PL.DS_FARHAN}` }
        ]},
        C: { task: "Write 6 of 8 questions in Easy English (3h timer), then self-grade.", practice: [
          { label: "CSE2121 Solved PDF", type: "pdf", url: "pdfs/CSE2121-Past-Papers-Solved.pdf" },
          { label: "CSE2121 2025 Q1", type: "paper", course: "CSE2121", id: "cse2121_2025_q1" }
        ]}
      }
    },
    {
      day: 52, phase: 4, week: 8, course: "CSE2111", subjects: ["CSE2111"], priority: "5★", estHours: "3.5h",
      title: "TIMED MOCK #2: CSE2111 (2025 Paper · 3 Hours)",
      parts: {
        A: { task: "Quickly verify K-Map rules & Verilog port syntax (10 min).", book: { label: "CSE2111 Top-10 Easy-English PDF", url: "pdfs/CSE2111-Answer-Book.pdf" } },
        B: { task: "After mock, re-watch only missed circuit/Verilog classes.", classes: [
          { label: "Farhan Hossan (DLD) — Full Playlist (51 Classes)", lang: "বাংলা", url: `https://www.youtube.com/playlist?list=${R60_PL.DSD_FARHAN}` },
          { label: "VLSI POINT (Verilog) — Class #12–#14", lang: "হিন্দি", url: r60yt("twQ-KJzKZ6g", R60_PL.DSD_VLSI, 12) }
        ]},
        C: { task: "Write 6 of 8 questions with neat diagrams & Verilog (3h timer).", practice: [
          { label: "CSE2111 Solved PDF", type: "pdf", url: "pdfs/CSE2111-Past-Papers-Solved.pdf" },
          { label: "CSE2111 2025 Q8", type: "paper", course: "CSE2111", id: "cse2111_2025_q8" }
        ]}
      }
    },
    {
      day: 53, phase: 4, week: 8, course: "CSE2131", subjects: ["CSE2131"], priority: "5★", estHours: "3.5h",
      title: "TIMED MOCK #3: CSE2131 (2024 Paper · 3 Hours)",
      parts: {
        A: { task: "Skim quantifier symbols, Hasse rules & Warshall W0→W4 format.", book: { label: "CSE2131 Top-10 Easy-English PDF", url: "pdfs/CSE2131-Answer-Book.pdf" } },
        B: { task: "Re-watch missed logic/relation proofs after self-grading.", classes: [
          { label: "Anisul Islam (DM) — Full Playlist (36 Classes)", lang: "বাংলা", url: `https://www.youtube.com/playlist?list=${R60_PL.DM_ANISUL}` },
          { label: "Dr. GP (DM) — Full Playlist (55 Classes)", lang: "হিন্দি", url: `https://www.youtube.com/playlist?list=${R60_PL.DM_GP}` }
        ]},
        C: { task: "Write 6 of 8 questions (2024 paper, 3h timer) & grade every proof step.", practice: [
          { label: "CSE2131 Solved PDF", type: "pdf", url: "pdfs/CSE2131-Past-Papers-Solved.pdf" },
          { label: "CSE2131 2024 Q5", type: "paper", course: "CSE2131", id: "cse2131_2024_q5" }
        ]}
      }
    },
    {
      day: 54, phase: 4, week: 8, course: "MATH2131", subjects: ["MATH2131"], priority: "5★", estHours: "3.5h",
      title: "TIMED MOCK #4: MATH2131 (2025 Paper · 3 Hours)",
      parts: {
        A: { task: "Check Hessian determinant, IF formulas & Power Series indices.", book: { label: "MATH2131 Top-10 Easy-English PDF", url: "pdfs/MATH2131-Answer-Book.pdf" } },
        B: { task: "Fix calculation slips by re-checking the exact Dr. GP lecture.", classes: [
          { label: "Dr. GP (ODE 2.0) — Full Playlist (39 Classes)", lang: "হিন্দি", url: `https://www.youtube.com/playlist?list=${R60_PL.M_ODE2}` },
          { label: "Dr. GP (Calc 2.0) — Full Playlist (36 Classes)", lang: "হিন্দি", url: `https://www.youtube.com/playlist?list=${R60_PL.M_CALC2}` }
        ]},
        C: { task: "Write 6 of 8 questions (2025 paper, 3h timer) & verify every sign!", practice: [
          { label: "MATH2131 Solved PDF", type: "pdf", url: "pdfs/MATH2131-Past-Papers-Solved.pdf" },
          { label: "MATH2131 2025 Q8", type: "paper", course: "MATH2131", id: "math2131_2025_q8" }
        ]}
      }
    },
    {
      day: 55, phase: 4, week: 8, course: "STAT2111", subjects: ["STAT2111"], priority: "5★", estHours: "3h",
      title: "TIMED MOCK #5: STAT2111 (2025 Paper · 2 Hours)",
      parts: {
        A: { task: "Verify critical values (3.841, 1.96, 2.58, χ²/t/F tables) & PDFs.", book: { label: "STAT2111 Top-10 Easy-English PDF", url: "pdfs/STAT2111-Answer-Book.pdf" } },
        B: { task: "Re-watch any weak proof from AlgoBangla29 (Bangla).", classes: [
          { label: "AlgoBangla29 (Stat) — Full Playlist (32 Classes)", lang: "বাংলা", url: `https://www.youtube.com/playlist?list=${R60_PL.ST_ALGO}` }
        ]},
        C: { task: "Write 4 of 6 questions (2h timer) & check calculator speed.", practice: [
          { label: "STAT2111 Solved PDF", type: "pdf", url: "pdfs/STAT2111-Past-Papers-Solved.pdf" },
          { label: "STAT2111 2025 Q6", type: "paper", course: "STAT2111", id: "stat2111_2025_q6" }
        ]}
      }
    },
    {
      day: 56, phase: 4, week: 8, course: "ACCO2111", subjects: ["ACCO2111"], priority: "5★", estHours: "3h",
      title: "TIMED MOCK #6: ACCO2111 (2025 Paper · 2 Hours)",
      parts: {
        A: { task: "Check Journal/TB/Cash Book column headers & Maslow pyramid levels.", book: { label: "ACCO2111 Top-10 Easy-English PDF", url: "pdfs/ACCO2111-Answer-Book.pdf" } },
        B: { task: "Re-check any adjustment/TB doubt via Bangla playlists.", classes: [
          { label: "Mostafizur Rahman (FinAcc) — Full Playlist", lang: "বাংলা", url: `https://www.youtube.com/playlist?list=${R60_PL.AC_MOST}` },
          { label: "Teachers BD (TB) — 5-Class Playlist", lang: "বাংলা", url: `https://www.youtube.com/playlist?list=${R60_PL.AC_TB}` }
        ]},
        C: { task: "Write 4 of 6 questions with ruled tables (2h timer) & verify Dr == Cr.", practice: [
          { label: "ACCO2111 Solved PDF", type: "pdf", url: "pdfs/ACCO2111-Past-Papers-Solved.pdf" },
          { label: "ACCO2111 2025 Q4", type: "paper", course: "ACCO2111", id: "acco2111_2025_q4" }
        ]}
      }
    },
    {
      day: 57, phase: 4, week: 9, course: "CSE2121", subjects: ["CSE2121", "CSE2111", "ACCO2111"], priority: "4★", estHours: "3.5h",
      title: "2026 Comeback Questions Drill (Skipped in 2025)",
      parts: {
        A: { task: "Review high-chance 2026 comeback topics: Hashing, BST, PLA/SRAM, CVP/BEP.", book: { label: "Master Top-10 Easy-English PDF", url: "pdfs/RU-CSE-2-1-Master-Answer-Book.pdf" } },
        B: { task: "Quick speed-review of Postfix, Hashing & CVP Bangla classes.", classes: [
          { label: "Farhan Hossan (DS) — Class #47 (Hashing Collision)", lang: "বাংলা", url: r60yt("kWAkC198Mus", R60_PL.DS_FARHAN, 47) },
          { label: "Edutubebd — Break-Even Point (Bangla)", lang: "বাংলা", url: r60v("C1CABIAya5g") }
        ]},
        C: { task: "Write 1 full English solution each for Hashing, PLA/PAL & CVP/BEP.", practice: [
          { label: "DS Top-10 #8 (Hashing)", type: "top10", course: "CSE2121", id: "ds_p8" },
          { label: "DSD Top-10 #9 (PLA)", type: "top10", course: "CSE2111", id: "dsd_p9" },
          { label: "ACCO Top-10 #8 (CVP)", type: "top10", course: "ACCO2111", id: "ac_p8" }
        ]}
      }
    },
    {
      day: 58, phase: 4, week: 9, course: "CSE2122", subjects: ["CSE2122", "CSE2112", "CSE2142"], priority: "5★", estHours: "3.5h",
      title: "All 3 Lab Finals Rapid Viva & Dry-Run Sweep",
      parts: {
        A: { task: "Read viva notes across all 3 labs (complexity, IC pins, Clean Code rules).", book: { label: "Clean Code PDF — Quick Check (#48)", url: `${R60_BK.CLEAN}#page=48` } },
        B: { task: "Re-watch concise Bangla Git crash course if needed.", classes: [
          { label: "Learn with Sumit — Git & GitHub Crash (Bangla)", lang: "বাংলা", url: r60v("oe21Nlq8GS4") }
        ]},
        C: { task: "Dry-run 1 program from each lab without opening solutions.", practice: [
          { label: "CSE2122 2024 Q2", type: "lab", course: "CSE2122", id: "lab2122_2024_2" },
          { label: "CSE2112 Exp 6", type: "lab", course: "CSE2112", id: "lab2112_6" },
          { label: "CSE2142 Refactored", type: "lab", course: "CSE2142", id: "lab2142_refactored" }
        ]}
      }
    },
    {
      day: 59, phase: 4, week: 9, course: "ALL", subjects: ["CSE2121", "CSE2111", "CSE2131", "MATH2131", "STAT2111", "ACCO2111"], priority: "5★", estHours: "3.5h",
      title: "Grand Revision: All 5★ Formulas & Bangla Tricks",
      parts: {
        A: { task: "Morning: scan every 5★ Bangla memory trick across CS1, CS2, Stat & Acco.", book: { label: "Master 60 Q&A PDF (All Tricks)", url: "pdfs/RU-CSE-2-1-Master-Answer-Book.pdf" } },
        B: { task: "Afternoon: recall key formulas aloud (no new hard topics today!).", classes: [
          { label: "Dr. GP — 7 ODE Topics in 1 Video", lang: "হিন্দি", url: r60v("N76vGYrtszQ") }
        ]},
        C: { task: "Re-read 1-page cheat sheet of formulas, critical values & Easy-English intros.", practice: [
          { label: "60-Day Routine PDF", type: "pdf", url: "pdfs/RU-CSE-2-1-60-Day-Routine.pdf" },
          { label: "MATH2131 Solved PDF", type: "pdf", url: "pdfs/MATH2131-Past-Papers-Solved.pdf" }
        ]}
      }
    },
    {
      day: 60, phase: 4, week: 9, course: "ALL", subjects: ["CSE2121", "CSE2111", "CSE2131", "MATH2131", "STAT2111", "ACCO2111"], priority: "5★", estHours: "2h",
      title: "Exam Hall Strategy, Time Budget & Final Rest!",
      parts: {
        A: { task: "Pack admit card, ID, 2 black pens, pencil, ruler & scientific calculator.", book: { label: "60-Day Routine Printable Checklist", url: "pdfs/RU-CSE-2-1-60-Day-Routine.pdf" } },
        B: { task: "Calm plan: first 5 min pick surest 6 (or 4) Qs → 25–28 min per question.", classes: [
          { label: "Master Answer Book PDF (Last-Night Glance)", lang: "EN/BN", url: "pdfs/RU-CSE-2-1-Master-Answer-Book.pdf" }
        ]},
        C: { task: "Box final answers, draw clean tables & get 7–8 hours sleep. Best of luck! ✅", practice: [
          { label: "Master 60 Q&A PDF", type: "pdf", url: "pdfs/RU-CSE-2-1-Master-Answer-Book.pdf" }
        ]}
      }
    }
  ]
};
