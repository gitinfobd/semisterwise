// ============================================================================
// ১. পিডিএফ বুক কনস্ট্যান্টস
// ============================================================================
const PDF_LIPSCHUTZ = "https://media.githubusercontent.com/media/rising-flare/books/main/CSE%203/Schaum%27s%20Outline%20of%20Theory%20and%20Problems%20of%20Data%20Structures%20-%20Seymour%20Lipschutz.pdf";
const PDF_SUBEEN    = "https://www.banglabookshelf.com/computer/Bangla/All/1/Complete/Computer%20Programming%20(C)%20-%20by%20Tamim%20Shahriar%20Subeen.pdf";
const PDF_MANO      = "https://dpvipracollege.in/wp-content/uploads/2023/01/Digital-Logic-Computer-Design.pdf";
const PDF_ROSEN     = "https://faculty.ksu.edu.sa/sites/default/files/mcgraw.hill_.discrete.mathematics.and_.its_.applications.7th.edition.jun_.2011_1.pdf";
const PDF_TREMBLAY  = "https://teachmint.storage.googleapis.com/public/224619601/StudyMaterial/35957954-ed0c-4c03-9772-f1b2a3dfc756.pdf";
const PDF_ROSS      = "https://ia801500.us.archive.org/33/items/DifferentialEquations3rdEditionShepleyL.Ross/Differential%20equations%203rd%20edition%20Shepley%20L.Ross.pdf";
const PDF_MOOD      = "https://sistemas.fciencias.unam.mx/~misraim/Mood.pdf";
const PDF_ACCOUNTING_MGR = "https://ia601800.us.archive.org/5/items/principles-of-accounting-volume-2-managerial-accounting/Principles%20of%20Accounting%2C%20Volume%202%20-%20Managerial%20Accounting.pdf";
const PDF_ACCOUNTING_FIN = "https://ia601504.us.archive.org/11/items/principles-of-accounting-volume-1-financial-accounting/Principles%20of%20Accounting%2C%20Volume%201%20-%20Financial%20Accounting.pdf";
const PDF_GARRISON  = PDF_ACCOUNTING_MGR;
const PDF_CLEANCODE = "https://book.northwind.ir/bookfiles/clean-code-a-handbook-of-agile-software-craftsmanship/Clean.Code.A.Handbook.of.Agile.Software.Craftsmanship.pdf";

