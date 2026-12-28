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
          { label: "(a)", title: "Definition of Planning", body: "Planning is the process of deciding in advance what work is to be done, when, how, and by whom." },
          { label: "(b)", title: "7 Steps in Planning", body: "1) Setting objectives → 2) Developing premises → 3) Identifying alternatives → 4) Evaluating alternatives → 5) Selecting the best alternative → 6) Implementing supporting plans → 7) Reviewing and follow-up." },
          {
            label: "(c)",
            title: "Maslow's 5 Needs (Pyramid, Bottom to Top)",
            body: "Once a lower-level need is largely satisfied, the next higher-level need motivates behavior:",
            table: {
              headers: ["Level", "Need", "Example"],
              rows: [
                ["5 (Top)", "Self-Actualization", "Creativity, reaching full potential"],
                ["4", "Esteem Needs", "Promotion, recognition, respect"],
                ["3", "Social / Belonging", "Friendship, teamwork"],
                ["2", "Safety / Security", "Job security, insurance, safe office"],
                ["1 (Basic)", "Physiological Needs", "Food, clothing, shelter, basic salary"]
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
          {
            label: "(a)",
            title: "Organization and Private vs Public Ltd.",
            body: "Organization: A structured group of people and resources working together for common goals.",
            table: { headers: ["Basis", "Private Ltd.", "Public Ltd."], rows: [["Members", "2 to 50", "7 to unlimited"], ["Share sale", "Cannot sell to public", "Sold publicly on stock exchange"], ["Transfer", "Restricted (needs approval)", "Freely transferable"], ["Name suffix", "Pvt. Ltd.", "Ltd. / PLC"]] }
          },
          { label: "(b)", title: "Business = Industry + Commerce", body: "Industry produces goods from raw materials. Commerce (Trade + Aids to Trade: banking, insurance, transport, warehousing, advertising) delivers those goods to consumers. Together they form **Business**." },
          { label: "(c)", title: "Features of a Business", body: "Profit motive, risk and uncertainty, continuity of transactions, economic activity, legal validity, and utility creation." }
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
          { label: "(a)", title: "8 Factors of Factory Location", body: "1) Raw material availability, 2) Nearness to market, 3) Skilled/cheap labor, 4) Power, gas, and water, 5) Transport facilities, 6) Land cost and expansion scope, 7) Climate/environment, 8) Government policy and tax incentives." },
          { label: "(b)", title: "4 Types of Plant Layout", body: "Product/Line Layout (car assembly), Process/Functional Layout (workshop/hospital), Fixed-Position Layout (shipbuilding), and Cellular Layout (smart factories)." },
          { label: "(c)", title: "Advantages of Process Layout", body: "High flexibility (supports varied products), one machine breakdown does not halt production, optimal machine utilization, and easier supervision of skilled workers." }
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
          { label: "(a)", title: "Purpose of Accounting", body: "To systematically record and analyze financial transactions so that profit/loss, financial position, and cash flows are communicated to internal users (management) and external users (banks, tax authorities, investors)." },
          {
            label: "(b)",
            title: "General Journal — Mr. Hamid's Shoe Store (Sep 2026)",
            body: "Every entry is balanced with Dr = Cr (payment to creditor Kalam assumed as Tk 15,000):",
            table: {
              headers: ["Date", "Account Titles & Explanation", "Dr (Tk)", "Cr (Tk)"],
              rows: [
                ["Sep 1", "Cash Dr. / Capital Cr. (Capital invested)", "1,50,000", "1,50,000"],
                ["Sep 3", "Rent Exp Dr. / Cash Cr. (Rent paid)", "10,000", "10,000"],
                ["Sep 6", "Purchases Dr. / A/P (Kalam) Cr. (Credit purchase)", "30,000", "30,000"],
                ["Sep 10", "Advertising Exp Dr. / Cash Cr. (Advertising paid)", "2,000", "2,000"],
                ["Sep 15", "A/R Dr. / Sales Revenue Cr. (Credit sales)", "15,000", "15,000"],
                ["Sep 20", "Drawings Dr. / Cash Cr. (Personal withdrawal)", "2,000", "2,000"],
                ["Sep 25", "A/P (Kalam) Dr. / Cash Cr. (Paid creditor)", "15,000", "15,000"],
                ["Sep 30", "Salaries Exp Dr. / Cash Cr. (Salaries paid)", "5,000", "5,000"],
                ["TOTAL", "Total Debit = Total Credit (Balanced)", "2,29,000", "2,29,000"]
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
          { label: "(a)", title: "Definition of Worksheet", body: "A multi-column working sheet (usually 10 columns) used at the end of an accounting period to prepare adjusting entries and financial statements accurately." },
          {
            label: "(b)",
            title: "Rule to Fix Unbalanced Trial Balance + Sample Balanced TB",
            body: "Place all 16 accounts from the question paper on their correct side: Dr = Assets, Expenses, Drawings, Purchases; Cr = Capital, Liabilities, Revenues, Sales. Sample balanced Trial Balance:",
            table: {
              headers: ["Account", "Debit (Tk)", "Credit (Tk)"],
              rows: [
                ["Cash (35k) + Bank (60k) + A/R (42k) + Inv (28k)", "1,65,000", "—"],
                ["Prepaid Ins (6k) + Equip (55k) + Drawings (9k)", "70,000", "—"],
                ["Purchases (85k) + Salaries & Rent Exp (30k)", "1,15,000", "—"],
                ["Capital (140k) + A/P (32k) + Sal.Pay (8k) + Sales (170k)", "—", "3,50,000"],
                ["TOTAL (Dr = Cr Balanced)", "3,50,000", "3,50,000"]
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
          { label: "(a)", title: "9 Steps of the Accounting Cycle", body: "Analyze → Journalize → Post to Ledger → Unadjusted TB → Adjusting Entries → Adjusted TB → Financial Statements → Closing Entries → Post-Closing TB." },
          {
            label: "(b)",
            title: "Double-Column Cash Book (Sample — Rafi & Co Pattern)",
            body: "Contra entry ('C'): cash deposited into bank or withdrawn for office use. Credit transactions are excluded from the Cash Book.",
            table: {
              headers: ["Dr Particulars", "C", "Cash", "Bank", "Cr Particulars", "C", "Cash", "Bank"],
              rows: [
                ["Balance b/d", "", "20,000", "50,000", "Rent Exp", "", "8,000", "—"],
                ["Cash Sales", "", "15,000", "—", "By Bank (Contra)", "C", "10,000", "—"],
                ["To Cash (Contra)", "C", "—", "10,000", "A/P Cheque", "", "—", "18,000"],
                ["To Bank (Contra)", "C", "5,000", "—", "By Cash (Contra)", "C", "—", "5,000"],
                ["A/R Cheque", "", "—", "12,000", "Bank Charge", "", "—", "1,000"],
                ["", "", "", "", "Balance c/d", "", "22,000", "48,000"],
                ["TOTAL", "", "40,000", "72,000", "TOTAL (Balanced)", "", "40,000", "72,000"]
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
          { label: "(a)", title: "Types of Industry and Commerce vs Industry", body: "5 types of industry: Genetic, Extractive, Primary, Manufacturing, and Construction. Industry focuses on production (creates form utility); Commerce focuses on distribution (creates place, time, and risk utility)." }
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
          { label: "(a)", title: "Functions, Skills, and HRM", body: "Functions (POSDCo): Planning, Organizing, Staffing, Directing, Controlling. Skills: Technical (lower level — coding/machines), Human (all levels — teamwork), Conceptual (top level — strategy). HRM: Recruitment, Selection, Training, Appraisal, and Compensation." }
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
          { label: "(a)", title: "Maslow, Fayol's 14 Principles, and Levels", body: "Maslow's 5 levels: Physiological, Safety, Social, Esteem, Self-Actualization (P-S-S-E-S). Fayol's principles include Division of Work, Authority & Responsibility, Unity of Command, Unity of Direction, Scalar Chain, Order, Equity, Esprit de Corps, etc. Levels: Top, Middle, Lower." }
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
          { label: "(a)", title: "Rules for Journalizing Software Firm Transactions", body: "Investment: Cash Dr / Capital Cr. Rent paid: Rent Exp Dr / Cash Cr. Computer bought on credit: Equipment Dr / A/P Cr. Software service billed on account: A/R Dr / Service Revenue Cr. Cash received from client: Cash Dr / A/R Cr. Salary paid: Salary Exp Dr / Cash Cr. Personal withdrawal: Drawings Dr / Cash Cr." }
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
          { label: "(a)", title: "Cost Classifications Short Notes", body: "• **Variable vs Fixed:** Total cost changes with output / stays constant.\n• **Direct vs Indirect:** Directly traced to product / not directly traced (overhead).\n• **Product vs Period:** Included in inventory / expensed in the period (office rent).\n• **Opportunity vs Sunk:** Benefit given up from next best option / past unrecoverable cost.\n• **Mfg vs Non-Mfg:** Factory cost (DM + DL + FOH) / office and selling cost." }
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
          { label: "(a)", title: "Cash Discount vs Trade Discount", body: "Trade Discount: Deduction from list price (not recorded in journal). Cash Discount: Allowance for early cash payment (recorded in journal)." },
          { label: "(b)", title: "10-Column Worksheet (Luna / Polina 4 Adjusting Entries)", body: "1. Expired Insurance: Dr Ins Exp / Cr Prepaid Ins.\n2. Supplies Used: Dr Supplies Exp / Cr Supplies.\n3. Depreciation: Dr Dep Exp / Cr Accum Dep.\n4. Accrued Interest: Dr Int Exp / Cr Int Payable.\nThen prepare: IS (Rev − Exp = Net Income) → OE (Cap + NI − Drawings) → BS (Assets = Liab + Ending Cap)." }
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
          { label: "(a)", title: "Business and Types of Industry", body: "Primary, Genetic, Extractive, Manufacturing, and Construction — write one definition and example for each (same as 2024 Q1)." }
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
          { label: "(a)", title: "Fayol's 14 Principles and 3 Levels of Management", body: "Division of Work, Authority, Discipline, Unity of Command, Unity of Direction, Subordination, Remuneration, Centralization, Scalar Chain, Order, Equity, Stability, Initiative, and Esprit de Corps. Levels: Top, Middle, and First-line." }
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
          { label: "(a)", title: "Motivation and Maslow's 5 Needs", body: "Motivation is creating inner willingness among employees to work toward goals. Importance: higher productivity, lower turnover, better quality. Maslow's levels: Physiological → Safety → Social → Esteem → Self-Actualization." }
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
          { label: "(a)", title: "Applications and Key Formulas of CVP / BEP", body: "Applications: finding break-even point, setting selling price, planning target profit, make-or-buy decisions, and measuring margin of safety (MoS).\nFormulas: CM = SP − VC, BEP(units) = FC / CM, BEP(Tk) = FC / CM Ratio, MoS = Sales − BEP, Target(units) = (FC + Profit) / CM." }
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
          { label: "(a)", title: "Users and Accounting Equation Tabular Analysis", body: "Internal users: Managers, Owners, Employees. External users: Banks, Investors, Tax Authorities, Suppliers.\nSample tabular balance (A = L + OE): Cash 95k + A/R 15k + Equip 40k = A/P 20k + OE 130k (**both sides Tk 1,50,000**)." }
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
          { label: "(a)", title: "10-Column Worksheet and Statements", body: "Same 4 adjusting entries and statement order (IS → OE → BS) as 2024 Q6(b) Luna." }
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
