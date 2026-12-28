"use strict";

// Official University of Rajshahi (Affiliated Colleges)
// B.Sc. (Engg.) in CSE — 2nd Year, 1st Semester (3rd Semester / Part-II Odd)
// Curriculum Session: 2024–2025 (2nd Year Exam: 2026)
// v5.0: Verified Bangla/Hindi full YouTube playlists, topic classes, Book IDs & 7 Answer PDFs.

const CURRICULUM_DATA = {
  meta: {
    brand: "RU CSE 2·1 Exam Radar",
    university: "রাজশাহী বিশ্ববিদ্যালয় (অধিভুক্ত কলেজ)",
    department: "কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং (CSE)",
    semester: "২য় বর্ষ, ১ম সেমিস্টার (৩য় সেমিস্টার / Part-II Odd)",
    session: "সিলেবাস সেশন ২০২৪–২০২৫ (পরীক্ষা ২০২৬)",
    totalCourses: 9,
    totalCredits: 19,
    totalMarks: 475,
    sourceNote: "২১৭ পৃষ্ঠার আসল রাবি প্রশ্নপত্র PDF (ডুপ্লিকেট বাদ দিয়ে) এবং অফিসিয়াল CSE Curriculum 2024–2025 থেকে সরাসরি বিশ্লেষিত। সাম্প্রতিক বছর (২০২৩–২০২৫)-এর প্যাটার্নকে সর্বোচ্চ গুরুত্ব দেওয়া হয়েছে।"
  },

  pdfDownloads: [
    // Group: master
    {
      group: "master",
      code: "MASTER",
      title: "মাস্টার Top-10 Answer Book (৬০ প্রশ্নোত্তর · Easy English + বাংলা ট্রিক)",
      subtitle: "খাতায় লেখার সহজ ইংরেজি উত্তর + নিচে বাংলায় কী·কেন·কীভাবে ও মনে রাখার ট্রিকসহ A4 PDF",
      url: "pdfs/RU-CSE-2-1-Master-Answer-Book.pdf"
    },
    {
      group: "master",
      code: "ROUTINE60",
      title: "৬০ দিনের ডাইনামিক সিলেবাস রুটিন (Books + Playlist Classes)",
      subtitle: "প্রতিদিন বইয়ের PDF পেজ, আসল YouTube ক্লাস নম্বর ও প্র্যাকটিস প্রশ্নসহ প্রিন্টেবল A4 PDF",
      url: "pdfs/RU-CSE-2-1-60-Day-Routine.pdf"
    },
    // Group: past (3-4 Year Subject-Wise & Set-Wise Solved Papers — 148 Qs!)
    { group: "past", code: "CSE2121", title: "CSE2121 — বিগত ৪ বছরের সমাধান (২০২২–২০২৫, ৩২ প্রশ্ন)", subtitle: "Easy English উত্তর + স্টার রেটিং ও বাংলা ট্রিক", url: "pdfs/CSE2121-Past-Papers-Solved.pdf" },
    { group: "past", code: "CSE2111", title: "CSE2111 — বিগত ৪ বছরের সমাধান (২০২২–২০২৫, ৩২ প্রশ্ন)", subtitle: "Easy English উত্তর + স্টার রেটিং ও বাংলা ট্রিক", url: "pdfs/CSE2111-Past-Papers-Solved.pdf" },
    { group: "past", code: "CSE2131", title: "CSE2131 — বিগত ৩ বছরের সমাধান (২০২২–২০২৪, ২৪ প্রশ্ন)", subtitle: "Easy English উত্তর (২০২৫ PDF-এ ছিল না)", url: "pdfs/CSE2131-Past-Papers-Solved.pdf" },
    { group: "past", code: "MATH2131", title: "MATH2131 — বিগত ৩ বছরের সমাধান (২০২৩–২০২৫, ২৪ প্রশ্ন)", subtitle: "Easy English ধাপে ধাপে সমাধান ও বাংলা ট্রিক", url: "pdfs/MATH2131-Past-Papers-Solved.pdf" },
    { group: "past", code: "STAT2111", title: "STAT2111 — বিগত ৩ বছরের সমাধান (২০২৩–২০২৫, ১৮ প্রশ্ন)", subtitle: "Easy English প্রমাণ, অংক ও বাংলা ট্রিক", url: "pdfs/STAT2111-Past-Papers-Solved.pdf" },
    { group: "past", code: "ACCO2111", title: "ACCO2111 — বিগত ৩ বছরের সমাধান (২০২৩–২০২৫, ১৮ প্রশ্ন)", subtitle: "Easy English জাবেদা, রেওয়ামিল, ক্যাশবুক ও বাংলা ট্রিক", url: "pdfs/ACCO2111-Past-Papers-Solved.pdf" },
    // Group: top10
    { group: "top10", code: "CSE2121", title: "CSE2121 — Top-10 সাজেশন Answer Book", subtitle: "১০টি Easy English উত্তর (5★ + বাংলা ট্রিক)", url: "pdfs/CSE2121-Answer-Book.pdf" },
    { group: "top10", code: "CSE2111", title: "CSE2111 — Top-10 সাজেশন Answer Book", subtitle: "১০টি Easy English উত্তর (5★ + বাংলা ট্রিক)", url: "pdfs/CSE2111-Answer-Book.pdf" },
    { group: "top10", code: "CSE2131", title: "CSE2131 — Top-10 সাজেশন Answer Book", subtitle: "১০টি Easy English উত্তর (5★ + বাংলা ট্রিক)", url: "pdfs/CSE2131-Answer-Book.pdf" },
    { group: "top10", code: "MATH2131", title: "MATH2131 — Top-10 সাজেশন Answer Book", subtitle: "১০টি Easy English পূর্ণ সমাধান (5★ + বাংলা ট্রিক)", url: "pdfs/MATH2131-Answer-Book.pdf" },
    { group: "top10", code: "STAT2111", title: "STAT2111 — Top-10 সাজেশন Answer Book", subtitle: "১০টি Easy English প্রমাণ ও অংক (5★ + বাংলা ট্রিক)", url: "pdfs/STAT2111-Answer-Book.pdf" },
    { group: "top10", code: "ACCO2111", title: "ACCO2111 — Top-10 সাজেশন Answer Book", subtitle: "১০টি Easy English ছক ও থিওরি (5★ + বাংলা ট্রিক)", url: "pdfs/ACCO2111-Answer-Book.pdf" }
  ],

  examRules: [
    {
      label: "৩-ক্রেডিট থিওরি (৪টি কোর্স)",
      courses: "CSE2121, CSE2111, CSE2131, MATH2131",
      total: "৭৫ নম্বর",
      final: "ফাইনাল ৫২.৫ (৭০%, ৩ ঘণ্টা) — ৮টির মধ্যে যেকোনো ৬টি (প্রতিটি ৮.৭৫)",
      ca: "ক্লাস টেস্ট/অ্যাসাইনমেন্ট ১৫ (২০%) + উপস্থিতি ৭.৫ (১০%)"
    },
    {
      label: "২-ক্রেডিট থিওরি (২টি কোর্স)",
      courses: "STAT2111, ACCO2111",
      total: "৫০ নম্বর",
      final: "ফাইনাল ৩৫ (৭০%, ২ ঘণ্টা) — ৬টির মধ্যে যেকোনো ৪টি (প্রতিটি ৮.৭৫)",
      ca: "ক্লাস টেস্ট/অ্যাসাইনমেন্ট ১০ (২০%) + উপস্থিতি ৫ (১০%)"
    },
    {
      label: "১-ক্রেডিট ল্যাব (৩টি কোর্স)",
      courses: "CSE2122, CSE2112, CSE2142",
      total: "২৫ নম্বর",
      final: "প্র্যাকটিক্যাল ও রিপোর্ট ১৭.৫ (৭০%, ৩ ঘণ্টা)",
      ca: "কুইজ/ভাইভা ৫ (২০%) + উপস্থিতি ২.৫ (১০%)"
    }
  ],

  courses: [
    {
      code: "CSE2121",
      banCode: "সিএসই ২১২১",
      title: "Data Structure",
      bnTitle: "ডাটা স্ট্রাকচার",
      credits: 3.0,
      marks: 75,
      finalMarks: 52.5,
      type: "theory",
      examYearsAnalyzed: "২০১৮–২০২৫ (৮টি ইউনিক বছর)",
      alert: "২০২৫-এ প্যাটার্ন বদলেছে! C প্রোগ্রাম, ADT, Graph Memory ও Heap Sort এখন টপ প্রায়োরিটি।"
    },
    {
      code: "CSE2111",
      banCode: "সিএসই ২১১১",
      title: "Digital System Design",
      bnTitle: "ডিজিটাল সিস্টেম ডিজাইন",
      credits: 3.0,
      marks: 75,
      finalMarks: 52.5,
      type: "theory",
      examYearsAnalyzed: "২০১৭–২০২৫ (৯টি ইউনিক বছর)",
      alert: "CLA/BCD Adder, MUX/Decoder, Shift Register, Counters ও Verilog প্রতি বছর আসছে।"
    },
    {
      code: "CSE2131",
      banCode: "সিএসই ২১৩১",
      title: "Discrete Mathematics",
      bnTitle: "ডিসক্রিট ম্যাথমেটিক্স",
      credits: 3.0,
      marks: 75,
      finalMarks: 52.5,
      type: "theory",
      examYearsAnalyzed: "২০১৭–২০২৪ (৭টি ইউনিক বছর)*",
      alert: "Warshall, Hasse/POSET, Euler/Hamilton, Quantifiers ও Spanning Tree গ্যারান্টেড।"
    },
    {
      code: "MATH2131",
      banCode: "ম্যাথ ২১৩১",
      title: "Differential Equations & Optimization",
      bnTitle: "ডিফারেনশিয়াল ইকুয়েশনস ও অপটিমাইজেশন",
      credits: 3.0,
      marks: 75,
      finalMarks: 52.5,
      type: "theory",
      examYearsAnalyzed: "২০২১–২০২৫ (৫টি ইউনিক বছর)",
      alert: "একই অংক হুবহু রিপিট! Farm Profit, Steepest Descent ও Exact IVP ৩+ বছর এসেছে।"
    },
    {
      code: "STAT2111",
      banCode: "স্ট্যাট ২১১১",
      title: "Theory of Statistics",
      bnTitle: "থিওরি অব স্ট্যাটিস্টিকস",
      credits: 2.0,
      marks: 50,
      finalMarks: 35,
      type: "theory",
      examYearsAnalyzed: "২০১৮–২০২৫ (৮টি ইউনিক বছর)",
      alert: "মাত্র ৫টি পিলার: Contingency χ², Non-Parametric (Sign/MW), χ²/t/F, MLE ও Hypothesis Test।"
    },
    {
      code: "ACCO2111",
      banCode: "এসিসিও ২১১১",
      title: "Industrial Management & Accountancy",
      bnTitle: "ইন্ডাস্ট্রিয়াল ম্যানেজমেন্ট ও অ্যাকাউন্ট্যান্সি",
      credits: 2.0,
      marks: 50,
      finalMarks: 35,
      type: "theory",
      examYearsAnalyzed: "২০১৭–২০২৫ (১০টি সেট)",
      alert: "Journal, Trial Balance Fix, Double-Column Cash Book ও Maslow/Planning সবচেয়ে হট।"
    },
    {
      code: "CSE2122",
      banCode: "সিএসই ২১২২",
      title: "Data Structure Lab",
      bnTitle: "ডাটা স্ট্রাকচার ল্যাব",
      credits: 1.0,
      marks: 25,
      finalMarks: 17.5,
      type: "lab",
      examYearsAnalyzed: "২০২২ ও ২০২৪ ল্যাব ফাইনাল",
      alert: "অ্যারে ট্রিক প্রবলেম, লিংকড লিস্ট ডিলিট/ডুপ্লিকেট ও ইনফিক্স/পোস্টফিক্স স্ট্যাক কোড।"
    },
    {
      code: "CSE2112",
      banCode: "সিএসই ২১১২",
      title: "Digital System Design Lab",
      bnTitle: "ডিজিটাল সিস্টেম ডিজাইন ল্যাব",
      credits: 1.0,
      marks: 25,
      finalMarks: 17.5,
      type: "lab",
      examYearsAnalyzed: "২০২২ ও ২০২৪ ল্যাব ফাইনাল",
      alert: "হুবহু ৬টি সার্কিট ২০২২ ও ২০২৪ দু’বারই এসেছে — IC Trainer + Verilog সিমুলেশন।"
    },
    {
      code: "CSE2142",
      banCode: "সিএসই ২১৪২",
      title: "Writing Professional Code Lab",
      bnTitle: "রাইটিং প্রফেশনাল কোড ল্যাব",
      credits: 1.0,
      marks: 25,
      finalMarks: 17.5,
      type: "lab",
      examYearsAnalyzed: "২০২২ ও ২০২৪ ল্যাব ফাইনাল",
      alert: "StudentList.java Refactoring + Git Branch-per-Task ও Merge (সঠিক কোড CSE2142)।"
    }
  ],

  removedClutterNotice: [
    "আগের ভুয়া কোর্স কোড CSE2114 সরিয়ে অফিসিয়াল CSE2142 বসানো হয়েছে।",
    "সিলেবাস ও প্রশ্নে না থাকা টপিক বাদ: Discrete Counting/Recurrence, Statistics CRLB/Neyman-Pearson/ANOVA, Math PDE/KKT, ACCO EOQ/Ratio।",
    "v7.0 আপগ্রেড: ২০৮টি প্রশ্নের খাতায় লেখার মূল উত্তর সহজ ইংরেজিতে (Easy English) — আর নিচে বাংলায় কী·কেন·কীভাবে, মনে রাখার ট্রিক ও চেকলিস্ট।",
    "ডাইনামিক ৬০ দিনের রুটিন: প্রতিদিন বইয়ের সরাসরি PDF পেজ, আসল YouTube প্লেলিস্ট ক্লাস নম্বর (#X–#Y), পার্ট A/B/C চেকবক্স, স্টার্ট ডেট ও ২০/৩০/৬০ দিনের পেস সিলেক্টর।"
  ],

  semesterRoadmap: [
    {
      phase: "ধাপ ১ · প্রথম অগ্রাধিকার (★★★★★ / S-Tier)",
      target: "প্রায় ৬০–৬৫% গ্যারান্টেড নম্বর",
      desc: "৬টি থিওরি বিষয়ের প্রতিটির সর্বোচ্চ পুনরাবৃত্ত ৫-স্টার প্রশ্নোত্তর ও S-Tier টপিক আগে শেষ করুন। চাইলে প্রতিটি কোর্সের Answer PDF ডাউনলোড করে অফলাইনেও পড়তে পারবেন।",
      items: [
        "MATH2131: Farm Profit, Steepest Descent, Exact IVP, Homogeneous, Bernoulli, Power Series, Order/Degree",
        "STAT2111: 2×2/r×c Contingency χ², Non-Parametric Sign Test, χ²/t/F, Unbiasedness, MLE ও Variance χ² Test",
        "ACCO2111: Journalizing, Trial Balance Fix, Double-Column Cash Book, Planning/Maslow, Business/Company",
        "CSE2121: Linked List C Programs + Reverse, Graph Adj List vs Matrix, Heap Sort/Heapify, Recursion, BFS vs DFS",
        "CSE2111: K-Map/Boolean/XOR-4-NAND, CLA & BCD Adder, MUX/Priority Encoder, Shift Register, JK Sync Counter & Verilog",
        "CSE2131: Poset/Hasse + Warshall's Transitive Closure, Quantifiers, Handshaking/Bipartite, Euler/Hamilton, DFS Spanning Tree"
      ]
    },
    {
      phase: "ধাপ ২ · হাই-ইল্ড বুস্টার (★★★★☆ / A-Tier)",
      target: "A / A+ (৮০%+ নম্বর)",
      desc: "সব ৫-স্টার প্রশ্ন দখলে এলে ৪-স্টার প্রশ্নগুলো কভার করুন — যাতে পরীক্ষায় কোনো প্রশ্ন ঘুরিয়ে দিলেও অপশন থাকে।",
      items: [
        "MATH2131: Variation of Parameters (y''+y=tan x), Undetermined Coefficients, Partial Derivatives (2025 Q6), Graphical LPP",
        "STAT2111: Mann-Whitney U Test, Normal z-test & 2-sample t-test",
        "ACCO2111: 10-Column Worksheet, Factory Location & Plant Layout, CVP/Break-Even Point (2026 কামব্যাক চান্স!)",
        "CSE2121: Infix↔Postfix & Eval, Hash Table (Chaining & Probing), BST Insert/Delete",
        "CSE2111: Master-Slave SR/JK Timing, Flip-Flop Excitation Table, SRAM vs DRAM, PLA/PAL, Hamming Code",
        "CSE2131: Rules of Inference & Odd n² Proof, Dijkstra Shortest Path, Expression Tree, Composite Functions"
      ]
    },
    {
      phase: "ধাপ ৩ · ল্যাব ও ফাইনাল প্র্যাকটিস (★★★☆☆)",
      target: "ল্যাবে A+ ও পরীক্ষায় নির্ভুলতা",
      desc: "ল্যাবগুলোর ২০২২ ও ২০২৪ প্রশ্ন হুবহু প্যাটার্নে আসে। পরীক্ষার আগে প্রতিটি থিওরি বিষয়ের গত ৩ বছরের প্রশ্ন টাইমার ধরে সমাধান করুন।",
      items: [
        "CSE2122: অ্যারে রি-অ্যারেঞ্জ/ম্যাক্স-প্রোডাক্ট, লিংকড লিস্ট ডুপ্লিকেট রিমুভ, Infix→Postfix/Eval, Warshall C কোড",
        "CSE2112: 4-bit Adder-Subtractor, BCD↔Excess-3, Mod-10/13 Async, 3-bit Sync Up/Down, JK Custom Sequence Counter + Verilog",
        "CSE2142: StudentList.java রিফ্যাক্টরিং (Task #0–#10), Constants.java ও Git Branch-per-Task + Merge ওয়ার্কফ্লো",
        "৩-স্টার ব্যাকআপ প্রশ্নোত্তর (Warshall/Huffman, Comparator, DNF/CNF, IF IVP, Cost Notes, Accounting Eq) দেখে রিভিশন শেষ করুন।"
      ]
    }
  ],

  verifiedResources: {
    CSE2121: {
      books: [
        {
          id: "bk_lipschutz",
          isPdf: true,
          title: "Seymour Lipschutz — Data Structures (Schaum's Outline PDF)",
          type: "PDF বই",
          url: "https://media.githubusercontent.com/media/rising-flare/books/main/CSE%203/Schaum%27s%20Outline%20of%20Theory%20and%20Problems%20of%20Data%20Structures%20-%20Seymour%20Lipschutz.pdf",
          pages: [
            { label: "Ch.4 Array (#75)", p: 75 },
            { label: "Ch.5 Linked List (#121)", p: 121 },
            { label: "Ch.6 Stack/Queue (#170)", p: 170 },
            { label: "Ch.7 Trees (#220)", p: 220 },
            { label: "Ch.8 Graphs (#275)", p: 275 },
            { label: "Ch.9 Hashing (#320)", p: 320 }
          ]
        },
        {
          id: "bk_subeen",
          isPdf: true,
          title: "তামিম শাহরিয়ার সুবিন — কম্পিউটার প্রোগ্রামিং (C বাংলা PDF)",
          type: "বাংলা PDF",
          url: "https://www.banglabookshelf.com/computer/Bangla/All/1/Complete/Computer%20Programming%20(C)%20-%20by%20Tamim%20Shahriar%20Subeen.pdf",
          pages: [
            { label: "Array (#85)", p: 85 },
            { label: "Recursion (#125)", p: 125 }
          ]
        }
      ],
      playlists: [
        { title: "Data Structures Complete Playlist — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezugf1uH-OmJF43TEHdi5dg8w" },
        { title: "Data Structure & Algorithm (DSA) — Anisul Islam", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgH5QX0i9K3ob1SBz8HhxgfwPnJG3DX6y" },
        { title: "Data Structure Bangla Tutorial in C — Bangla Coding Tutor", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLdl6zXgLsy3zpZgSWQBnftDnv0aWO7ryD" },
        { title: "Data Structure Complete Course — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiEwaANNt3OqJPVIxwp2ebiT" },
        { title: "Data Structures & Algorithms — Jenny's Lectures CS IT", lang: "হিন্দি/ইং", url: "https://www.youtube.com/playlist?list=PLdo5W4Nhv31bbKJzrsKfMpo_grxuLl8LU" }
      ],
      videos: [
        { topic: "Linked List", title: "Linked List Full Lecture — Bedar Sir", lang: "বাংলা", url: "https://www.youtube.com/watch?v=4bp9xAqddao" },
        { topic: "Linked List", title: "Intro to Linked List & Types — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=Y3Ckd3OW0_g" },
        { topic: "Linked List", title: "Singly/Doubly/Circular LL Types — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=JBUcxV7viWI" },
        { topic: "Reverse LL", title: "Reverse Linked List Iterative — Code Campaign", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=cBhY5QwjHKI" },
        { topic: "Graph Rep", title: "Adjacency List Graph Rep — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/watch?v=0L6WPq3bT9w" },
        { topic: "Graph Rep", title: "Adjacency Matrix & List — Jenny's Lectures", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=5hPfm_uqXmw" },
        { topic: "Heap Sort", title: "Heap Sort & Heapify Method — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/watch?v=9Qsgv--78L0" },
        { topic: "Heap Sort", title: "Heap Sort & Max-Heap — Jenny's Lectures", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=Q_eia3jC9Ts" },
        { topic: "BFS/DFS", title: "BFS & DFS Graph Traversal — Coding With Dada", lang: "বাংলা", url: "https://www.youtube.com/watch?v=shd5A35nAlQ" },
        { topic: "Tree Traversal", title: "Preorder, Inorder & Postorder Trick — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=XRcC7bAtL3c" },
        { topic: "Recursion", title: "Recursion & Factorial in C — codeitup", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=WVhyvblORNE" },
        { topic: "Stack/Postfix", title: "Infix to Postfix Conversion — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/watch?v=92TmPsNRjwk" },
        { topic: "Stack/Postfix", title: "Infix, Prefix & Postfix — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/watch?v=UxohwEqua_s" },
        { topic: "Hashing", title: "Hashing & Collision Resolve — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/watch?v=kWAkC198Mus" },
        { topic: "Hashing", title: "Linear Probing in Hashing — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=ZEyPqqRTO00" },
        { topic: "BST", title: "Binary Search Tree (BST) — Coding With Dada", lang: "বাংলা", url: "https://www.youtube.com/watch?v=hEa-TnV-tg0" },
        { topic: "Warshall", title: "Floyd-Warshall Shortest Path — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=pgNE06YbDZ8" },
        { topic: "Huffman", title: "Huffman Coding Algorithm — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=uDS8AkTAcIU" },
        { topic: "Array", title: "Array Data Structure — Anisul Islam", lang: "বাংলা", url: "https://www.youtube.com/watch?v=LvSycgEeafE" },
        { topic: "Binary Search", title: "Binary Search Algorithm — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/watch?v=RX1VFaDgz6A" },
        { topic: "2D Array", title: "2D Arrays & Row-Major Address — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=BNA6Sb1wM8E" }
      ],
      searches: []
    },

    CSE2111: {
      books: [
        {
          id: "bk_mano",
          isPdf: true,
          title: "M. Morris Mano — Digital Logic & Computer Design (PDF)",
          type: "PDF বই",
          url: "https://dpvipracollege.in/wp-content/uploads/2023/01/Digital-Logic-Computer-Design.pdf",
          pages: [
            { label: "Ch.4 Comb (#125)", p: 125 },
            { label: "Ch.5 CLA/BCD (#166)", p: 166 },
            { label: "Ch.6 Flip-Flop (#202)", p: 202 },
            { label: "Ch.7 Counters/PLA (#254)", p: 254 },
            { label: "Ch.8 HDL (#315)", p: 315 }
          ]
        },
        {
          id: "bk_circuitverse",
          isPdf: false,
          title: "CircuitVerse — ফ্রি অনলাইন ডিজিটাল সার্কিট সিমুলেটর",
          type: "অনলাইন টুল",
          url: "https://circuitverse.org/simulator",
          pages: []
        }
      ],
      playlists: [
        { title: "Digital Logic Design (DLD) Complete — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezujzfQ6DZQkq9jOhCF3RPUgH" },
        { title: "Digital Logic Design Bangla Tutorial — Sayef Reyadh", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLKiZXxQe7OiCpRWjor5buLxwVAUfu6oEY" },
        { title: "Verilog Complete Tutorial in Hindi — VLSI POINT", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PL_3xKnVkfI2hB9gBEsv5QGB4LRscGAQl9" }
      ],
      videos: [
        { topic: "K-Map", title: "Introduction to K-Map (SOP) — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/watch?v=lL64e062PN4" },
        { topic: "K-Map", title: "4-Variable K-Map w/ Examples — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=0vEvpcY8O3o" },
        { topic: "Full Adder", title: "Full Adder Combinational Circuit — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=wysI90Xtxvc" },
        { topic: "CLA Adder", title: "Carry Look-Ahead Adder (CLA) — Sayef Reyadh", lang: "বাংলা", url: "https://www.youtube.com/watch?v=fauYE4riy0s" },
        { topic: "BCD Adder", title: "BCD Adder Circuit & Truth Table — MKG Online Study", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=10wmwGY3Ado" },
        { topic: "MUX", title: "Introduction to Multiplexers — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=p6yPvw88BJk" },
        { topic: "Priority Enc", title: "Encoder & Priority Encoder — Sayef Reyadh", lang: "বাংলা", url: "https://www.youtube.com/watch?v=pN3EAYGKc1w" },
        { topic: "Priority Enc", title: "Priority Encoder Explained — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=qkCQbaw_Aoo" },
        { topic: "Flip-Flop", title: "Master-Slave JK Flip-Flop — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=IrbF3ew0Qxs" },
        { topic: "Excitation", title: "D Flip-Flop & Excitation Table — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=SCZaFD9Zv1s" },
        { topic: "Shift Reg", title: "Shift Registers (SISO/SIPO/PISO/PIPO) — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=NjMX4hohyRI" },
        { topic: "Counter", title: "Synchronous Counters (Part 1) — ALL ABOUT ELECTRONICS", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=dIianWwz-Fw" },
        { topic: "Counter", title: "BCD Ripple Counter & Freq Divider — ALL ABOUT ELECTRONICS", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=OvOXRQiRzas" },
        { topic: "Hamming Code", title: "Hamming Code Error Correction — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=V5Iu52tbZEQ" },
        { topic: "SRAM/DRAM", title: "SRAM vs DRAM Working Principles — ASTHA", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=-0gGLbXN9AY" },
        { topic: "Verilog HDL", title: "Verilog Full Course (3 Hours) — VLSI POINT", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=SlAL_iGgG08" },
        { topic: "Verilog HDL", title: "Dataflow Modeling in Verilog — VLSI POINT", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=nppeLcU8iZM" }
      ],
      searches: []
    },

    CSE2131: {
      books: [
        {
          id: "bk_rosen",
          isPdf: true,
          title: "Kenneth H. Rosen — Discrete Math 7th Ed (PDF)",
          type: "PDF বই",
          url: "https://faculty.ksu.edu.sa/sites/default/files/mcgraw.hill_.discrete.mathematics.and_.its_.applications.7th.edition.jun_.2011_1.pdf",
          pages: [
            { label: "Ch.1 Logic (#22)", p: 22 },
            { label: "Ch.2 Sets/Fn (#135)", p: 135 },
            { label: "Ch.9 POSET (#594)", p: 594 },
            { label: "Ch.10 Graphs (#662)", p: 662 },
            { label: "Planar (#718)", p: 718 }
          ]
        },
        {
          id: "bk_tremblay",
          isPdf: true,
          title: "Tremblay & Manohar — Discrete Structures (PDF)",
          type: "PDF বই",
          url: "https://teachmint.storage.googleapis.com/public/224619601/StudyMaterial/35957954-ed0c-4c03-9772-f1b2a3dfc756.pdf",
          pages: [
            { label: "Normal Forms (#50)", p: 50 },
            { label: "Predicate Logic (#60)", p: 60 }
          ]
        }
      ],
      playlists: [
        { title: "Discrete Mathematics Bangla Tutorials — Anisul Islam", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgH5QX0i9K3rYy9DVhk28m8enSo8xxiZ3" },
        { title: "Discrete Mathematics Complete Course — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiH2wwES9vPWsEL6ipTaUSl3" },
        { title: "Discrete Mathematics Full Course — Dr. Gajendra Purohit", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfJ27O0dvuMwafS3X8CecqUg" }
      ],
      videos: [
        { topic: "Logic", title: "Propositional Logic One Shot — GATE Wallah", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=7zjhic8uTR4" },
        { topic: "DNF/CNF", title: "CNF & DNF Propositional Logic — Dr. GP", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=Qq_JphVGCmY" },
        { topic: "POSET/Hasse", title: "What is Hasse Diagram & POSET — Dr. GP", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=Fg8U7mb_SOo" },
        { topic: "Warshall", title: "Transitive Closure (Warshall Algo) — KnowledgeGATE", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=Hu4pEt-TGJo" },
        { topic: "Handshaking", title: "Handshaking Theorem in Graph Theory — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=Led6YwVxko0" },
        { topic: "Bipartite", title: "Bipartite, Regular & Complete Graphs — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=NzBjBE27NcE" },
        { topic: "Euler Path", title: "Euler Path & Circuit — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=FoiLXsV-bnI" },
        { topic: "Planar Graph", title: "Planar Graph Important Questions — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=rRidTv8MSAI" },
        { topic: "Spanning Tree", title: "Spanning Tree w/ Examples — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=h6cUkkaKNHw" },
        { topic: "Dijkstra", title: "Dijkstra's Shortest Path — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=Gd92jSu_cZk" }
      ],
      searches: []
    },

    MATH2131: {
      books: [
        {
          id: "bk_ross",
          isPdf: true,
          title: "Shepley L. Ross — Differential Equations 3rd Ed (Direct PDF)",
          type: "PDF বই",
          url: "https://archive.org/download/DifferentialEquations3rdEditionShepleyL.Ross/Differential%20equations%203rd%20edition%20Shepley%20L.Ross.pdf",
          pages: [
            { label: "Ch.1 Intro (#16)", p: 16 },
            { label: "Ch.2 1st-Order (#38)", p: 38 },
            { label: "Ch.4 Higher-Order (#120)", p: 120 },
            { label: "Ch.6 Power Series (#238)", p: 238 }
          ]
        },
        {
          id: "bk_pauls_de_pdf",
          isPdf: true,
          title: "Paul's Online Math Notes — Differential Equations (Complete PDF)",
          type: "PDF বই",
          url: "https://tutorial.math.lamar.edu/pdf/DiffEQ.pdf",
          pages: [
            { label: "1st Order (#15)", p: 15 },
            { label: "Exact ODE (#38)", p: 38 },
            { label: "Higher Order (#90)", p: 90 },
            { label: "Series Soln (#215)", p: 215 }
          ]
        },
        {
          id: "bk_pauls_calc_pdf",
          isPdf: true,
          title: "Paul's Online Math Notes — Multivariable Calculus (Complete PDF)",
          type: "PDF বই",
          url: "https://tutorial.math.lamar.edu/pdf/Calculus.pdf",
          pages: [
            { label: "Partials & Gradient (#740)", p: 740 },
            { label: "Extrema & Lagrange (#795)", p: 795 }
          ]
        },
        {
          id: "bk_pauls_de",
          isPdf: false,
          title: "Paul's Online Math Notes — Differential Equations (Web)",
          type: "ফ্রি ওয়েব নোট",
          url: "https://tutorial.math.lamar.edu/Classes/DE/DE.aspx",
          pages: []
        },
        {
          id: "bk_pauls_c3",
          isPdf: false,
          title: "Paul's Online Math Notes — Multivariable Calculus (Web)",
          type: "ফ্রি ওয়েব নোট",
          url: "https://tutorial.math.lamar.edu/Classes/CalcIII/CalcIII.aspx",
          pages: []
        }
      ],
      playlists: [
        { title: "Ordinary Differential Equation 2.0 — Dr. Gajendra Purohit", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfIuZVt20v-eNZBfFLENrM1F" },
        { title: "Differential Equation (First Order & Degree) — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfJ73RjAojkPl9FHIRPK6JrV" },
        { title: "Differential Calculus 2.0 (Partials & Extrema) — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfLlRGC9VM7bYVhXhxULZydQ" },
        { title: "Linear Programming Problem (LPP) — Dr. Gajendra Purohit", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfLewoQPYjgg7SMBLjSV704v" }
      ],
      videos: [
        { topic: "Order/Degree", title: "Order & Degree of ODE — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=bjJZKTrCBNw" },
        { topic: "One Shot ODE", title: "Differential Equations Complete One Shot — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=4uMoNei2rL0" },
        { topic: "One Shot ODE", title: "7 Topics in 1 Video (ODE) — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=N76vGYrtszQ" },
        { topic: "Homogeneous", title: "Homogeneous Differential Equation — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=f0fc6BK2GJo" },
        { topic: "Exact ODE", title: "Exact Differential Equation Concept — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=Ecc7SHqymPo" },
        { topic: "Bernoulli", title: "Reducible Linear / Bernoulli DE — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=TqT3Qwj0_Kg" },
        { topic: "IF Linear", title: "Integrating Factor Quick Solutions — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=nm6Lxwt1VRE" },
        { topic: "VoP", title: "Variation of Parameters & Wronskian — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=bTeWAkfPbYY" },
        { topic: "Power Series", title: "Power Series & Frobenius Solution — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=qCottDAh07Q" },
        { topic: "Maxima/Minima", title: "Maxima & Minima of Two Variables — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=gLIyYFPoXpc" },
        { topic: "Directional", title: "Gradient & Directional Derivative — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=GrlqXl3xnPk" },
        { topic: "Steepest Descent", title: "Steepest Descent Numerical Method — PrepStudio", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=NlLnJjNhKao" },
        { topic: "LPP Graphical", title: "Graphical Method in LPP — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=2EvC1v1FI2k" },
        { topic: "Lagrange", title: "Lagrange Multipliers Method — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=XbfgdTX51yk" }
      ],
      searches: []
    },

    STAT2111: {
      books: [
        {
          id: "bk_openstax_stat",
          isPdf: true,
          title: "OpenStax — Introductory Statistics (Direct Full PDF)",
          type: "PDF বই",
          url: "https://d3bxy9euw4e147.cloudfront.net/oscms-prodcms/media/documents/IntroductoryStatistics-OP_i6tAI7e.pdf",
          pages: [
            { label: "Ch.8 Estimation (#425)", p: 425 },
            { label: "Ch.9 Hypothesis (#479)", p: 479 },
            { label: "Ch.11 Chi-Square (#591)", p: 591 },
            { label: "Ch.13 F-Dist (#693)", p: 693 }
          ]
        },
        {
          id: "bk_openintro_stat",
          isPdf: true,
          title: "OpenIntro Statistics 4th Ed — Tablet PDF",
          type: "PDF বই",
          url: "https://www.openintro.org/go/?id=os4_tablet&referrer=/book/os/index.php",
          pages: [
            { label: "Inference (#180)", p: 180 },
            { label: "Chi-Square (#235)", p: 235 }
          ]
        }
      ],
      playlists: [
        { title: "Theory of Statistics Full Course — AlgoBangla29", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PL-fqJwobrXB-4pQW4-jBiEs0LwpW9zji3" },
        { title: "Statistical Inference I: Estimation — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLHRHy1-UoGh2pdh2hqTAUKtb0bCjttby8" },
        { title: "Statistical Inference II: Hypothesis Testing — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLHRHy1-UoGh0aG_btaonKsgQhDv9Vwbhq" },
        { title: "Parametric Tests: t, F & Chi-Square — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLHRHy1-UoGh2ZuynSMWQt4r7CwxjttFH1" },
        { title: "Probability & Statistics Complete — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiFjZP4z1_3Kr3m3J5wu5Q8V" }
      ],
      videos: [
        { topic: "Chi-Square", title: "Mean & Variance of χ² Proof — AlgoBangla29", lang: "বাংলা", url: "https://www.youtube.com/watch?v=Xb6ldBKUBMM" },
        { topic: "Chi-Square", title: "Chi-Square Independence of Attribute — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=-yyw-FT2iPM" },
        { topic: "Chi-Square", title: "Chi-Square Distribution Concept — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=OCLvVvnFeTY" },
        { topic: "Chi-Square", title: "Chi-Square Test Explained — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=s_cPvnU72g4" },
        { topic: "t-Distribution", title: "PDF of Student's t-Distribution Proof — AlgoBangla29", lang: "বাংলা", url: "https://www.youtube.com/watch?v=yiYgmqeV-lA" },
        { topic: "t-Distribution", title: "t-Distribution PDF & Theory — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=ZZiW9rxH7S4" },
        { topic: "F-Distribution", title: "F-Distribution PDF Derivation — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=RlCYTIU23qA" },
        { topic: "Unbiasedness", title: "Theory of Estimation: Unbiasedness — Samadhan", lang: "বাংলা", url: "https://www.youtube.com/watch?v=1y8ef8vViUI" },
        { topic: "Unbiasedness", title: "Unbiased Estimator Proofs — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=KVNclVUkHEI" },
        { topic: "MLE", title: "Maximum Likelihood Estimation (MLE) — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=6KCF8krj168" },
        { topic: "Hypothesis Test", title: "Type I & Type II Errors — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=Dn0sx0aRQ_E" },
        { topic: "Variance Test", title: "Chi-Square Test for Single Variance — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=v6x5dTl1yaA" },
        { topic: "Sign Test", title: "Non-Parametric Sign, Wilcoxon & MW — Dr. Hakeem", lang: "হিন্দি/উর্দু", url: "https://www.youtube.com/watch?v=eJHnA5aYk9E" },
        { topic: "Mann-Whitney", title: "Mann-Whitney U Test Example — RENU KAUSHIK", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=t3z-djVWgVw" },
        { topic: "Mann-Whitney", title: "Mann-Whitney U Test Concept — Asset of Knowledge", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=PG7Zf2CddZ8" }
      ],
      searches: []
    },

    ACCO2111: {
      books: [
        {
          id: "bk_openstax_fin",
          isPdf: true,
          title: "OpenStax — Financial Accounting Vol. 1 (Journal, TB, Worksheet PDF)",
          type: "PDF বই",
          url: "https://ia601504.us.archive.org/11/items/principles-of-accounting-volume-1-financial-accounting/Principles%20of%20Accounting%2C%20Volume%201%20-%20Financial%20Accounting.pdf",
          pages: [
            { label: "Journal & TB (#137)", p: 137 },
            { label: "Financial Stmt (#203)", p: 203 }
          ]
        },
        {
          id: "bk_openstax_mgr",
          isPdf: true,
          title: "OpenStax — Managerial Accounting Vol. 2 (Cost & CVP/BEP PDF)",
          type: "PDF বই",
          url: "https://ia601800.us.archive.org/5/items/principles-of-accounting-volume-2-managerial-accounting/Principles%20of%20Accounting%2C%20Volume%202%20-%20Managerial%20Accounting.pdf",
          pages: [
            { label: "CVP & BEP (#273)", p: 273 }
          ]
        }
      ],
      playlists: [
        { title: "Principles of Accounting (BBA/Hons) — BBA 360", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLhr_wrF4nH5O13dTM_FJ0TSFJX2Cd4SVe" },
        { title: "Financial Accounting Full Series — Mostafizur Rahman", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLEwuLQAH1k24jdtDtcJyCB4mfrhPZbsAg" },
        { title: "10-Column Work Sheet (কার্যপত্র) — Mostafizur Rahman", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLEwuLQAH1k26cIW1WL-lMmEC6a83JUMHT" },
        { title: "রেওয়ামিল (Trial Balance) পূর্ণাঙ্গ প্লেলিস্ট — Teachers BD", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLlH0F5G8D8-kG4lncVtnwL9Vblq6-SQyk" },
        { title: "Accounting Equation (হিসাব সমীকরণ) — BBA 360", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLhr_wrF4nH5MTH3_esanKNTLbdLRYhxsR" },
        { title: "Principles of Business Management — Accounting Seekho", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLnyJK8kcdCduDmIupzsKHiZ9lXH5uWald" },
        { title: "Business Organisation Complete — Accounting Seekho", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLnyJK8kcdCdvKDr0zbjZMBkkY2dah8P_l" },
        { title: "Financial Accounting Complete — Accounting Seekho", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLnyJK8kcdCds1A98RB9Qh9jtbXN-q7cwB" }
      ],
      videos: [
        { topic: "Journal", title: "জাবেদা শিখুন সহজ কৌশলে — FAMS4.0", lang: "বাংলা", url: "https://www.youtube.com/watch?v=sryclr8C9sc" },
        { topic: "Journal", title: "General Journal Entries (BBA) — BBA 360", lang: "বাংলা", url: "https://www.youtube.com/watch?v=DAvboX7jL9Q" },
        { topic: "Trial Balance", title: "রেওয়ামিল তৈরির সহজ নিয়ম — Teachers BD", lang: "বাংলা", url: "https://www.youtube.com/watch?v=MQ6xYhA4aMo" },
        { topic: "Cash Book", title: "Cash Book Tutorial (BBA) — Kamruzzaman Sir", lang: "বাংলা", url: "https://www.youtube.com/watch?v=LsgjJtzsWwg" },
        { topic: "Worksheet", title: "10 Column Worksheet (BBA) — Mostafizur Rahman", lang: "বাংলা", url: "https://www.youtube.com/watch?v=BlsZ0WdCzTY" },
        { topic: "Worksheet", title: "10 Column Worksheet — a4accounting", lang: "হিন্দি/উর্দু", url: "https://www.youtube.com/watch?v=YrHZGl-qvi0" },
        { topic: "CVP / BEP", title: "Break-Even Point (সমচ্ছেদ বিন্দু) — Edutubebd", lang: "বাংলা", url: "https://www.youtube.com/watch?v=C1CABIAya5g" },
        { topic: "CVP / BEP", title: "ব্রেক ইভেন বা সমচ্ছেদ বিশ্লেষণ — 10MS", lang: "বাংলা", url: "https://www.youtube.com/watch?v=y8JPEfk34HU" },
        { topic: "Accounting Eq", title: "হিসাব সমীকরণ (BBA 1st Year) — FAMS4.0", lang: "বাংলা", url: "https://www.youtube.com/watch?v=1Jf_lkXo1Uk" },
        { topic: "Accounting Eq", title: "হিসাব সমীকরণ সহজে শিখুন — Kamruzzaman Sir", lang: "বাংলা", url: "https://www.youtube.com/watch?v=hDy7suvPucY" },
        { topic: "Maslow", title: "ম্যাসলোর চাহিদা সোপান তত্ত্ব — Educational Zone", lang: "বাংলা", url: "https://www.youtube.com/watch?v=XFvl868AclY" },
        { topic: "Management", title: "Functions of Management & Planning — Accounting Seekho", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=WcNgCYgp0TM" },
        { topic: "Fayol", title: "Henri Fayol's 14 Principles — Management Adda", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=oNDcy0_HZzI" },
        { topic: "Plant Layout", title: "Types of Plant Layout — AK All Education", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=IOEOyrPYrB0" }
      ],
      searches: []
    },

    CSE2142: {
      books: [
        {
          id: "bk_cleancode",
          isPdf: true,
          title: "Robert C. Martin — Clean Code (অফিসিয়াল রাবি টেক্সটবই PDF)",
          type: "PDF বই",
          url: "https://book.northwind.ir/bookfiles/clean-code-a-handbook-of-agile-software-craftsmanship/Clean.Code.A.Handbook.of.Agile.Software.Craftsmanship.pdf",
          pages: [
            { label: "Naming (#48)", p: 48 },
            { label: "Functions (#65)", p: 65 }
          ]
        },
        {
          id: "bk_cse2142_repo",
          isPdf: false,
          title: "রাবি ২০২৪ CSE2142 আসল পরীক্ষার স্টার্টার রিপো (GitHub)",
          type: "Exam Repo",
          url: "https://github.com/m-r-kushal/CSE2142-2024-G1",
          pages: []
        }
      ],
      playlists: [
        { title: "Git & GitHub Bangla Complete Course — Anisul Islam", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgH5QX0i9K3qAW8DT6I0XOxC23qnA4FL-" },
        { title: "JAVA Programming Tutorials Bangla — Sayef Reyadh", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLKiZXxQe7OiDrcUL2p6V8kUlXQrWziln_" }
      ],
      videos: [
        { topic: "Git & GitHub", title: "সহজ বাংলায় Git & GitHub Crash Course — Learn with Sumit", lang: "বাংলা", url: "https://www.youtube.com/watch?v=oe21Nlq8GS4" },
        { topic: "Git & GitHub", title: "Git & GitHub Bangla Tutorial 1 — Anisul Islam", lang: "বাংলা", url: "https://www.youtube.com/watch?v=cPgIpUraWQo" },
        { topic: "Java", title: "Java Bangla Tutorial 1 (Intro) — Anisul Islam", lang: "বাংলা", url: "https://www.youtube.com/watch?v=hf4k4OWlBfI" }
      ],
      searches: []
    }
  }
};