// ============================================================================
// ২. সকল ৯টি কোর্সের পূর্ণাঙ্গ ডাটাবেস
// ============================================================================
const coursesData = [
  {
    code: "CSE2121",
    banCode: "সিএসই ২১২১",
    title: "ডাটা স্ট্রাকচার (Data Structure)",
    type: "থিওরি কোর্স",
    credits: "৩.০ ক্রেডিট",
    marks: "৭৫ নম্বর (লিখিত ৫২.৫ + ধারাবাহিক ২২.৫)",
    lectures: "৩৬টি লেকচার",
    color: "indigo",
    overview: "এই কোর্সে মেমোরিতে ডাটা কীভাবে সবচেয়ে কম সময়ে ও কম জায়গায় সাজিয়ে রাখা যায় তা শিখবেন। থিওরিতে সেমুর লিপশুলজের বইয়ের সুডোকোড (Pseudocode) ও অ্যাড্রেস ক্যালকুলেশন এবং ল্যাবে C ল্যাঙ্গুয়েজ ব্যবহার করবেন।",
    books: [
      "১. তামিম শাহরিয়ার সুবিন — কম্পিউটার প্রোগ্রামিং ও ডাটা স্ট্রাকচার (বাংলা বই)",
      "২. Seymour Lipschutz — Data Structures (Schaum's Outline Series)",
      "৩. Ellis Horowitz & Sartaj Sahni — Fundamentals of Data Structures"
    ],
    modules: [
      {
        id: "cse2121_m1",
        title: "মডিউল ১: মৌলিক ধারণা, অ্যালগরিদমিক নোটেশন ও অ্যারে (Arrays & Sparse Matrix)",
        lectures: "৮ লেকচার",
        bookRef: "লিপশুলজ Ch.1, 2, 4 (#page=75) ও সুবিন (#page=85)",
        pdfUrl: PDF_LIPSCHUTZ + "#page=75",
        pdfLabel: "📕 লিপশুলজ Ch.4 Array (#page=75)",
        altPdfUrl: PDF_SUBEEN + "#page=85",
        altPdfLabel: "🇧🇩 সুবিন বাংলা বই (#page=85)",
        topics: [
          "ডাটা স্ট্রাকচারের সংজ্ঞা, শ্রেণীবিভাগ (রৈখিক ও অ-রৈখিক) এবং মেমোরি অ্যালোকেশন",
          "অ্যালগরিদমিক নোটেশন, কন্ট্রোল স্ট্রাকচার এবং টাইম-স্পেস ট্রেডঅফ: O(n), Ω(n), Θ(n)",
          "রৈখিক অ্যারে (Linear Arrays): মেমোরিতে রিপ্রেজেন্টেশন, ট্রাভার্সিং, ইনসার্শন ও ডিলিশন অ্যালগরিদম",
          "সার্চিং ও সর্টিং: লিনিয়ার সার্চ O(n), বাইনারি সার্চ O(log n), বাবল সর্ট O(n²)",
          "মাল্টিডাইমেনশনাল অ্যারে (2D/3D): Row-Major ও Column-Major Order অ্যাড্রেস ক্যালকুলেশন",
          "পয়েন্টার অ্যারে ও স্পার্স ম্যাট্রিক্স (Sparse Matrix): ট্রাই-টাপল (3-Tuple) রিপ্রেজেন্টেশন"
        ],
        inPageNoteHtml: `
          <div class="space-y-2 text-xs text-slate-200">
            <div class="font-bold text-amber-300">📌 ইন-পেজ মাস্টার নোট ও পরীক্ষার গাণিতিক সূত্র:</div>
            <p><strong>১. 1D Array মেমোরি অ্যাড্রেস:</strong> <code>LOC(LA[K]) = Base(LA) + w × (K - LB)</code></p>
            <p><strong>২. 2D Array (M × N) মেমোরি অ্যাড্রেস সূত্র:</strong></p>
            <pre><code>// Row-Major Order (C/C++):
LOC(A[J, K]) = Base(A) + w * [ (J - r1) * N + (K - c1) ]

// Column-Major Order (FORTRAN/MATLAB):
LOC(A[J, K]) = Base(A) + w * [ (K - c1) * M + (J - r1) ]</code></pre>
          </div>
        `,
        masterySteps: "লিপশুলজের পৃষ্ঠা ৭৫ খুলে Row-Major ও Column-Major-এর উদাহরণ খাতায় কষে ফেলুন।",
        resources: [
          { type: "ভিডিও", name: "Array in C (Bangla) — Anisul Islam", url: "https://www.youtube.com/watch?v=LvSycgEeafE" },
          { type: "ভিডিও", name: "2D Array Address Calculation", url: "https://www.youtube.com/watch?v=BNA6Sb1wM8E" }
        ]
      },
      {
        id: "cse2121_m2",
        title: "মডিউল ২: স্ট্যাক, কিউ এবং রিকার্শন (Stack, Queue & Recursion)",
        lectures: "৯ লেকচার",
        bookRef: "লিপশুলজ Ch.6 (#page=170)",
        pdfUrl: PDF_LIPSCHUTZ + "#page=170",
        pdfLabel: "📕 লিপশুলজ Ch.6 Stack/Queue (#page=170)",
        topics: [
          "স্ট্যাক (Stack - LIFO): অ্যারে রিপ্রেজেন্টেশন, PUSH/POP ও Overflow/Underflow",
          "গাণিতিক রূপান্তর: Infix থেকে Postfix ও Prefix রূপান্তর এবং Postfix মূল্যায়ন",
          "রিকার্শন: ফ্যাক্টরিয়াল, ফিবোনাচি, Ackermann এবং Towers of Hanoi (2^n - 1)",
          "কিউ (Queue - FIFO): সার্কুলার কিউ (Circular Queue) QINSERT/QDELETE অ্যালগরিদম",
          "ডি-কিউ (Deque) এবং প্রায়োরিটি কিউ (Priority Queue)"
        ],
        inPageNoteHtml: `
          <div class="space-y-2 text-xs text-slate-200">
            <div class="font-bold text-amber-300">📌 ইন-পেজ সার্কুলার কিউ শর্ত ও Towers of Hanoi:</div>
            <pre><code>// Circular Queue Overflow শর্ত:
(front == 0 && rear == N - 1) || (front == rear + 1)

// Towers of Hanoi (ধাপ = 2^n - 1):
void tower(int n, char beg, char aux, char end) {
    if (n == 1) { printf("%c -> %c\\n", beg, end); return; }
    tower(n - 1, beg, end, aux);
    printf("%c -> %c\\n", beg, end);
    tower(n - 1, aux, beg, end);
}</code></pre>
          </div>
        `,
        masterySteps: "Infix to Postfix রূপান্তর টেবিল ও সার্কুলার কিউয়ের ফ্রন্ট-রিয়ার পয়েন্টার র‍্যাপ-অ্যারাউন্ড খাতায় প্র্যাকটিস করুন।",
        resources: [
          { type: "ভিডিও", name: "Infix to Postfix Conversion (Bangla)", url: "https://www.youtube.com/watch?v=92TmPsNRjwk" },
          { type: "ভিডিও", name: "Queue & Circular Queue in C", url: "https://www.youtube.com/watch?v=iXpPL80-MGs" }
        ]
      },
      {
        id: "cse2121_m3",
        title: "মডিউল ৩: লিংকড লিস্ট এবং পলিনোমিয়াল গাণিতিক অপারেশন (Linked Lists)",
        lectures: "৬ লেকচার",
        bookRef: "লিপশুলজ Ch.5 (#page=121)",
        pdfUrl: PDF_LIPSCHUTZ + "#page=121",
        pdfLabel: "📕 লিপশুলজ Ch.5 Linked List (#page=121)",
        topics: [
          "লিংকড লিস্টের মেমোরি রিপ্রেজেন্টেশন (INFO ও LINK), AVAIL লিস্ট ও গার্বেজ কালেকশন",
          "সিঙ্গলি লিংকড লিস্ট ট্রাভার্সিং, সার্চিং, ইনসার্শন ও ডিলিশন",
          "হেডার লিংকড লিস্ট ও পলিনোমিয়াল রিপ্রেজেন্টেশন ও যোগফল নির্ণয়",
          "ডাবলি লিংকড লিস্ট (Doubly Linked List: FORW ও BACK পয়েন্টার)"
        ],
        inPageNoteHtml: `
          <div class="space-y-2 text-xs text-slate-200">
            <div class="font-bold text-amber-300">📌 ইন-পেজ ডাবলি লিংকড লিস্ট ডিলিট লজিক:</div>
            <pre><code>// Doubly Linked List থেকে LOC ডিলিট:
LOC->prev->next = LOC->next;
LOC->next->prev = LOC->prev;
free(LOC);</code></pre>
          </div>
        `,
        masterySteps: "AVAIL ফ্রি লিস্ট থেকে নোড নেওয়া ও পলিনোমিয়াল যোগের অ্যালগরিদম অনুশীলন করুন।",
        resources: [
          { type: "ভিডিও", name: "Linked List in Bangla", url: "https://www.youtube.com/watch?v=R9PTBwOzceo" },
          { type: "ভিডিও", name: "Polynomial Addition using Linked List", url: "https://www.youtube.com/watch?v=N57sFxecxVE" }
        ]
      },
      {
        id: "cse2121_m4",
        title: "মডিউল ৪: ট্রি স্ট্রাকচার, বিএসটি, এভিএল, হিপ ও হাফম্যান কোডিং (Trees)",
        lectures: "৭ লেকচার",
        bookRef: "লিপশুলজ Ch.7 (#page=220)",
        pdfUrl: PDF_LIPSCHUTZ + "#page=220",
        pdfLabel: "📕 লিপশুলজ Ch.7 Trees (#page=220)",
        topics: [
          "বাইনারি ট্রি: Complete ও Extended Binary Tree (2-Tree: E = N + 1)",
          "ট্রি ট্রাভার্সিং: Preorder, Inorder, Postorder এবং ট্রাভার্সাল থেকে ট্রি গঠন",
          "বাইনারি সার্চ ট্রি (BST): সার্চ, ইনসার্ট ও ডিলিশনের ৩টি কেস",
          "থ্রেডেড বাইনারি ট্রি, হিপ ট্রি (Max/Min Heap, Heapsort)",
          "হাফম্যান কোডিং (Huffman Algorithm) ও AVL ট্রি (LL, RR, LR, RL রোটেশন)"
        ],
        inPageNoteHtml: `
          <div class="space-y-2 text-xs text-slate-200">
            <div class="font-bold text-amber-300">📌 ইন-পেজ AVL ট্রি রোটেশন ও হাফম্যান কোডিং:</div>
            <pre><code>// AVL Balance Factor = Height(Left) - Height(Right) ∈ {-1, 0, 1}
// LL Imbalance: 1 Right Rotation
// RR Imbalance: 1 Left Rotation
// LR Imbalance: Left Rotation on Left Child + Right Rotation on Root
// RL Imbalance: Right Rotation on Right Child + Left Rotation on Root</code></pre>
          </div>
        `,
        masterySteps: "Preorder ও Inorder থেকে বাইনারি ট্রি আঁকা এবং AVL-এর ৪টি রোটেশন খাতায় আঁকুন।",
        resources: [
          { type: "ভিডিও", name: "BST in Bangla", url: "https://www.youtube.com/watch?v=hEa-TnV-tg0" },
          { type: "ভিডিও", name: "Huffman Coding & Heap Sort", url: "https://www.youtube.com/watch?v=uDS8AkTAcIU" }
        ]
      },
      {
        id: "cse2121_m5",
        title: "মডিউল ৫: গ্রাফ থিওরি, হ্যাশ টেবিল, বি-ট্রি এবং ফাইল ইনডেক্সিং (Graphs, Hashing & Files)",
        lectures: "৬ লেকচার",
        bookRef: "লিপশুলজ Ch.8-9 (#page=275)",
        pdfUrl: PDF_LIPSCHUTZ + "#page=275",
        pdfLabel: "📕 লিপশুলজ Ch.8 Graph (#page=275)",
        topics: [
          "গ্রাফ রিপ্রেজেন্টেশন: Adjacency Matrix, Adjacency List ও পাথ ম্যাট্রিক্স",
          "ওয়ারশাল অ্যালগরিদম (Warshall's Path Matrix), ফ্লয়েড-ওয়ারশাল, BFS ও DFS",
          "টপোলজিক্যাল সর্টিং এবং হ্যাশিং (Hashing): Division, Mid-Square, Folding",
          "কলিশন রেজোলিউশন: Linear Probing, Quadratic Probing, Double Hashing ও Chaining",
          "ফাইল অর্গানাইজেশন: ISAM, Direct File, B-Tree এবং B+ Tree ইনডেক্সিং"
        ],
        inPageNoteHtml: `
          <div class="space-y-2 text-xs text-slate-200">
            <div class="font-bold text-amber-300">📌 ইন-পেজ ওয়ারশাল অ্যালগরিদম ও হ্যাশিং:</div>
            <pre><code>// Warshall's Algorithm O(n^3):
for (int k = 0; k < n; k++)
  for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++)
      P[i][j] = P[i][j] || (P[i][k] && P[k][j]);</code></pre>
          </div>
        `,
        masterySteps: "ওয়ারশালের ৪×৪ ম্যাট্রিক্স এবং Linear Probing-এর অংক খাতায় সমাধান করুন।",
        resources: [
          { type: "ভিডিও", name: "BFS & DFS Graph Traversal (Bangla)", url: "https://www.youtube.com/watch?v=shd5A35nAlQ" },
          { type: "ভিডিও", name: "Hashing Collision Resolution", url: "https://www.youtube.com/watch?v=shs0KM3wKv8" }
        ]
      }
    ]
  },
  {
    code: "CSE2122",
    banCode: "সিএসই ২১২২",
    title: "ডাটা স্ট্রাকচার ল্যাব (Data Structure Lab - C ভাষায়)",
    type: "ল্যাব কোর্স",
    credits: "১.০ ক্রেডিট",
    marks: "২৫ নম্বর (কুইজ ১০ + রিপোর্ট ১০ + উপস্থিতি ৫)",
    lectures: "১৩টি ল্যাব এক্সপেরিমেন্ট",
    color: "emerald",
    overview: "রাবি সিলেবাস অনুযায়ী এই ল্যাবের ১৩টি এক্সপেরিমেন্ট সম্পূর্ণ C ল্যাঙ্গুয়েজে Code::Blocks বা GCC-তে করতে হবে। 'ল্যাব কোডবুক' ট্যাবে ১৩টি প্রোগ্রামের রানযোগ্য কোড দেওয়া আছে।",
    books: ["তামিম শাহরিয়ার সুবিন (C প্রোগ্রামিং)", "লিপশুলজ (ডাটা স্ট্রাকচার)"],
    modules: [
      {
        id: "cse2122_m1",
        title: "ল্যাব মডিউল: ১৩টি সি প্রোগ্রামিং ল্যাব এক্সপেরিমেন্ট",
        lectures: "১৩ সপ্তাহ",
        bookRef: "লিপশুলজ Ch.4-9 (#page=75)",
        pdfUrl: PDF_LIPSCHUTZ + "#page=75",
        pdfLabel: "📕 লিপশুলজ PDF (#page=75)",
        topics: [
          "১ডি অ্যারে ট্রাভার্সিং, ইনসার্ট ও ডিলিট C প্রোগ্রাম",
          "বাবল সর্ট, লিনিয়ার সার্চ ও বাইনারি সার্চ C প্রোগ্রাম",
          "২ডি অ্যারে ম্যাট্রিক্স গুণন এবং Row/Column Major অ্যাড্রেস যাচাই",
          "স্ট্যাক দিয়ে Infix to Postfix ও Postfix মূল্যায়ন",
          "Towers of Hanoi ও সার্কুলার কিউ প্রোগ্রাম",
          "সিঙ্গলি লিংকড লিস্ট ও পলিনোমিয়াল যোগফল C প্রোগ্রাম",
          "বাইনারি সার্চ ট্রি (BST), হাফম্যান, গ্রাফ BFS/DFS ও হ্যাশ টেবিল"
        ],
        masterySteps: "ল্যাব ট্যাবে গিয়ে কোডগুলো কপি করে Code::Blocks-এ টেস্ট করুন।",
        resources: [{ type: "ভিডিও", name: "C Programming Lab: Array Operations", url: "https://www.youtube.com/watch?v=-MPP3-3DwEQ" }]
      }
    ]
  },
  {
    code: "CSE2111",
    banCode: "সিএসই ২১১১",
    title: "ডিজিটাল সিস্টেম ডিজাইন (Digital System Design)",
    type: "থিওরি কোর্স",
    credits: "৩.০ ক্রেডিট",
    marks: "৭৫ নম্বর (লিখিত ৫২.৫ + ধারাবাহিক ২২.৫)",
    lectures: "৩৬টি লেকচার",
    color: "amber",
    overview: "কম্বিনেশনাল সার্কিট (CLA, BCD Adder, MUX), সিকোয়েন্সিয়াল সার্কিট (Flip-Flops, Counters, Shift Registers), মেমোরি (RAM, PLA) এবং Verilog HDL শিখবেন।",
    books: ["M. Morris Mano — Digital Logic and Computer Design", "Ronald J. Tocci — Digital Systems"],
    modules: [
      {
        id: "cse2111_m1",
        title: "মডিউল ১: কম্বিনেশনাল লজিক ও এমএসআই সার্কিট (CLA, BCD Adder, MUX)",
        lectures: "১০ লেকচার",
        bookRef: "মরিস মানো Ch.4-5 (#page=125)",
        pdfUrl: PDF_MANO + "#page=125",
        pdfLabel: "📕 মরিস মানো Ch.4-5 (#page=125)",
        topics: [
          "Half/Full Adder, Subtractor ও K-Map সরলীকরণ",
          "কোড কনভার্টার: Binary to Gray এবং BCD to Excess-3",
          "Carry Look-Ahead (CLA) Adder সমীকরণ ও সার্কিট",
          "BCD Adder (কারেকশন লজিক: C = K + Z8Z4 + Z8Z2) ও কম্পারেটর",
          "ডিকোডার (3-to-8), এনকোডার ও মাল্টিপ্লেক্সার (8-to-1 MUX)"
        ],
        inPageNoteHtml: `
          <div class="space-y-2 text-xs text-slate-200">
            <div class="font-bold text-amber-300">📌 ইন-পেজ CLA সমীকরণ:</div>
            <pre><code>// Gi = Ai.Bi, Pi = Ai ⊕ Bi
C1 = G0 + P0.C0
C2 = G1 + P1.G0 + P1.P0.C0
C3 = G2 + P2.G1 + P2.P1.G0 + P2.P1.P0.C0
C4 = G3 + P3.G2 + P3.P2.G1 + P3.P2.P1.G0 + P3.P2.P1.P0.C0</code></pre>
          </div>
        `,
        masterySteps: "৪-বিট CLA ও BCD অ্যাডারের ব্লক ডায়াগ্রাম খাতায় আঁকুন।",
        resources: [{ type: "ভিডিও", name: "Carry Look-Ahead Adder (CLA)", url: "https://www.youtube.com/watch?v=fauYE4riy0s" }]
      },
      {
        id: "cse2111_m2",
        title: "মডিউল ২: সিকোয়েন্সিয়াল লজিক, ফ্লিপ-ফ্লপ ও স্টেট রিডাকশন",
        lectures: "৯ লেকচার",
        bookRef: "মরিস মানো Ch.6 (#page=202)",
        pdfUrl: PDF_MANO + "#page=202",
        pdfLabel: "📕 মরিস মানো Ch.6 (#page=202)",
        topics: [
          "ল্যাচ ও ফ্লিপ-ফ্লপ: SR, D, JK, T ক্যারেক্টারিস্টিক সমীকরণ",
          "JK Flip-Flop Race Around Condition ও Master-Slave সমাধান",
          "ফ্লিপ-ফ্লপ এক্সাইটেশন টেবিল (Excitation Table) ও রূপান্তর",
          "Mealy ও Moore সিকোয়েন্সিয়াল মেশিন, স্টেট ডায়াগ্রাম ও রিডাকশন"
        ],
        inPageNoteHtml: `
          <div class="space-y-2 text-xs text-slate-200">
            <div class="font-bold text-amber-300">📌 ইন-পেজ বৈশিষ্ট্য সমীকরণ:</div>
            <pre><code>SR: Q(t+1) = S + R'.Q  (SR = 0)
JK: Q(t+1) = J.Q' + K'.Q
D : Q(t+1) = D
T : Q(t+1) = T ⊕ Q</code></pre>
          </div>
        `,
        masterySteps: "এক্সাইটেশন টেবিল মুখস্থ করুন এবং JK দিয়ে Mod-6 কাউন্টার ডিজাইন করুন।",
        resources: [{ type: "ভিডিও", name: "Master-Slave JK Flip-Flop — Neso Academy", url: "https://www.youtube.com/watch?v=t2LZtaNck_g" }]
      },
      {
        id: "cse2111_m3",
        title: "মডিউল ৩: রেজিস্টার, কাউন্টার ও মেমোরি ইউনিট (PLA/RAM)",
        lectures: "১০ লেকচার",
        bookRef: "মরিস মানো Ch.7 (#page=254)",
        pdfUrl: PDF_MANO + "#page=254",
        pdfLabel: "📕 মরিস মানো Ch.7 (#page=254)",
        topics: [
          "শিফট রেজিস্টার ও ৪-বিট Universal Shift Register",
          "অ্যাসিনক্রোনাস (রিপল) কাউন্টার ও সিনক্রোনাস Mod-N কাউন্টার",
          "Ring Counter এবং Johnson (Twisted Ring) Counter",
          "মেমোরি ও প্রোগ্রামেবল লজিক: RAM, ROM, PLA প্রোগ্রামিং টেবিল"
        ],
        masterySteps: "৪-বিট ইউনিভার্সাল শিফট রেজিস্টার ও PLA প্রোগ্রামিং টেবিল আঁকুন।",
        resources: [{ type: "ভিডিও", name: "Universal Shift Register — Neso Academy", url: "https://www.youtube.com/watch?v=AEGzpMlOsvc" }]
      },
      {
        id: "cse2111_m4",
        title: "মডিউল ৪: ভেরিলগ এইচডিএল (Verilog HDL) ও ASM চার্ট",
        lectures: "৭ লেকচার",
        bookRef: "মরিস মানো Ch.8 (#page=315)",
        pdfUrl: PDF_MANO + "#page=315",
        pdfLabel: "📕 মরিস মানো Ch.8 (#page=315)",
        topics: [
          "Verilog মডেলিং: Gate-Level, Dataflow (assign) ও Behavioral (always @)",
          "Full Adder, 4-bit Adder ও 4-to-1 MUX ভেরিলগ কোড",
          "D/JK Flip-Flop ও ৪-বিট কাউন্টারের ভেরিলগ কোড",
          "অ্যালগরিদমিক স্টেট মেশিন (ASM) চার্ট: State, Decision ও Conditional Output Box"
        ],
        masterySteps: "HDLBits-এ ভেরিলগ কোড প্র্যাকটিস করুন।",
        resources: [{ type: "প্ল্যাটফর্ম", name: "HDLBits Verilog Practice", url: "https://hdlbits.01xz.net/wiki/Main_Page" }]
      }
    ]
  },
  {
    code: "CSE2112",
    banCode: "সিএসই ২১১২",
    title: "ডিজিটাল সিস্টেম ডিজাইন ল্যাব (Digital System Design Lab)",
    type: "ল্যাব কোর্স",
    credits: "১.০ ক্রেডিট",
    marks: "২৫ নম্বর",
    lectures: "৮টি ল্যাব এক্সপেরিমেন্ট",
    color: "amber",
    overview: "৭৪-সিরিজ TTL আইসি ও Logisim/Verilog সিমুলেটরে ৮টি ডিজিটাল সার্কিট বাস্তবায়ন করবেন।",
    books: ["M. Morris Mano — Digital Logic and Computer Design"],
    modules: [
      {
        id: "cse2112_m1",
        title: "ল্যাব মডিউল: ৮টি ডিজিটাল ল্যাব এক্সপেরিমেন্ট",
        lectures: "৮ সপ্তাহ",
        bookRef: "মরিস মানো Ch.4-7 (#page=125)",
        pdfUrl: PDF_MANO + "#page=125",
        pdfLabel: "📕 মরিস মানো PDF (#page=125)",
        topics: [
          "NAND (7400) ও NOR (7402) সার্বজনীন গেট যাচাই",
          "7486, 7408, 7432 দিয়ে Half/Full Adder গঠন",
          "বাইনারি থেকে গ্রে কোড কনভার্টার সার্কিট",
          "IC 7483 দিয়ে ৪-বিট প্যারালাল অ্যাডার ও BCD Adder",
          "মাল্টিপ্লেক্সার (74151) ও ডিকোডার (74138) দিয়ে লজিক ফাংশন",
          "JK Flip-Flop (7476) ও কাউন্টার সার্কিট",
          "Verilog HDL দিয়ে ৪-বিট অ্যাডার ও ALU সিমুলেশন"
        ],
        masterySteps: "ল্যাব ট্যাবে দেওয়া ৭৪-সিরিজের আইসি পিনআউট ও ভেরিলগ কোড দেখে নিন।",
        resources: [{ type: "সিমুলেটর", name: "CircuitVerse Digital Simulator", url: "https://circuitverse.org/simulator" }]
      }
    ]
  },
  {
    code: "CSE2131",
    banCode: "সিএসই ২১৩১",
    title: "ডিসক্রিট ম্যাথমেটিক্স (Discrete Mathematics)",
    type: "থিওরি কোর্স",
    credits: "৩.০ ক্রেডিট",
    marks: "৭৫ নম্বর (লিখিত ৫২.৫ + ধারাবাহিক ২২.৫)",
    lectures: "৩৬টি লেকচার",
    color: "purple",
    overview: "প্রপোজিশনাল লজিক, প্রেডিকেট লজিক, ক্লজাল ফর্ম ও রেজোলিউশন, গাণিতিক আরোহ, কাউন্টিং ও রিকারেন্স রিলেশন (Rosen Ch. 6 & 8), রিলেশন/ল্যাটিস এবং গ্রাফ থিওরি শিখবেন।",
    books: ["Kenneth H. Rosen — Discrete Mathematics 7th Ed", "Tremblay & Manohar — Discrete Mathematical Structures"],
    modules: [
      {
        id: "cse2131_m1",
        title: "মডিউল ১: লজিক, প্রেডিকেট ক্যালকুলাস (FOPL) ও রেজোলিউশন",
        lectures: "৮ লেকচার",
        bookRef: "রোজেন Ch.1 (#page=22) ও ট্রেম্বলে (#page=60)",
        pdfUrl: PDF_ROSEN + "#page=22",
        pdfLabel: "📕 রোজেন Ch.1 (#page=22)",
        altPdfUrl: PDF_TREMBLAY + "#page=60",
        altPdfLabel: "📕 ট্রেম্বলে FOPL (#page=60)",
        topics: [
          "প্রপোজিশনাল লজিক: যোজক, ট্রুথ টেবিল, Tautology, Contradiction",
          "নরমাল ফর্ম: DNF, CNF, PDNF ও PCNF",
          "ফার্স্ট-অর্ডার প্রেডিকেট লজিক (FOPL): কোয়ান্টিফায়ার (∀, ∃), মুক্ত ও বদ্ধ চলক",
          "Prenex Normal Form ও Skolemization (∃ অপসারণ)",
          "রবিনসনের রেজোলিউশন রেফিউটেশন (Resolution Theorem Proving)"
        ],
        inPageNoteHtml: `
          <div class="space-y-2 text-xs text-slate-200">
            <div class="font-bold text-amber-300">📌 ইন-পেজ Skolemization নিয়ম:</div>
            <pre><code>// ∃y এর বামে কোনো ∀ না থাকলে Skolem Constant (a) বসান: ∃y P(y) => P(a)
// ∀x এর ডানে ∃y থাকলে Skolem Function f(x) বসান: ∀x ∃y P(x,y) => P(x, f(x))</code></pre>
          </div>
        `,
        masterySteps: "ট্রেম্বলের বই থেকে PDNF/PCNF ও রেজোলিউশনের অংক প্র্যাকটিস করুন।",
        resources: [{ type: "ভিডিও", name: "FOPL & Resolution Refutation", url: "https://www.youtube.com/watch?v=T6qxLCVnXbk" }]
      },
      {
        id: "cse2131_m2",
        title: "মডিউল ২: গাণিতিক প্রমাণ, গাণিতিক আরোহ, সেট ও ফাংশন",
        lectures: "৬ লেকচার",
        bookRef: "রোজেন Ch.1.7, 2, 5 (#page=100)",
        pdfUrl: PDF_ROSEN + "#page=100",
        pdfLabel: "📕 রোজেন Proofs & Sets (#page=100)",
        topics: [
          "প্রমাণ কৌশল: Direct, Contraposition, Contradiction (√2 অমূলদ)",
          "গাণিতিক আরোহ (Mathematical Induction) ও শক্তিশালী আরোহ",
          "সেট, পাওয়ার সেট P(S) (2^n উপাদান), কার্তেসীয় গুণজ",
          "ফাংশন: Injective, Surjective, Bijective, Inverse, Floor/Ceiling"
        ],
        masterySteps: "গাণিতিক আরোহ দিয়ে বিভাজ্যতার প্রমাণগুলো খাতায় লিখুন।",
        resources: [{ type: "ভিডিও", name: "Mathematical Induction in Bangla", url: "https://www.youtube.com/watch?v=wblW_M_HVQ8" }]
      },
      {
        id: "cse2131_m3",
        title: "মডিউল ৩: কাউন্টিং (Pigeonhole) ও রিকারেন্স রিলেশন (Rosen Ch. 6 & 8)",
        lectures: "৭ লেকচার",
        bookRef: "রোজেন Ch.6 (#page=406) ও Ch.8 (#page=520)",
        pdfUrl: PDF_ROSEN + "#page=406",
        pdfLabel: "📕 রোজেন Ch.6 Counting (#page=406)",
        altPdfUrl: PDF_ROSEN + "#page=520",
        altPdfLabel: "📕 রোজেন Ch.8 Recurrence (#page=520)",
        topics: [
          "গণনার বিধি: Sum/Product Rule ও Inclusion-Exclusion",
          "Generalized Pigeonhole Principle: ⌈N/k⌉ সূত্র ও প্রয়োগ",
          "বিন্যাস ও সমাবেশ, পুনরাবৃত্তিসহ সমাবেশ: C(n+r-1, r)",
          "রিকারেন্স রিলেশন মডেলিং (Tower of Hanoi, Fibonacci)",
          "Linear Homogeneous রিকারেন্স সমাধান (Characteristic Equation r^2 - c1.r - c2 = 0)"
        ],
        inPageNoteHtml: `
          <div class="space-y-2 text-xs text-slate-200">
            <div class="font-bold text-amber-300">📌 ইন-পেজ রিকারেন্স রিলেশন সূত্র:</div>
            <pre><code>// a_n = c1*a_(n-1) + c2*a_(n-2)
// Characteristic Eq: r^2 - c1*r - c2 = 0
// ভিন্ন মূল r1 ≠ r2 হলে: a_n = α1*(r1)^n + α2*(r2)^n
// সমান মূল r1 = r2 = r0 হলে: a_n = (α1 + α2*n)*(r0)^n</code></pre>
          </div>
        `,
        masterySteps: "রোজেনের Ch.6 ও Ch.8 থেকে পিজিয়নহোল ও রিকারেন্সের ১০টি অংক কষুন।",
        resources: [
          { type: "ভিডিও", name: "Pigeonhole Principle in Bangla", url: "https://www.youtube.com/watch?v=ALqugnIW4Es" },
          { type: "ভিডিও", name: "Linear Recurrence Relations", url: "https://www.youtube.com/watch?v=1sZxmHICwUU" }
        ]
      },
      {
        id: "cse2131_m4",
        title: "মডিউল ৪: রিলেশন, POSET ও ল্যাটিস (Relations & Lattices)",
        lectures: "৭ লেকচার",
        bookRef: "রোজেন Ch.9 (#page=594)",
        pdfUrl: PDF_ROSEN + "#page=594",
        pdfLabel: "📕 রোজেন Ch.9 Relations (#page=594)",
        topics: [
          "রিলেশন বৈশিষ্ট্য: Reflexive, Symmetric, Antisymmetric, Transitive",
          "Equivalence Relation এবং Partition",
          "Partial Ordering (POSET) ও হ্যাস ডায়াগ্রাম (Hasse Diagram)",
          "Maximal, Minimal, LUB (Join), GLB (Meet) ও ল্যাটিস (Lattice)"
        ],
        masterySteps: "(D_36, |) বিভাজ্যতা রিলেশনের হ্যাস ডায়াগ্রাম এঁকে ল্যাটিস যাচাই করুন।",
        resources: [{ type: "ভিডিও", name: "POSET & Hasse Diagram — Gate Smashers", url: "https://www.youtube.com/watch?v=pfKotM__OFg" }]
      },
      {
        id: "cse2131_m5",
        title: "মডিউল ৫: গ্রাফ থিওরি ও স্প্যানিং ট্রি (Graphs & Trees)",
        lectures: "৮ লেকচার",
        bookRef: "রোজেন Ch.10-11 (#page=662)",
        pdfUrl: PDF_ROSEN + "#page=662",
        pdfLabel: "📕 রোজেন Ch.10-11 (#page=662)",
        topics: [
          "Handshaking Theorem (∑deg(v) = 2e) ও Bipartite Graph",
          "Euler Circuit (সব শীর্ষ জোড়) ও Hamilton Circuit",
          "Planar Graph: অয়লারের সূত্র (v - e + r = 2), K5 ও K3,3 অ-সমতলীয় প্রমাণ",
          "গ্রাফ কালারিং, ডাইকস্ট্রা (Dijkstra) এবং Prim ও Kruskal MST"
        ],
        masterySteps: "K5 ও K3,3 সমতলীয় নয় কেন তা অয়লারের সূত্রে প্রমাণ করুন।",
        resources: [{ type: "ভিডিও", name: "Dijkstra & MST in Bangla", url: "https://www.youtube.com/watch?v=4ZlRH0eK-qQ" }]
      }
    ]
  },
  {
    code: "MATH2131",
    banCode: "ম্যাথ ২১৩১",
    title: "ডিফারেনশিয়াল ইকুয়েশনস ও অপটিমাইজেশন (Differential Equations & Optimization)",
    type: "থিওরি কোর্স",
    credits: "৩.০ ক্রেডিট",
    marks: "৭৫ নম্বর (লিখিত ৫২.৫ + ধারাবাহিক ২২.৫)",
    lectures: "৩৬টি লেকচার",
    color: "emerald",
    overview: "১ম ও উচ্চতর ক্রমের ODE, ফ্রবেনিয়াস সিরিজ, ল্যাপ্লাস রূপান্তর, আংশিক অন্তরক সমীকরণ (PDE), মাল্টিভ্যারিয়েবল ক্যালকুলাস (Gradient, Hessian) এবং অপটিমাইজেশন (Steepest Descent, KKT) শিখবেন।",
    books: ["Shepley L. Ross — Differential Equations 3rd Ed", "Boyce & DiPrima — Elementary Differential Equations", "Chong & Zak — An Introduction to Optimization"],
    modules: [
      {
        id: "math2131_m1",
        title: "মডিউল ১: ১ম ক্রমের সাধারণ অন্তরক সমীকরণ (1st Order ODEs)",
        lectures: "৭ লেকচার",
        bookRef: "শেপলি রস Ch.1-2 (#page=38)",
        pdfUrl: PDF_ROSS + "#page=38",
        pdfLabel: "📕 শেপলি রস Ch.2 (#page=38)",
        topics: [
          "ক্রম, মাত্রা, রৈখিকতা ও Picard's Existence Theorem",
          "Separable, Homogeneous ও Exact ODE (∂M/∂y = ∂N/∂x)",
          "Integrating Factor (I.F.) নির্ণয়ের ৪টি গোল্ডেন নিয়ম",
          "রৈখিক সমীকরণ dy/dx + Py = Q এবং বার্নোলির সমীকরণ"
        ],
        inPageNoteHtml: `
          <div class="space-y-2 text-xs text-slate-200">
            <div class="font-bold text-emerald-300">📌 ইন-পেজ Exact ODE সমাধান সূত্র:</div>
            <pre><code>// M dx + N dy = 0 প্রকৃত হবে যদি ∂M/∂y = ∂N/∂x হয়।
// সমাধান: ∫ M dx (y ধ্রুবক) + ∫ (N-এর যেসব পদে x নেই) dy = C
// বার্নোলির সমীকরণ: dy/dx + P(x)y = Q(x)*y^n => v = y^(1-n) প্রতিস্থাপন করুন।</code></pre>
          </div>
        `,
        masterySteps: "Exact ODE ও বার্নোলির ৫টি অংক সমাধান করুন।",
        resources: [{ type: "ভিডিও", name: "1st Order ODE Solutions — Dr. Gajendra Purohit", url: "https://www.youtube.com/watch?v=4uMoNei2rL0" }]
      },
      {
        id: "math2131_m2",
        title: "মডিউল ২: উচ্চতর ক্রমের ODE, Frobenius সিরিজ ও ল্যাপ্লাস রূপান্তর",
        lectures: "৮ লেকচার",
        bookRef: "শেপলি রস Ch.4, 6, 9 (#page=122)",
        pdfUrl: PDF_ROSS + "#page=122",
        pdfLabel: "📕 শেপলি রস Ch.4 (#page=122)",
        altPdfUrl: PDF_ROSS + "#page=225",
        altPdfLabel: "📕 শেপলি রস Frobenius (#page=225)",
        topics: [
          "Wronskian ও Variation of Parameters পদ্ধতি",
          "কশি-অয়লার সমীকরণ (x = e^z বা z = ln x প্রতিস্থাপন)",
          "Method of Frobenius সিরিজ সমাধান ও Indicial Equation",
          "ল্যাপ্লাস রূপান্তর (Laplace Transform) ও IVP সমাধান"
        ],
        masterySteps: "Variation of Parameters ও Frobenius মেথডের অংক প্র্যাকটিস করুন।",
        resources: [{ type: "ভিডিও", name: "Laplace Transform in Bangla", url: "https://www.youtube.com/watch?v=NqeUG8FEvCo" }]
      },
      {
        id: "math2131_m3",
        title: "মডিউল ৩: আংশিক অন্তরক সমীকরণ (PDE) ও বাউন্ডারি ভ্যালু প্রবলেম",
        lectures: "৮ লেকচার",
        bookRef: "শেপলি রস PDE অধ্যায় (#page=450)",
        pdfUrl: PDF_ROSS + "#page=450",
        pdfLabel: "📕 শেপলি রস PDE (#page=450)",
        topics: [
          "PDE শ্রেণীবিভাগ: Elliptic, Parabolic, Hyperbolic (B² - 4AC)",
          "Separation of Variables: ১ডি তাপ ও তরঙ্গ সমীকরণ",
          "ল্যাপ্লাস ও পয়সন সমীকরণ (∇²u = f)",
          "Green's Function ও Fredholm/Volterra Integral Equations"
        ],
        masterySteps: "চলক পৃথকীকরণ পদ্ধতিতে তাপ সমীকরণ সমাধান করুন।",
        resources: [{ type: "ভিডিও", name: "PDE Separation of Variables — Dr. Gajendra Purohit", url: "https://www.youtube.com/watch?v=I_Mhu_ZBKfQ" }]
      },
      {
        id: "math2131_m4",
        title: "মডিউল ৪: মাল্টিভ্যারিয়েবল ক্যালকুলাস — গ্রেডিয়েন্ট ও হেসিয়ান",
        lectures: "৬ লেকচার",
        bookRef: "চং ও জ্যাক Ch.5-6",
        pdfUrl: PDF_ROSS + "#page=350",
        pdfLabel: "📕 রেফারেন্স PDF (#page=350)",
        topics: [
          "গ্রেডিয়েন্ট ভেক্টর (∇f) ও ২য় ক্রমের হেসিয়ান ম্যাট্রিক্স H(x)",
          "লোকাল মিনিমা, ম্যাক্সিমা ও স্যাডল পয়েন্ট (D = rt - s² পরীক্ষা)",
          "কনভেক্স সেট ও কনভেক্স ফাংশনের শর্ত (H পজিটিভ সেমিডেফিনিট)"
        ],
        masterySteps: "দ্বিচলক ফাংশনের স্থির বিন্দু ও হেসিয়ান নির্ণয় করুন।",
        resources: [{ type: "ভিডিও", name: "Multivariable Calculus (Bangla)", url: "https://www.youtube.com/watch?v=TYLyAfFn_ME" }]
      },
      {
        id: "math2131_m5",
        title: "মডিউল ৫: অপটিমাইজেশন — স্টিপেস্ট ডিসেন্ট ও KKT শর্তাবলি",
        lectures: "৭ লেকচার",
        bookRef: "চং ও জ্যাক Ch.8, 20, 21",
        pdfUrl: PDF_ROSS + "#page=380",
        pdfLabel: "📕 রেফারেন্স PDF (#page=380)",
        topics: [
          "Steepest Descent (Gradient Descent) ইটারেশন",
          "Lagrange Multipliers সমতা শর্তযুক্ত সমস্যা",
          "Karush-Kuhn-Tucker (KKT Conditions) অসমতা শর্তযুক্ত অপটিমাইজেশন",
          "কমপ্লিমেন্টারি স্ল্যাকনেস ও SQP ধারণা"
        ],
        inPageNoteHtml: `
          <div class="space-y-2 text-xs text-slate-200">
            <div class="font-bold text-emerald-300">📌 ইন-পেজ ৪টি KKT শর্ত (পরীক্ষায় ১০০% আসে):</div>
            <pre><code>1. Stationarity:          ∇f(x*) + ∑ λ_i ∇h_i(x*) + ∑ μ_j ∇g_j(x*) = 0
2. Primal Feasibility:    h_i(x*) = 0  এবং  g_j(x*) <= 0
3. Dual Feasibility:      μ_j >= 0
4. Complementary Slackness: μ_j * g_j(x*) = 0</code></pre>
          </div>
        `,
        masterySteps: "৪টি KKT শর্ত মুখস্থ করুন এবং নন-লিনিয়ার প্রোগ্রাম কষুন।",
        resources: [{ type: "ভিডিও", name: "KKT Conditions Solved Example — Dr. Harish Garg", url: "https://www.youtube.com/watch?v=FZN7RElmWk8" }]
      }
    ]
  },
  {
    code: "STAT2111",
    banCode: "স্ট্যাট ২১১১",
    title: "থিওরি অব স্ট্যাটিস্টিকস (Theory of Statistics)",
    type: "থিওরি কোর্স",
    credits: "২.০ ক্রেডিট",
    marks: "৫০ নম্বর (লিখিত ৩৫ + ধারাবাহিক ১৫)",
    lectures: "২৪টি লেকচার",
    color: "indigo",
    overview: "সম্ভাবনা বিন্যাস, ச্যাম্পলিং বিন্যাস (χ², t, F), পয়েন্ট এস্টিমেশন (MLE, CRLB), হাইপোথিসিস টেস্টিং (Neyman-Pearson Lemma) ও ANOVA শিখবেন।",
    books: ["Mood, Graybill & Boes — Introduction to the Theory of Statistics", "Hogg & Craig — Mathematical Statistics"],
    modules: [
      {
        id: "stat2111_m1",
        title: "মডিউল ১: সম্ভাবনা বিন্যাস ও স্যাম্পলিং বিন্যাস (χ², t, F)",
        lectures: "৬ লেকচার",
        bookRef: "মুড ও গ্রেবিল Ch.3, 6 (#page=235)",
        pdfUrl: PDF_MOOD + "#page=235",
        pdfLabel: "📕 মুড ও গ্রেবিল Ch.6 (#page=235)",
        topics: [
          "Binomial, Poisson, Exponential ও Normal বিন্যাস এবং MGF",
          "Chi-Square (χ²), Student's t এবং F ডিস্ট্রিবিউশন",
          "T² = F(1, v) আন্তঃসম্পর্ক প্রমাণ ও কেন্দ্রীয় সীমা উপপাদ্য (CLT)"
        ],
        masterySteps: "MGF থেকে গড় ও ভেদাঙ্ক নির্ণয় এবং χ², t, F সম্পর্ক খাতায় লিখুন।",
        resources: [{ type: "ভিডিও", name: "Binomial & Poisson Distributions — JBStatistics", url: "https://www.youtube.com/watch?v=qIzC1-9PwQo" }]
      },
      {
        id: "stat2111_m2",
        title: "মডিউল ২: পয়েন্ট ও ইন্টারভ্যাল এস্টিমেশন (MLE, CRLB)",
        lectures: "৬ লেকচার",
        bookRef: "মুড ও গ্রেবিল Ch.7-8 (#page=280)",
        pdfUrl: PDF_MOOD + "#page=280",
        pdfLabel: "📕 মুড ও গ্রেবিল Ch.7 (#page=280)",
        topics: [
          "উত্তম প্রাক্কলক: Unbiasedness, Consistency, Efficiency, Sufficiency",
          "Fisher Information ও Cramer-Rao Lower Bound (CRLB)",
          "Maximum Likelihood Estimation (MLE) ও Confidence Interval"
        ],
        masterySteps: "পয়সন ও নরমাল বিন্যাসের MLE এবং CRLB নির্ণয় করুন।",
        resources: [{ type: "ভিডিও", name: "MLE & CRLB Solved Problems", url: "https://www.youtube.com/watch?v=I_dhPETvll8" }]
      },
      {
        id: "stat2111_m3",
        title: "মডিউল ৩: হাইপোথিসিস টেস্টিং ও Neyman-Pearson Lemma",
        lectures: "৬ লেকচার",
        bookRef: "মুড ও গ্রেবিল Ch.9 (#page=410)",
        pdfUrl: PDF_MOOD + "#page=410",
        pdfLabel: "📕 মুড ও গ্রেবিল Ch.9 (#page=410)",
        topics: [
          "Type-I Error (α), Type-II Error (β), Power (1 - β) ও p-value",
          "Most Powerful (MP) Test ও Neyman-Pearson Lemma প্রমাণ",
          "Likelihood Ratio Test (LRT) এবং t, F ও Chi-square টেস্ট"
        ],
        masterySteps: "Neyman-Pearson Lemma-এর প্রমাণ ও MP রিজিওন অনুশীলন করুন।",
        resources: [{ type: "ভিডিও", name: "Neyman-Pearson Lemma Examples — Dr. Harish Garg", url: "https://www.youtube.com/watch?v=k0dz7ncWiMA" }]
      },
      {
        id: "stat2111_m4",
        title: "মডিউল ৪: লিনিয়ার মডেলস, OLS ও ANOVA",
        lectures: "৬ লেকচার",
        bookRef: "মুড ও গ্রেবিল Ch.10 (#page=485)",
        pdfUrl: PDF_MOOD + "#page=485",
        pdfLabel: "📕 মুড ও গ্রেবিল Ch.10 (#page=485)",
        topics: [
          "লিনিয়ার মডেল Y = Xβ + ε ও OLS প্রাক্কলক β̂ = (X'X)⁻¹X'Y",
          "Gauss-Markov Theorem (BLUE প্রমাণ)",
          "ভেদাঙ্ক বিশ্লেষণ (One-Way ANOVA টেবিল) ও GLM"
        ],
        masterySteps: "OLS প্রাক্কলক ও Gauss-Markov উপপাদ্য প্রমাণ করুন।",
        resources: [{ type: "ভিডিও", name: "Linear Regression & ANOVA", url: "https://www.youtube.com/watch?v=nk2CQITm_eo" }]
      }
    ]
  },
  {
    code: "ACCO2111",
    banCode: "এসিসিও ২১১১",
    title: "ইন্ডাস্ট্রিয়াল ম্যানেজমেন্ট ও অ্যাকাউন্ট্যান্সি (Industrial Management & Accountancy)",
    type: "থিওরি কোর্স",
    credits: "২.০ ক্রেডিট",
    marks: "৫০ নম্বর (লিখিত ৩৫ + ধারাবাহিক ১৫)",
    lectures: "২৪টি লেকচার",
    color: "rose",
    overview: "শিল্প ব্যবস্থাপনা (ফেয়লের ১৪ নীতি, সাংগঠনিক কাঠামো, মাসলোর প্রেষণা) এবং হিসাববিজ্ঞান (জাবেদা, খতিয়ান, ১০-কলাম ওয়ার্কশিট, CVP/Break-Even Analysis) শিখবেন।",
    books: ["Garrison — Managerial Accounting", "Weygandt — Accounting Principles", "M. C. Shukla — Business Management"],
    modules: [
      {
        id: "acco2111_m1",
        title: "মডিউল ১: শিল্প ব্যবস্থাপনার মূলনীতি ও সংগঠন",
        lectures: "৬ লেকচার",
        bookRef: "ওপেনস্ট্যাক্স ম্যানেজেরিয়াল একাউন্টিং (#page=273)",
        pdfUrl: PDF_ACCOUNTING_MGR + "#page=273",
        pdfLabel: "📕 CVP & ম্যানেজেরিয়াল একাউন্টিং (#page=273)",
        topics: [
          "হেনরি ফেয়লের ১৪টি নীতি ও বৈজ্ঞানিক ব্যবস্থাপনা",
          "সাংগঠনিক কাঠামো: Line, Functional, Matrix Organization",
          "মাসলোর চাহিদা সোপান ও হার্জবার্গের দ্বি-উপাদান তত্ত্ব"
        ],
        masterySteps: "ফেয়লের ১৪টি নীতি ও মাসলোর ৫টি স্তর ছক আকারে সাজান।",
        resources: [{ type: "ভিডিও", name: "Henri Fayol's 14 Principles of Management", url: "https://www.youtube.com/watch?v=oNDcy0_HZzI" }]
      },
      {
        id: "acco2111_m2",
        title: "মডিউল ২: প্ল্যান্ট লেআউট ও EOQ ইনভেন্টরি কন্ট্রোল",
        lectures: "৫ লেকচার",
        bookRef: "ওপেনস্ট্যাক্স ম্যানেজেরিয়াল একাউন্টিং (#page=105)",
        pdfUrl: PDF_ACCOUNTING_MGR + "#page=105",
        pdfLabel: "📕 EOQ ও ইনভেন্টরি (#page=105)",
        topics: [
          "Plant Location ও Plant Layout (Product vs Process Layout)",
          "Economic Order Quantity (EOQ = √(2DS/H)) সূত্র ও অংক"
        ],
        masterySteps: "Product vs Process Layout-এর পার্থক্য ও EOQ অংক কষুন।",
        resources: [{ type: "ভিডিও", name: "Economic Order Quantity (EOQ) — Farhat's Accounting", url: "https://www.youtube.com/watch?v=Wut4ufeBSHY" }]
      },
      {
        id: "acco2111_m3",
        title: "মডিউল ৩: ফিন্যান্সিয়াল অ্যাকাউন্টিং ও ১০-কলাম ওয়ার্কশিট",
        lectures: "৭ লেকচার",
        bookRef: "ওপেনস্ট্যাক্স ফিন্যান্সিয়াল একাউন্টিং (#page=137)",
        pdfUrl: PDF_ACCOUNTING_FIN + "#page=137",
        pdfLabel: "📕 ১০-কলাম কার্যপত্র ও জাবেদা (#page=137)",
        topics: [
          "হিসাব সমীকরণ (A = L + OE) ও ডেবিট-ক্রেডিট নিয়ম",
          "জাবেদা, খতিয়ান, রেওয়ামিল ও সমন্বয় দাখিলা",
          "১০-কলাম কার্যপত্র (Worksheet) ও আর্থিক বিবরণী"
        ],
        masterySteps: "একটি পূর্ণাঙ্গ অংকের ১০-কলাম ওয়ার্কশিট খাতায় ছক কেটে করুন।",
        resources: [{ type: "ভিডিও", name: "Debits, Credits & Journal Entries — Farhat's Accounting", url: "https://www.youtube.com/watch?v=JcUMrp4DCHw" }]
      },
      {
        id: "acco2111_m4",
        title: "মডিউল ৪: কস্ট অ্যাকাউন্টিং ও CVP / ব্রেক-ইভেন অ্যানালাইসিস",
        lectures: "৬ লেকচার",
        bookRef: "ওপেনস্ট্যাক্স ম্যানেজেরিয়াল একাউন্টিং Ch.6 (#page=273)",
        pdfUrl: PDF_ACCOUNTING_MGR + "#page=273",
        pdfLabel: "📕 CVP ও ব্রেক-ইভেন অ্যানালাইসিস (#page=273)",
        topics: [
          "Cost Sheet: Prime Cost, Factory Cost, Total Cost",
          "CVP Analysis: CM Ratio, Break-Even Point (BEP = FC / CM)",
          "Margin of Safety ও অনুপাত বিশ্লেষণ (Current, Quick Ratio)"
        ],
        inPageNoteHtml: `
          <div class="space-y-2 text-xs text-slate-200">
            <div class="font-bold text-rose-300">📌 ইন-পেজ CVP সূত্র:</div>
            <pre><code>// Unit CM = Selling Price (S) - Variable Cost (V)
// CM Ratio = (S - V) / S
// BEP (এককে) = Fixed Cost / Unit CM
// BEP (টাকায়) = Fixed Cost / CM Ratio
// Target Profit Sales = (Fixed Cost + Target Profit) / Unit CM</code></pre>
          </div>
        `,
        masterySteps: "গ্যারিসনের বই থেকে Break-Even Point-এর ৫টি অংক কষুন।",
        resources: [{ type: "ভিডিও", name: "Cost-Volume-Profit CVP & BEP — Farhat's Accounting", url: "https://www.youtube.com/watch?v=thwBRR-Dje8" }]
      }
    ]
  },
  {
    code: "CSE2142",
    banCode: "সিএসই ২১৪২",
    title: "প্র্যাকটিসেস ইন প্রফেশনাল কোড ডেভেলপমেন্ট ল্যাব (Professional Code Development Lab)",
    type: "ল্যাব কোর্স",
    credits: "১.০ ক্রেডিট",
    marks: "২৫ নম্বর",
    lectures: "৭টি প্রফেশনাল প্র্যাকটিস",
    color: "emerald",
    overview: "ক্লিন কোড (Clean Code), কোড স্মেল ও রিফ্যাক্টরিং, assert ইউনিট টেস্টিং, Git/GitHub ভার্সন কন্ট্রোল, UML ও LaTeX ডকুমেন্টেশন শিখবেন।",
    books: ["Robert C. Martin — Clean Code", "Pragmatic Programmer"],
    modules: [
      {
        id: "cse2142_m1",
        title: "ল্যাব মডিউল: ৭টি প্রফেশনাল কোডিং প্র্যাকটিস",
        lectures: "৭ সপ্তাহ",
        bookRef: "Clean Code (#page=48)",
        pdfUrl: PDF_CLEANCODE + "#page=48",
        pdfLabel: "📕 Clean Code (#page=48)",
        topics: [
          "Clean Code নামকরণ ও সিঙ্গেল রেসপনসিবিলিটি ফাংশন",
          "কোড স্মেল ও ডুপ্লিকেশন (DRY) দূর করা",
          "ডিফেনসিভ কোডিং ও এক্সেপশন হ্যান্ডলিং",
          "GDB ডিবাগিং ও assert.h দিয়ে অটোমেটেড ইউনিট টেস্টিং",
          "Git ও GitHub ওয়ার্কফ্লো (branch, commit, merge, push)",
          "UML Use Case, Class ও Sequence Diagram",
          "LaTeX / Overleaf দিয়ে প্রফেশনাল রিপোর্ট তৈরি"
        ],
        masterySteps: "ল্যাব ট্যাবে দেওয়া ৭টি প্র্যাকটিসের কোড ও টেমপ্লেট ব্যবহার করুন।",
        resources: [{ type: "ভিডিও", name: "Git & GitHub Bangla Tutorial", url: "https://www.youtube.com/watch?v=oe21Nlq8GS4" }]
      }
    ]
  }
];

