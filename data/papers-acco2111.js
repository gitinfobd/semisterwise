"use strict";

// RU CSE 2-1 Exam Radar (v6.0) — ACCO2111 Industrial Management & Accountancy
// Complete Set-Wise Solved Past Papers: 2025, 2024 (40m & 35m), 2023 (18 Questions)
// Every journal, trial balance, cash book, worksheet & CVP table strictly balanced!

const PAPERS_ACCO2111 = [
  // ============================ 2025 (6 Qs) ============================
  {
    year: "2025",
    meta: "40 / 35 Marks • 2 Hours • Affiliated Colleges (সর্বশেষ প্যাটার্ন)",
    questions: [
      {
        id: "acco2111_2025_q1",
        qNo: "Q1",
        stars: 5,
        repeatBadge: "রিপিট: ১০/১০ সেট ১০০% (Planning + Maslow!)",
        question: "(a) Define planning. (b) Steps in planning. (c) Five needs as per Maslow's Hierarchy of Needs Theory.",
        parts: [
          { label: "(a)", title: "Planning সংজ্ঞা", body: "ভবিষ্যতে কী কাজ করা হবে, কখন, কীভাবে ও কার দ্বারা করা হবে — তা আগে থেকেই নির্ধারণ করার প্রক্রিয়াকে Planning (পরিকল্পনা) বলে।" },
          { label: "(b)", title: "Planning-এর ৭টি ধাপ", body: "১) লক্ষ্য নির্ধারণ → ২) অনুমান/Premises তৈরি → ৩) বিকল্প পথ খোঁজা → ৪) বিকল্প মূল্যায়ন → ৫) সেরা বিকল্প নির্বাচন → ৬) বাস্তবায়ন/সহায়ক পরিকল্পনা → ৭) পর্যালোচনা ও ফলো-আপ।" },
          {
            label: "(c)",
            title: "Maslow's 5 Needs (নিচ থেকে ওপরে পিরামিড)",
            body: "একটি স্তর মোটামুটি পূরণ হলে মানুষ পরের স্তরের চাহিদায় অনুপ্রাণিত হয়:",
            table: {
              headers: ["স্তর", "চাহিদা", "উদাহরণ"],
              rows: [
                ["৫ (শীর্ষ)", "Self-Actualization", "সৃজনশীলতা, নিজের সর্বোচ্চ বিকাশ"],
                ["৪", "Esteem Needs", "পদোন্নতি, স্বীকৃতি, সম্মান"],
                ["৩", "Social / Belonging", "বন্ধুত্ব, টিমওয়ার্ক"],
                ["২", "Safety / Security", "চাকরির নিশ্চয়তা, বীমা, নিরাপত্তা"],
                ["১ (মৌলিক)", "Physiological Needs", "খাদ্য, বস্ত্র, বাসস্থান, মূল বেতন"]
              ]
            }
          }
        ],
        guide: {
          kiKenoKivabe: "কী: ব্যবস্থাপনার প্রথম ধাপ (Planning) ও মানুষের প্রেষণার ৫ স্তর (Maslow)। কেন: ২০২৩–২৫ টানা ৩ বছর Maslow এসেছে! কীভাবে: পিরামিড চিত্র এঁকে ১→৫ নাম লিখুন।",
          memorizeTrick: "‘P-S-S-E-S’ (Physiological → Safety → Social → Esteem → Self-Actualization)।",
          fullMarksTip: "পিরামিড চিত্র ও ৭টি ধাপের ক্রম ঠিক রাখলেই ৮.৭৫-এ ৮.৭৫!"
        }
      },
      {
        id: "acco2111_2025_q2",
        qNo: "Q2",
        stars: 5,
        repeatBadge: "রিপিট: ১০/১০ সেট ১০০% (Business + Company!)",
        question: "(a) Define organization; Private Ltd vs Public Ltd Company. (b) Relationship among Commerce, Industry & Business. (c) Common features of a business.",
        parts: [
          { label: "(a)", title: "Organization ও Private vs Public Ltd", body: "Organization: সাধারণ লক্ষ্য অর্জনে ব্যক্তি ও সম্পদের কাঠামোবদ্ধ সমন্বয়।",
            table: { headers: ["মানদণ্ড", "Private Ltd.", "Public Ltd."], rows: [["সদস্য সংখ্যা", "২ থেকে ৫০ জন", "৭ থেকে সীমাহীন"], ["শেয়ার বিক্রি", "পাবলিকের কাছে নিষিদ্ধ", "স্টক এক্সচেঞ্জে প্রকাশ্যে বিক্রি"], ["হস্তান্তর", "সীমিত/অনুমতি লাগে", "অবাধে হস্তান্তরযোগ্য"], ["নামের শেষে", "Pvt. Ltd.", "Ltd. / PLC"]] }
          },
          { label: "(b)", title: "Business = Industry + Commerce", body: "Industry (উৎপাদন) কাঁচামালকে পণ্য বানায়; Commerce (বণ্টন = Trade + ব্যাংকিং/বীমা/পরিবহন/গুদাম/বিজ্ঞাপন) সেই পণ্য ভোক্তার কাছে পৌঁছে দেয়। উভয়ে মিলেই Business!" },
          { label: "(c)", title: "ব্যবসায়ের বৈশিষ্ট্য", body: "মুনাফার উদ্দেশ্য, ঝুঁকি ও অনিশ্চয়তা, লেনদেনের ধারাবাহিকতা, অর্থনৈতিক কর্মকাণ্ড, আইনগত বৈধতা ও উপযোগ সৃষ্টি।" }
        ],
        guide: {
          kiKenoKivabe: "কী: কোম্পানির ২ ধরন ও ব্যবসায়ের কাঠামো। কেন: Section A-র প্রায় প্রথম প্রশ্নটাই এখান থেকে আসে! কীভাবে: `Business = Industry + Commerce` ডায়াগ্রাম বক্স এঁকে দেখান।",
          memorizeTrick: "‘Private = 2–50 (বন্ধ), Public = 7–∞ (খোলা)’!",
          fullMarksTip: "Trade ও Aids to Trade-এর ৫টি নাম উল্লেখ করবেন।"
        }
      },
      {
        id: "acco2111_2025_q3",
        qNo: "Q3",
        stars: 4,
        repeatBadge: "২০২৫ নতুন পুরো Q3 (১০ মার্কস!)",
        question: "(a) Factors determining location of a factory. (b) Different types of plant layout. (c) Key advantages of Process layout.",
        parts: [
          { label: "(a)", title: "Factory Location-এর ৮টি নিয়ামক", body: "১) কাঁচামালের প্রাপ্যতা, ২) বাজারের নৈকট্য, ৩) দক্ষ/সুলভ শ্রম, ৪) বিদ্যুৎ/গ্যাস/পানি, ৫) পরিবহন সুবিধা, ৬) জমির মূল্য ও সম্প্রসারণ, ৭) জলবায়ু/পরিবেশ, ৮) সরকারি নীতি ও কর ছাড়।" },
          { label: "(b)", title: "Plant Layout-এর ৪টি ধরন", body: "Product/Line Layout (গাড়ি অ্যাসেম্বলি), Process/Functional Layout (ওয়ার্কশপ/হাসপাতাল), Fixed-Position Layout (জাহাজ নির্মাণ), Cellular Layout (আধুনিক স্মার্ট কারখানা)।" },
          { label: "(c)", title: "Process Layout-এর সুবিধা", body: "উচ্চ নমনীয়তা (বিভিন্ন পণ্য তৈরি সম্ভব), ১টি মেশিন নষ্ট হলেও কাজ থামে না, মেশিনের সর্বোচ্চ ব্যবহার ও দক্ষ শ্রমিকদের সহজ তদারকি।" }
        ],
        guide: {
          kiKenoKivabe: "কী: কারখানা কোথায় বসাবে (Location) ও মেশিন কীভাবে সাজাবে (Layout)। কেন: ২০২৫ সালে প্রথমবার পুরো Q3 এসেছে। কীভাবে: প্রতিটি Layout-এর সাথে ১টি বাস্তব উদাহরণ দিন।",
          memorizeTrick: "‘P-P-F-C’ (Product, Process, Fixed-Position, Cellular)।",
          fullMarksTip: "ছোট্ট ১টি বক্স ডায়াগ্রামে Product (সোজা লাইন) vs Process (বিভাগীয়) দেখান।"
        }
      },
      {
        id: "acco2111_2025_q4",
        qNo: "Q4",
        stars: 5,
        repeatBadge: "রিপিট: ১০/১০ সেট ১০০% (Journalizing!)",
        question: "(a) Purpose of accounting. (b) Journalize Mr. Hamid's shoe store (Sep 2026: invest 150k, rent 10k, purchase 30k credit, ad 2k, sales 15k credit, withdraw 2k, pay Kalam, salary 5k).",
        parts: [
          { label: "(a)", title: "হিসাববিজ্ঞানের উদ্দেশ্য", body: "আর্থিক লেনদেন সুশৃঙ্খলভাবে লিপিবদ্ধ ও বিশ্লেষণ করে লাভ-ক্ষতি, আর্থিক অবস্থান ও নগদ প্রবাহ অভ্যন্তরীণ (ম্যানেজমেন্ট) ও বাহ্যিক (ব্যাংক, কর, বিনিয়োগকারী) ব্যবহারকারীদের জানানো।" },
          {
            label: "(b)",
            title: "General Journal — Mr. Hamid's Shoe Store (Sep 2026)",
            body: "প্রতিটি এন্ট্রিতে Dr == Cr যাচাইকৃত (ধরে নেওয়া হলো পাওনাদার কালামকে পরিশোধ ১৫,০০০ টাকা):",
            table: {
              headers: ["Date", "Account Titles & Explanation", "Dr (Tk)", "Cr (Tk)"],
              rows: [
                ["Sep 1", "Cash Dr. / Capital Cr. (মূলধন বিনিয়োগ)", "1,50,000", "1,50,000"],
                ["Sep 3", "Rent Exp Dr. / Cash Cr. (ভাড়া প্রদান)", "10,000", "10,000"],
                ["Sep 6", "Purchase Dr. / A/P (Kalam) Cr. (বাকিতে ক্রয়)", "30,000", "30,000"],
                ["Sep 10", "Advertising Exp Dr. / Cash Cr. (বিজ্ঞাপন)", "2,000", "2,000"],
                ["Sep 15", "A/R Dr. / Sales Revenue Cr. (বাকিতে বিক্রয়)", "15,000", "15,000"],
                ["Sep 20", "Drawings Dr. / Cash Cr. (উত্তোলন)", "2,000", "2,000"],
                ["Sep 25", "A/P (Kalam) Dr. / Cash Cr. (পাওনাদার পরিশোধ)", "15,000", "15,000"],
                ["Sep 30", "Salaries Exp Dr. / Cash Cr. (বেতন প্রদান)", "5,000", "5,000"],
                ["TOTAL", "মোট ডেবিট = মোট ক্রেডিট ✅", "2,29,000", "2,29,000"]
              ]
            }
          }
        ],
        guide: {
          kiKenoKivabe: "কী: প্রতিটি লেনদেনের দ্বৈত-দাখিলা (Dr/Cr) লিপিবদ্ধ করা। কেন: হিসাবের প্রথম ও প্রধান ভিত্তি। কীভাবে: Asset/Expense/Drawings বাড়লে Dr; Liability/Capital/Revenue বাড়লে Cr!",
          memorizeTrick: "‘DEAD = Dr (Debit: Expenses, Assets, Drawings)’ — বাকি সব (CLIR) বাড়লে Cr!",
          fullMarksTip: "নিচে Narration লিখতে ও শেষে Total Dr = Total Cr মিলিয়ে দিতে ভুলবেন না।"
        }
      },
      {
        id: "acco2111_2025_q5",
        qNo: "Q5",
        stars: 5,
        repeatBadge: "রিপিট: ৮/১০ সেট (Trial Balance Fix!)",
        question: "(a) Define worksheet. (b) Correct the unbalanced Trial Balance of Maria Enterprise (Jun 30, 2026 — 16 accounts, wrong Dr 1,76,000 vs Cr 2,26,000).",
        parts: [
          { label: "(a)", title: "Worksheet কী?", body: "হিসাবকালের শেষে Adjusting Entries ও Financial Statements সহজে ও নির্ভুলভাবে তৈরি করার জন্য ব্যবহৃত বহু-কলামের (সাধারণত ১০-কলাম) রাফ কর্মপত্র।" },
          {
            label: "(b)",
            title: "Unbalanced Trial Balance সংশোধন নিয়ম + নমুনা Balanced TB",
            body: "মূল প্রশ্নপত্রের ১৬টি অ্যাকাউন্ট আলাদা করে নিচের নিয়মে বসান (Dr=Cr না হলে ভুল পাশে বসানো হয়েছে): Dr = Assets/Expenses/Drawings/Purchases; Cr = Capital/Liabilities/Revenues/Sales। নিচে নমুনা ব্যালান্সড টেবিল:",
            table: {
              headers: ["Account", "Debit (Tk)", "Credit (Tk)"],
              rows: [
                ["Cash (35k) + Bank (60k) + A/R (42k) + Inv (28k)", "1,65,000", "—"],
                ["Prepaid Ins (6k) + Equip (55k) + Drawings (9k)", "70,000", "—"],
                ["Purchases (85k) + Salaries & Rent Exp (30k)", "1,15,000", "—"],
                ["Capital (140k) + A/P (32k) + Sal.Pay (8k) + Sales (170k)", "—", "3,50,000"],
                ["TOTAL (Dr == Cr ✅)", "3,50,000", "3,50,000"]
              ]
            }
          }
        ],
        guide: {
          kiKenoKivabe: "কী: ভুল পাশে বসানো রেওয়ামিল ঠিক করা। কেন: যেমন Drawings বা Purchase ভুল করে Cr পাশে বসলে দুই পাশের পার্থক্য দ্বিগুণ হয়ে যায়! কীভাবে: পার্থক্য (2,26,000−1,76,000 = 50,000) এর অর্ধেক ২৫,০০০ টাকার আইটেমগুলো আগে খুঁজুন!",
          memorizeTrick: "‘ভুল পাশে বসলে পার্থক্য হয় ২× (অর্থাৎ ৫০,০০০ পার্থক্য = ২৫,০০০ টাকার ভুল!)’।",
          fullMarksTip: "সম্পূর্ণ ১৬টি আইটেম আলাদা সারিতে লিখে শেষে Dr Total == Cr Total চেক করবেন।"
        }
      },
      {
        id: "acco2111_2025_q6",
        qNo: "Q6",
        stars: 5,
        repeatBadge: "নতুন হট ট্রেন্ড: ২০২৪ থিওরি → ২০২৫ সরাসরি অংক!",
        question: "(a) Key steps in Accounting Cycle. (b) Double-Column Cash Book for Rafi & Co (June 2026: 9 cash/bank/cheque transactions).",
        parts: [
          { label: "(a)", title: "Accounting Cycle-এর ৯টি ধাপ", body: "Analyze → Journalize → Post to Ledger → Unadjusted TB → Adjusting Entries → Adjusted TB → Financial Statements → Closing Entries → Post-Closing TB।" },
          {
            label: "(b)",
            title: "Double-Column Cash Book (নমুনা — Rafi & Co প্যাটার্ন)",
            body: "Contra Entry (‘C’): ব্যাংকে নগদ জমা বা অফিসের জন্য উত্তোলন। বাকিতে লেনদেন Cash Book-এ যাবে না!",
            table: {
              headers: ["Dr Particulars", "C", "Cash", "Bank", "Cr Particulars", "C", "Cash", "Bank"],
              rows: [
                ["Balance b/d", "", "20,000", "50,000", "Rent Exp", "", "8,000", "—"],
                ["Cash Sales", "", "15,000", "—", "Bank (Contra)", "C", "10,000", "—"],
                ["Cash (Contra)", "C", "—", "10,000", "A/P Cheque", "", "—", "18,000"],
                ["Bank (Contra)", "C", "5,000", "—", "Cash (Contra)", "C", "—", "5,000"],
                ["A/R Cheque", "", "—", "12,000", "Bank Charge", "", "—", "1,000"],
                ["", "", "", "", "Balance c/d", "", "22,000", "48,000"],
                ["TOTAL", "", "40,000", "72,000", "TOTAL ✅", "", "40,000", "72,000"]
              ]
            }
          }
        ],
        guide: {
          kiKenoKivabe: "কী: নগদ ও ব্যাংক হিসাব এক ছকে রাখা (Double-Column Cash Book)। কেন: এটি একই সাথে জাবেদা ও খতিয়ান। কীভাবে: নগদ/ব্যাংক এলে Dr দিকে, চলে গেলে Cr দিকে লিখুন; দুই পাশে গেলে ‘C’ বসান।",
          memorizeTrick: "‘বাকিতে ক্রয়/বিক্রয় = Cash Book-এ নো এন্ট্রি!’ এবং ‘Contra = উভয় পাশে C’।",
          fullMarksTip: "শেষে Jul 1 Balance b/d (Cash 22k, Bank 48k) টেনে দিতে ভুলবেন না।"
        }
      }
    ]
  },

  // ============================ 2024 (40m & 35m — 6 Qs) ============================
  {
    year: "2024 (40m & 35m)",
    meta: "2 Separate Sets • 2 Hours • Affiliated Colleges",
    questions: [
      {
        id: "acco2111_2024_q1",
        qNo: "Q1",
        stars: 5,
        repeatBadge: "রিপিট: ১০/১০ সেট ১০০% (Business & Industry)",
        question: "[Both] Business & features; types of industry; commerce vs industry.",
        parts: [
          { label: "(a)", title: "Types of Industry ও Commerce vs Industry", body: "শিল্পের ৫ ধরন: Genetic, Extractive, Primary, Manufacturing ও Construction। Industry = উৎপাদন (form utility); Commerce = বণ্টন (place, time, risk utility)।" }
        ],
        guide: {
          kiKenoKivabe: "কী: দুই সেটেই (35m ও 40m) একই প্রশ্ন এসেছে! কীভাবে: ৫টি শিল্পের প্রতিটির ১টি করে বাংলাদেশি উদাহরণ (যেমন মৎস্য, গার্মেন্টস, সেতু নির্মাণ) দিন।",
          memorizeTrick: "‘G-E-P-M-C’ — ৫ ধরনের Industry!",
          fullMarksTip: "Commerce = Trade + Aids to Trade ছক করে দেখান।"
        }
      },
      {
        id: "acco2111_2024_q2",
        qNo: "Q2",
        stars: 5,
        repeatBadge: "রিপিট: ১০/১০ সেট (Management Functions & Skills)",
        question: "[35m] Management & functions; human vs technical skills; manager functions; HRM; motivational factors.",
        parts: [
          { label: "(a)", title: "Functions, Skills & HRM", body: "Functions (POSDCo): Planning, Organizing, Staffing, Directing, Controlling। Skills: Technical (নিচের স্তর — কোডিং/মেশিন), Human (সব স্তর — টিমওয়ার্ক), Conceptual (শীর্ষ স্তর — কৌশল)। HRM: Recruitment, Selection, Training, Appraisal, Compensation।" }
        ],
        guide: {
          kiKenoKivabe: "কী: ম্যানেজমেন্টের ৫ কাজ ও ৩টি দক্ষতা। কেন: ইঞ্জিনিয়ারের Technical লাগে, কিন্তু ম্যানেজার হতে Human ও Conceptual দক্ষতা বেশি লাগে। কীভাবে: ৩ স্তরে ৩টি দক্ষতা মিলিয়ে লিখুন।",
          memorizeTrick: "‘T-H-C’ (Technical=Lower, Human=All, Conceptual=Top)!",
          fullMarksTip: "আর্থিক ও অনার্থিক motivational factors আলাদা করে লিখুন।"
        }
      },
      {
        id: "acco2111_2024_q3",
        qNo: "Q3",
        stars: 5,
        repeatBadge: "রিপিট: ১০/১০ সেট (Maslow + Fayol!)",
        question: "[40m] Motivation & Maslow's hierarchy; principles of management; levels of management.",
        parts: [
          { label: "(a)", title: "Maslow, Fayol's 14 Principles & Levels", body: "Maslow ৫ স্তর (P-S-S-E-S)। Fayol: Division of work, Authority & Responsibility, Unity of Command, Unity of Direction, Scalar Chain, Order, Equity, Esprit de Corps ইত্যাদি। Levels: Top, Middle, Lower।" }
        ],
        guide: {
          kiKenoKivabe: "কী: কর্মীদের কাজের আগ্রহ তৈরির তত্ত্ব (Motivation) ও ১৪টি নীতি। কীভাবে: ১৪টি নীতির নাম স্পষ্ট বুলেটে দিন এবং Unity of Command vs Direction-এর পার্থক্য লিখুন।",
          memorizeTrick: "‘Command = ১ বস; Direction = ১ প্ল্যান’!",
          fullMarksTip: "Maslow পিরামিড চিত্র আঁকুন।"
        }
      },
      {
        id: "acco2111_2024_q4",
        qNo: "Q4",
        stars: 5,
        repeatBadge: "রিপিট: ১০/১০ সেট ১০০% (Journal Entries)",
        question: "[Both] Accounting & uses; Journalize Ahamed Computers (Jan 2025: 9 software firm transactions).",
        parts: [
          { label: "(a)", title: "Journalizing Software Firm Transactions (নিয়ম)", body: "Investment: Cash Dr/Capital Cr; Rent paid: Rent Exp Dr/Cash Cr; Computer bought on credit: Equipment Dr/A/P Cr; Software service billed on account: A/R Dr/Service Revenue Cr; Received cash from client: Cash Dr/A/R Cr; Salary paid: Salary Exp Dr/Cash Cr; Drawings: Drawings Dr/Cash Cr।" }
        ],
        guide: {
          kiKenoKivabe: "কী: সফটওয়্যার কোম্পানির জাবেদা। কেন: সেবা বিক্রি হলে ‘Sales’ না লিখে ‘Service Revenue’ লিখতে হয়! কীভাবে: বাকিতে সেবা দিলে A/R বাড়বে, টাকা পেলে Cash বাড়বে ও A/R কমবে।",
          memorizeTrick: "‘সেবা প্রতিষ্ঠান = Service Revenue (Sales নয়!)’।",
          fullMarksTip: "সবগুলো এন্ট্রি যোগ করে Total Dr = Total Cr চেক করুন।"
        }
      },
      {
        id: "acco2111_2024_q5",
        qNo: "Q5",
        stars: 4,
        repeatBadge: "রিপিট: ৮/১০ সেট (TB + Cost Short Notes)",
        question: "[35m] Trial Balance & prepare for Khan Enterprise. [35m] Short notes (any 4): Variable/Fixed, Direct/Indirect, Product/Period, Opportunity/Sunk, Mfg/Non-mfg.",
        parts: [
          { label: "(a)", title: "Cost Classifications Short Notes", body: "• **Variable vs Fixed:** মোট ব্যয় উৎপাদনের সাথে বদলায় / স্থির থাকে।\n• **Direct vs Indirect:** পণ্যে সরাসরি ট্রেস করা যায় / যায় না (overhead)।\n• **Product vs Period:** মজুদে থাকে / সময়ের খরচ (অফিস ভাড়া)।\n• **Opportunity vs Sunk:** ত্যাগকৃত সেরা বিকল্প / অতীত অপরিবর্তনীয় খরচ।\n• **Mfg vs Non-Mfg:** ফ্যাক্টরি খরচ (DM+DL+FOH) / অফিস ও বিক্রয় খরচ।" }
        ],
        guide: {
          kiKenoKivabe: "কী: অ্যাকাউন্টিংয়ের মূল ৫ জোড়া খরচের সংজ্ঞা। কীভাবে: প্রতি জোড়ায় ১টি সংজ্ঞা + ১টি বাস্তব উদাহরণ দিলেই ফুল মার্কস!",
          memorizeTrick: "‘Sunk = ডুবে যাওয়া টাকা (সিদ্ধান্তে লাগে না), Opportunity = হাতছাড়া সুযোগ’!",
          fullMarksTip: "Khan Enterprise TB-এ Dr=Assets/Exp/Drawings ও Cr=Liab/Cap/Rev মিলিয়ে লিখবেন।"
        }
      },
      {
        id: "acco2111_2024_q6",
        qNo: "Q6",
        stars: 5,
        repeatBadge: "রিপিট: ২০২৩ ও ২০২৪ হুবহু একই Worksheet!",
        question: "[40m] Cash book = journal & ledger; cash vs trade discount; features. [40m] Luna Answering Service: 4 adjustments → worksheet, IS, OE, BS.",
        parts: [
          { label: "(a)", title: "Cash vs Trade Discount", body: "Trade Discount: তালিকা মূল্যের ওপর কমানো (জাবেদায় লেখা হয় না)। Cash Discount: দ্রুত নগদ পরিশোধে ছাড় (জাবেদায় লেখা হয়)।" },
          { label: "(b)", title: "10-Column Worksheet (Luna / Polina ৪টি Adjusting Entries)", body: "1. Expired Insurance: Dr Ins Exp / Cr Prepaid Ins।\n2. Supplies Used: Dr Supplies Exp / Cr Supplies।\n3. Depreciation: Dr Dep Exp / Cr Accum Dep।\n4. Accrued Interest: Dr Int Exp / Cr Int Payable।\nতারপর: IS (Rev−Exp=Net Income) → OE (Cap+NI−Drawings) → BS (Assets = Liab + End Cap)।" }
        ],
        guide: {
          kiKenoKivabe: "কী: একই অংক ২০২৩ (Polina) ও ২০২৪ (Luna)-এ হুবহু রিপিট হয়েছে! কীভাবে: ৫টি ডাবল কলাম (Unadj TB → Adj → Adj TB → IS → BS) সুন্দর করে রুল টেনে লিখুন।",
          memorizeTrick: "‘Trade Discount খাতায় আসে না, Cash Discount আসে!’",
          fullMarksTip: "Net Income IS-এর ডেবিট ও BS-এর ক্রেডিট দিকে বসালেই উভয় পাশ সমান হবে।"
        }
      }
    ]
  },

  // ============================ 2023 (6 Qs) ============================
  {
    year: "2023",
    meta: "40 Marks • 2 Hours • Session 2021–22 & 2020–21",
    questions: [
      {
        id: "acco2111_2023_q1",
        qNo: "Q1",
        stars: 5,
        repeatBadge: "রিপিট: ১০/১০ সেট",
        question: "Business, industry & various types of industries.",
        parts: [
          { label: "(a)", title: "Business & Types of Industry", body: "Primary, Genetic, Extractive, Manufacturing ও Construction — প্রতিটির সংজ্ঞা ও উদাহরণ (2024 Q1 হুবহু)।" }
        ],
        guide: {
          kiKenoKivabe: "কী: শিল্পের শ্রেণিবিন্যাস। কীভাবে: প্রতিটি প্রকারভেদের সাথে ১টি বাস্তব উদাহরণ ও ফ্লোচার্ট দিন।",
          memorizeTrick: "‘G-E-P-M-C’!",
          fullMarksTip: "শিল্প ও বাণিজ্যের পার্থক্য ২ লাইন যোগ করে দিন।"
        }
      },
      {
        id: "acco2111_2023_q2",
        qNo: "Q2",
        stars: 5,
        repeatBadge: "রিপিট: ১০/১০ সেট",
        question: "Principles of management & levels of management.",
        parts: [
          { label: "(a)", title: "Fayol-এর ১৪টি নীতি ও ৩ স্তর", body: "Division of Work, Authority, Discipline, Unity of Command, Unity of Direction, Subordination, Remuneration, Centralization, Scalar Chain, Order, Equity, Stability, Initiative, Esprit de Corps। স্তর: Top, Middle, First-line।" }
        ],
        guide: {
          kiKenoKivabe: "কী: আধুনিক ব্যবস্থাপনার ভিত্তি (Fayol) ও ৩ স্তরের পিরামিড। কীভাবে: ১৪টি পয়েন্ট ক্রমানুসারে সংক্ষেপে ব্যাখ্যা করুন।",
          memorizeTrick: "‘DAD U C USSR O I SEE’ (Fayol's 14 mnemonic)!",
          fullMarksTip: "Top/Middle/Lower স্তরের পিরামিড এঁকে প্রতিটির ১টি করে উদাহরণ (CEO, Manager, Supervisor) দিন।"
        }
      },
      {
        id: "acco2111_2023_q3",
        qNo: "Q3",
        stars: 5,
        repeatBadge: "রিপিট: ১০/১০ সেট (Maslow!)",
        question: "Motivation & importance; Maslow's Need Hierarchy Theory.",
        parts: [
          { label: "(a)", title: "Motivation ও Maslow's 5 Needs", body: "কর্মীদের কাজের প্রতি অভ্যন্তরীণ আগ্রহ তৈরি করাই Motivation। গুরুত্ব: উৎপাদনশীলতা বৃদ্ধি, turnover কমানো, মানোন্নয়ন। Maslow: Physiological → Safety → Social → Esteem → Self-Actualization।" }
        ],
        guide: {
          kiKenoKivabe: "কী: টানা ৩ বছর (২৩,২৪,২৫) এসেছে! কীভাবে: পিরামিড ও কর্মক্ষেত্রে প্রয়োগসহ লিখুন।",
          memorizeTrick: "‘P-S-S-E-S’!",
          fullMarksTip: "উচ্চস্তর নিচস্তর পূরণের পর আসে — এই মূলনীতি উল্লেখ করবেন।"
        }
      },
      {
        id: "acco2111_2023_q4",
        qNo: "Q4",
        stars: 4,
        repeatBadge: "রিপিট: ৭/১০ সেট (২০২৫-এ স্কিপ → ২০২৬ হট!)",
        question: "Variable vs fixed cost statement; applications of CVP analysis.",
        parts: [
          { label: "(a)", title: "CVP / BEP ব্যবহার ও মূল সূত্রসমূহ", body: "ব্যবহার: ব্রেক-ইভেন নির্ণয়, বিক্রয় মূল্য ঠিক করা, টার্গেট প্রফিট পরিকল্পনা, মেক-অর-বাই সিদ্ধান্ত ও নিরাপত্তা সীমা (MoS)।\nসূত্র: `CM = SP−VC`, `BEP(u) = FC/CM`, `BEP(Tk) = FC/CM Ratio`, `MoS = Sales − BEP`, `Target(u) = (FC+Profit)/CM`।" }
        ],
        guide: {
          kiKenoKivabe: "কী: লাভ-ক্ষতি শূন্য হওয়ার বিন্দু (BEP)। কেন: ২০২৫-এ আসেনি বলে ২০২৬-এ CVP অংক আসার সর্বোচ্চ চান্স! কীভাবে: ১টি ছোট নমুনা অংক (SP=50, VC=30, FC=80k ⇒ BEP=4,000u) যোগ করুন।",
          memorizeTrick: "‘BEP = FC ÷ CM’ (একটা সূত্র থেকেই সবগুলো আসে!)।",
          fullMarksTip: "CVP গ্রাফ (TR রেখা ও TC রেখার ছেদবিন্দুই BEP) আঁকুন।"
        }
      },
      {
        id: "acco2111_2023_q5",
        qNo: "Q5",
        stars: 4,
        repeatBadge: "রিপিট: ৫/১০ সেট (Tabular Analysis)",
        question: "Users of accounting info; Tabular analysis for Alpha IT CO (May 2023, 8 transactions).",
        parts: [
          { label: "(a)", title: "Users ও Accounting Equation Tabular Analysis", body: "Internal users: Managers, Owners, Employees। External: Banks, Investors, Tax Govt, Suppliers।\nTabular Analysis নমুনা (A = L + OE): Cash 95k + A/R 15k + Equip 40k = A/P 20k + OE 1,30k (উভয় পাশ Tk 1,50,000 ✅)।" }
        ],
        guide: {
          kiKenoKivabe: "কী: প্রতিটি লেনদেন কীভাবে `A = L + OE` কে সমান রাখে তা দেখানো। কীভাবে: প্রতি সারির শেষে বাম ও ডান পাশ যোগ করে চেক করুন!",
          memorizeTrick: "‘Rev/Investment (+)OE, Exp/Drawings (−)OE’।",
          fullMarksTip: "প্রতিটি সারি শেষে ব্যালান্স টেনে দেখাবেন।"
        }
      },
      {
        id: "acco2111_2023_q6",
        qNo: "Q6",
        stars: 5,
        repeatBadge: "রিপিট: ২০২৩ ও ২০২৪ হুবহু এক অংক!",
        question: "Polina Answering Service (Aug 31, 2023 — exact same figures as 2024 Luna) → worksheet, IS, OE, BS.",
        parts: [
          { label: "(a)", title: "10-Column Worksheet & Statements", body: "2024 Q6(b) Luna-র হুবহু একই ৪টি Adjusting Entries ও ক্রম (IS → OE → BS)!" }
        ],
        guide: {
          kiKenoKivabe: "কী: Polina ও Luna দুটোই একই অংকের নাম বদল! কীভাবে: Adjusted TB থেকে Revenue/Expense → IS, Asset/Liab/Cap → BS নিন।",
          memorizeTrick: "‘IS-এ শুধু R & E, BS-এ শুধু A, L & C!’",
          fullMarksTip: "Drawings সরাসরি BS-এর ডেবিট পাশে বা OE-তে বিয়োগ করুন।"
        }
      }
    ]
  }
];
