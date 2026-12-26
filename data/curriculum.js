"use strict";

// Official University of Rajshahi (Affiliated Colleges)
// B.Sc. (Engg.) in CSE — 2nd Year, 1st Semester (3rd Semester / Part-II Odd)
// Curriculum Session: 2024–2025 (2nd Year Exam: 2026)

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
    "পুরনো ৯০ দিনের জেনেরিক ডেইলি ক্যালেন্ডার বাদ দিয়ে রিপিটেড প্রশ্ন-নির্ভর S/A/B প্রায়োরিটি রোডম্যাপ বসানো হয়েছে।",
    "ডুপ্লিকেট ও অপ্রয়োজনীয় ফাইল (code_artifact (6).html, EXAM-PATTERN-ANALYSIS.md) এবং ভাঙা ২টি PDF লিংক (Ross, Mood) সরিয়ে ভেরিফায়েড রিসোর্স যোগ করা হয়েছে।"
  ],

  semesterRoadmap: [
    {
      phase: "ধাপ ১ · প্রথম অগ্রাধিকার (S-Tier)",
      target: "প্রায় ৬০–৬৫% গ্যারান্টেড নম্বর",
      desc: "৬টি থিওরি বিষয়ের প্রতিটির সর্বোচ্চ পুনরাবৃত্ত S-Tier টপিকগুলো আগে শেষ করুন। সময় কম থাকলে শুধু এই ধাপটাই আপনাকে নিরাপদে ভালো রেজাল্ট এনে দেবে।",
      items: [
        "MATH2131: Farm Profit, Steepest Descent, Exact IVP, Homogeneous, Bernoulli, Power Series, Partial Derivatives (2025 নতুন)",
        "STAT2111: 2×2/r×c Contingency χ², Non-Parametric Sign/Mann-Whitney Test, χ²/t/F, Unbiasedness ও MLE",
        "ACCO2111: Journalizing, Unbalanced Trial Balance Fix, Double-Column Cash Book, Planning/Maslow, Business/Company",
        "CSE2121: Linked List C Programs + Reverse, Graph Adj List vs Matrix, Heap Sort/Heapify, Recursion, BFS vs DFS",
        "CSE2111: K-Map/Boolean/XOR-4-NAND, CLA & BCD Adder, MUX/Priority Encoder, Shift Register, JK Sync Counter & Verilog",
        "CSE2131: Poset/Hasse + Warshall's Transitive Closure, Quantifiers/Inference, Handshaking/Bipartite, Euler/Hamilton, DFS Spanning Tree"
      ]
    },
    {
      phase: "ধাপ ২ · হাই-ইল্ড বুস্টার (A-Tier)",
      target: "A / A+ (৮০%+ নম্বর)",
      desc: "সব S-Tier দখলে এলে A-Tier ও এক বছর পরপর আসা প্রশ্নগুলো কভার করুন — যাতে পরীক্ষায় কোনো প্রশ্ন ঘুরিয়ে দিলেও অপশন থাকে।",
      items: [
        "MATH2131: Variation of Parameters (y''+y=tan x), Undetermined Coefficients, Regular Singular Point, Graphical LPP",
        "STAT2111: Test of Variance (χ²), Normal/t-test, Properties/MGF of χ² & F-dist, Run Test",
        "ACCO2111: 10-Column Worksheet (Luna/Polina), Factory Location & Plant Layout, CVP/Break-Even Point (2025-এ আসেনি, কামব্যাক চান্স!)",
        "CSE2121: Infix↔Postfix & Eval, Hash Table (Chaining & Probing), BST Insert/Traverse, Binary Search, 2D/3D Array Address",
        "CSE2111: Master-Slave SR/JK Timing, Flip-Flop Excitation Table, SRAM vs DRAM, PLA/PAL, Hamming Code",
        "CSE2131: Relation Matrix/Properties, Proof (odd n²), DNF/CNF, Dijkstra Shortest Path, Expression Tree & Prefix/Postfix"
      ]
    },
    {
      phase: "ধাপ ৩ · ল্যাব ও ফাইনাল প্র্যাকটিস",
      target: "ল্যাবে A+ ও পরীক্ষায় নির্ভুলতা",
      desc: "ল্যাবগুলোর ২০২২ ও ২০২৪ প্রশ্ন হুবহু প্যাটার্নে আসে। পরীক্ষার আগে প্রতিটি থিওরি বিষয়ের গত ৩ বছরের প্রশ্ন টাইমার ধরে সমাধান করুন।",
      items: [
        "CSE2122: অ্যারে রি-অ্যারেঞ্জ/ম্যাক্স-প্রোডাক্ট, লিংকড লিস্ট ডুপ্লিকেট রিমুভ, Infix→Postfix/Eval, Warshall C কোড",
        "CSE2112: 4-bit Adder-Subtractor, BCD↔Excess-3, Mod-10/13 Async, 3-bit Sync Up/Down, JK Custom Sequence Counter + Verilog",
        "CSE2142: StudentList.java রিফ্যাক্টরিং (Task #0–#10), Constants.java ও Git Branch-per-Task + Merge ওয়ার্কফ্লো",
        "প্রতিটি বিষয়ের 'আসল প্রশ্ন' ট্যাব থেকে ২০২৪ ও ২০২৫ সেট টাইম ধরে খাতায় লিখুন।"
      ]
    }
  ],

  verifiedResources: {
    CSE2121: {
      books: [
        {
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
          title: "তামিম শাহরিয়ার সুবিন — কম্পিউটার প্রোগ্রামিং (C বাংলা PDF)",
          type: "বাংলা PDF",
          url: "https://www.banglabookshelf.com/computer/Bangla/All/1/Complete/Computer%20Programming%20(C)%20-%20by%20Tamim%20Shahriar%20Subeen.pdf",
          pages: [
            { label: "Array (#85)", p: 85 },
            { label: "Recursion (#125)", p: 125 }
          ]
        }
      ],
      videos: [
        { title: "Array Data Structure in Bangla — Anisul Islam", lang: "বাংলা", url: "https://www.youtube.com/watch?v=LvSycgEeafE" },
        { title: "C Array Insert Item — Anisul Islam", lang: "বাংলা", url: "https://www.youtube.com/watch?v=-MPP3-3DwEQ" },
        { title: "2D Arrays & Row-Major Address — Gate Smashers", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=BNA6Sb1wM8E" },
        { title: "Introduction to Linked List — Neso Academy", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=R9PTBwOzceo" },
        { title: "Infix to Postfix Conversion — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/watch?v=92TmPsNRjwk" },
        { title: "Infix, Prefix & Postfix — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/watch?v=UxohwEqua_s" },
        { title: "Binary Search Tree (BST) — Coding With Dada", lang: "বাংলা", url: "https://www.youtube.com/watch?v=hEa-TnV-tg0" },
        { title: "Huffman Coding Algorithm — Gate Smashers", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=uDS8AkTAcIU" },
        { title: "BFS & DFS Graph Traversal — Coding With Dada", lang: "বাংলা", url: "https://www.youtube.com/watch?v=shd5A35nAlQ" },
        { title: "Hash Tables & Collision — HackerRank", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=shs0KM3wKv8" }
      ],
      searches: [
        { label: "Heap Sort & Heapify (Step-by-Step)", q: "heap sort heapify algorithm example step by step" },
        { label: "Warshall Shortest Path Algorithm", q: "warshall shortest path algorithm weighted matrix example" },
        { label: "Reverse Singly Linked List in C", q: "reverse singly linked list in C bangla tutorial" }
      ]
    },

    CSE2111: {
      books: [
        {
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
          title: "CircuitVerse — ফ্রি অনলাইন ডিজিটাল সার্কিট সিমুলেটর",
          type: "অনলাইন টুল",
          url: "https://circuitverse.org/simulator",
          pages: []
        }
      ],
      videos: [
        { title: "Half Adder — Neso Academy", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=aLUY-s7LSns" },
        { title: "Full Adder — Neso Academy", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=RK3P9L2ZXk4" },
        { title: "Carry Look-Ahead Adder (CLA) — Sayef Reyadh", lang: "বাংলা", url: "https://www.youtube.com/watch?v=fauYE4riy0s" },
        { title: "BCD Adder Explained — Neso Academy", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=ss9FpyRgIjw" },
        { title: "Gray Code & Binary Conversion — Neso Academy", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=-qMm9hhvp9Y" },
        { title: "Multiplexers (MUX) Basics — Neso Academy", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=FKvnmxte98A" },
        { title: "Master-Slave JK Flip-Flop — Neso Academy", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=t2LZtaNck_g" },
        { title: "Universal Shift Register — Neso Academy", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=AEGzpMlOsvc" },
        { title: "Sync Up/Down Counter with JK-FF — Bits&Facts", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=Q-YijeajALc" },
        { title: "Programmable Logic Array (PLA) — Neso Academy", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=jrQ1YYgiOTo" }
      ],
      searches: [
        { label: "Verilog HDL Structural, Dataflow & Behavioral", q: "verilog hdl structural dataflow behavioral modeling tutorial" },
        { label: "Priority Encoder & 74138 Decoder", q: "priority encoder and 74138 3 to 8 decoder neso academy" },
        { label: "4-bit Bidirectional Shift Register", q: "4 bit bidirectional shift register circuit timing diagram" }
      ]
    },

    CSE2131: {
      books: [
        {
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
          title: "Tremblay & Manohar — Discrete Structures (PDF)",
          type: "PDF বই",
          url: "https://teachmint.storage.googleapis.com/public/224619601/StudyMaterial/35957954-ed0c-4c03-9772-f1b2a3dfc756.pdf",
          pages: [
            { label: "Normal Forms (#50)", p: 50 },
            { label: "Predicate Logic (#60)", p: 60 }
          ]
        }
      ],
      videos: [
        { title: "Propositional Logic — GATE Wallah", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=7zjhic8uTR4" },
        { title: "PDNF & Normal Forms Solved — Sudhakar Atchala", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=zItFroaSmR0" },
        { title: "POSET & Hasse Diagram — Asha Khilrani", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=pfKotM__OFg" },
        { title: "Euler Path & Circuit — Gate Smashers", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=FoiLXsV-bnI" },
        { title: "Planar Graph Important Questions — Gate Smashers", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=rRidTv8MSAI" },
        { title: "Prim's & Kruskal's MST — Abdul Bari", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=4ZlRH0eK-qQ" }
      ],
      searches: [
        { label: "Warshall's Algorithm Transitive Closure", q: "warshall algorithm transitive closure discrete mathematics example" },
        { label: "Dijkstra's Shortest Path Step-by-Step", q: "dijkstra algorithm discrete mathematics example step by step" },
        { label: "Rules of Inference Discrete Math", q: "rules of inference propositional logic examples discrete math" }
      ]
    },

    MATH2131: {
      books: [
        {
          title: "Shepley L. Ross — Differential Equations 3rd Ed (Internet Archive)",
          type: "আর্কাইভ বই",
          url: "https://archive.org/details/DifferentialEquations3rdEditionShepleyL.Ross",
          pages: []
        },
        {
          title: "Paul's Online Math Notes — Complete Differential Equations",
          type: "ফ্রি ওয়েব নোট",
          url: "https://tutorial.math.lamar.edu/Classes/DE/DE.aspx",
          pages: []
        },
        {
          title: "Paul's Online Math Notes — Multivariable Calculus (Partials & Extrema)",
          type: "ফ্রি ওয়েব নোট",
          url: "https://tutorial.math.lamar.edu/Classes/CalcIII/CalcIII.aspx",
          pages: []
        }
      ],
      videos: [
        { title: "Differential Equations Complete One Shot — Dr. GP", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=4uMoNei2rL0" },
        { title: "Exact Differential Equation — Dr. GP", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=rizo1Jx95ww" },
        { title: "Variation of Parameters & Wronskian — Dr. GP", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=bTeWAkfPbYY" },
        { title: "Power Series & Frobenius Solution — Dr. GP", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=qCottDAh07Q" },
        { title: "Partial Derivatives Numericals — Gautam Varde", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=5jbVdXutZME" },
        { title: "Partial Derivatives & Gradients — Brain Station", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=TYLyAfFn_ME" },
        { title: "Steepest Descent Numerical Method — PrepStudio", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=NlLnJjNhKao" }
      ],
      searches: [
        { label: "Graphical Method LPP Optimization", q: "linear programming graphical method optimization solved example" },
        { label: "Lagrange Multiplier Optimization", q: "lagrange multiplier method optimization solved example" },
        { label: "Method of Undetermined Coefficients ODE", q: "method of undetermined coefficients second order ode example" }
      ]
    },

    STAT2111: {
      books: [
        {
          title: "OpenStax — Introductory Statistics 2e (ফ্রি অনলাইন ও PDF)",
          type: "ফ্রি বই",
          url: "https://openstax.org/details/books/introductory-statistics-2e",
          pages: []
        }
      ],
      videos: [
        { title: "Chi-Square Distribution Intro — jbstatistics", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=hcDb12fsbBU" },
        { title: "Maximum Likelihood Estimation (MLE) — Ben Lambert", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=I_dhPETvll8" }
      ],
      searches: [
        { label: "Chi-Square Test of Independence (2×2 & r×c Table)", q: "chi square test of independence contingency table example" },
        { label: "Non-Parametric Sign Test Step-by-Step", q: "sign test non parametric statistics solved example" },
        { label: "Mann-Whitney U Test by Hand", q: "mann whitney u test by hand example" },
        { label: "Student's t & F Distribution Relationship", q: "relationship between chi square t and F distribution proof" },
        { label: "Chi-Square Test for Population Variance", q: "chi square test for population variance example" }
      ]
    },

    ACCO2111: {
      books: [
        {
          title: "OpenStax — Financial Accounting Vol. 1 (Journal, TB, Worksheet PDF)",
          type: "PDF বই",
          url: "https://ia601504.us.archive.org/11/items/principles-of-accounting-volume-1-financial-accounting/Principles%20of%20Accounting%2C%20Volume%201%20-%20Financial%20Accounting.pdf",
          pages: [
            { label: "Journal & TB (#137)", p: 137 },
            { label: "Financial Stmt (#203)", p: 203 }
          ]
        },
        {
          title: "OpenStax — Managerial Accounting Vol. 2 (Cost & CVP/BEP PDF)",
          type: "PDF বই",
          url: "https://ia601800.us.archive.org/5/items/principles-of-accounting-volume-2-managerial-accounting/Principles%20of%20Accounting%2C%20Volume%202%20-%20Managerial%20Accounting.pdf",
          pages: [
            { label: "CVP & BEP (#273)", p: 273 }
          ]
        }
      ],
      videos: [
        { title: "Henri Fayol's 14 Principles — Management Adda", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=oNDcy0_HZzI" },
        { title: "Maslow's Hierarchy of Needs — Sprouts", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=O-4ithG_07Q" },
        { title: "Debits, Credits & Journal Entries — Farhat", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=JcUMrp4DCHw" },
        { title: "Journal to General Ledger (14 Ex) — Farhat", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=WUsBkDvWGkY" },
        { title: "Adjusting Journal Entries — Farhat", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=HIbjCmIK390" },
        { title: "CVP Analysis & Break-Even — Farhat", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=LSTqF7eASK4" }
      ],
      searches: [
        { label: "Double Column Cash Book (Contra Entry)", q: "double column cash book accounting solved problem" },
        { label: "Correcting an Incorrect Trial Balance", q: "how to correct trial balance errors accounting example" },
        { label: "Plant Layout Types & Factory Location", q: "types of plant layout process product layout industrial management" }
      ]
    },

    CSE2142: {
      books: [
        {
          title: "Robert C. Martin — Clean Code (অফিসিয়াল রাবি টেক্সটবই PDF)",
          type: "PDF বই",
          url: "https://book.northwind.ir/bookfiles/clean-code-a-handbook-of-agile-software-craftsmanship/Clean.Code.A.Handbook.of.Agile.Software.Craftsmanship.pdf",
          pages: [
            { label: "Naming (#48)", p: 48 },
            { label: "Functions (#65)", p: 65 }
          ]
        },
        {
          title: "রাবি ২০২৪ CSE2142 আসল পরীক্ষার স্টার্টার রিপো (GitHub)",
          type: "Exam Repo",
          url: "https://github.com/m-r-kushal/CSE2142-2024-G1",
          pages: []
        }
      ],
      videos: [
        { title: "সহজ বাংলায় Git & GitHub Crash Course — Learn with Sumit", lang: "বাংলা", url: "https://www.youtube.com/watch?v=oe21Nlq8GS4" }
      ],
      searches: [
        { label: "Java Clean Code Refactoring Best Practices", q: "java clean code refactoring meaningful names constants tutorial" },
        { label: "Git Branch Merge Workflow Tutorial", q: "git branch checkout commit merge workflow bangla" }
      ]
    }
  }
};