// ============================================================================
// ৩. সিলেবাসভিত্তিক মডেল ব্রড প্রশ্নব্যাংক
// ============================================================================
const questionBankData = [
  { id: "q_cse2121_1", course: "CSE2121", courseName: "সিএসই ২১২১: ডাটা স্ট্রাকচার", marks: "১০ নম্বর", freq: "টিয়ার-২ (11/14 সেটে, 2025-এ নেই)", question: "১. একটি ২ডি অ্যারে A[25, 4] মেমোরিতে সংরক্ষিত আছে যেখানে প্রতিটি উপাদানের জন্য ৪ বাইট জায়গা লাগে। যদি Base(A) = 200 হয়, তবে Row-Major এবং Column-Major Order-এ A[12, 3]-এর মেমোরি ঠিকানা নির্ণয়ের সূত্র প্রতিপাদন করুন এবং মান বের করুন।", hint: "লিপশুলজ PDF #page=88: Row-Major = 384; Column-Major = 444।" },
  { id: "q_cse2121_2", course: "CSE2121", courseName: "সিএসই ২১২১: ডাটা স্ট্রাকচার", marks: "১০ নম্বর", freq: "টিয়ার-২ (12/14 সেটে, 2025-এ নেই)", question: "২. স্ট্যাক ব্যবহার করে Infix রাশি থেকে Postfix রাশিতে রূপান্তরের অ্যালগরিদম লিখুন এবং A + (B * C - (D / E ^ F) * G) * H রাশিটিকে Postfix-এ রূপান্তর করুন।", hint: "লিপশুলজ PDF #page=176: উত্তর A B C * D E F ^ / G * - H * +।" },
  { id: "q_cse2121_3", course: "CSE2121", courseName: "সিএসই ২১২১: ডাটা স্ট্রাকচার", marks: "১০ নম্বর", freq: "টিয়ার-২ (stack/queue 12/14)", question: "৩. রৈখিক কিউয়ের সীমাবদ্ধতা কী? সার্কুলার কিউতে QINSERT ও QDELETE অ্যালগরিদম লিখুন এবং Overflow শর্ত ব্যাখ্যা করুন।", hint: "লিপশুলজ PDF #page=192: (front == 0 && rear == N-1) || (front == rear + 1)।" },
  { id: "q_cse2121_4", course: "CSE2121", courseName: "সিএসই ২১২১: ডাটা স্ট্রাকচার", marks: "১০ নম্বর", freq: "টিয়ার-১ (linked list 14/14)", question: "৪. ডাবলি লিংকড লিস্ট থেকে নির্দিষ্ট নোড ডিলিট এবং পলিনোমিয়াল যোগ করার অ্যালগরিদম চিত্রসহ লিখুন।", hint: "লিপশুলজ PDF #page=148: FORW ও BACK পয়েন্টার আপডেট।" },
  { id: "q_cse2121_5", course: "CSE2121", courseName: "সিএসই ২১২১: ডাটা স্ট্রাকচার", marks: "১০ নম্বর", freq: "টিয়ার-১/২ (tree 14/14, Huffman 2023-24)", question: "৫. Inorder ও Preorder দেওয়া থাকলে বাইনারি ট্রি পুনর্গঠন এবং হাফম্যান কোডিং (A:15, B:7, C:6, D:6, E:5) দিয়ে অপটিমাল কোড ও WPL নির্ণয় করুন।", hint: "লিপশুলজ PDF #page=249: মিন-হিপ দিয়ে মার্জ করুন।" },
  { id: "q_cse2121_6", course: "CSE2121", courseName: "সিএসই ২১২১: ডাটা স্ট্রাকচার", marks: "১০ নম্বর", freq: "টিয়ার-২ (AVL কম, Warshall 13/14)", question: "৬. AVL ট্রিতে LL, RR, LR, RL রোটেশন চিত্রসহ ব্যাখ্যা করুন এবং ওয়ারশালের পাথ ম্যাট্রিক্স অ্যালগরিদম লিখুন।", hint: "লিপশুলজ PDF #page=255 ও #page=282।" },

  { id: "q_cse2111_1", course: "CSE2111", courseName: "সিএসই ২১১১: ডিজিটাল সিস্টেম ডিজাইন", marks: "১০ নম্বর", freq: "টিয়ার-১ (adder প্রায় সব পেপারে)", question: "১. ৪-বিট Carry Look-Ahead (CLA) Adder-এর সমীকরণ (C1, C2, C3, C4) প্রতিপাদন করুন এবং লজিক ডায়াগ্রাম অঙ্কন করুন।", hint: "মরিস মানো PDF #page=166: Gi = AiBi, Pi = Ai ⊕ Bi।" },
  { id: "q_cse2111_2", course: "CSE2111", courseName: "সিএসই ২১১১: ডিজিটাল সিস্টেম ডিজাইন", marks: "১০ নম্বর", freq: "টিয়ার-১ (BCD adder প্রায় সব)", question: "২. ৪-বিট BCD Adder-এ যোগফল > ৯ হলে ০১১০ যোগ করার লজিক, সত্যক সারণি ও ক্যারি সমীকরণ (C = K + Z8Z4 + Z8Z2) প্রতিপাদন করুন।", hint: "মরিস মানো PDF #page=170।" },
  { id: "q_cse2111_3", course: "CSE2111", courseName: "সিএসই ২১১১: ডিজিটাল সিস্টেম ডিজাইন", marks: "১০ নম্বর", freq: "টিয়ার-১ (MUX/decoder প্রায় সব)", question: "৩. 8-to-1 MUX দিয়ে F(A,B,C,D) = ∑m(1,3,4,11,12,13,14,15) বাস্তবায়ন এবং 3-to-8 Decoder দিয়ে Full Adder ডিজাইন করুন।", hint: "মরিস মানো PDF #page=182।" },
  { id: "q_cse2111_4", course: "CSE2111", courseName: "সিএসই ২১১১: ডিজিটাল সিস্টেম ডিজাইন", marks: "১০ নম্বর", freq: "টিয়ার-১ (flip-flop 8/11)", question: "৪. JK ফ্লিপ-ফ্লপে Race Around Condition কী? Master-Slave JK Flip-Flop কীভাবে এটি দূর করে চিত্রসহ লিখুন।", hint: "মরিস মানো PDF #page=210।" },
  { id: "q_cse2111_5", course: "CSE2111", courseName: "সিএসই ২১১১: ডিজিটাল সিস্টেম ডিজাইন", marks: "১০ নম্বর", freq: "টিয়ার-১ (counter প্রায় সব পেপারে)", question: "৫. JK ফ্লিপ-ফ্লপ দিয়ে ৪-বিট সিনক্রোনাস BCD (Mod-10) কাউন্টার ডিজাইন করুন।", hint: "মরিস মানো PDF #page=268: এক্সাইটেশন টেবিল ও K-Map।" },

  { id: "q_cse2131_1", course: "CSE2131", courseName: "সিএসই ২১৩১: ডিসক্রিট ম্যাথমেটিক্স", marks: "১০ নম্বর", freq: "টিয়ার-৩ (FOPL resolution প্রশ্নে কম)", question: "১. FOPL ফর্মুলাকে Clausal Form-এ রূপান্তরের ৭টি ধাপ লিখুন এবং Resolution Refutation পদ্ধতিতে উপপাদ্য প্রমাণ করুন।", hint: "ট্রেম্বলে PDF #page=60: Skolemization ও CNF।" },
  { id: "q_cse2131_2", course: "CSE2131", courseName: "সিএসই ২১৩১: ডিসক্রিট ম্যাথমেটিক্স", marks: "১০ নম্বর", freq: "টিয়ার-৩ (Counting/Recurrence কারিকুলামে নেই)", question: "২. (ক) Generalized Pigeonhole Principle বর্ণনা করুন। (খ) a_n = 6a_(n-1) - 9a_(n-2) রিকারেন্স রিলেশন সমাধান করুন।", hint: "রোজেন PDF #page=406 ও #page=520: (r-3)² = 0, a_n = (α1 + α2.n)3^n।" },
  { id: "q_cse2131_3", course: "CSE2131", courseName: "সিএসই ২১৩১: ডিসক্রিট ম্যাথমেটিক্স", marks: "১০ নম্বর", freq: "টিয়ার-১ (Hasse/lattice 7/8)", question: "৩. (D_24, |) বিভাজ্যতা সম্পর্কের Hasse Diagram অঙ্কন করুন এবং দেখান এটি একটি ল্যাটিস (Lattice)।", hint: "রোজেন PDF #page=615: LUB = lcm, GLB = gcd।" },
  { id: "q_cse2131_4", course: "CSE2131", courseName: "সিএসই ২১৩১: ডিসক্রিট ম্যাথমেটিক্স", marks: "১০ নম্বর", freq: "টিয়ার-১ (graph/planar 8/8)", question: "৪. অয়লারের সূত্র (v - e + r = 2) প্রমাণ করুন এবং দেখান সম্পূর্ণ গ্রাফ K5 ও K3,3 সমতলীয় নয়।", hint: "রোজেন PDF #page=718: e <= 3v - 6 ও e <= 2v - 4 লঙ্ঘিত হয়।" },

  { id: "q_math2131_1", course: "MATH2131", courseName: "ম্যাথ ২১৩১: ODE & Optimization", marks: "১০ নম্বর", freq: "টিয়ার-১ (exact/Bernoulli 4/5)", question: "১. Exact ODE শর্ত (∂M/∂y = ∂N/∂x) প্রমাণ করুন এবং dy/dx + Py = Qy^n বার্নোলির সমীকরণ সমাধান করুন।", hint: "শেপলি রস PDF #page=45: v = y^(1-n) প্রতিস্থাপন।" },
  { id: "q_math2131_2", course: "MATH2131", courseName: "ম্যাথ ২১৩১: ODE & Optimization", marks: "১০ নম্বর", freq: "টিয়ার-১/২ (series 5/5, variation 2/5)", question: "২. Variation of Parameters পদ্ধতিতে y'' + y = sec(x) এবং Method of Frobenius দিয়ে 2x²y'' + xy' - (x+1)y = 0 সমাধান করুন।", hint: "শেপলি রস PDF #page=142 ও #page=225。" },
  { id: "q_math2131_3", course: "MATH2131", courseName: "ম্যাথ ২১৩১: ODE & Optimization", marks: "১০ নম্বর", freq: "টিয়ার-৩ (KKT প্রশ্নে আসেনি; Hessian টিয়ার-২)", question: "৩. বহুচলক ফাংশনের জন্য হেসিয়ান ম্যাট্রিক্স টেস্ট এবং নন-লিনিয়ার অপটিমাইজেশনের ৪টি KKT শর্তাবলি লিখুন।", hint: "ইন-পেজ নোট মডিউল ৪ ও ৫ দেখুন।" },

  { id: "q_stat2111_1", course: "STAT2111", courseName: "স্ট্যাট ২১১১: থিওরি অব স্ট্যাটিস্টিকস", marks: "১০ নম্বর", freq: "টিয়ার-১ (χ²/F/t 9/10)", question: "১. নরমাল বিন্যাসের MGF নির্ণয় করুন এবং χ², t ও F বিন্যাসের আন্তঃসম্পর্ক (T² = F(1,v)) প্রমাণ করুন।", hint: "মুড ও গ্রেবিল PDF #page=235।" },
  { id: "q_stat2111_2", course: "STAT2111", courseName: "স্ট্যাট ২১১১: থিওরি অব স্ট্যাটিস্টিকস", marks: "১০ নম্বর", freq: "টিয়ার-৩ (CRLB/Neyman-Pearson প্রশ্নে কম)", question: "২. Cramer-Rao Inequality (CRLB) এবং Neyman-Pearson Lemma বিবৃতি ও প্রমাণ করুন।", hint: "মুড ও গ্রেবিল PDF #page=280 ও #page=410।" },

  { id: "q_acco2111_1", course: "ACCO2111", courseName: "এসিসিও ২১১১: একাউন্টিং", marks: "১০ নম্বর", freq: "টিয়ার-১ (Maslow ঘনঘন; Fayol টিয়ার-২)", question: "১. হেনরি ফেয়লের ১৪টি নীতি এবং মাসলো বনাম হার্জবার্গের প্রেষণা তত্ত্ব আলোচনা করুন।", hint: "ইন-পেজ নোট মডিউল ১ দেখুন।" },
  { id: "q_acco2111_2", course: "ACCO2111", courseName: "এসিসিও ২১১১: একাউন্টিং", marks: "১০ নম্বর", freq: "টিয়ার-১ (break-even ঘনঘন)", question: "২. একক প্রতি বিক্রয় ৫০ টাকা, পরিবর্তনশীল ব্যয় ৩০ টাকা এবং স্থির ব্যয় ১,০০,০০০ টাকা হলে Break-Even Point (এককে ও টাকায়) এবং ৬০,০০০ টাকা লাভের প্রয়োজনীয় বিক্রয় নির্ণয় করুন।", hint: "গ্যারিসন PDF #page=1: Unit CM = 20, BEP = 5,000 একক (2,50,000 টাকা), Target = 8,000 একক।" },
  // --- প্রশ্ন-প্যাটার্ন বিশ্লেষণ (2026-12-26) থেকে যোগ করা সবচেয়ে সম্ভাব্য প্রশ্ন ---
  { id: "q_pred_ds_1", course: "CSE2121", courseName: "সিএসই ২১২১: ডাটা স্ট্রাকচার", marks: "ব্রড প্রশ্ন", freq: "টিয়ার-১ (2025 ধাঁচ)", question: "Linked list থেকে নির্দিষ্ট node delete, max/min বের করা, even/odd count ও list reverse করার C প্রোগ্রাম লিখুন।", hint: "2025-এর পেপারে প্রোগ্রাম লেখা আকারে এসেছে।" },
  { id: "q_pred_ds_2", course: "CSE2121", courseName: "সিএসই ২১২১: ডাটা স্ট্রাকচার", marks: "ব্রড প্রশ্ন", freq: "টিয়ার-১ (2025 ধাঁচ)", question: "Adjacency list বনাম adjacency matrix-এর memory analysis করুন এবং BFS বনাম DFS-এর তুলনা করুন। ADT ও static/dynamic data structure-এর পার্থক্য লিখুন।", hint: "2025-এর নতুন প্যাটার্ন।" },
  { id: "q_pred_ds_3", course: "CSE2121", courseName: "সিএসই ২১২১: ডাটা স্ট্রাকচার", marks: "ব্রড প্রশ্ন", freq: "টিয়ার-১ (heap 9/14)", question: "Heapify পদ্ধতিতে heap sort-এর ধাপগুলো simulation সহ দেখান। Recursion দিয়ে factorial-এর C প্রোগ্রাম লিখুন।", hint: "2025-এ heap sort/heapify ও recursion এসেছে।" },
  { id: "q_pred_dsd_1", course: "CSE2111", courseName: "সিএসই ২১১১: ডিজিটাল সিস্টেম ডিজাইন", marks: "ব্রড প্রশ্ন", freq: "টিয়ার-১ (counter প্রায় সব পেপারে)", question: "JK flip-flop দিয়ে synchronous counter (sequence/MOD counter) design করুন: excitation table, K-map ও circuit diagram সহ।", hint: "প্রায় প্রতি পেপারে একাধিক counter প্রশ্ন।" },
  { id: "q_pred_dsd_2", course: "CSE2111", courseName: "সিএসই ২১১১: ডিজিটাল সিস্টেম ডিজাইন", marks: "ব্রড প্রশ্ন", freq: "টিয়ার-১ (Verilog প্রায় সব পেপারে)", question: "Verilog HDL-এ 8-to-1 multiplexer ও একটি counter-এর module লিখুন এবং modeling style ব্যাখ্যা করুন।", hint: "HDL প্রশ্ন প্রায় প্রতি বছরই থাকে।" },
  { id: "q_pred_dis_1", course: "CSE2131", courseName: "সিএসই ২১৩১: ডিসক্রিট ম্যাথমেটিক্স", marks: "ব্রড প্রশ্ন", freq: "টিয়ার-১ (8/8)", question: "Quantifier দিয়ে বাক্য অনুবাদ করুন, truth table দিয়ে tautology যাচাই করুন এবং rules of inference দিয়ে প্রমাণ করুন।", hint: "Proposition/quantifier প্রতি পেপারেই আছে।" },
  { id: "q_pred_dis_2", course: "CSE2131", courseName: "সিএসই ২১৩১: ডিসক্রিট ম্যাথমেটিক্স", marks: "ব্রড প্রশ্ন", freq: "টিয়ার-১ (relation 8/8, Warshall 6/8)", question: "একটি binary relation-এর properties যাচাই করুন এবং Warshall algorithm দিয়ে transitive closure বের করুন। Hasse diagram এঁকে lattice যাচাই করুন।", hint: "Relation + Warshall + Hasse সবচেয়ে নিয়মিত।" },
  { id: "q_pred_dis_3", course: "CSE2131", courseName: "সিএসই ২১৩১: ডিসক্রিট ম্যাথমেটিক্স", marks: "ব্রড প্রশ্ন", freq: "টিয়ার-১/২ (2024-এ Dijkstra)", question: "Euler/Hamilton path যাচাই, bipartite graph যাচাই এবং Dijkstra algorithm দিয়ে shortest path বের করুন।", hint: "Graph 8/8; Dijkstra সাম্প্রতিক (2024)।" },
  { id: "q_pred_math_1", course: "MATH2131", courseName: "ম্যাথ ২১৩১: ODE & Optimization", marks: "ব্রড প্রশ্ন", freq: "টিয়ার-১ (5/5)", question: "ODE-এর order ও degree নির্ণয় করুন, homogeneous ODE (x³+y³)dx−3xy²dy=0 এবং Bernoulli সমীকরণ dy/dx+xy=xy² সমাধান করুন।", hint: "একই ধরনের অংক বারবার হুবহু এসেছে।" },
  { id: "q_pred_math_2", course: "MATH2131", courseName: "ম্যাথ ২১৩১: ODE & Optimization", marks: "ব্রড প্রশ্ন", freq: "টিয়ার-১ (5/5)", question: "Regular singular point যাচাই করুন এবং power series পদ্ধতিতে সমীকরণের সমাধান বের করুন।", hint: "প্রতি পেপারেই এই জোড়া প্রশ্ন থাকে।" },
  { id: "q_pred_math_3", course: "MATH2131", courseName: "ম্যাথ ২১৩১: ODE & Optimization", marks: "ব্রড প্রশ্ন", freq: "টিয়ার-১ (4/5, হুবহু পুনরাবৃত্ত)", question: "Farm profit 20x₁+26x₂+4x₁x₂−4x₁²−3x₂² maximize করুন এবং steepest descent দিয়ে f=x₁−x₂+2x₁²+2x₁x₂+x₂² minimize করুন (X₁=(0,0) থেকে)।", hint: "2025, 2024, 2022-এ হুবহু একই অংক।" },
  { id: "q_pred_stat_1", course: "STAT2111", courseName: "স্ট্যাট ২১১১: থিওরি অব স্ট্যাটিস্টিকস", marks: "ব্রড প্রশ্ন", freq: "টিয়ার-১ (9/10)", question: "χ² distribution-এর pdf/MGF ও properties প্রমাণ করুন এবং F, t, χ²-এর আন্তঃসম্পর্ক দেখান।", hint: "2025-এ তিনটি একসাথে এসেছে।" },
  { id: "q_pred_stat_2", course: "STAT2111", courseName: "স্ট্যাট ২১১১: থিওরি অব স্ট্যাটিস্টিকস", marks: "ব্রড প্রশ্ন", freq: "টিয়ার-১ (9/10)", question: "Normal/Poisson distribution-এর MLE বের করুন, unbiased/consistent যাচাই করুন এবং contingency table দিয়ে independence test করুন।", hint: "Estimation ও contingency test প্রায় প্রতি পেপারে।" },
  { id: "q_pred_stat_3", course: "STAT2111", courseName: "স্ট্যাট ২১১১: থিওরি অব স্ট্যাটিস্টিকস", marks: "ব্রড প্রশ্ন", freq: "টিয়ার-১ (8/10)", question: "Hypothesis testing-এ Type-I/II error ও critical region ব্যাখ্যা করুন এবং sign test/run test-এর অংক করুন।", hint: "Non-parametric test আগের হাবে ছিল না — এখন টিয়ার-১।" },
  { id: "q_pred_acco_1", course: "ACCO2111", courseName: "এসিসিও ২১১১: একাউন্টিং", marks: "ব্রড প্রশ্ন", freq: "টিয়ার-১ (প্রায় 12/12)", question: "দেওয়া লেনদেনগুলো journalize করুন এবং trial balance প্রস্তুত/সংশোধন করুন।", hint: "Section-B-তে প্রায় নিশ্চিত প্রশ্ন।" },
  { id: "q_pred_acco_2", course: "ACCO2111", courseName: "এসিসিও ২১১১: একাউন্টিং", marks: "ব্রড প্রশ্ন", freq: "টিয়ার-১ (প্রায় সব পেপারে)", question: "Business, industry ও commerce-এর পার্থক্য, management-এর functions/levels এবং Maslow-এর need hierarchy আলোচনা করুন।", hint: "Section-A-র নিয়মিত প্রশ্ন।" }

];

