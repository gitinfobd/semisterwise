"use strict";

// RU CSE 2-1 Exam Radar (v6.0) — Bangla Intuition & Memory Tricks for ALL 60 Top-10 Predictions
// Fields per ID: { kiKenoKivabe, memorizeTrick }

const TOP10_GUIDES = {
  // ---------------- CSE2121 (ds_p1 .. ds_p10) ----------------
  ds_p1: {
    kiKenoKivabe: "কী: চার ধরনের Linked List ও Reverse/Delete C কোড। কেন: Array-তে সাইজ ফিক্সড ও মাঝে insert/delete O(n), কিন্তু LL-এ ডাইনামিক ও O(1)। কীভাবে: Reverse-এ ৩টি পয়েন্টার (prev, curr, nextNode) নিয়ে ‘Save → Flip → Move’ ক্রমে লুপ চালান।",
    memorizeTrick: "‘S-F-P-C’ (Save next, Flip arrow, Prev moves, Curr moves) — ক্রম বদলালেই লিস্ট ছিঁড়ে যাবে!"
  },
  ds_p2: {
    kiKenoKivabe: "কী: গ্রাফ স্টোরেজের ২ পদ্ধতি (Matrix বনাম List)। কেন: ১০ হাজার নোড কিন্তু মাত্র ১৫ হাজার এজ থাকলে ১০⁸ ঘরের Matrix-এ ~৪০০ MB অপচয় হয়, List নেয় মাত্র ~০.২৮–০.৫৬ MB! কীভাবে: V²×4B বনাম (V×4 + 2E×8)B দেখিয়ে তুলনা করুন।",
    memorizeTrick: "‘কম এজ (Sparse) = List বাঁচে; ঘন এজ (Dense) = Matrix সাঁচে’। Undirected Matrix সর্বদা সিমেট্রিক!"
  },
  ds_p3: {
    kiKenoKivabe: "কী: অ্যারের ভেতরেই Max-Heap বানিয়ে Heap Sort করা। কেন: Worst-case-এও O(n log n) স্পিড এবং কোনো বাড়তি অ্যারে লাগে না (O(1) space)। কীভাবে: i = n/2−1 থেকে উল্টো দিকে Build করে প্রতিটি Pass-এ root শেষে swap করে heapify(0) চালান।",
    memorizeTrick: "‘Build = নিচ থেকে ওপরে, Sort = মাথা থেকে পেছনে পাঠিয়ে ছোট করো’।"
  },
  ds_p4: {
    kiKenoKivabe: "কী: গ্রাফ ট্রাভার্সালের ২টি মূল অ্যালগরিদম। কেন: Unweighted গ্রাফে সবচেয়ে কম হপের পাথ দেয় BFS, আর সাইকেল বা টপোলজিক্যাল সর্ট ধরে DFS। কীভাবে: STATUS = 1(Ready), 2(Waiting), 3(Processed) ট্র্যাক করুন যাতে cycle লুপে না আটকায়।",
    memorizeTrick: "‘B-Q-L’ (BFS → Queue → Level), ‘D-S-D’ (DFS → Stack → Depth)।"
  },
  ds_p5: {
    kiKenoKivabe: "কী: ADT বনাম DS, Static বনাম Dynamic, Queue ও Recursion। কেন: ২০২৫ সালে নতুন Q1 ও Q6 হিসেবে এসেছে — সহজ ভাষায় লিখলেই ফুল মার্কস। কীভাবে: ADT = কী করে (WHAT), DS = কীভাবে রাখে (HOW); Recursion-এ Base + Recursive কেস দেখান।",
    memorizeTrick: "‘Base কেস ছাড়া Recursion = Stack Overflow’; ‘Printer = লাইনের আগে যে সে আগে (FIFO Queue)’।"
  },
  ds_p6: {
    kiKenoKivabe: "কী: Binary Tree পরিভাষা, Array রিপ্রেজেন্টেশন ও ৩টি Traversal। কেন: ফাইল সিস্টেম ও এক্সপ্রেশন পার্সিংয়ের মূল ভিত্তি। কীভাবে: 1-indexed অ্যারেতে left=2i, right=2i+1; Traverse-এ Pre/In/Post শুধু Root (N) কোথায় থাকবে তা বলে!",
    memorizeTrick: "‘Pre = N আগে, In = N মাঝে, Post = N শেষে’ (L সবসময় R-এর আগে!)।"
  },
  ds_p7: {
    kiKenoKivabe: "কী: Stack দিয়ে Infix→Postfix রূপান্তর ও মূল্যায়ন। কেন: কম্পিউটার ব্র্যাকেট ছাড়া Postfix সহজে হিসাব করতে পারে। কীভাবে: ^ (Right-assoc) > */ > +- অগ্রাধিকার মেনে Stack table-এর প্রতিটি সারি লিখুন।",
    memorizeTrick: "‘Eval-এ আগে pop করাটা ডানে বসে (a op b, যেখানে b আগে pop হয়!)’।"
  },
  ds_p8: {
    kiKenoKivabe: "কী: Hash Table ও Collision সমাধান। কেন: ডেটা O(1) সময়ে খুঁজে পেতে Hashing অপরিহার্য। কীভাবে: Chaining-এ একই বাকেটে লিস্ট জোড়া দিন; Probing-এ খালি স্লট না পাওয়া পর্যন্ত সামনে যান।",
    memorizeTrick: "‘9 দিয়ে ভাগশেষ = অঙ্কগুলোর যোগফল mod 9!’ (27→0, 29→2, 26→8)।"
  },
  ds_p9: {
    kiKenoKivabe: "কী: Binary Search Tree নির্মাণ ও ৩টি ডিলিশন কেস। কেন: গড়ে O(log n) সময়ে সার্চ/ইনসার্ট/ডিলিট হয় এবং Inorder সর্বদা Sorted দেয়। কীভাবে: ২-চাইল্ড ডিলিটে ডান সাবট্রির সবচেয়ে ছোট (Inorder Successor) এনে বসান।",
    memorizeTrick: "‘BST = বামে ছোট, ডানে বড়; ২-ছেলে Delete = ডানে গিয়ে একদম বামেরটা আনো’।"
  },
  ds_p10: {
    kiKenoKivabe: "কী: Warshall's Shortest Path ও Huffman কমপ্রেশন। কেন: এক বছর Huffman পরের বছর Warshall আসে। কীভাবে: Warshall-এ Q_k[i][j]=min(Q[i][j], Q[i][k]+Q[k][j]); Huffman-এ প্রতিবার সবচেয়ে ছোট ২টি ফ্রিকোয়েন্সি যোগ করুন।",
    memorizeTrick: "‘Warshall = k-তম সারি/কলাম অপরিবর্তিত থাকে; Huffman = ছোট ২টা মিলে ১টা’।"
  },

  // ---------------- CSE2111 (dsd_p1 .. dsd_p10) ----------------
  dsd_p1: {
    kiKenoKivabe: "কী: Verilog HDL ও ৩টি মডেলিং স্টাইল। কেন: আধুনিক লক্ষ গেটের চিপ হাতে আঁকা অসম্ভব, তাই কোড লিখে Simulation ও Synthesis করা হয়। কীভাবে: Structural (gate wire), Dataflow (assign), Behavioral (always + reg) তিনটিই ১টি উদাহরণে দেখান।",
    memorizeTrick: "‘S-D-B = Gate / assign / always(reg)’। ‘always ব্লকের ভেতরে wire না, reg!’"
  },
  dsd_p2: {
    kiKenoKivabe: "কী: CLA Adder ও BCD Adder (+6 সংশোধন)। কেন: Ripple Carry ধীর (O(n)), CLA সমান্তরালে দ্রুত (O(1))। কীভাবে: BCD-তে যোগফল 9-এর বেশি হলে ৬টি অবৈধ কোড (1010–1111) পেরোতে +0110 যোগ করুন।",
    memorizeTrick: "‘G=AB, P=A⊕B’ এবং ‘BCD Correction: C = K + Z₈Z₄ + Z₈Z₂’।"
  },
  dsd_p3: {
    kiKenoKivabe: "কী: 4:1 MUX, 8:1 MUX ও Priority Encoder। কেন: বহু ইনপুট থেকে ১টি বাছতে MUX আর একসাথে একাধিক সিগন্যাল এলে বড়টি বাছতে Priority Encoder। কীভাবে: সত্যক সারণিতে don't care ‘×’ ও Valid bit ‘V’ দিন।",
    memorizeTrick: "‘MUX = বহু→এক; Priority Encoder = সবচেয়ে বড় index জেতে’।"
  },
  dsd_p4: {
    kiKenoKivabe: "কী: 4-bit Bidirectional Shift Register (Mode M)। কেন: একই রেজিস্টারে ×2 (Shift Left) এবং ÷2 (Shift Right) দুটোই হয়। কীভাবে: Di = M·Q_{i+1} + M'·Q_{i−1} দিয়ে ৪টি D-FF যুক্ত করুন।",
    memorizeTrick: "‘M=1 ⇒ Right (SRI→Q₃), M=0 ⇒ Left (Q₀←SLI)’।"
  },
  dsd_p5: {
    kiKenoKivabe: "কী: Sync vs Async Counter, Freq Divider ও JK Design। কেন: প্রসেসরের উচ্চ ক্লক ভাগ করতে ও কাস্টম সিকোয়েন্সে গুনতে কাউন্টার অপরিহার্য। কীভাবে: State Table → Excitation Table → K-Map → সার্কিট আঁকুন।",
    memorizeTrick: "‘f_out = f_in / 2ⁿ’; ‘MOD-N ⇒ ⌈log₂ N⌉টি Flip-Flop’।"
  },
  dsd_p6: {
    kiKenoKivabe: "কী: ৪ NAND-এ XOR, Boolean প্রমাণ ও K-Map। কেন: সার্কিটে কম গেট মানেই কম খরচ ও দ্রুত কাজ। কীভাবে: K-Map-এ don't care শুধু 1-এর গ্রুপ বড় করতে ব্যবহার করুন — সব × কভার করা বাধ্যতামূলক নয়।",
    memorizeTrick: "‘K-Map ক্রম: 00-01-11-10’ এবং ‘Absorption: A + A'B = A + B’।"
  },
  dsd_p7: {
    kiKenoKivabe: "কী: Excitation Table, Master-Slave ও FF রূপান্তর। কেন: JK লেভেল ট্রিগার্ড হলে Race-Around হয় — Master (CLK) ও Slave (CLK') তা বন্ধ করে। কীভাবে: D=Q⁺ এবং T=Q⊕Q⁺ ধরে রূপান্তর করুন।",
    memorizeTrick: "‘D→T = XOR গেট (D=T⊕Q); JK→T = শর্ট (J=K=T)’।"
  },
  dsd_p8: {
    kiKenoKivabe: "কী: SRAM বনাম DRAM এবং PLA বনাম PAL। কেন: Cache-এ দ্রুত 6T SRAM আর Main RAM-এ সস্তা 1T+1C DRAM থাকে। কীভাবে: Address line = log₂(word count) সূত্র বসান।",
    memorizeTrick: "‘PLA = দুটোই প্রোগ্রামেবল (P+P); PAL = AND প্রোগ্রামেবল, OR ফিক্সড (P+F)’।"
  },
  dsd_p9: {
    kiKenoKivabe: "কী: Gray Code, Excess-3 ও Hamming Code। কেন: Gray-এ ১ বিট বদলায় তাই transition error কমে, আর Hamming ১-বিট এরর ঠিক করতে পারে। কীভাবে: 2ʳ ≥ k+r+1 দিয়ে parity সংখ্যা বের করুন।",
    memorizeTrick: "‘Gray = MSB ঠিক, বাকি পাশের XOR’; ‘Parity অবস্থান = 1, 2, 4, 8, 16…’।"
  },
  dsd_p10: {
    kiKenoKivabe: "কী: 1-bit Comparator ও 2×2 Multiplier। কেন: ALU ডিজাইনের প্রথম ধাপ। কীভাবে: ৪ সারি সত্যক সারণি ও ২টি Half Adder আঁকুন।",
    memorizeTrick: "‘A>B = AB', A<B = A'B, A=B = XNOR’।"
  },

  // ---------------- CSE2131 (dm_p1 .. dm_p10) ----------------
  dm_p1: {
    kiKenoKivabe: "কী: Hasse Diagram ও Warshall Transitive Closure। কেন: গত ৩ বছর হুবহু একই সেট {2,4,5,10,12,20,25} এসেছে! কীভাবে: কলাম k-এর 1-সারি × সারি k-এর 1-কলাম মিলিয়ে নতুন 1 বসান।",
    memorizeTrick: "‘Hasse-তে ৩ না: Arrow না, Loop না, Shortcut না’।"
  },
  dm_p2: {
    kiKenoKivabe: "কী: Equivalence প্রমাণ ও Quantifier অনুবাদ। কেন: প্রোগ্রামিংয়ের if-else ও AI লজিক এখান থেকেই আসে। কীভাবে: প্রতিটি ধাপের পাশে ব্যবহৃত সূত্রের নাম লিখুন।",
    memorizeTrick: "‘∀ এর সাথে →, ∃ এর সাথে ∧’; ‘Exactly one = আছে ∧ সব z ওই y’।"
  },
  dm_p3: {
    kiKenoKivabe: "কী: Relation ধর্ম ও Reflexive গণনা। কেন: self-loop থাকলেই Asymmetric বাতিল, কিন্তু Antisymmetric টিকে থাকে! কীভাবে: n² থেকে ডায়াগনাল n বাদ দিয়ে 2^(n²−n) লিখুন।",
    memorizeTrick: "‘Self-loop = Asymmetric ❌, Antisymmetric ✅’।"
  },
  dm_p4: {
    kiKenoKivabe: "কী: Handshaking Theorem ও Bipartite Check। কেন: প্রতিটি edge ২টি vertex-এর degree ১ করে বাড়ায় ⇒ যোগফল 2e। কীভাবে: কোনো odd-length cycle (ত্রিভুজ) থাকলেই Bipartite নয়।",
    memorizeTrick: "‘Odd Cycle = NOT Bipartite; Odd-degree vertices সর্বদা জোড়’।"
  },
  dm_p5: {
    kiKenoKivabe: "কী: Euler বনাম Hamilton path/circuit। কেন: Postman সমস্যা = Euler (সব রাস্তা), Salesman সমস্যা = Hamilton (সব শহর)। কীভাবে: degree গুনে ০ odd (Circuit) বা ২ odd (Path) যাচাই করুন।",
    memorizeTrick: "‘Euler = Edge (0 বা 2 odd); Hamilton = Vertex’।"
  },
  dm_p6: {
    kiKenoKivabe: "কী: Tree-র (n−1) edges প্রমাণ ও DFS Spanning Tree। কেন: ১টি edge বেশি দিলেই cycle তৈরি হয়। কীভাবে: Base n=1 → Leaf কেটে k-এ নামিয়ে Induction শেষ করুন।",
    memorizeTrick: "‘Leaf কাটো → k−1 পাও → +1 যোগ করো = k’।"
  },
  dm_p7: {
    kiKenoKivabe: "কী: Rules of Inference, Fallacies ও Odd n² প্রমাণ। কেন: বৈধ যুক্তি ও ভুল যুক্তি (affirming consequent) আলাদা করতে। কীভাবে: n=2k+1 বসিয়ে বর্গ করে 2m+1 দেখান।",
    memorizeTrick: "‘MP = সামনেরটা সত্য ⇒ পরেরটা সত্য; MT = পরেরটা মিথ্যা ⇒ সামনেরটা মিথ্যা’।"
  },
  dm_p8: {
    kiKenoKivabe: "কী: Dijkstra Shortest Path ও Expression Tree। কেন: নেগেটিভ এজ না থাকলে Dijkstra সর্বনিম্ন পথ নিশ্চিত করে। কীভাবে: সবার শেষে কাজ করা অপারেটরটিই Expression Tree-র Root।",
    memorizeTrick: "‘Relax মানেই min(পুরোনো, নতুন+edge)’; ‘শেষ অপারেটর = Root’।"
  },
  dm_p9: {
    kiKenoKivabe: "কী: Composite Function ও Bit-string সেট অপারেশন। কেন: f∘g ≠ g∘f (অর্ডার গুরুত্বপূর্ণ!)। কীভাবে: U-এর ক্রম অনুযায়ী 1/0 বসিয়ে AND/XOR চালান।",
    memorizeTrick: "‘(f∘g)(x) = ডানপাশের g-কে বামের f-এর x-এ বসাও’।"
  },
  dm_p10: {
    kiKenoKivabe: "কী: DNF/CNF এবং Planar Graph (K₄)। কেন: e ≤ 3v−6 মানলেই সমতলে ক্রসিং-ফ্রি আঁকার সম্ভাবনা থাকে। কীভাবে: → সরিয়ে De Morgan ভেতরে ঢুকিয়ে Distribute করুন।",
    memorizeTrick: "‘DNF = SOP (OR of ANDs); CNF = POS (AND of ORs); K₄ = Planar, K₅ = Not’।"
  },

  // ---------------- MATH2131 (m_p1 .. m_p10) ----------------
  m_p1: {
    kiKenoKivabe: "কী: Farm Profit সর্বাধিকীকরণ (৩ বছর হুবহু রিপিট!)। কেন: ∂P/∂x₁=0, ∂P/∂x₂=0 সমাধান করে Hessian দিয়ে max প্রমাণ করতে হয়। কীভাবে: H₁₁=−8<0 ও det=32>0 দেখালেই পুরো নম্বর।",
    memorizeTrick: "‘Farm Profit চেকপয়েন্ট: x₁=7, x₂=9, Max Profit = 187!’"
  },
  m_p2: {
    kiKenoKivabe: "কী: Steepest Descent ইটারেশন (৩ বছর হুবহু রিপিট!)। কেন: Negative gradient (−∇f) এর দিকে ফাংশন সবচেয়ে দ্রুত কমে। কীভাবে: λ বসিয়ে এক চলকের df/dλ=0 সমাধান করুন।",
    memorizeTrick: "‘S = −g, X_next = X + λS’; চেকপয়েন্ট: λ₁=1→(−1,1), λ₂=0.2→(−0.8, 1.2)।"
  },
  m_p3: {
    kiKenoKivabe: "কী: Exact ODE ও IVP সমাধান (৩ বছর হুবহু রিপিট!)। কেন: ∂M/∂y = ∂N/∂x হলেই বামপাশ কোনো F(x,y)-এর পূর্ণ অন্তরক! কীভাবে: N-এর শুধু x-মুক্ত পদ (−y) ইন্টিগ্রেট করুন।",
    memorizeTrick: "‘Exact সূত্র: ∫M dx + ∫(N এর x-মুক্ত) dy = C; y(0)=2 ⇒ C=−2’।"
  },
  m_p4: {
    kiKenoKivabe: "কী: Homogeneous (y=vx) ও Bernoulli (z=y^(1−n)) ODE। কেন: দুটোই রূপান্তর করলে সহজ Separable বা Linear হয়ে যায়! কীভাবে: ২০২৫ ও ২০২৪ হুবহু একই অংক এসেছে।",
    memorizeTrick: "‘Homog ⇒ y=vx’; ‘Bernoulli ⇒ z = y^(1−n) (n=2 হলে z=1/y)’।"
  },
  m_p5: {
    kiKenoKivabe: "কী: Regular Singular Point ও Power Series সমাধান। কেন: প্রতি বছর Q5 এখান থেকে ফিক্সড! কীভাবে: xᵏ এর সহগ শূন্য করে Recurrence বানিয়ে k=0,1,2,3 বসান।",
    memorizeTrick: "‘xP(x) ও x²Q(x) finite ⇒ Regular Singular!’"
  },
  m_p6: {
    kiKenoKivabe: "কী: Order/Degree, Forming ODE ও Separable সমাধান। কেন: Q1 সবচেয়ে সহজ স্কোরিং প্রশ্ন। কীভাবে: ১টি arbitrary constant থাকলে ১ বার অন্তরন করে বাদ দিন।",
    memorizeTrick: "‘sin(y) = Degree OK (1); sin(y') = Degree Not Defined!’"
  },
  m_p7: {
    kiKenoKivabe: "কী: Undetermined Coefficients ও Variation of Parameters। কেন: Q3-তে প্রতি বছর ২য় ক্রমের ODE আসে। কীভাবে: tan x থাকলে VoP লাগে; polynomial থাকলে y_p = Ax²+Bx+C ধরুন।",
    memorizeTrick: "‘W = y₁y₂' − y₂y₁'; u₁ ঋণাত্মক (−), u₂ ধনাত্মক (+)!’"
  },
  m_p8: {
    kiKenoKivabe: "কী: ২০২৫ নতুন Q6 — Multivariable Partial Derivatives ও Discontinuity। কেন: মূলবিন্দুতে সাধারণ সূত্র 0/0 দেয় বলে limit সংজ্ঞা লাগে। কীভাবে: y=mx পথে limit m-নির্ভর দেখালেই Discontinuous।",
    memorizeTrick: "‘(0,0)-তে f_xy=−1 কিন্তু f_yx=+1 ⇒ Clairaut ভেঙে গেছে!’"
  },
  m_p9: {
    kiKenoKivabe: "কী: Graphical LPP ও Production Cost মডেলিং। কেন: Linear Programming-এর সমাধান সর্বদা Feasible region-এর কোণায় থাকে। কীভাবে: সব corner point টেবিলে z হিসাব করে max চিহ্নিত করুন।",
    memorizeTrick: "‘x−y ≥ 0 ⇒ y ≤ x (নিচের অর্ধেক!)’; max z=72 at (18,12)।"
  },
  m_p10: {
    kiKenoKivabe: "কী: Linear Integrating Factor IVP ও FONC শর্ত। কেন: ২০২৫ Q3(a)-তে ৫ মার্কসে এসেছে। কীভাবে: IF=(x²+1)² দিয়ে গুণ করে উভয় পক্ষে ইন্টিগ্রেট করুন।",
    memorizeTrick: "‘IF চেক: x=2 বসালে 1/4 + 75/100 = 1 ✅!’"
  },

  // ---------------- STAT2111 (st_p1 .. st_p10) ----------------
  st_p1: {
    kiKenoKivabe: "কী: 2×2 Contingency Table χ² প্রমাণ ও ম্যাথ (৮/৮ বছর!)। কেন: দুটি গুণগত বৈশিষ্ট্য পরস্পর স্বাধীন কি না তা যাচাই করতে। কীভাবে: |O−E| = |ad−bc|/N বসিয়ে ৪ লাইনেই প্রমাণ করুন।",
    memorizeTrick: "‘N(ad−bc)² / (R₁R₂C₁C₂)’; df=1, α=5% ⇒ ম্যাজিক নাম্বার **3.841**!"
  },
  st_p2: {
    kiKenoKivabe: "কী: Non-Parametric Sign Test (টানা ৬ বছর!)। কেন: Skewed বা outlier ডেটায় t-test কাজ না করলে Sign Test নির্ভরযোগ্য। কীভাবে: Median-এর সমান মান (tie) বাদ দিয়ে n গুনুন।",
    memorizeTrick: "‘Sign Test-এ Tie (0) সর্বদা বাদ!’ (2025: 65 বাদ ⇒ n=11, S=5)।"
  },
  st_p3: {
    kiKenoKivabe: "কী: χ² সংজ্ঞা, PDF, MGF, Mean ও Variance। কেন: প্রতি বছর Section A-র ১ম প্রশ্ন! কীভাবে: u=(1−2t)x/2 প্রতিস্থাপন করলেই Gamma integral=1 হয়ে যায়।",
    memorizeTrick: "‘χ²-এ Variance সর্বদা Mean-এর দ্বিগুণ! (χ²(10) ⇒ 10, 20)’।"
  },
  st_p4: {
    kiKenoKivabe: "কী: F-distribution PDF ও t²_n = F_{1,n} প্রমাণ। কেন: দুটি variance অনুপাতের টেস্ট। কীভাবে: t = Z/√(χ²/n) কে বর্গ করলেই ওপরের Z² = χ²(1) হয়ে যায়।",
    memorizeTrick: "‘t² = F(1, n)’; F সবসময় ≥ 0!"
  },
  st_p5: {
    kiKenoKivabe: "কী: Estimator vs Estimate, Unbiasedness ও Consistency। কেন: নমুনা গড় গড়ে ঠিক μ দেয় (unbiased) ও n বাড়লে ত্রুটি ০ হয় (consistent)। কীভাবে: E(X̄)=μ ও Var(X̄)=σ²/n→0 লিখুন।",
    memorizeTrick: "‘Estimator = সূত্র (random); Estimate = সংখ্যা (fixed)’।"
  },
  st_p6: {
    kiKenoKivabe: "কী: Maximum Likelihood Estimation (Normal & Poisson)। কেন: লগ নিলে গুণ (∏) সহজ যোগ (∑) হয়। কীভাবে: ∂ℓ/∂θ = 0 সমাধান করুন।",
    memorizeTrick: "‘Normal μ̂=x̄, Poisson λ̂=x̄, Normal σ̂² তে নিচে n (n−1 নয়!)’।"
  },
  st_p7: {
    kiKenoKivabe: "কী: Type-I/II Error ও Variance χ² Test (২০২৫ Q4!)। কেন: এক পপুলেশনের variance যাচাই করতে χ² = (n−1)S²/σ₀² লাগে। কীভাবে: critical রেঞ্জের ভেতরে পড়লে Fail to Reject H₀।",
    memorizeTrick: "‘Type-I = নির্দোষের সাজা (α); Type-II = দোষীর খালাস (β)’।"
  },
  st_p8: {
    kiKenoKivabe: "কী: Mann-Whitney U Test (২০২৪ Q6!)। কেন: ২টি স্বাধীন গ্রুপের Non-parametric তুলনা। কীভাবে: সব মান মিশিয়ে Rank দিন, তারপর U₁+U₂=n₁n₂ মিলিয়ে দেখুন।",
    memorizeTrick: "‘R₁+R₂ = N(N+1)/2’ এবং ‘U যত ছোট, পার্থক্য তত বড়!’"
  },
  st_p9: {
    kiKenoKivabe: "কী: 1-Sample z-test ও 2-Sample t-test। কেন: বড় নমুনা/জানা σ ⇒ z-test; ছোট নমুনা/অজানা σ ⇒ t-test। কীভাবে: σ² দেওয়া থাকলে আগে √ নিয়ে σ বের করুন।",
    memorizeTrick: "‘n ≥ 30 → z, n < 30 → t’ (2024 Q4: σ=√4=2, z=−5.50)।"
  },
  st_p10: {
    kiKenoKivabe: "কী: Contingency df=(r−1)(c−1) প্রমাণ ও Run Test। কেন: ১টি common grand total redundant বলে (r+c−1) বিয়োগ হয়। কীভাবে: rc−(r+c−1) উৎপাদক করুন।",
    memorizeTrick: "‘মোট ঘর − স্বাধীন শর্ত = (r−1)(c−1)’।"
  },

  // ---------------- ACCO2111 (ac_p1 .. ac_p10) ----------------
  ac_p1: {
    kiKenoKivabe: "কী: General Journal (১০/১০ সেট!)। কেন: হিসাবের প্রথম বই যেখানে Dr ও Cr সমান থাকা বাধ্যতামূলক। কীভাবে: প্রতিটি এন্ট্রিতে তারিখ, Narration ও শেষে Total Dr = Total Cr মিলান।",
    memorizeTrick: "‘DEAD = Dr (Drawings, Expenses, Assets বাড়লে Debit); CLIR = Cr’!"
  },
  ac_p2: {
    kiKenoKivabe: "কী: Trial Balance সংশোধন (৮/১০ সেট!)। কেন: একটি আইটেম ভুল পাশে বসলে পার্থক্য হয় দ্বিগুণ (2×)। কীভাবে: Asset/Exp/Drawings = Dr, Liab/Cap/Rev = Cr সাজান।",
    memorizeTrick: "‘পার্থক্য ÷ ২ = ভুল পাশে বসা আইটেমের টাকা!’"
  },
  ac_p3: {
    kiKenoKivabe: "কী: Planning ৭ ধাপ, Fayol নীতি ও Maslow ৫ স্তর (১০/১০ সেট!)। কেন: টানা ৩ বছর Maslow এসেছে। কীভাবে: পিরামিড এঁকে নিচ থেকে ওপরে লিখুন।",
    memorizeTrick: "‘P-S-S-E-S’ (Physiological, Safety, Social, Esteem, Self-Actualization)।"
  },
  ac_p4: {
    kiKenoKivabe: "কী: Private বনাম Public Ltd ও Business=Industry+Commerce। কেন: Section A-র ১ম নিশ্চিত প্রশ্ন। কীভাবে: সদস্য সংখ্যা (2–50 বনাম 7–∞) ও শেয়ার হস্তান্তর স্পষ্ট লিখুন।",
    memorizeTrick: "‘Private = ২–৫০ (বন্ধ), Public = ৭–∞ (খোলা)’।"
  },
  ac_p5: {
    kiKenoKivabe: "কী: Accounting Cycle ও Double-Column Cash Book (২০২৫ নতুন অংক!)। কেন: নগদ ও ব্যাংক লেনদেন একসাথে দেখায়। কীভাবে: দুই পাশে একই লেনদেন গেলে Contra ‘C’ বসান।",
    memorizeTrick: "‘বাকিতে কেনাবেচা = Cash Book-এ নিষিদ্ধ!’"
  },
  ac_p6: {
    kiKenoKivabe: "কী: CVP / Break-Even Point (২০২৬ কামব্যাকের শীর্ষ প্রার্থী!)। কেন: ৭/১০ সেটে এসে ২০২৫-এ বাদ গেছে। কীভাবে: আগে CM=SP−VC ও CM Ratio বের করলে বাকি সব সূত্র ১ লাইনের।",
    memorizeTrick: "‘BEP = FC ÷ CM; Target = (FC + Profit) ÷ CM’।"
  },
  ac_p7: {
    kiKenoKivabe: "কী: 10-Column Worksheet (২০২৩ ও ২০২৪ হুবহু এক!)। কেন: Adjust না করে Financial Statement বানালে লাভ-ক্ষতি ভুল আসে। কীভাবে: IS → OE → BS ক্রমে তৈরি করুন।",
    memorizeTrick: "‘IS-এ শুধু R & E; BS-এ শুধু A, L & C’।"
  },
  ac_p8: {
    kiKenoKivabe: "কী: Factory Location ও Plant Layout (২০২৫ Q3!)। কেন: উৎপাদন খরচ ও সময় কমাতে সঠিক জায়গা ও মেশিন বিন্যাস জরুরি। কীভাবে: প্রতিটি Layout-এ ১টি বাস্তব উদাহরণ দিন।",
    memorizeTrick: "‘P-P-F-C’ (Product, Process, Fixed-Position, Cellular)।"
  },
  ac_p9: {
    kiKenoKivabe: "কী: Cost Classifications শর্ট নোট। কেন: সিদ্ধান্ত নেওয়ার সময় Sunk cost বাদ দিয়ে Opportunity cost ধরতে হয়। কীভাবে: প্রতি জোড়ায় ১ লাইন উদাহরণ দিন।",
    memorizeTrick: "‘Sunk = ডুবে যাওয়া টাকা (ইগনোর!); Opportunity = ছাড়া সেরা সুযোগ’।"
  },
  ac_p10: {
    kiKenoKivabe: "কী: Accounting Equation Tabular Analysis (A=L+OE)। কেন: প্রতিটি লেনদেন সমীকরণকে সমান রাখে। কীভাবে: প্রতি সারির পর বাম=ডান যোগ করে যাচাই করুন।",
    memorizeTrick: "‘Income (+) OE, Expense/Drawings (−) OE’।"
  }
};