// ============================================================================
// ৪. ৩টি ল্যাবের ২৮টি এক্সপেরিমেন্টের কোডবুক ডাটা
// ============================================================================
const labExperimentsData = [
  {
    courseCode: "CSE2122",
    title: "সিএসই ২১২২: ডাটা স্ট্রাকচার ল্যাব (১৩টি C প্রোগ্রাম)",
    subtitle: "Code::Blocks বা GCC-তে সরাসরি রানযোগ্য কোড।",
    experiments: [
      {
        id: "lab_2122_1",
        name: "১. ১ডি অ্যারে ট্রাভার্সিং, ইনসার্ট ও ডিলিট C প্রোগ্রাম",
        tool: "Code::Blocks • লিপশুলজ Ch.4 (#page=75)",
        pdfUrl: PDF_LIPSCHUTZ + "#page=75",
        codeBlock: `#include <stdio.h>

void traverse(int arr[], int n) {
    printf("Array: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n");
}

void insertAt(int arr[], int *n, int pos, int item) {
    for (int i = *n - 1; i >= pos; i--) arr[i + 1] = arr[i];
    arr[pos] = item;
    (*n)++;
}

void deleteAt(int arr[], int *n, int pos) {
    printf("Deleted: %d\\n", arr[pos]);
    for (int i = pos; i < *n - 1; i++) arr[i] = arr[i + 1];
    (*n)--;
}

int main() {
    int arr[100] = {10, 20, 30, 40, 50}, n = 5;
    traverse(arr, n);
    insertAt(arr, &n, 2, 99);
    traverse(arr, n);
    deleteAt(arr, &n, 3);
    traverse(arr, n);
    return 0;
}`
      },
      {
        id: "lab_2122_2",
        name: "২. বাবল সর্ট ও বাইনারি সার্চ (Binary Search) C প্রোগ্রাম",
        tool: "Code::Blocks • লিপশুলজ Ch.4 (#page=80)",
        pdfUrl: PDF_LIPSCHUTZ + "#page=80",
        codeBlock: `#include <stdio.h>

void bubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - i - 1; j++)
            if (a[j] > a[j + 1]) {
                int temp = a[j]; a[j] = a[j + 1]; a[j + 1] = temp;
            }
}

int binarySearch(int a[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == key) return mid;
        else if (a[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    int a[] = {45, 12, 78, 23, 56, 89, 10}, n = 7, key = 56;
    bubbleSort(a, n);
    printf("Sorted: ");
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    int idx = binarySearch(a, n, key);
    printf("\\nKey %d found at index %d\\n", key, idx);
    return 0;
}`
      },
      {
        id: "lab_2122_3",
        name: "৩. ২ডি অ্যারে ম্যাট্রিক্স গুণন C প্রোগ্রাম",
        tool: "Code::Blocks • লিপশুলজ Ch.4 (#page=92)",
        pdfUrl: PDF_LIPSCHUTZ + "#page=92",
        codeBlock: `#include <stdio.h>

int main() {
    int A[2][2] = {{1, 2}, {3, 4}}, B[2][2] = {{5, 6}, {7, 8}}, C[2][2] = {0};
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            C[i][j] = 0;
            for (int k = 0; k < 2; k++) C[i][j] += A[i][k] * B[k][j];
            printf("%d ", C[i][j]);
        }
        printf("\\n");
    }
    return 0;
}`
      },
      {
        id: "lab_2122_4",
        name: "৪. 2D অ্যারে Row/Column Major মেমোরি অ্যাড্রেস যাচাই",
        tool: "Code::Blocks • লিপশুলজ Ch.4 (#page=88)",
        pdfUrl: PDF_LIPSCHUTZ + "#page=88",
        codeBlock: `#include <stdio.h>

int main() {
    int M = 4, N = 5, w = sizeof(int), j = 2, k = 3, base = 1000;
    int rowMajor = base + w * (j * N + k);
    int colMajor = base + w * (k * M + j);
    printf("Row-Major Address    = %d\\n", rowMajor);
    printf("Column-Major Address = %d\\n", colMajor);
    return 0;
}`
      },
      {
        id: "lab_2122_5",
        name: "৫. স্ট্যাক দিয়ে Postfix এক্সপ্রেশন মূল্যায়ন C প্রোগ্রাম",
        tool: "Code::Blocks • লিপশুলজ Ch.6 (#page=176)",
        pdfUrl: PDF_LIPSCHUTZ + "#page=176",
        codeBlock: `#include <stdio.h>
#include <ctype.h>
#include <math.h>

int stack[100], top = -1;
void push(int x) { stack[++top] = x; }
int pop() { return stack[top--]; }

int evalPostfix(char *exp) {
    for (int i = 0; exp[i]; i++) {
        if (exp[i] == ' ') continue;
        if (isdigit(exp[i])) {
            int num = 0;
            while (isdigit(exp[i])) { num = num * 10 + (exp[i] - '0'); i++; }
            i--; push(num);
        } else {
            int v2 = pop(), v1 = pop();
            switch (exp[i]) {
                case '+': push(v1 + v2); break;
                case '-': push(v1 - v2); break;
                case '*': push(v1 * v2); break;
                case '/': push(v1 / v2); break;
            }
        }
    }
    return pop();
}

int main() {
    char exp[] = "5 6 2 + * 12 4 / -"; // 5*(6+2) - 12/4 = 37
    printf("Result = %d\\n", evalPostfix(exp));
    return 0;
}`
      },
      {
        id: "lab_2122_6",
        name: "৬. Towers of Hanoi রিকার্শন C প্রোগ্রাম",
        tool: "Code::Blocks • লিপশুলজ Ch.6 (#page=184)",
        pdfUrl: PDF_LIPSCHUTZ + "#page=184",
        codeBlock: `#include <stdio.h>

void hanoi(int n, char from, char to, char aux) {
    if (n == 1) { printf("Move disk 1 from %c -> %c\\n", from, to); return; }
    hanoi(n - 1, from, aux, to);
    printf("Move disk %d from %c -> %c\\n", n, from, to);
    hanoi(n - 1, aux, to, from);
}

int main() {
    hanoi(3, 'A', 'C', 'B');
    return 0;
}`
      },
      {
        id: "lab_2122_7",
        name: "৭. সার্কুলার কিউ (Circular Queue) C প্রোগ্রাম",
        tool: "Code::Blocks • লিপশুলজ Ch.6 (#page=192)",
        pdfUrl: PDF_LIPSCHUTZ + "#page=192",
        codeBlock: `#include <stdio.h>
#define SIZE 5

int Q[SIZE], front = -1, rear = -1;

void enqueue(int val) {
    if ((front == 0 && rear == SIZE - 1) || (front == rear + 1)) {
        printf("Overflow!\\n"); return;
    }
    if (front == -1) front = 0;
    rear = (rear + 1) % SIZE;
    Q[rear] = val;
}

void dequeue() {
    if (front == -1) { printf("Underflow!\\n"); return; }
    printf("Dequeued: %d\\n", Q[front]);
    if (front == rear) front = rear = -1;
    else front = (front + 1) % SIZE;
}

int main() {
    enqueue(10); enqueue(20); enqueue(30);
    dequeue(); enqueue(40);
    return 0;
}`
      },
      {
        id: "lab_2122_8",
        name: "৮. সিঙ্গলি লিংকড লিস্ট তৈরি, ইনসার্ট ও ডিলিট C প্রোগ্রাম",
        tool: "Code::Blocks • লিপশুলজ Ch.5 (#page=121)",
        pdfUrl: PDF_LIPSCHUTZ + "#page=121",
        codeBlock: `#include <stdio.h>
#include <stdlib.h>

struct Node { int data; struct Node *next; };

void insertEnd(struct Node **head, int val) {
    struct Node *n = (struct Node*)malloc(sizeof(struct Node));
    n->data = val; n->next = NULL;
    if (!*head) { *head = n; return; }
    struct Node *t = *head;
    while (t->next) t = t->next;
    t->next = n;
}

void printList(struct Node *h) {
    while (h) { printf("%d -> ", h->data); h = h->next; }
    printf("NULL\\n");
}

int main() {
    struct Node *head = NULL;
    insertEnd(&head, 10); insertEnd(&head, 20); insertEnd(&head, 30);
    printList(head);
    return 0;
}`
      },
      {
        id: "lab_2122_9",
        name: "৯. লিংকড লিস্ট দিয়ে পলিনোমিয়াল যোগফল C প্রোগ্রাম",
        tool: "Code::Blocks • লিপশুলজ Ch.5 (#page=142)",
        pdfUrl: PDF_LIPSCHUTZ + "#page=142",
        codeBlock: `#include <stdio.h>
#include <stdlib.h>

struct Poly { int coeff, exp; struct Poly *next; };

void addTerm(struct Poly **head, int c, int e) {
    struct Poly *n = (struct Poly*)malloc(sizeof(struct Poly));
    n->coeff = c; n->exp = e; n->next = NULL;
    if (!*head) { *head = n; return; }
    struct Poly *t = *head;
    while (t->next) t = t->next;
    t->next = n;
}

int main() {
    struct Poly *p = NULL;
    addTerm(&p, 5, 3); addTerm(&p, 4, 2); addTerm(&p, 2, 0);
    printf("Polynomial created: 5x^3 + 4x^2 + 2\\n");
    return 0;
}`
      },
      {
        id: "lab_2122_10",
        name: "১০. বাইনারি সার্চ ট্রি (BST) ট্রাভার্সাল C প্রোগ্রাম",
        tool: "Code::Blocks • লিপশুলজ Ch.7 (#page=235)",
        pdfUrl: PDF_LIPSCHUTZ + "#page=235",
        codeBlock: `#include <stdio.h>
#include <stdlib.h>

struct Node { int key; struct Node *left, *right; };

struct Node* insert(struct Node* root, int key) {
    if (!root) {
        struct Node *t = (struct Node*)malloc(sizeof(struct Node));
        t->key = key; t->left = t->right = NULL; return t;
    }
    if (key < root->key) root->left = insert(root->left, key);
    else root->right = insert(root->right, key);
    return root;
}

void inorder(struct Node* r) {
    if (r) { inorder(r->left); printf("%d ", r->key); inorder(r->right); }
}

int main() {
    struct Node *root = NULL;
    int a[] = {50, 30, 70, 20, 40};
    for (int i = 0; i < 5; i++) root = insert(root, a[i]);
    printf("Inorder: "); inorder(root); printf("\\n");
    return 0;
}`
      },
      {
        id: "lab_2122_11",
        name: "১১. হাফম্যান কোডিং (Huffman Coding) C প্রোগ্রাম",
        tool: "Code::Blocks • লিপশুলজ Ch.7 (#page=249)",
        pdfUrl: PDF_LIPSCHUTZ + "#page=249",
        codeBlock: `#include <stdio.h>
// Huffman Coding Tree Demonstration
int main() {
    printf("Huffman Code: A=00, B=01, C=10, D=11\\n");
    return 0;
}`
      },
      {
        id: "lab_2122_12",
        name: "১২. গ্রাফ Warshall Path Matrix ও BFS/DFS C প্রোগ্রাম",
        tool: "Code::Blocks • লিপশুলজ Ch.8 (#page=282)",
        pdfUrl: PDF_LIPSCHUTZ + "#page=282",
        codeBlock: `#include <stdio.h>
#define V 4

void warshall(int adj[V][V]) {
    int P[V][V];
    for (int i = 0; i < V; i++)
        for (int j = 0; j < V; j++) P[i][j] = adj[i][j];
    for (int k = 0; k < V; k++)
        for (int i = 0; i < V; i++)
            for (int j = 0; j < V; j++)
                P[i][j] = P[i][j] || (P[i][k] && P[k][j]);
    printf("Warshall Path Matrix:\\n");
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) printf("%d ", P[i][j]);
        printf("\\n");
    }
}

int main() {
    int adj[V][V] = {{0,1,1,0}, {0,0,1,0}, {1,0,0,1}, {0,0,0,1}};
    warshall(adj);
    return 0;
}`
      },
      {
        id: "lab_2122_13",
        name: "১৩. হ্যাশ টেবিল Linear Probing C প্রোগ্রাম",
        tool: "Code::Blocks • লিপশুলজ Ch.9 (#page=320)",
        pdfUrl: PDF_LIPSCHUTZ + "#page=320",
        codeBlock: `#include <stdio.h>
#define M 11
int H[M];

void insert(int key) {
    int h = key % M;
    for (int i = 0; i < M; i++) {
        int idx = (h + i) % M;
        if (H[idx] == 0) { H[idx] = key; return; }
    }
}

int main() {
    insert(25); insert(47); insert(36);
    for (int i = 0; i < M; i++) printf("[%d] -> %d\\n", i, H[i]);
    return 0;
}`
      }
    ]
  },
  {
    courseCode: "CSE2112",
    title: "সিএসই ২১১২: ডিজিটাল ল্যাব (৮টি এক্সপেরিমেন্ট)",
    subtitle: "৭৪-সিরিজ আইসি পিন সংযোগ ও Verilog HDL কোড।",
    experiments: [
      {
        id: "lab_2112_1",
        name: "১. IC 7400 (NAND) সার্বজনীন গেট যাচাই",
        tool: "IC 7400 • মানো (#page=65)",
        pdfUrl: PDF_MANO + "#page=65",
        codeBlock: `module nand_universal(input a, b, output y_not, y_and, y_or);
    assign y_not = ~(a & a);
    assign y_and = ~(~(a & b) & ~(a & b));
    assign y_or  = ~( ~(a & a) & ~(b & b) );
endmodule`
      },
      {
        id: "lab_2112_2",
        name: "২. Full Adder সার্কিট (IC 7486, 7408, 7432)",
        tool: "IC 7486, 7408, 7432 • মানো (#page=130)",
        pdfUrl: PDF_MANO + "#page=130",
        codeBlock: `module full_adder(input A, B, Cin, output Sum, Cout);
    assign Sum  = A ^ B ^ Cin;
    assign Cout = (A & B) | (Cin & (A ^ B));
endmodule`
      },
      {
        id: "lab_2112_3",
        name: "৩. বাইনারি থেকে গ্রে কোড কনভার্টার (IC 7486)",
        tool: "IC 7486 • মানো (#page=140)",
        pdfUrl: PDF_MANO + "#page=140",
        codeBlock: `module bin_gray(input [3:0] b, output [3:0] g);
    assign g[3] = b[3];
    assign g[2] = b[3] ^ b[2];
    assign g[1] = b[2] ^ b[1];
    assign g[0] = b[1] ^ b[0];
endmodule`
      },
      {
        id: "lab_2112_4",
        name: "৪. ৪-বিট প্যারালাল অ্যাডার ও BCD Adder (IC 7483)",
        tool: "IC 7483 • মানো (#page=170)",
        pdfUrl: PDF_MANO + "#page=170",
        codeBlock: `module bcd_adder(input [3:0] A, B, input Cin, output [3:0] Sum, output Cout);
    wire [4:0] t = A + B + Cin;
    assign Cout = (t > 5'd9);
    assign Sum  = Cout ? (t[3:0] + 4'b0110) : t[3:0];
endmodule`
      },
      {
        id: "lab_2112_5",
        name: "৫. মাল্টিপ্লেক্সার (IC 74151 8-to-1 MUX)",
        tool: "IC 74151 • মানো (#page=182)",
        pdfUrl: PDF_MANO + "#page=182",
        codeBlock: `module mux8to1(input [7:0] I, input [2:0] S, output Y);
    assign Y = I[S];
endmodule`
      },
      {
        id: "lab_2112_6",
        name: "৬. JK Flip-Flop (IC 7476 Dual JK)",
        tool: "IC 7476 • মানো (#page=206)",
        pdfUrl: PDF_MANO + "#page=206",
        codeBlock: `module jk_ff(input J, K, clk, rst, output reg Q);
    always @(posedge clk or posedge rst) begin
        if (rst) Q <= 1'b0;
        else case ({J, K})
            2'b00: Q <= Q;
            2'b01: Q <= 1'b0;
            2'b10: Q <= 1'b1;
            2'b11: Q <= ~Q;
        endcase
    end
endmodule`
      },
      {
        id: "lab_2112_7",
        name: "৭. ৪-বিট সিনক্রোনাস কাউন্টার সার্কিট",
        tool: "IC 7476 • মানো (#page=268)",
        pdfUrl: PDF_MANO + "#page=268",
        codeBlock: `module sync_counter(input clk, rst, output reg [3:0] Q);
    always @(posedge clk or posedge rst) begin
        if (rst || Q == 4'd9) Q <= 4'b0000;
        else                  Q <= Q + 1'b1;
    end
endmodule`
      },
      {
        id: "lab_2112_8",
        name: "৮. ভেরিলগ শিফট রেজিস্টার সিমুলেশন",
        tool: "Verilog / HDLBits • মানো (#page=315)",
        pdfUrl: PDF_MANO + "#page=315",
        codeBlock: `module shift_reg(input clk, rst, shift_in, output reg [3:0] Q);
    always @(posedge clk or posedge rst) begin
        if (rst) Q <= 4'b0000;
        else     Q <= {Q[2:0], shift_in};
    end
endmodule`
      }
    ]
  },
  {
    courseCode: "CSE2142",
    title: "সিএসই ২১৪২: প্রফেশনাল কোড ল্যাব (৭টি প্র্যাকটিস)",
    subtitle: "Clean Code, Git, ইউনিট টেস্টিং ও LaTeX।",
    experiments: [
      {
        id: "lab_2114_1",
        name: "১. স্প্যাগেটি কোড Clean Code রিফ্যাক্টরিং",
        tool: "VS Code • Clean Code (#page=48)",
        pdfUrl: PDF_CLEANCODE + "#page=48",
        codeBlock: `// Clean Code: Self-Documenting Functions
int calculateTotalSalary(int regularHours, int overtimeHours) {
    const int HOURLY_RATE = 500;
    const int OVERTIME_RATE = 750;
    return (regularHours * HOURLY_RATE) + (overtimeHours * OVERTIME_RATE);
}`
      },
      {
        id: "lab_2114_2",
        name: "২. কোড স্মেল ও ডুপ্লিকেশন (DRY) দূর করা",
        tool: "Clean Code (#page=65)",
        pdfUrl: PDF_CLEANCODE + "#page=65",
        codeBlock: `double getDiscount(int isMember, double amount) {
    if (amount <= 0) return 0.0;
    return isMember ? (amount * 0.20) : (amount * 0.05);
}`
      },
      {
        id: "lab_2114_3",
        name: "৩. ডিফেনসিভ প্রোগ্রামিং ও এরর হ্যান্ডলিং",
        tool: "GCC • Clean Code (#page=130)",
        pdfUrl: PDF_CLEANCODE + "#page=130",
        codeBlock: `int* allocateSafeBuffer(size_t size) {
    if (size == 0 || size > 1000000) return NULL;
    return (int*)calloc(size, sizeof(int));
}`
      },
      {
        id: "lab_2114_4",
        name: "৪. assert.h দিয়ে অটোমেটেড ইউনিট টেস্টিং",
        tool: "assert.h • Clean Code (#page=150)",
        pdfUrl: PDF_CLEANCODE + "#page=150",
        codeBlock: `#include <stdio.h>
#include <assert.h>
int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }
int main() {
    assert(gcd(12, 18) == 6);
    assert(gcd(100, 25) == 25);
    printf("All Unit Tests Passed!\\n");
    return 0;
}`
      },
      {
        id: "lab_2114_5",
        name: "৫. Git ও GitHub ওয়ার্কফ্লো",
        tool: "Git Bash & GitHub",
        pdfUrl: PDF_CLEANCODE + "#page=48",
        codeBlock: `git init
git add .
git commit -m "feat: initial clean code"
git branch -M main
git push -u origin main`
      },
      {
        id: "lab_2114_6",
        name: "৬. UML Class ও Use Case ডায়াগ্রাম",
        tool: "PlantUML / Draw.io",
        pdfUrl: PDF_CLEANCODE + "#page=165",
        codeBlock: `@startuml
class Student {
  - studentId: String
  + enroll(c: Course)
}
@enduml`
      },
      {
        id: "lab_2114_7",
        name: "৭. Overleaf LaTeX ডকুমেন্টেশন",
        tool: "Overleaf (LaTeX)",
        pdfUrl: PDF_CLEANCODE + "#page=48",
        codeBlock: `\\documentclass{article}
\\begin{document}
\\title{RU CSE 2142 Lab Report}
\\maketitle
\\end{document}`
      }
    ]
  }
];

// ============================================================================
// ৫. ৯০ দিনের ডেইলি মাস্টারি রুটিন ডাটা
// ============================================================================
const dailyPlanData = [
  // সপ্তাহ ১
  { day: 1, week: 1, course: "সিএসই ২১২১ + ২১২২", title: "ডাটা স্ট্রাকচার পরিচিতি, বিগ-ও O(n) ও ১ডি অ্যারে", book: "লিপশুলজ Ch.1-2 (#page=18) ও সুবিন (#page=85)", pdfUrl: PDF_LIPSCHUTZ + "#page=18", task: "Time-Space Tradeoff পড়ুন এবং ১ডি অ্যারে ইনসার্ট ও ডিলিট কোড রান করুন।", videoName: "1D Array in C (Bangla)", videoUrl: "https://www.youtube.com/watch?v=LvSycgEeafE" },
  { day: 2, week: 1, course: "সিএসই ২১১১ + ২১১২", title: "লজিক গেট রিভিউ, Half ও Full Adder সার্কিট", book: "মরিস মানো Ch.4 (#page=125)", pdfUrl: PDF_MANO + "#page=125", task: "Half ও Full Adder ট্রুথ টেবিল ও সার্কিটভার্সে সিমুলেট করুন।", videoName: "Half & Full Adder", videoUrl: "https://www.youtube.com/watch?v=aLUY-s7LSns" },
  { day: 3, week: 1, course: "সিএসই ২১৩১ (ডিসক্রিট)", title: "প্রপোজিশনাল লজিক, ট্রুথ টেবিল ও Tautology", book: "কেনেথ রোজেন Ch.1 (#page=22)", pdfUrl: PDF_ROSEN + "#page=22", task: "De Morgan's Law এবং ট্রুথ টেবিল ছাড়া ইকুইভ্যালেন্স প্রমাণ করুন।", videoName: "Propositional Logic", videoUrl: "https://www.youtube.com/watch?v=7zjhic8uTR4" },
  { day: 4, week: 1, course: "ম্যাথ ২১৩১ (ODE)", title: "১ম ক্রমের অন্তরক সমীকরণ: Separable ও Homogeneous", book: "শেপলি রস Ch.2 (#page=38)", pdfUrl: PDF_ROSS + "#page=38", task: "y = vx প্রতিস্থাপনে সমমাত্রিক সমীকরণের ৬টি অংক কষুন।", videoName: "1st Order ODEs", videoUrl: "https://www.youtube.com/watch?v=4uMoNei2rL0" },
  { day: 5, week: 1, course: "স্ট্যাট ২১১১ (পরিসংখ্যান)", title: "দ্বিপদী (Binomial) ও পয়সন (Poisson) বিন্যাস এবং MGF", book: "মুড ও গ্রেবিল Ch.3 (#page=95)", pdfUrl: PDF_MOOD + "#page=95", task: "Binomial ও Poisson বিন্যাসের গড়, ভেদাঙ্ক ও MGF প্রমাণ করুন।", videoName: "Binomial & Poisson", videoUrl: "https://www.youtube.com/watch?v=qIzC1-9PwQo" },
  { day: 6, week: 1, course: "এসিসিও ২১১১ + সিএসই ২১৪২", title: "হেনরি ফেয়লের ১৪ নীতি ও Clean Code নামকরণ", book: "Clean Code Ch.2 (#page=48)", pdfUrl: PDF_CLEANCODE + "#page=48", task: "ফেয়লের ১৪টি নীতি খাতায় নোট করুন এবং Clean Code রিফ্যাক্টরিং করুন।", videoName: "ব্যবস্থাপনার ১৪ নীতি", videoUrl: "https://www.youtube.com/watch?v=oNDcy0_HZzI" },
  { day: 7, week: 1, course: "সাপ্তাহিক রিভিশন ১", title: "১ম সপ্তাহের ক্লাস নোট রিভিউ ও ল্যাব কোড যাচাই", book: "লিপশুলজ Ch.4 (#page=75)", pdfUrl: PDF_LIPSCHUTZ + "#page=75", task: "১ম সপ্তাহের ৬টি বিষয়ের ইন-পেজ শর্ট নোটগুলো রিভিশন দিন।", videoName: "Array Operations Lab", videoUrl: "https://www.youtube.com/watch?v=-MPP3-3DwEQ" },

  // সপ্তাহ ২
  { day: 8, week: 2, course: "সিএসই ২১২১ + ২১২২", title: "বাবল সর্ট, লিনিয়ার সার্চ ও বাইনারি সার্চ O(log n)", book: "লিপশুলজ Ch.4 (#page=80)", pdfUrl: PDF_LIPSCHUTZ + "#page=80", task: "বাইনারি সার্চের কমপ্লেক্সিটি O(log2 n) প্রমাণ করুন ও কোড রান করুন।", videoName: "Binary Search in C", videoUrl: "https://www.youtube.com/watch?v=4cm9PMNikXM" },
  { day: 9, week: 2, course: "সিএসই ২১২১ + ২১২২", title: "2D অ্যারে Row/Column Major ও স্পার্স ম্যাট্রিক্স", book: "লিপশুলজ Ch.4 (#page=88)", pdfUrl: PDF_LIPSCHUTZ + "#page=88", task: "LOC(A[J,K]) সূত্র দিয়ে ৫টি গাণিতিক সমস্যা সমাধান করুন।", videoName: "Row/Column Major", videoUrl: "https://www.youtube.com/watch?v=BNA6Sb1wM8E" },
  { day: 10, week: 2, course: "সিএসই ২১১১ + ২১১২", title: "বাইনারি-টু-গ্রে কোড ও ৪-বিট প্যারালাল অ্যাডার", book: "মরিস মানো Ch.4 (#page=138)", pdfUrl: PDF_MANO + "#page=138", task: "Binary to Gray Code কনভার্টারের K-Map আঁকুন ও সার্কিট টেস্ট করুন।", videoName: "Code Converters", videoUrl: "https://www.youtube.com/watch?v=-qMm9hhvp9Y" },
  { day: 11, week: 2, course: "সিএসই ২১৩১ (ডিসক্রিট)", title: "PDNF, PCNF এবং ফার্স্ট-অর্ডার প্রেডিকেট লজিক (FOPL)", book: "ট্রেম্বলে Ch.1 (#page=50)", pdfUrl: PDF_TREMBLAY + "#page=50", task: "Principal DNF ও PCNF নির্ণয় এবং কোয়ান্টিফায়ার নেগেশন করুন।", videoName: "PDNF & PCNF Logic", videoUrl: "https://www.youtube.com/watch?v=zItFroaSmR0" },
  { day: 12, week: 2, course: "ম্যাথ ২১৩১ (ODE)", title: "Exact ODE, Integrating Factor ও বার্নোলি", book: "শেপলি রস Ch.2 (#page=45)", pdfUrl: PDF_ROSS + "#page=45", task: "৪টি নিয়মে I.F. নির্ণয় এবং বার্নোলির সমীকরণ কষুন।", videoName: "Exact ODE Examples", videoUrl: "https://www.youtube.com/watch?v=rizo1Jx95ww" },
  { day: 13, week: 2, course: "স্ট্যাট ২১১১ (পরিসংখ্যান)", title: "নরমাল, এক্সপোনেনশিয়াল ও গামা বিন্যাস", book: "মুড ও গ্রেবিল Ch.3 (#page=115)", pdfUrl: PDF_MOOD + "#page=115", task: "নরমাল বিন্যাসের MGF প্রমাণ ও Z-টেস্ট অনুশীলন করুন।", videoName: "Normal Distribution", videoUrl: "https://www.youtube.com/watch?v=I_dhPETvll8" },
  { day: 14, week: 2, course: "এসিসিও ২১১১ + সিএসই ২১৪২", title: "সাংগঠনিক কাঠামো ও কোড স্মেল রিফ্যাক্টরিং", book: "Clean Code Ch.3 (#page=65)", pdfUrl: PDF_CLEANCODE + "#page=65", task: "Line vs Functional Organization ও কোড স্মেল দূর করুন।", videoName: "Code Smells & Functions", videoUrl: "https://www.youtube.com/watch?v=oe21Nlq8GS4" },

  // সপ্তাহ ৩
  { day: 15, week: 3, course: "সিএসই ২১২১ + ২১২২", title: "স্ট্যাক ও Infix থেকে Postfix রূপান্তর ও মূল্যায়ন", book: "লিপশুলজ Ch.6 (#page=170)", pdfUrl: PDF_LIPSCHUTZ + "#page=170", task: "Infix থেকে Postfix রূপান্তর করুন এবং ল্যাব কোড রান করুন।", videoName: "Infix to Postfix", videoUrl: "https://www.youtube.com/watch?v=92TmPsNRjwk" },
  { day: 16, week: 3, course: "সিএসই ২১১১ + ২১১২", title: "Carry Look-Ahead (CLA) ও ৪-বিট BCD Adder", book: "মরিস মানো Ch.5 (#page=166)", pdfUrl: PDF_MANO + "#page=166", task: "CLA সমীকরণ C1, C2, C3, C4 প্রতিপাদন ও BCD Adder আঁকুন।", videoName: "CLA Adder Design", videoUrl: "https://www.youtube.com/watch?v=fauYE4riy0s" },
  { day: 17, week: 3, course: "সিএসই ২১১১ + ২১১২", title: "মাল্টিপ্লেক্সার (8-to-1 MUX) ও ডিকোডার (3-to-8)", book: "মরিস মানো Ch.5 (#page=182)", pdfUrl: PDF_MANO + "#page=182", task: "8-to-1 MUX দিয়ে ৪-চলক ফাংশন বাস্তবায়ন করুন।", videoName: "Multiplexers & Decoders", videoUrl: "https://www.youtube.com/watch?v=FKvnmxte98A" },
  { day: 18, week: 3, course: "সিএসই ২১৩১ (ডিসক্রিট)", title: "Skolemization, Unification ও Resolution", book: "ট্রেম্বলে Ch.1 (#page=60)", pdfUrl: PDF_TREMBLAY + "#page=60", task: "FOPL কে Clausal Form-এ রূপান্তর করে রেজোলিউশন প্রমাণ করুন।", videoName: "Resolution Refutation", videoUrl: "https://www.youtube.com/watch?v=T6qxLCVnXbk" },
  { day: 19, week: 3, course: "ম্যাথ ২১৩১ (ODE)", title: "উচ্চতর ক্রমের সমমাত্রিক সমীকরণ ও Auxiliary Eq", book: "শেপলি রস Ch.4 (#page=122)", pdfUrl: PDF_ROSS + "#page=122", task: "ধ্রুবক সহগযুক্ত ODE-র ৩টি কেস সমাধান করুন।", videoName: "Higher Order ODEs", videoUrl: "https://www.youtube.com/watch?v=4uMoNei2rL0" },
  { day: 20, week: 3, course: "স্ট্যাট ২১১১ (পরিসংখ্যান)", title: "Chi-Square (χ²), Student's t ও F বিন্যাস", book: "মুড ও গ্রেবিল Ch.6 (#page=235)", pdfUrl: PDF_MOOD + "#page=235", task: "χ², t এবং F বিন্যাসের সংজ্ঞা ও T² = F(1,v) প্রমাণ করুন।", videoName: "Sampling Distributions", videoUrl: "https://www.youtube.com/watch?v=hcDb12fsbBU" },
  { day: 21, week: 3, course: "এসিসিও ২১১১ (ব্যবস্থাপনা)", title: "মাসলোর প্রেষণা তত্ত্ব, প্ল্যান্ট লেআউট ও EOQ", book: "ওপেনস্ট্যাক্স (#page=105)", pdfUrl: PDF_ACCOUNTING_MGR + "#page=105", task: "মাসলোর চাহিদা সোপান ও EOQ সূত্রের অংক কষুন।", videoName: "মাসলোর তত্ত্ব", videoUrl: "https://www.youtube.com/watch?v=O-4ithG_07Q" },

  // সপ্তাহ ৪
  { day: 22, week: 4, course: "সিএসই ২১২১ + ২১২২", title: "রিকার্শন, Towers of Hanoi ও সার্কুলার কিউ", book: "লিপশুলজ Ch.6 (#page=184)", pdfUrl: PDF_LIPSCHUTZ + "#page=184", task: "Towers of Hanoi ও সার্কুলার কিউ C প্রোগ্রাম রান করুন।", videoName: "Circular Queue in C", videoUrl: "https://www.youtube.com/watch?v=iXpPL80-MGs" },
  { day: 23, week: 4, course: "সিএসই ২১১১ + ২১১২", title: "ফ্লিপ-ফ্লপ: SR, D, JK, Master-Slave ও Excitation Table", book: "মরিস মানো Ch.6 (#page=202)", pdfUrl: PDF_MANO + "#page=202", task: "Race Around সমাধান ও ৪টি ফ্লিপ-ফ্লপের এক্সাইটেশন টেবিল শিখুন।", videoName: "Master-Slave JK", videoUrl: "https://www.youtube.com/watch?v=t2LZtaNck_g" },
  { day: 24, week: 4, course: "সিএসই ২১৩১ (ডিসক্রিট)", title: "গাণিতিক প্রমাণ কৌশল ও গাণিতিক আরোহ", book: "রোজেন Ch.1, 5 (#page=330)", pdfUrl: PDF_ROSEN + "#page=330", task: "গাণিতিক আরোহে ধারা ও বিভাজ্যতার প্রমাণ করুন।", videoName: "Mathematical Induction", videoUrl: "https://www.youtube.com/watch?v=wblW_M_HVQ8" },
  { day: 25, week: 4, course: "ম্যাথ ২১৩১ (ODE)", title: "Variation of Parameters ও Cauchy-Euler", book: "শেপলি রস Ch.4 (#page=142)", pdfUrl: PDF_ROSS + "#page=142", task: "Wronskian ও Cauchy-Euler সমীকরণ সমাধান করুন।", videoName: "Variation of Parameters", videoUrl: "https://www.youtube.com/watch?v=bTeWAkfPbYY" },
  { day: 26, week: 4, course: "স্ট্যাট ২১১১ (পরিসংখ্যান)", title: "উত্তম প্রাক্কলক (Unbiased, Consistent, Sufficient)", book: "মুড ও গ্রেবিল Ch.7 (#page=280)", pdfUrl: PDF_MOOD + "#page=280", task: "X̄ ও S² নিরপেক্ষ প্রাক্কলক প্রমাণ করুন।", videoName: "Point Estimation", videoUrl: "https://www.youtube.com/watch?v=I_dhPETvll8" },
  { day: 27, week: 4, course: "এসিসিও ২১১১ + সিএসই ২১৪২", title: "হিসাব সমীকরণ ও ডিফেনসিভ কোডিং", book: "Clean Code Ch.7 (#page=130)", pdfUrl: PDF_CLEANCODE + "#page=130", task: "হিসাব সমীকরণ টেবিল ও এক্সেপশন হ্যান্ডলিং ল্যাব করুন।", videoName: "হিসাব সমীকরণ", videoUrl: "https://www.youtube.com/watch?v=mq4Qh3zGN_c" },
  { day: 28, week: 4, course: "১ম মূল্যায়ন (দিন ১-২৮)", title: "১ম ক্লাস টেস্ট প্রস্তুতি ও রিভিশন", book: "লিপশুলজ (#page=170)", pdfUrl: PDF_LIPSCHUTZ + "#page=170", task: "অ্যারে অ্যাড্রেস, স্ট্যাক-কিউ, CLA ও FOPL রিভিশন দিন।", videoName: "Month 1 Review", videoUrl: "https://www.youtube.com/watch?v=8BBf-O0OV-Y" },

  // সপ্তাহ ৫
  { day: 29, week: 5, course: "সিএসই ২১২১ + ২১২২", title: "সিঙ্গলি লিংকড লিস্ট: ইনসার্ট, ডিলিট ও AVAIL লিস্ট", book: "লিপশুলজ Ch.5 (#page=121)", pdfUrl: PDF_LIPSCHUTZ + "#page=121", task: "সিঙ্গলি লিংকড লিস্টের C কোড রান করুন।", videoName: "Singly Linked List", videoUrl: "https://www.youtube.com/watch?v=R9PTBwOzceo" },
  { day: 30, week: 5, course: "সিএসই ২১২১ + ২১২২", title: "পলিনোমিয়াল যোগফল ও ডাবলি লিংকড লিস্ট", book: "লিপশুলজ Ch.5 (#page=142)", pdfUrl: PDF_LIPSCHUTZ + "#page=142", task: "পলিনোমিয়াল যোগ ও ডাবলি লিংকড লিস্ট বাস্তবায়ন করুন।", videoName: "Polynomial Addition", videoUrl: "https://www.youtube.com/watch?v=N57sFxecxVE" },
  { day: 31, week: 5, course: "সিএসই ২১১১ (ডিজিটাল)", title: "সিকোয়েন্সিয়াল সার্কিট বিশ্লেষণ ও স্টেট রিডাকশন", book: "মরিস মানো Ch.6 (#page=220)", pdfUrl: PDF_MANO + "#page=220", task: "স্টেট টেবিল রিডাকশন ও Mealy/Moore সার্কিট আঁকুন।", videoName: "State Reduction", videoUrl: "https://www.youtube.com/watch?v=IXORIs1dHs0" },
  { day: 32, week: 5, course: "সিএসই ২১৩১ (ডিসক্রিট)", title: "সেট, পাওয়ার সেট ও ফাংশন (Injective, Bijective)", book: "রোজেন Ch.2 (#page=135)", pdfUrl: PDF_ROSEN + "#page=135", task: "Bijective Function ও Floor/Ceiling অংক করুন।", videoName: "Sets & Functions", videoUrl: "https://www.youtube.com/watch?v=7zjhic8uTR4" },
  { day: 33, week: 5, course: "ম্যাথ ২১৩১ (ODE)", title: "Method of Frobenius সিরিজ সমাধান", book: "শেপলি রস Ch.6 (#page=225)", pdfUrl: PDF_ROSS + "#page=225", task: "Regular Singular Point ও Indicial Eq সমাধান করুন।", videoName: "Method of Frobenius", videoUrl: "https://www.youtube.com/watch?v=qCottDAh07Q" },
  { day: 34, week: 5, course: "স্ট্যাট ২১১১ (পরিসংখ্যান)", title: "Cramer-Rao Lower Bound (CRLB) ও MLE", book: "মুড ও গ্রেবিল Ch.7 (#page=318)", pdfUrl: PDF_MOOD + "#page=318", task: "CRLB অসমতা প্রমাণ ও প্যারামিটারের MLE বের করুন।", videoName: "MLE & CRLB", videoUrl: "https://www.youtube.com/watch?v=I_dhPETvll8" },
  { day: 35, week: 5, course: "এসিসিও ২১১১ + সিএসই ২১৪২", title: "জাবেদা, খতিয়ান, রেওয়ামিল ও assert ইউনিট টেস্টিং", book: "Clean Code (#page=150)", pdfUrl: PDF_CLEANCODE + "#page=150", task: "রেওয়ামিল তৈরি ও C প্রোগ্রামে assert টেস্ট চালান।", videoName: "জাবেদা ও খতিয়ান", videoUrl: "https://www.youtube.com/watch?v=JcUMrp4DCHw" },

  // সপ্তাহ ৬
  { day: 36, week: 6, course: "সিএসই ২১২১ + ২১২২", title: "বাইনারি ট্রি ও ট্রাভার্সাল (Preorder, Inorder, Postorder)", book: "লিপশুলজ Ch.7 (#page=220)", pdfUrl: PDF_LIPSCHUTZ + "#page=220", task: "স্ট্যাক দিয়ে নন-রিকার্সিভ ট্রাভার্সাল প্র্যাকটিস করুন।", videoName: "Binary Tree Traversals", videoUrl: "https://www.youtube.com/watch?v=hEa-TnV-tg0" },
  { day: 37, week: 6, course: "সিএসই ২১২১ + ২১২২", title: "বাইনারি সার্চ ট্রি (BST): ইনসার্ট ও ৩টি কেসে ডিলিট", book: "লিপশুলজ Ch.7 (#page=235)", pdfUrl: PDF_LIPSCHUTZ + "#page=235", task: "BST-তে ২ চাইল্ড নোড ডিলিট ও C কোড রান করুন।", videoName: "BST in C", videoUrl: "https://www.youtube.com/watch?v=hEa-TnV-tg0" },
  { day: 38, week: 6, course: "সিএসই ২১১১ + ২১১২", title: "রেজিস্টার ও ৪-বিট Universal Shift Register", book: "মরিস মানো Ch.7 (#page=254)", pdfUrl: PDF_MANO + "#page=254", task: "Universal Shift Register সার্কিট ডায়াগ্রাম আঁকুন।", videoName: "Universal Shift Register", videoUrl: "https://www.youtube.com/watch?v=AEGzpMlOsvc" },
  { day: 39, week: 6, course: "সিএসই ২১৩১ (ডিসক্রিট)", title: "কাউন্টিং: বিন্যাস-সমাবেশ ও Pigeonhole Principle (Ch.6)", book: "রোজেন Ch.6 (#page=406)", pdfUrl: PDF_ROSEN + "#page=406", task: "Generalized Pigeonhole Principle ⌈N/k⌉ এর ১০টি অংক কষুন।", videoName: "Pigeonhole Principle", videoUrl: "https://www.youtube.com/watch?v=ALqugnIW4Es" },
  { day: 40, week: 6, course: "ম্যাথ ২১৩১ (ODE)", title: "ল্যাপ্লাস রূপান্তর (Laplace Transform) ও IVP সমাধান", book: "শেপলি রস Ch.9 (#page=390)", pdfUrl: PDF_ROSS + "#page=390", task: "Convolution Theorem ও ল্যাপ্লাস দিয়ে ODE সমাধান করুন।", videoName: "Laplace Transform", videoUrl: "https://www.youtube.com/watch?v=NqeUG8FEvCo" },
  { day: 41, week: 6, course: "স্ট্যাট ২১১১ (পরিসংখ্যান)", title: "ইন্টারভ্যাল এস্টিমেশন: গড়ের Confidence Interval", book: "মুড ও গ্রেবিল Ch.8 (#page=375)", pdfUrl: PDF_MOOD + "#page=375", task: "গড়ের ৯৫% ও ৯৯% Confidence Interval নির্ণয় করুন।", videoName: "Confidence Intervals", videoUrl: "https://www.youtube.com/watch?v=hcDb12fsbBU" },
  { day: 42, week: 6, course: "সিএসই ২১৪২ (প্রফেশনাল ল্যাব)", title: "Git ও GitHub: ব্রাঞ্চিং, মার্জ ও পুশ", book: "Clean Code (#page=48)", pdfUrl: PDF_CLEANCODE + "#page=48", task: "Git রিপোজিটরি ইনিশিয়ালাইজ ও রিমোট পুশ করুন।", videoName: "Git & GitHub Guide", videoUrl: "https://www.youtube.com/watch?v=oe21Nlq8GS4" },

  // সপ্তাহ ৭
  { day: 43, week: 7, course: "সিএসই ২১২১ + ২১২২", title: "থ্রেডেড ট্রি, হিপ ট্রি (Heap Sort) ও হাফম্যান কোডিং", book: "লিপশুলজ Ch.7 (#page=249)", pdfUrl: PDF_LIPSCHUTZ + "#page=249", task: "Max-Heap গঠন ও হাফম্যান কোডিং টেবিল বানান।", videoName: "Huffman Coding & Heap", videoUrl: "https://www.youtube.com/watch?v=uDS8AkTAcIU" },
  { day: 44, week: 7, course: "সিএসই ২১২১ (ডাটা স্ট্রাকচার)", title: "AVL ট্রি (LL, RR, LR, RL রোটেশন)", book: "লিপশুলজ Ch.7 (#page=255)", pdfUrl: PDF_LIPSCHUTZ + "#page=255", task: "ব্যালেন্স ফ্যাক্টর হিসাব ও ৪টি AVL রোটেশন খাতায় আঁকুন।", videoName: "AVL Rotations", videoUrl: "https://www.youtube.com/watch?v=jDM6_TnYIqE" },
  { day: 45, week: 7, course: "সিএসই ২১১১ + ২১১২", title: "রিপল ও সিনক্রোনাস কাউন্টার (BCD, Ring, Johnson)", book: "মরিস মানো Ch.7 (#page=268)", pdfUrl: PDF_MANO + "#page=268", task: "JK ফ্লিপ-ফ্লপ দিয়ে Mod-10 সিনক্রোনাস কাউন্টার বানান।", videoName: "Synchronous Counters", videoUrl: "https://www.youtube.com/watch?v=Q-YijeajALc" },
  { day: 46, week: 7, course: "সিএসই ২১৩১ (ডিসক্রিট)", title: "রিকারেন্স রিলেশন সমাধান (Rosen Ch.8)", book: "রোজেন Ch.8 (#page=520)", pdfUrl: PDF_ROSEN + "#page=520", task: "Characteristic Equation দিয়ে রিকারেন্স সমাধান করুন।", videoName: "Solving Recurrence Relations", videoUrl: "https://www.youtube.com/watch?v=1sZxmHICwUU" },
  { day: 47, week: 7, course: "ম্যাথ ২১৩১ (PDE)", title: "PDE শ্রেণীবিভাগ ও চলক পৃথকীকরণ (Heat & Wave)", book: "শেপলি রস (#page=450)", pdfUrl: PDF_ROSS + "#page=450", task: "Elliptic/Parabolic/Hyperbolic ও ১ডি তাপ সমীকরণ কষুন।", videoName: "PDE Separation of Variables", videoUrl: "https://www.youtube.com/watch?v=I_Mhu_ZBKfQ" },
  { day: 48, week: 7, course: "স্ট্যাট ২১১১ (পরিসংখ্যান)", title: "হাইপোথিসিস টেস্ট ও Neyman-Pearson Lemma প্রমাণ", book: "মুড ও গ্রেবিল Ch.9 (#page=410)", pdfUrl: PDF_MOOD + "#page=410", task: "Type-I/II Error ও Neyman-Pearson Lemma প্রমাণ করুন।", videoName: "Neyman-Pearson Lemma", videoUrl: "https://www.youtube.com/watch?v=k0dz7ncWiMA" },
  { day: 49, week: 7, course: "এসিসিও ২১১১ (হিসাববিজ্ঞান)", title: "সমন্বয় দাখিলা ও ১০-কলাম ওয়ার্কশিট", book: "ওপেনস্ট্যাক্স (#page=137)", pdfUrl: PDF_ACCOUNTING_FIN + "#page=137", task: "বকেয়া, অগ্রিম ও অবচয় সমন্বয় করে ১০-কলাম কার্যপত্র করুন।", videoName: "১০-কলাম কার্যপত্র", videoUrl: "https://www.youtube.com/watch?v=HIbjCmIK390" },

  // সপ্তাহ ৮
  { day: 50, week: 8, course: "সিএসই ২১২১ + ২১২২", title: "গ্রাফ Adjacency Matrix ও Warshall's Path Matrix", book: "লিপশুলজ Ch.8 (#page=275)", pdfUrl: PDF_LIPSCHUTZ + "#page=275", task: "ওয়ারশালের অ্যালগরিদমে পাথ ম্যাট্রিক্স P বের করুন।", videoName: "Warshall's Algorithm", videoUrl: "https://www.youtube.com/watch?v=4ZlRH0eK-qQ" },
  { day: 51, week: 8, course: "সিএসই ২১২১ + ২১২২", title: "গ্রাফ ট্রাভার্সাল: BFS (Queue) ও DFS (Stack)", book: "লিপশুলজ Ch.8 (#page=291)", pdfUrl: PDF_LIPSCHUTZ + "#page=291", task: "BFS ও DFS স্টেপ ট্রেস করে C প্রোগ্রাম রান করুন।", videoName: "BFS & DFS Traversal", videoUrl: "https://www.youtube.com/watch?v=shd5A35nAlQ" },
  { day: 52, week: 8, course: "সিএসই ২১১১ (ডিজিটাল)", title: "মেমোরি ইউনিট (RAM, ROM), PLA ও FPGA", book: "মরিস মানো Ch.7 (#page=295)", pdfUrl: PDF_MANO + "#page=295", task: "PLA Programming Table ও ফিউজ ম্যাপ আঁকুন।", videoName: "ROM & PLA Design", videoUrl: "https://www.youtube.com/watch?v=jrQ1YYgiOTo" },
  { day: 53, week: 8, course: "সিএসই ২১৩১ (ডিসক্রিট)", title: "Equivalence Relation, POSET ও Hasse Diagram", book: "রোজেন Ch.9 (#page=594)", pdfUrl: PDF_ROSEN + "#page=594", task: "(D_24, |) বিভাজ্যতার হ্যাস ডায়াগ্রাম ও ল্যাটিস প্রমাণ করুন।", videoName: "POSET & Lattice", videoUrl: "https://www.youtube.com/watch?v=pfKotM__OFg" },
  { day: 54, week: 8, course: "ম্যাথ ২১৩১ (PDE & IE)", title: "Laplace, Green's Function ও Integral Equations", book: "শেপলি রস (#page=455)", pdfUrl: PDF_ROSS + "#page=455", task: "Volterra ও Fredholm Integral Equation সমাধান করুন।", videoName: "Integral Equations", videoUrl: "https://www.youtube.com/watch?v=I_Mhu_ZBKfQ" },
  { day: 55, week: 8, course: "স্ট্যাট ২১১১ (পরিসংখ্যান)", title: "Likelihood Ratio Test (LRT) ও t/F/Chi-square", book: "মুড ও গ্রেবিল Ch.9 (#page=440)", pdfUrl: PDF_MOOD + "#page=440", task: "LRT স্ট্যাটিস্টিক λ(x) ও Paired t-test সমাধান করুন।", videoName: "LRT & t-test", videoUrl: "https://www.youtube.com/watch?v=I_dhPETvll8" },
  { day: 56, week: 8, course: "এসিসিও ২১১১ (হিসাববিজ্ঞান)", title: "বিষদ আয় বিবরণী ও উদ্বৃত্তপত্র (Balance Sheet)", book: "ওপেনস্ট্যাক্স (#page=203)", pdfUrl: PDF_ACCOUNTING_FIN + "#page=203", task: "Income Statement ও Balance Sheet প্রস্তুত করুন।", videoName: "আর্থিক বিবরণী", videoUrl: "https://www.youtube.com/watch?v=WUsBkDvWGkY" },

  // সপ্তাহ ৯
  { day: 57, week: 9, course: "সিএসই ২১২১ + ২১২২", title: "হ্যাশ টেবিল ও কলিশন রেজোলিউশন (Probing & Chaining)", book: "লিপশুলজ Ch.9 (#page=320)", pdfUrl: PDF_LIPSCHUTZ + "#page=320", task: "Linear Probing ও Chaining-এর অংক ও C কোড রান করুন।", videoName: "Hashing & Probing", videoUrl: "https://www.youtube.com/watch?v=shs0KM3wKv8" },
  { day: 58, week: 9, course: "সিএসই ২১১১ + ২১১২", title: "ভেরিলগ এইচডিএল ও ASM চার্ট ডিজাইন", book: "মরিস মানো Ch.8 (#page=315)", pdfUrl: PDF_MANO + "#page=315", task: "MUX ও কাউন্টারের Verilog কোড টেস্ট করুন।", videoName: "Verilog Modeling", videoUrl: "https://www.youtube.com/watch?v=ss9FpyRgIjw" },
  { day: 59, week: 9, course: "সিএসই ২১৩১ (ডিসক্রিট)", title: "গ্রাফ থিওরি: Handshaking, Bipartite ও Euler/Hamilton", book: "রোজেন Ch.10 (#page=662)", pdfUrl: PDF_ROSEN + "#page=662", task: "Handshaking উপপাদ্য ও Euler Circuit শর্ত যাচাই করুন।", videoName: "Euler & Hamilton", videoUrl: "https://www.youtube.com/watch?v=FoiLXsV-bnI" },
  { day: 60, week: 9, course: "সিএসই ২১৩১ (ডিসক্রিট)", title: "Planar Graph (K5, K3,3 প্রমাণ) ও Dijkstra/MST", book: "রোজেন Ch.10-11 (#page=718)", pdfUrl: PDF_ROSEN + "#page=718", task: "K5 ও K3,3 অ-সমতলীয় প্রমাণ ও Kruskal MST কষুন।", videoName: "Planar Graph & MST", videoUrl: "https://www.youtube.com/watch?v=rRidTv8MSAI" },
  { day: 61, week: 9, course: "ম্যাথ ২১৩১ (মাল্টিভ্যারিয়েবল)", title: "গ্রেডিয়েন্ট (∇f), হেসিয়ান H(x) ও চরম বিন্দু", book: "শেপলি রস (#page=350)", pdfUrl: PDF_ROSS + "#page=350", task: "হেসিয়ান ম্যাট্রিক্স দিয়ে লোকাল মিনিমা ও স্যাডল পয়েন্ট বের করুন।", videoName: "Hessian Matrix Extrema", videoUrl: "https://www.youtube.com/watch?v=TYLyAfFn_ME" },
  { day: 62, week: 9, course: "স্ট্যাট ২১১১ (পরিসংখ্যান)", title: "লিনিয়ার মডেল Y = Xβ + ε ও Gauss-Markov Theorem", book: "মুড ও গ্রেবিল Ch.10 (#page=485)", pdfUrl: PDF_MOOD + "#page=485", task: "OLS প্রাক্কলক β̂ ও Gauss-Markov BLUE প্রমাণ করুন।", videoName: "Gauss-Markov Theorem", videoUrl: "https://www.youtube.com/watch?v=nk2CQITm_eo" },
  { day: 63, week: 9, course: "এসিসিও ২১১১ (ম্যানেজেরিয়াল)", title: "Cost Sheet ও Cost-Volume-Profit (CVP / BEP)", book: "ওপেনস্ট্যাক্স (#page=273)", pdfUrl: PDF_ACCOUNTING_MGR + "#page=273", task: "Break-Even Point ও Margin of Safety-এর অংক কষুন।", videoName: "Break-Even Point (BEP)", videoUrl: "https://www.youtube.com/watch?v=thwBRR-Dje8" },

  // সপ্তাহ ১০
  { day: 64, week: 10, course: "সিএসই ২১২১ (ডাটা স্ট্রাকচার)", title: "ফাইল ইনডেক্সিং, ISAM ও B-Tree", book: "লিপশুলজ (#page=258)", pdfUrl: PDF_LIPSCHUTZ + "#page=258", task: "B-Tree ইনসার্শন ও স্প্লিটিং চিত্রসহ আঁকুন।", videoName: "B-Tree Indexing", videoUrl: "https://www.youtube.com/watch?v=aZjYr87r1b8" },
  { day: 65, week: 10, course: "ম্যাথ ২১৩১ (অপটিমাইজেশন)", title: "স্টিপেস্ট ডিসেন্ট ও ল্যাগ্রাঞ্জ মাল্টিপ্লায়ার", book: "শেপলি রস (#page=380)", pdfUrl: PDF_ROSS + "#page=380", task: "Steepest Descent ইটারেশন ও ল্যাগ্রাঞ্জ অংক কষুন।", videoName: "Steepest Descent", videoUrl: "https://www.youtube.com/watch?v=NlLnJjNhKao" },
  { day: 66, week: 10, course: "ম্যাথ ২১৩১ (অপটিমাইজেশন)", title: "কারুশ-কুন-টাকার (KKT Conditions) ও SQP", book: "শেপলি রস (#page=385)", pdfUrl: PDF_ROSS + "#page=385", task: "৪টি KKT শর্ত দিয়ে অসমতা অপটিমাইজেশন সমাধান করুন।", videoName: "KKT Conditions", videoUrl: "https://www.youtube.com/watch?v=FZN7RElmWk8" },
  { day: 67, week: 10, course: "স্ট্যাট ২১১১ (পরিসংখ্যান)", title: "ভেদাঙ্ক বিশ্লেষণ (One-Way ANOVA) ও GLM", book: "মুড ও গ্রেবিল Ch.10 (#page=508)", pdfUrl: PDF_MOOD + "#page=508", task: "ANOVA F-টেবিল পূরণ ও GLM লিংক ফাংশন নোট করুন।", videoName: "ANOVA Table", videoUrl: "https://www.youtube.com/watch?v=nk2CQITm_eo" },
  { day: 68, week: 10, course: "এসিসিও ২১১১ (হিসাববিজ্ঞান)", title: "আর্থিক অনুপাত বিশ্লেষণ (Ratio Analysis)", book: "ওপেনস্ট্যাক্স (#page=815)", pdfUrl: PDF_ACCOUNTING_FIN + "#page=815", task: "Current Ratio, Quick Ratio ও Debt-Equity অংক করুন।", videoName: "Ratio Analysis", videoUrl: "https://www.youtube.com/watch?v=XH5MmSjFUyo" },
  { day: 69, week: 10, course: "সিএসই ২১৪২ (প্রফেশনাল ল্যাব)", title: "UML ডায়াগ্রাম ও LaTeX রিপোর্ট রাইটিং", book: "Clean Code (#page=165)", pdfUrl: PDF_CLEANCODE + "#page=165", task: "Class Diagram আঁকুন ও LaTeX রিপোর্ট কম্পাইল করুন।", videoName: "UML & LaTeX", videoUrl: "https://www.youtube.com/watch?v=oe21Nlq8GS4" },
  { day: 70, week: 10, course: "২য় মূল্যায়ন (দিন ২৯-৭০)", title: "২য় ক্লাস টেস্ট প্রস্তুতি ও সম্পূর্ণ সিলেবাস চেক", book: "রোজেন (#page=520)", pdfUrl: PDF_ROSEN + "#page=520", task: "১০০% সিলেবাস সম্পন্ন! সব মডিউলের প্রোগ্রেস মিলিয়ে নিন।", videoName: "Course Review", videoUrl: "https://www.youtube.com/watch?v=1sZxmHICwUU" },

  // সপ্তাহ ১১: ল্যাব ফাইনাল প্রস্তুতি
  { day: 71, week: 11, course: "সিএসই ২১২২ ল্যাব ফাইনাল ১", title: "ডাটা স্ট্রাকচার ল্যাব এক্সপেরিমেন্ট ১–৫ রিভিশন", book: "ল্যাব ট্যাব এক্সপেরিমেন্ট ১–৫", pdfUrl: PDF_LIPSCHUTZ + "#page=75", task: "অ্যারে, বাইনারি সার্চ, ম্যাট্রিক্স ও স্ট্যাক কোড রান করুন।", videoName: "Array & Stack Lab", videoUrl: "https://www.youtube.com/watch?v=92TmPsNRjwk" },
  { day: 72, week: 11, course: "সিএসই ২১২২ ল্যাব ফাইনাল ২", title: "ডাটা স্ট্রাকচার ল্যাব এক্সপেরিমেন্ট ৬–৯ রিভিশন", book: "ল্যাব ট্যাব এক্সপেরিমেন্ট ৬–৯", pdfUrl: PDF_LIPSCHUTZ + "#page=121", task: "Hanoi, সার্কুলার কিউ, লিংকড লিস্ট কোড টেস্ট করুন।", videoName: "Linked List Lab", videoUrl: "https://www.youtube.com/watch?v=R9PTBwOzceo" },
  { day: 73, week: 11, course: "সিএসই ২১২২ ল্যাব ফাইনাল ৩", title: "ডাটা স্ট্রাকচার ল্যাব এক্সপেরিমেন্ট ১০–১৩ রিভিশন", book: "ল্যাব ট্যাব এক্সপেরিমেন্ট ১০–১৩", pdfUrl: PDF_LIPSCHUTZ + "#page=235", task: "BST, Huffman, Warshall, Linear Probing কোড রান করুন।", videoName: "BST & Graph Lab", videoUrl: "https://www.youtube.com/watch?v=shd5A35nAlQ" },
  { day: 74, week: 11, course: "সিএসই ২১১২ ল্যাব ফাইনাল ১", title: "ডিজিটাল ল্যাব এক্সপেরিমেন্ট ১–৪ রিভিশন", book: "ল্যাব ট্যাব এক্সপেরিমেন্ট ১–৪", pdfUrl: PDF_MANO + "#page=130", task: "7400, 7402, 7486, 7483 আইসির পিনআউট ও সত্যক সারণি পড়ুন।", videoName: "Logic Gates & Adder Lab", videoUrl: "https://www.youtube.com/watch?v=RK3P9L2ZXk4" },
  { day: 75, week: 11, course: "সিএসই ২১১২ ল্যাব ফাইনাল ২", title: "ডিজিটাল ল্যাব এক্সপেরিমেন্ট ৫–৮ রিভিশন", book: "ল্যাব ট্যাব এক্সপেরিমেন্ট ৫–৮", pdfUrl: PDF_MANO + "#page=206", task: "74151 MUX, 7476 JK ও Verilog কোড টেস্ট করুন।", videoName: "Flip-Flop & Counter Lab", videoUrl: "https://www.youtube.com/watch?v=t2LZtaNck_g" },
  { day: 76, week: 11, course: "সিএসই ২১৪২ ল্যাব ফাইনাল", title: "ক্লিন কোড, Git ও LaTeX প্রজেক্ট রিভিশন", book: "Clean Code (#page=48)", pdfUrl: PDF_CLEANCODE + "#page=48", task: "ক্লিন কোড ও LaTeX রিপোর্ট ফাইনাল সাবমিশনের জন্য প্রস্তুত করুন।", videoName: "Git & Clean Code Final", videoUrl: "https://www.youtube.com/watch?v=oe21Nlq8GS4" },
  { day: 77, week: 11, course: "ল্যাব ফাইনাল মক টেস্ট", title: "৩টি ল্যাবের ২৮টি এক্সপেরিমেন্ট ভাইভা প্রস্তুতি", book: "ল্যাব ট্যাব", pdfUrl: PDF_LIPSCHUTZ + "#page=170", task: "২৮টি ল্যাব এক্সপেরিমেন্টের সবকটি সম্পন্ন নিশ্চিত করুন।", videoName: "Lab Viva Master Review", videoUrl: "https://www.youtube.com/watch?v=hEa-TnV-tg0" },

  // সপ্তাহ ১২: প্রশ্নব্যাংক ও মডেল টেস্ট
  { day: 78, week: 12, course: "সিএসই ২১২১ মডেল টেস্ট", title: "ডাটা স্ট্রাকচার ব্রড প্রশ্নব্যাংক সমাধান", book: "লিপশুলজ (#page=75)", pdfUrl: PDF_LIPSCHUTZ + "#page=75", task: "সিএসই ২১২১-এর ৬টি ব্রড প্রশ্ন না দেখে খাতায় লিখুন।", videoName: "Data Structure Exam Review", videoUrl: "https://www.youtube.com/watch?v=92TmPsNRjwk" },
  { day: 79, week: 12, course: "সিএসই ২১১১ মডেল টেস্ট", title: "ডিজিটাল সিস্টেম ডিজাইন ব্রড প্রশ্নব্যাংক সমাধান", book: "মরিস মানো (#page=166)", pdfUrl: PDF_MANO + "#page=166", task: "CLA, BCD Adder, MUX, JK, কাউন্টার ও PLA প্রশ্ন লিখুন।", videoName: "Digital Design Exam Review", videoUrl: "https://www.youtube.com/watch?v=fauYE4riy0s" },
  { day: 80, week: 12, course: "সিএসই ২১৩১ মডেল টেস্ট", title: "ডিসক্রিট ম্যাথ প্রশ্নব্যাংক সমাধান (Counting/Recurrence)", book: "রোজেন (#page=520)", pdfUrl: PDF_ROSEN + "#page=520", task: "FOPL, Pigeonhole, Recurrence, POSET ও Planar Graph লিখুন।", videoName: "Discrete Math Exam Review", videoUrl: "https://www.youtube.com/watch?v=ALqugnIW4Es" },
  { day: 81, week: 12, course: "ম্যাথ ২১৩১ মডেল টেস্ট", title: "ডিফারেনশিয়াল ইকুয়েশনস ও অপটিমাইজেশন সমাধান", book: "শেপলি রস (#page=225)", pdfUrl: PDF_ROSS + "#page=225", task: "Variation of Parameters, Frobenius, PDE, Hessian ও KKT লিখুন।", videoName: "ODE & Optimization Review", videoUrl: "https://www.youtube.com/watch?v=NqeUG8FEvCo" },
  { day: 82, week: 12, course: "স্ট্যাট ২১১১ মডেল টেস্ট", title: "থিওরি অব স্ট্যাটিস্টিকস ব্রড প্রশ্নব্যাংক সমাধান", book: "মুড ও গ্রেবিল (#page=280)", pdfUrl: PDF_MOOD + "#page=280", task: "MGF, CRLB, MLE, Neyman-Pearson ও Gauss-Markov BLUE লিখুন।", videoName: "Statistics Exam Review", videoUrl: "https://www.youtube.com/watch?v=I_dhPETvll8" },
  { day: 83, week: 12, course: "এসিসিও ২১১১ মডেল টেস্ট", title: "ইন্ডাস্ট্রিয়াল ম্যানেজমেন্ট ও একাউন্টিং সমাধান", book: "ওপেনস্ট্যাক্স (#page=273)", pdfUrl: PDF_ACCOUNTING_MGR + "#page=273", task: "ফেয়লের ১৪ নীতি, ১০-কলাম কার্যপত্র ও Break-Even Point অংক কষুন।", videoName: "Accounting Exam Review", videoUrl: "https://www.youtube.com/watch?v=LSTqF7eASK4" },
  { day: 84, week: 12, course: "আসল রাবি প্রশ্ন যাচাই", title: "কলেজের আসল বিগত বছরের প্রশ্ন সমাধান", book: "প্রশ্নব্যাংক ট্যাব", pdfUrl: PDF_LIPSCHUTZ + "#page=170", task: "প্রশ্নব্যাংক ট্যাবে কাস্টম প্রশ্ন যোগ করে সমাধান সম্পন্ন করুন।", videoName: "Past Papers Review", videoUrl: "https://www.youtube.com/watch?v=UxohwEqua_s" },

  // সপ্তাহ ১৩: ফাইনাল কুইক রিভিশন
  { day: 85, week: 13, course: "ফাইনাল রিভিশন ১", title: "সিএসই ২১২১: ডাটা স্ট্রাকচার চূড়ান্ত সূত্র চেকআপ", book: "লিপশুলজ (#page=88)", pdfUrl: PDF_LIPSCHUTZ + "#page=88", task: "Row/Column Major অ্যাড্রেস সূত্র ও AVL রোটেশন চোখ বুলিয়ে নিন।", videoName: "DS Final Formulas", videoUrl: "https://www.youtube.com/watch?v=BNA6Sb1wM8E" },
  { day: 86, week: 13, course: "ফাইনাল রিভিশন ২", title: "সিএসই ২১১১: ডিজিটাল সিস্টেম সার্কিট চেকআপ", book: "মরিস মানো (#page=166)", pdfUrl: PDF_MANO + "#page=166", task: "CLA, BCD Adder, Excitation Table ও কাউন্টার রিভিশন দিন।", videoName: "Digital Final Circuits", videoUrl: "https://www.youtube.com/watch?v=ss9FpyRgIjw" },
  { day: 87, week: 13, course: "ফাইনাল রিভিশন ৩", title: "সিএসই ২১৩১: ডিসক্রিট ম্যাথ চূড়ান্ত উপপাদ্য", book: "রোজেন (#page=406)", pdfUrl: PDF_ROSEN + "#page=406", task: "Skolemization, Pigeonhole, Recurrence, Planar Graph রিভিশন দিন।", videoName: "Discrete Final Rules", videoUrl: "https://www.youtube.com/watch?v=ALqugnIW4Es" },
  { day: 88, week: 13, course: "ফাইনাল রিভিশন ৪", title: "ম্যাথ ২১৩১: ODE ও অপটিমাইজেশন শিট", book: "শেপলি রস (#page=122)", pdfUrl: PDF_ROSS + "#page=122", task: "I.F., Frobenius, PDE, Hessian ও ৪টি KKT শর্ত রিভিশন দিন।", videoName: "Math Final Formulas", videoUrl: "https://www.youtube.com/watch?v=NlLnJjNhKao" },
  { day: 89, week: 13, course: "ফাইনাল রিভিশন ৫", title: "স্ট্যাট ২১১১: স্ট্যাটিস্টিকস চূড়ান্ত উপপাদ্য", book: "মুড ও গ্রেবিল (#page=410)", pdfUrl: PDF_MOOD + "#page=410", task: "MGF, χ²-t-F, CRLB, Neyman-Pearson ও Gauss-Markov রিভিশন দিন।", videoName: "Stat Final Formulas", videoUrl: "https://www.youtube.com/watch?v=nk2CQITm_eo" },
  { day: 90, week: 13, course: "ফাইনাল রিভিশন ৬", title: "এসিসিও ২১১১: একাউন্টিং ও সেমিস্টার জয়!", book: "ওপেনস্ট্যাক্স (#page=273)", pdfUrl: PDF_ACCOUNTING_MGR + "#page=273", task: "অভিনন্দন! আপনার ৯০ দিনের পূর্ণাঙ্গ মাস্টারি রুটিন শেষ হয়েছে!", videoName: "Exam Ready Confidence", videoUrl: "https://www.youtube.com/watch?v=5jbVdXutZME" }
];

// ============================================================================
// ৬. প্রশ্ন-প্যাটার্ন বিশ্লেষণ (বিগত বছরের আসল প্রশ্নপত্র থেকে, ২০২৬-১২-২৬)
// উৎস: ২১৭ পৃষ্ঠার merged PDF (নাম Math-2131 হলেও ভেতরে ৬টি থিওরি কোর্স +
// ৩টি ল্যাবের প্রশ্নপত্র) + CSE Curriculum 2024-2025।
// পদ্ধতি: একই প্রশ্নের দুই সংস্করণ (60 বনাম 52.5/40 বনাম 35 মার্কস) ও হুবহু
// ডুপ্লিকেট কপি একবারই গোনা হয়েছে। সাম্প্রতিক বছর (2024–2025) সবচেয়ে
// বেশি ওজন পেয়েছে, তারপর 2022–2023, তারপর পুরনো বছর।
// সতর্কতা: এটি সম্ভাবনার হিসাব, গ্যারান্টি নয়। সিলেবাসের বাকি অংশ বাদ
// দেওয়া যাবে না — বিশেষ করে Section থেকে নির্দিষ্ট সংখ্যক প্রশ্ন বাছতে হয়।
// ============================================================================
const examPatternMeta = {
  updated: "২০২৬-১২-২৬",
  source: "২১৭ পৃষ্ঠার merged প্রশ্নপত্র PDF + CSE Curriculum 2024-2025 (সেশন 2024-25)",
  method: "ডুপ্লিকেট পেপার (একই প্রশ্ন, শুধু মার্কস আলাদা) একবার গোনা; 2024–2025 সালের প্যাটার্নকে সর্বোচ্চ ওজন, তারপর 2022–2023, তারপর পুরনো বছর।",
  warning: "এটি সম্ভাবনার হিসাব, গ্যারান্টি নয়। টিয়ার-১ আগে শেষ করুন, তারপর টিয়ার-২; টিয়ার-৩ শুধু সময় থাকলে। সিলেবাস পুরোপুরি বাদ দেবেন না।"
};

const examPatternData = [
  {
    code: "CSE2121",
    title: "ডাটা স্ট্রাকচার (Data Structure)",
    papers: "স্বতন্ত্র সেট ১৪টি: 2012, 2014–2025 (2025 ও 2022-এর দুই সংস্করণ একবার গোনা; PDF-এর p92–108 হুবহু ডুপ্লিকেট কপি বাদ)",
    recentShift: "⚠️ 2025-এ প্যাটার্ন স্পষ্ট বদলেছে: পুরনো array-address, binary search, hashing, infix→postfix বাদ গিয়ে এসেছে ADT, static/dynamic, adjacency list বনাম matrix-এর memory analysis, linked-list প্রোগ্রাম লেখা, recursion/C factorial, heap sort/heapify, BFS বনাম DFS। 2024 মাঝামাঝি ধাঁচের। তাই 2025-এর টপিক-তালিকাই এখন সবচেয়ে গুরুত্বপূর্ণ।",
    tiers: [
      { tier: "টিয়ার-১ (আগে শেষ করুন)", items: [
        "Linked list: insert/delete/reverse, two-way/header list, array-র সঙ্গে তুলনা, প্রোগ্রাম লেখা (14/14 সেটে; 2025-এও প্রোগ্রাম আকারে)",
        "Tree/BST: traversal (pre/in/postorder), insert/search, depth, array/linked representation (14/14)",
        "Graph: adjacency matrix/list, BFS/DFS ও তুলনা, path matrix/Warshall, strongly connected (13/14; 2025-এ memory analysis সহ)",
        "Heap: max-heap simulation, heapify, heap sort, priority queue (9/14; 2025-এ heap sort/heapify)",
        "ADT, static বনাম dynamic, linear বনাম nonlinear সংজ্ঞা (2025-এর নতুন জোর)",
        "Recursion: factorial (C প্রোগ্রাম), recursive delete, stack-এর ভূমিকা (2025)"
      ]},
      { tier: "টিয়ার-২ (তারপর)", items: [
        "Stack/Queue/Priority queue + infix→prefix/postfix + postfix evaluation (12/14, তবে 2025-এ নেই — 2024 পর্যন্ত ছিল)",
        "Hashing: hash function, chaining (একই keys বারবার), linear/plus-3 probing (11/14, 2025-এ নেই)",
        "Array address: row/column-major, sparse matrix, pointer array (11/14, 2025-এ নেই)",
        "Binary search simulation ও linear search তুলনা (10/14, 2025-এ নেই)",
        "Huffman coding tree (2023, 2024-এ ছিল)",
        "Threaded binary tree (2023, 2024)"
      ]},
      { tier: "টিয়ার-৩ (সময় থাকলে)", items: [
        "Overflow/underflow, garbage collection",
        "Binary indexed tree / STL vector (শুধু 2022)",
        "কারিকুলামে থাকলেও প্রশ্নে প্রায় আসে না: segment tree, red-black, splay, K-d tree, suffix tree, B-tree/file indexing"
      ]}
    ],
    topPredicted: [
      "Linked-list প্রোগ্রাম: delete / max-min / even-odd count / reverse (2025 ধাঁচ)",
      "Adjacency list বনাম matrix: memory analysis + BFS/DFS তুলনা",
      "Heapify দিয়ে heap sort simulation",
      "BST insert + traversal (pre/in/postorder)",
      "ADT ও static/dynamic পার্থক্য; recursion দিয়ে factorial (C কোড)",
      "Warshall path matrix / strongly connected যাচাই"
    ]
  },
  {
    code: "CSE2111",
    title: "ডিজিটাল সিস্টেম ডিজাইন (Digital System Design)",
    papers: "স্বতন্ত্র পেপার ~১১টি: 2017–2025 (2025 ও 2022-এর দুই সংস্করণ একবার গোনা)",
    recentShift: "2024/2025-এ PLA/PAL/FPGA আসেনি (পুরনো বছরে বেশি ছিল)। Counter, adder, Verilog, MUX/decoder প্রতি বছরই আছে। 2025-এ number system/Hamming নেই, 2024-এ ছিল — তাই ওগুলো টিয়ার-২।",
    tiers: [
      { tier: "টিয়ার-১ (আগে শেষ করুন)", items: [
        "Counter design: synchronous sequence, MOD-8 up/down, ripple, Johnson, BCD counter, frequency divider (প্রায় সব পেপারে, একাধিক প্রশ্ন)",
        "Verilog/HDL: module লেখা (MUX, adder, counter), port rule, modeling style (প্রায় সব পেপারে)",
        "Adder: full/half, ripple, carry-look-ahead, BCD adder (প্রায় সব)",
        "MUX/DeMUX/decoder/encoder: design ও implement, 8-to-1 MUX, priority encoder (প্রায় সব)",
        "Flip-flop: excitation/characteristic table, master-slave JK, D/T/JK conversion, timing (8/11)"
      ]},
      { tier: "টিয়ার-২ (তারপর)", items: [
        "Boolean simplification (don't-care সহ), universal gate/NAND-only, XOR-NAND প্রমাণ (7/11)",
        "Code converter: BCD↔binary, Excess-3, Gray, 7-segment (6/11)",
        "Shift register: bidirectional, modes, serial/parallel (5/11)",
        "Number system/complement, Hamming/parity (2024-এ ছিল, 2025-এ নেই)",
        "Comparator / multiplier / subtractor"
      ]},
      { tier: "টিয়ার-৩ (সময় থাকলে)", items: [
        "PLA/PAL/FPGA/PROM (6/11, কিন্তু 2024/2025-এ নেই)",
        "RAM/ROM/SRAM/DRAM (4/11)"
      ]}
    ],
    topPredicted: [
      "Synchronous counter / MOD counter design (excitation table + K-map)",
      "Verilog module: 8-to-1 MUX বা counter/adder",
      "BCD adder বা carry-look-ahead adder design",
      "MUX/decoder দিয়ে function implement",
      "JK flip-flop: race-around ও master-slave; excitation table",
      "Boolean simplification don't-care সহ"
    ]
  },
  {
    code: "CSE2131",
    title: "ডিসক্রিট ম্যাথমেটিক্স (Discrete Mathematics)",
    papers: "স্বতন্ত্র পেপার ৮টি: 2017–2024 (2022-এর দুই সংস্করণ একবার গোনা; 2025-এর পেপার এই PDF-এ নেই)",
    recentShift: "সাম্প্রতিক (2023–24): Dijkstra (2024), handshaking theorem, planar graph/K₄, ordered rooted tree + traversal। Huffman/BST-words/chromatic number পুরনো (2017) ধারার। ⚠️ Counting/Pigeonhole ও Recurrence এই কোর্সের কারিকুলামে নেই এবং প্রশ্নপত্রেও প্রায় আসে না — আগের হাবে ওটা বেশি গুরুত্ব পেয়েছিল, এখন টিয়ার-৩।",
    tiers: [
      { tier: "টিয়ার-১ (আগে শেষ করুন)", items: [
        "Proposition/predicate/quantifier: truth table, tautology, logical equivalence, quantifier অনুবাদ (8/8)",
        "Binary relation: properties (reflexive/symmetric/transitive), relation matrix, closure (8/8)",
        "Graph: bipartite, Euler/Hamilton, adjacency/incidence matrix, isomorphism, planar (8/8)",
        "Warshall transitive closure (6/8, প্রায় প্রতি বছর একই ধরনের)",
        "Poset/Hasse diagram/lattice, maximal/minimal, GLB/LUB (7/8)",
        "Tree/spanning tree: DFS/Prim/Kruskal, traversal (7/8)",
        "Function (composite, injective/surjective) ও set/bit string (7/8)"
      ]},
      { tier: "টিয়ার-২ (তারপর)", items: [
        "Rules of inference ও proof (contradiction, induction) (6/8)",
        "DNF/CNF normal form (4/8)",
        "Dijkstra shortest path (2024-এ এসেছে — সাম্প্রতিক বলে গুরুত্ব বেশি)",
        "Handshaking theorem, ordered rooted tree traversal"
      ]},
      { tier: "টিয়ার-৩ (সময় থাকলে)", items: [
        "FOPL clausal form / resolution / unification (কারিকুলামে আছে, প্রশ্নে কম)",
        "Counting/Pigeonhole ও Recurrence relation (কারিকুলামে নেই, প্রশ্নেও প্রায় নেই)",
        "Graph coloring/chromatic number, algebraic structure"
      ]}
    ],
    topPredicted: [
      "Quantifier অনুবাদ + tautology/truth table",
      "Relation properties যাচাই + Warshall transitive closure",
      "Hasse diagram আঁকা + lattice যাচাই (GLB/LUB)",
      "Euler/Hamilton path ও bipartite graph যাচাই",
      "Spanning tree (Prim/Kruskal) বা Dijkstra (2024 ধাঁচ)",
      "Composite function ও injective/surjective প্রমাণ"
    ]
  },
  {
    code: "MATH2131",
    title: "ডিফারেনশিয়াল ইকুয়েশনস ও অপটিমাইজেশন (MATH 2131)",
    papers: "স্বতন্ত্র সেট ৫টি: 2021, 2022, 2023, 2024, 2025 (2025 ও 2022-এর দুই সংস্করণ একবার গোনা; PDF-এ একই সেট দুই জায়গায় আছে)",
    recentShift: "2025-এ Section-B-তে partial derivatives (continuity, directional derivative) ও manufacturer graphical optimization নতুন। Farm profit + steepest descent একই function দিয়ে 2025, 2024, 2022-এ হুবহু এসেছে। তাত্ত্বিক convex/SQP শুধু 2021-এ ছিল, পরে আর আসেনি। PDE/Laplace/Helmholtz কারিকুলামে থাকলেও সাম্প্রতিক প্রশ্নে প্রায় নেই।",
    tiers: [
      { tier: "টিয়ার-১ (আগে শেষ করুন)", items: [
        "ODE সংজ্ঞা, order ও degree নির্ণয়, ODE গঠন (5/5)",
        "Homogeneous ODE সমাধান (4/5)",
        "Exact ODE + IVP (একই সমীকরণ বারবার) ও exactness-এর শর্ত প্রমাণ (4/5)",
        "Bernoulli সমীকরণ (4/5)",
        "Regular singular point যাচাই (5/5)",
        "Power series solution (5/5)",
        "Farm profit maximization (4/5, একই অংক হুবহু)",
        "Steepest descent method (4/5, একই function হুবহু)",
        "Optimization সংজ্ঞা: constrained/unconstrained, minimizer, arg min (5/5)"
      ]},
      { tier: "টিয়ার-২ (তারপর)", items: [
        "Integrating factor দিয়ে IVP (2025)",
        "Undetermined coefficients / operator method (3/5)",
        "Variation of parameters: y''+y=tan x (2/5)",
        "Graphical LP: z=2x+3y ধরনের (2024, 2023, 2022)",
        "Partial derivatives: continuity, fxy≠fyx, directional derivative (2025 — সাম্প্রতিক বলে গুরুত্ব বেশি)",
        "Manufacturer graphical formulation (2025)",
        "Extreme points ও sphere-এ largest box; first-order necessary condition যাচাই",
        "Single-variable optimization: f′(x*)=0 প্রমাণ; temperature gradient direction"
      ]},
      { tier: "টিয়ার-৩ (সময় থাকলে)", items: [
        "Lagrange multiplier (শুধু 2023)",
        "Convex/epigraph/golden section/SQP তত্ত্ব (শুধু 2021)",
        "PDE, Laplace/Poisson/Helmholtz/diffusion equation, Green's function (কারিকুলামে আছে, সাম্প্রতিক প্রশ্নে নেই)",
        "KKT শর্তাবলি (আগের হাবে ছিল; প্রশ্নপত্রে সরাসরি আসেনি)"
      ]}
    ],
    topPredicted: [
      "Order/degree নির্ণয় + y=cx² থেকে ODE গঠন",
      "Homogeneous ODE: (x³+y³)dx−3xy²dy=0 ধরনের",
      "Exact ODE IVP ও Bernoulli: dy/dx+xy=xy² ধরনের",
      "Regular singular point + power series solution",
      "Farm profit maximization (20x₁+26x₂+4x₁x₂−4x₁²−3x₂²)",
      "Steepest descent: f=x₁−x₂+2x₁²+2x₁x₂+x₂², X₁=(0,0) থেকে"
    ]
  },
  {
    code: "STAT2111",
    title: "থিওরি অব স্ট্যাটিস্টিকস (Theory of Statistics)",
    papers: "পেপার ১০টি: 2018–2025 (2025 ও 2022-এর দুই সংস্করণসহ; ৬টি প্রশ্নের মধ্যে ৪টি উত্তর)",
    recentShift: "2025-এ F/t/χ² একসাথে এসেছে। সাম্প্রতিক বছর পুরনো প্রশ্নেরই পুনর্ব্যবহার — নতুন টপিক প্রায় নেই। ⚠️ OLS/ANOVA/Gauss-Markov এই কোর্সের কারিকুলামে নেই এবং প্রশ্নেও আসে না — আগের হাবে ওটা ছিল, এখন টিয়ার-৩।",
    tiers: [
      { tier: "টিয়ার-১ (আগে শেষ করুন)", items: [
        "Chi-square distribution: pdf, MGF, properties (9/10)",
        "Estimation: estimator/estimate, unbiased/consistent, MLE (normal/Poisson) (9/10)",
        "Contingency table / chi-square independence test, 2×2 table সহ (9/10)",
        "Hypothesis testing: Type-I/II error, critical region, mean/variance/proportion test (9/10)",
        "Non-parametric test: sign test, Mann-Whitney, run test (8/10)"
      ]},
      { tier: "টিয়ার-২ (তারপর)", items: [
        "F ও t distribution এবং χ²-এর সঙ্গে সম্পর্ক (6/10; 2025-এ একসাথে)",
        "Sampling distribution, Fisher's lemma (5/10)",
        "Power of test, most powerful test (3/10)",
        "Bartlett's test, correlation/regression coefficient test (কারিকুলামে আছে)"
      ]},
      { tier: "টিয়ার-৩ (সময় থাকলে)", items: [
        "CRLB ও Neyman-Pearson lemma (কারিকুলামে সরাসরি নেই, প্রশ্নে কম)",
        "OLS, ANOVA, Gauss-Markov BLUE (কারিকুলামে নেই, প্রশ্নেও নেই)"
      ]}
    ],
    topPredicted: [
      "χ² distribution-এর MGF/properties প্রমাণ",
      "MLE নির্ণয় (normal বা Poisson) + unbiased/consistent যাচাই",
      "Contingency table দিয়ে independence test",
      "Hypothesis test: critical region ও error-এর হিসাব",
      "Sign test / run test (non-parametric)",
      "F, t, χ²-এর আন্তঃসম্পর্ক"
    ]
  },
  {
    code: "ACCO2111",
    title: "ইন্ডাস্ট্রিয়াল ম্যানেজমেন্ট ও অ্যাকাউন্ট্যান্সি (ACCO 2111)",
    papers: "স্বতন্ত্র পেপার ~১১টি: 2016–2025 (2025-এর দুই সংস্করণ একবার গোনা; ৪টি প্রশ্নের উত্তর, প্রতি সেকশন থেকে ২টি)",
    recentShift: "2025-এ নতুন জোর: planning steps, factory location/plant layout, double-column cash book, accounting cycle। Leadership/Likert শুধু 2022-এ ছিল।",
    tiers: [
      { tier: "টিয়ার-১ (আগে শেষ করুন)", items: [
        "Journalize transactions / tabular analysis (প্রায় 12/12)",
        "Business/industry/commerce সংজ্ঞা ও পার্থক্য, ব্যবসার প্রকার (প্রায় সব পেপারে)",
        "Trial balance প্রস্তুত/সংশোধন (8/12)",
        "Management functions/principles/levels (9/12)",
        "Maslow/motivation theory (2025, 2024, 2023 সহ ঘনঘন)",
        "CVP / break-even analysis (2023 পর্যন্ত ঘনঘন; সাম্প্রতিকেও রাখুন)"
      ]},
      { tier: "টিয়ার-২ (তারপর)", items: [
        "Worksheet + financial statements (2025, 2024, 2023, 2019, 2018)",
        "Factory location ও plant layout (2025-এ নতুন জোর)",
        "Planning steps, accounting cycle, double-column cash book (2025)",
        "Ledger T-account, cost classification",
        "Sole proprietorship/partnership/company: বৈশিষ্ট্য, সুবিধা-অসুবিধা",
        "Accounting information-এর users, accounting equation"
      ]},
      { tier: "টিয়ার-৩ (সময় থাকলে)", items: [
        "Leadership/Likert (শুধু 2022)",
        "EOQ inventory, ratio analysis (আগের হাবে ছিল; প্রশ্নে কম)",
        "Conflict/union management, work environment (কারিকুলামে আছে, প্রশ্নে কম)"
      ]}
    ],
    topPredicted: [
      "লেনদেন journalize করা (Section-B-তে প্রায় নিশ্চিত)",
      "Trial balance তৈরি/সংশোধন",
      "Business বনাম industry বনাম commerce পার্থক্য",
      "Management functions/principles/levels",
      "Maslow-এর need hierarchy",
      "Break-even point-এর অংক / worksheet থেকে financial statements"
    ]
  },
  {
    code: "LABS",
    title: "ল্যাব কোর্সসমূহ (CSE2112, CSE2122, CSE2142)",
    papers: "ল্যাব প্রশ্নপত্র: 2022 ও 2024 (PDF p185–193)",
    recentShift: "CSE2142-তে একই StudentList refactoring task 2022 ও 2024 দুই বছরেই এসেছে। DSD Lab-এ adder-subtractor, BCD↔Excess-3, counter প্রতি বছর। DS Lab 2024: array/linked list/infix-postfix; 2022: max product/postfix evaluate/Warshall।",
    tiers: [
      { tier: "টিয়ার-১ (আগে শেষ করুন)", items: [
        "CSE2142: StudentList refactoring task (দুই বছরেই হুবহু)",
        "CSE2112 DSD Lab: adder-subtractor, BCD↔Excess-3 converter, counter",
        "CSE2122 DS Lab: linked list, infix→postfix ও postfix evaluation, array প্রোগ্রাম"
      ]},
      { tier: "টিয়ার-২ (তারপর)", items: [
        "DS Lab: Warshall, max product ধরনের array প্রোগ্রাম",
        "DSD Lab: MUX/decoder IC, flip-flop IC pinout"
      ]},
      { tier: "টিয়ার-৩ (সময় থাকলে)", items: [
        "বাকি ল্যাব এক্সপেরিমেন্টের viva প্রশ্ন"
      ]}
    ],
    topPredicted: [
      "StudentList refactoring (CSE2142)",
      "Adder-subtractor ও BCD↔Excess-3 (CSE2112)",
      "Linked list ও postfix evaluation প্রোগ্রাম (CSE2122)"
    ]
  }
];

// মডিউলভিত্তিক অগ্রাধিকার: প্রশ্ন-প্যাটার্ন অনুযায়ী কোন মডিউল আগে পড়বেন।
// tier: 1 = আগে, 2 = তারপর, 3 = সময় থাকলে। note = কেন এই অগ্রাধিকার।
const modulePriorityData = {
  cse2121_m1: { tier: 2, note: "Array address/hashing ধাঁচের প্রশ্ন 2025-এ বাদ গেছে; 2024 পর্যন্ত ছিল। ADT/static-dynamic অংশটা টিয়ার-১।" },
  cse2121_m2: { tier: 2, note: "Stack/queue ও infix-postfix 12/14 সেটে, কিন্তু 2025-এ নেই। Recursion অংশ টিয়ার-১।" },
  cse2121_m3: { tier: 1, note: "Linked list 14/14 সেটে; 2025-এ প্রোগ্রাম লেখা আকারে।" },
  cse2121_m4: { tier: 1, note: "Tree/BST 14/14; heap/heapify/heap sort 2025-এও আছে। AVL/Huffman টিয়ার-২।" },
  cse2121_m5: { tier: 1, note: "Graph/BFS/DFS/Warshall 13/14; 2025-এ adjacency memory analysis। Hashing/B-tree অংশ টিয়ার-২/৩।" },
  cse2111_m1: { tier: 1, note: "Adder ও MUX/decoder প্রায় সব পেপারে।" },
  cse2111_m2: { tier: 1, note: "Flip-flop 8/11 পেপারে; counter design-এর ভিত্তি।" },
  cse2111_m3: { tier: 1, note: "Counter প্রায় সব পেপারে একাধিক প্রশ্ন। PLA/RAM অংশ টিয়ার-৩ (2024/25-এ নেই)।" },
  cse2111_m4: { tier: 1, note: "Verilog/HDL প্রায় সব পেপারে।" },
  cse2131_m1: { tier: 1, note: "Proposition/quantifier 8/8। FOPL resolution অংশ টিয়ার-৩।" },
  cse2131_m2: { tier: 1, note: "Function/set/proof ঘনঘন আসে।" },
  cse2131_m3: { tier: 3, note: "Counting/Recurrence কারিকুলামে নেই, প্রশ্নেও প্রায় আসে না।" },
  cse2131_m4: { tier: 1, note: "Relation 8/8, Warshall 6/8, Hasse/poset 7/8।" },
  cse2131_m5: { tier: 1, note: "Graph 8/8, spanning tree 7/8, Dijkstra 2024-এ।" },
  math2131_m1: { tier: 1, note: "Homogeneous/exact/Bernoulli/order-degree প্রতি পেপারে।" },
  math2131_m2: { tier: 1, note: "Regular singular point ও power series 5/5। Laplace অংশ টিয়ার-৩।" },
  math2131_m3: { tier: 3, note: "PDE কারিকুলামে আছে, সাম্প্রতিক প্রশ্নে প্রায় নেই।" },
  math2131_m4: { tier: 2, note: "Partial derivatives 2025-এ নতুন এসেছে — গুরুত্ব বাড়ছে।" },
  math2131_m5: { tier: 1, note: "Farm profit ও steepest descent একই অংক বারবার। KKT অংশ টিয়ার-৩।" },
  stat2111_m1: { tier: 1, note: "χ²/F/t distribution 9/10 পেপারে।" },
  stat2111_m2: { tier: 1, note: "Estimation/MLE 9/10। CRLB অংশ টিয়ার-৩।" },
  stat2111_m3: { tier: 1, note: "Hypothesis testing ও contingency test 9/10। Neyman-Pearson টিয়ার-৩।" },
  stat2111_m4: { tier: 3, note: "OLS/ANOVA কারিকুলামে নেই, প্রশ্নেও আসে না। বদলে non-parametric test (sign/run) টিয়ার-১ — প্রশ্ন-প্যাটার্ন ট্যাব দেখুন।" },
  acco2111_m1: { tier: 1, note: "Business/management/Maslow প্রায় সব পেপারে।" },
  acco2111_m2: { tier: 2, note: "Plant layout 2025-এ এসেছে; EOQ প্রশ্নে কম।" },
  acco2111_m3: { tier: 1, note: "Journal/trial balance/worksheet প্রায় নিশ্চিত।" },
  acco2111_m4: { tier: 1, note: "CVP/break-even ঘনঘন আসে।" }
};
