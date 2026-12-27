"use strict";

// Exam-Script Ready ("খাতায় লেখার মতো") Full Answers — Part 2: CSE2131 & MATH2131 (20 Answers)
// All algebra verified step-by-step; all video & playlist links verified live via YouTube oEmbed.

const ANSWERS_CS2 = {
  // ============================================================================
  // CSE2131: DISCRETE MATHEMATICS (dm_p1 .. dm_p10)
  // ============================================================================
  dm_p1: {
    stars: 5,
    marksSplit: "(a) ২ + (b) ৩ + (c) ৩.৭৫ = ৮.৭৫ নম্বর",
    examTip: "২০২২–২৪ টানা ৩ বছর হুবহু একই Poset {2,4,5,10,12,20,25} এসেছে! Hasse Diagram-এ কোনো self-loop, arrow বা transitive edge আঁকবেন না।",
    video: { title: "Transitive Closure (Warshall) — KnowledgeGATE", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=Hu4pEt-TGJo" },
    playlist: { title: "Discrete Math Full — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiH2wwES9vPWsEL6ipTaUSl3" },
    sections: [
      {
        type: "text",
        heading: "(a) Poset (Partially Ordered Set)",
        content: "একটি সেট S ও তার ওপর সম্পর্ক R কে Poset (S, R) বলে যদি R একসাথে (1) Reflexive (aRa), (2) Antisymmetric (aRb ও bRa ⇒ a=b), এবং (3) Transitive (aRb ও bRc ⇒ aRc) হয়। এখানে divisibility সম্পর্ক '|' একটি Poset।"
      },
      {
        type: "code",
        heading: "(b) Hasse Diagram for ({2, 4, 5, 6, 10, 12, 20, 25}, |)",
        lang: "text",
        content: `     12       20       25       <-- Maximal elements: {12, 20, 25}
     / \\     /  \\      /
    4   6   /   10    /
     \\ /   /   /  \\  /
      2   /   /    5            <-- Minimal elements: {2, 5}
      (নোট: 2→4→12, 2→6→12, 2→4→20, 2→10→20, 5→10→20, 5→25)

• কোনো Greatest বা Least element নেই (যেহেতু একাধিক maximal/minimal আছে)।
• 6 না থাকলে সেট {2,4,5,10,12,20,25}: 4 থেকে 12 ও 20 এবং 2 থেকে 10, 5 থেকে 10 ও 25।`
      },
      {
        type: "code",
        heading: "(c) Warshall's Algorithm — R = {(1,2),(2,1),(1,4),(3,2),(2,4),(3,4)} on {1,2,3,4}",
        lang: "text",
        content: `সূত্র: W_k[i][j] = W_{k-1}[i][j] OR (W_{k-1}[i][k] AND W_{k-1}[k][j])

W0 (M_R):          W1 (k=1: col1={2}, row1={2,4}):     W2 (k=2: col2={1,2,3}, row2={1,2,4}):
[0 1 0 1]          [0 1 0 1]  (2,1)&(1,2)->(2,2)=1    [1 1 0 1]  (1,2)&(2,1)->(1,1)=1
[1 0 0 1]   ==>    [1 1 0 1]  (2,1)&(1,4)->(2,4)=1    [1 1 0 1]  (3,2)&(2,1)->(3,1)=1
[0 1 0 1]          [0 1 0 1]                          [1 1 0 1]
[0 0 0 0]          [0 0 0 0]                          [0 0 0 0]

W3 (k=3: col3=∅) = W2     W4 (k=4: row4=∅) = W3 = W2
চূড়ান্ত Transitive Closure (W4):
{(1,1),(1,2),(1,4),(2,1),(2,2),(2,4),(3,1),(3,2),(3,4)} (মোট ৯টি জোড়া)।`
      }
    ]
  },

  dm_p2: {
    stars: 5,
    marksSplit: "(a) ২ + (b) ৩ + (c) ৩.৭৫ = ৮.৭৫ নম্বর",
    examTip: "Logical Equivalence প্রমাণে প্রতিটি ধাপের পাশে নিয়মের নাম (De Morgan's, Distributive, Absorption ইত্যাদি) অবশ্যই লিখুন।",
    video: { title: "Propositional Logic — GATE Wallah", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=7zjhic8uTR4" },
    playlist: { title: "Discrete Math Bangla — Anisul Islam", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgH5QX0i9K3rYy9DVhk28m8enSo8xxiZ3" },
    sections: [
      {
        type: "table",
        heading: "(a) Tautology, Contradiction ও Contingency",
        headers: ["টার্ম", "সংজ্ঞা", "উদাহরণ"],
        rows: [
          ["Tautology", "সব truth assignment-এ মান সর্বদা True (T)।", "p ∨ ¬p"],
          ["Contradiction", "সব truth assignment-এ মান সর্বদা False (F)।", "p ∧ ¬p"],
          ["Contingency", "কিছু ক্ষেত্রে T ও কিছু ক্ষেত্রে F (যার কোনোটিই নয়)।", "p → q"]
        ]
      },
      {
        type: "steps",
        heading: "(b) Truth Table ছাড়া প্রমাণ: ¬(p ∨ (¬p ∧ q)) ≡ ¬p ∧ ¬q",
        items: [
          "LHS = ¬(p ∨ (¬p ∧ q))",
          "≡ ¬p ∧ ¬(¬p ∧ q)          [De Morgan's Law]",
          "≡ ¬p ∧ (¬(¬p) ∨ ¬q)       [De Morgan's Law]",
          "≡ ¬p ∧ (p ∨ ¬q)           [Double Negation Law]",
          "≡ (¬p ∧ p) ∨ (¬p ∧ ¬q)    [Distributive Law]",
          "≡ F ∨ (¬p ∧ ¬q)           [Negation Law]",
          "≡ ¬p ∧ ¬q = RHS           [Identity Law] (প্রমাণিত!)।"
        ]
      },
      {
        type: "table",
        heading: "(c) Predicate ও Quantifiers (∀, ∃) অনুবাদ উদাহরণ",
        headers: ["ইংরেজি বাক্য", "লজিক্যাল এক্সপ্রেশন"],
        rows: [
          ["Everyone has exactly one best friend.", "∀x ∃y (B(x,y) ∧ ∀z (B(x,z) → z = y))"],
          ["All students in this class can speak Hindi.", "∀x (C(x) → H(x))"],
          ["Some student in Rajshahi is friendly.", "∃x (R(x) ∧ F(x))"],
          ["No student likes logic programming.", "∀x (S(x) → ¬L(x))  বা  ¬∃x (S(x) ∧ L(x))"]
        ]
      }
    ]
  },

  dm_p3: {
    stars: 5,
    marksSplit: "(a) ২.৫ + (b) ৩.৫ + (c) ২.৭৫ = ৮.৭৫ নম্বর",
    examTip: "মনে রাখুন: {(1,1)} নিজে Symmetric ও Antisymmetric দুটোই, কিন্তু Asymmetric নয় (কারণ self-loop আছে)।",
    video: { title: "Discrete Math Playlist — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiH2wwES9vPWsEL6ipTaUSl3" },
    playlist: { title: "Discrete Math Full — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfJ27O0dvuMwafS3X8CecqUg" },
    sections: [
      {
        type: "table",
        heading: "(a)-(b) Relation Properties ও {1,2,3,4}-এর ৪টি স্ট্যান্ডার্ড রিলেশন চেক",
        headers: ["Relation R", "Symmetric?", "Antisymmetric?", "Asymmetric?"],
        rows: [
          ["R₁ = {(1,1),(1,2),(2,1),(2,2),(3,4),(4,1),(4,4)}", "না ((3,4) আছে, (4,3) নেই)", "না ((1,2),(2,1) আছে)", "না"],
          ["R₂ = {(1,1),(1,2),(2,1)}", "হ্যাঁ", "না", "না"],
          ["R₃ = {(1,1),(1,2),(1,4),(2,1),(2,2),(3,3),(4,1),(4,4)}", "হ্যাঁ", "না", "না"],
          ["R₄ = {(2,1),(3,1),(3,2),(4,1),(4,2),(4,3)} (অর্থাৎ a>b)", "না", "হ্যাঁ", "হ্যাঁ (no self-loop)"]
        ]
      },
      {
        type: "code",
        heading: "(c) R = {(a,b) | a > b} on {1,2,3,4} এর 0-1 Matrix ও Reflexive Count",
        lang: "text",
        content: `Matrix M_R (row=a, col=b):
    1 2 3 4
1 [ 0 0 0 0 ]
2 [ 1 0 0 0 ]     (Pairs: (2,1), (3,1), (3,2), (4,1), (4,2), (4,3))
3 [ 1 1 0 0 ]
4 [ 1 1 1 0 ]

• n উপাদানের সেটে মোট Reflexive Relation-এর সংখ্যা:
  ডায়াগনালের nটি ঘর অবশ্যই 1 হতে হবে (1 উপায়)। বাকি (n² − n)টি ঘর 0 বা 1 হতে পারে।
  সুতরাং মোট Reflexive Relations = 2^(n² − n)।`
      }
    ]
  },

  dm_p4: {
    stars: 5,
    marksSplit: "(a) ৩ + (b) ৩ + (c) ২.৭৫ = ৮.৭৫ নম্বর",
    examTip: "Handshaking Theorem প্রমাণের সাথে সাথে 'odd degree-র vertex সংখ্যা সর্বদা জোড়' corollary টিও ২ লাইনে লিখে দেবেন।",
    video: { title: "Handshaking Theorem — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=Led6YwVxko0" },
    playlist: { title: "Discrete Math Full — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfJ27O0dvuMwafS3X8CecqUg" },
    sections: [
      {
        type: "steps",
        heading: "(a) Handshaking Theorem: বিবৃতি ও প্রমাণ",
        items: [
          "বিবৃতি: যেকোনো undirected graph G = (V, E) (যার e টি edge আছে)-এর সকল vertex-এর degree-র যোগফল edge সংখ্যার দ্বিগুণ: ∑_{v∈V} deg(v) = 2e।",
          "প্রমাণ: প্রতিটি edge {u, v} ঠিক ২টি প্রান্তবিন্দুর (u ও v) সাথে যুক্ত। তাই প্রতিটি edge u-এর degree ১ বাড়ায় এবং v-এর degree ১ বাড়ায় (loop হলেও সেই vertex-এর degree ২ বাড়ায়)। সুতরাং e টি edge মোট 2e বার গণনা হয় ⇒ ∑ deg(v) = 2e।",
          "Corollary: Odd degree vertex-দের degree-র যোগফল অবশ্যই জোড় হতে হবে (কারণ 2e জোড় এবং even-degree যোগফল জোড়)। তাই যেকোনো গ্রাফে odd-degree vertex-এর সংখ্যা সর্বদা EVEN!"
        ]
      },
      {
        type: "text",
        heading: "(b) Complete ও Bipartite Graph যাচাই (2-Coloring Test)",
        content: "• Complete Graph (Kₙ): প্রতিটি ভিন্ন জোড়া vertex-এর মধ্যে ঠিক ১টি edge থাকে; মোট edge = n(n−1)/2।\n• Bipartite Graph: যদি V কে দুটি disjoint সেট V₁ ও V₂ তে ভাগ করা যায় যেন প্রতিটি edge-এর এক প্রান্ত V₁ ও অন্য প্রান্ত V₂-তে থাকে। সহজ পরীক্ষা: গ্রাফটি 2-colorable হতে হবে (কোনো odd-length cycle যেমন triangle K₃ থাকা যাবে না!)।"
      },
      {
        type: "text",
        heading: "(c) Adjacency বনাম Incidence Matrix",
        content: "Adjacency Matrix-এর সাইজ |V| × |V| (entry 1 যদি vertex i ও j সংযুক্ত হয়)। Incidence Matrix-এর সাইজ |V| × |E| (entry 1 যদি vertex i, edge eⱼ-এর সাথে incident হয়)। Incidence Matrix-এর প্রতিটি কলামের যোগফল সর্বদা 2 (loop ছাড়া)।"
      }
    ]
  },

  dm_p5: {
    stars: 5,
    marksSplit: "(a) ৪ + (b) ৪.৭৫ = ৮.৭৫ নম্বর",
    examTip: "'Euler = Edge' আর 'Hamilton = Vertex' — এই শর্টকাট দিয়ে তুলনা টেবিল শুরু করুন এবং degree condition দুটি বোল্ড/বক্স করুন।",
    video: { title: "Euler Path & Circuit — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=FoiLXsV-bnI" },
    playlist: { title: "Discrete Math Full — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiH2wwES9vPWsEL6ipTaUSl3" },
    sections: [
      {
        type: "table",
        heading: "(a) Euler Path/Circuit বনাম Hamilton Path/Circuit",
        headers: ["মানদণ্ড", "Euler (Edge-ভিত্তিক)", "Hamilton (Vertex-ভিত্তিক)"],
        rows: [
          ["ভ্রমণের শর্ত", "প্রতিটি EDGE ঠিক একবার ভিজিট করতে হবে", "প্রতিটি VERTEX ঠিক একবার ভিজিট করতে হবে"],
          ["Repeat অনুমতি", "Vertex একাধিকবার হতে পারে", "Edge বাদ থাকতে পারে"],
          ["Necessary & Sufficient শর্ত", "সঠিক ও সহজ ডিগ্রি শর্ত আছে (নিচে)", "কোনো সহজ ন্যায়-সম্মত ডিগ্রি শর্ত নেই (NP-complete)"],
          ["উদাহরণ", "K₅ (সব deg=4, even ⇒ Eulerian)", "Cycle Cₙ, Complete graph Kₙ (n≥3)"]
        ]
      },
      {
        type: "steps",
        heading: "(b) Connected Multigraph-এ Euler শর্তসমূহ",
        items: [
          "Euler Circuit (একই vertex-এ শুরু ও শেষ): যদি এবং কেবল যদি প্রতিটি vertex-এর degree EVEN হয় (0টি odd-degree vertex)।",
          "Euler Path (ভিন্ন vertex-এ শুরু ও শেষ, circuit নয়): যদি এবং কেবল যদি ঠিক ২টি vertex-এর degree ODD হয় (ঐ দুটিই হবে শুরু ও শেষ বিন্দু)।",
          "প্রমাণ (Necessity): মাঝপথে প্রতিটি vertex-এ ১টি edge দিয়ে ঢুকতে ও ১টি দিয়ে বের হতে হয় (paired entries ⇒ even degree)। Circuit হলে শুরু বিন্দুও ১টি বের + ১টি ঢোকা নিয়ে even হয়।"
        ]
      }
    ]
  },

  dm_p6: {
    stars: 5,
    marksSplit: "(a) ২.৫ + (b) ৩ + (c) ৩.২৫ = ৮.৭৫ নম্বর",
    examTip: "n−1 edges প্রমাণটি Induction দিয়ে লিখলে ৫ লাইনেই ফুল মার্কস পাওয়া যায়, আর DFS spanning tree-তে back-edge গুলো dotted বা বাদ দিয়ে আঁকুন।",
    video: { title: "Spanning Tree Examples — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=h6cUkkaKNHw" },
    playlist: { title: "Discrete Math Full — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiH2wwES9vPWsEL6ipTaUSl3" },
    sections: [
      {
        type: "text",
        heading: "(a) Spanning Tree ও Balanced m-ary Tree সংজ্ঞা",
        content: "• Spanning Tree: একটি connected graph G-এর এমন subgraph T যাতে G-এর সবকটি vertex আছে এবং T একটি tree (connected ও cycle-free)।\n• Full m-ary Tree: প্রতিটি internal vertex-এর ঠিক mটি child থাকে (total vertices n = mi + 1)। Balanced m-ary Tree (height h): সব leaf level h বা h−1 এ থাকে।"
      },
      {
        type: "steps",
        heading: "(b) Mathematical Induction প্রমাণ: n-vertex Tree-তে ঠিক (n − 1)টি Edge থাকে",
        items: [
          "Base Case (n = 1): ১টি vertex-এর tree-তে কোনো edge নেই ⇒ 0 = 1 − 1। সত্য!",
          "Inductive Hypothesis: ধরি k-vertex-এর যেকোনো tree-তে (k − 1)টি edge আছে।",
          "Inductive Step (n = k + 1): একটি (k+1)-vertex tree T থেকে যেকোনো একটি leaf vertex v ও তার একমাত্র edge e সরিয়ে নিন। বাকি গ্রাফ T' এখনো connected ও acyclic (k-vertex tree)।",
          "সুতরাং T'-এ edge সংখ্যা = k − 1। তাই মূল T-তে edge = (k − 1) + 1 = k = (k + 1) − 1। (প্রমাণিত!)।"
        ]
      },
      {
        type: "steps",
        heading: "(c) DFS Spanning Tree তৈরির ধাপসমূহ",
        items: [
          "১) Root vertex v₁ থেকে শুরু করে unvisited প্রতিবেশী (সাধারণত alphabetical order) ধরে যতদূর সম্ভব গভীরে যান।",
          "২) প্রতিটি নতুন vertex-এ যাওয়ার edge-টি Spanning Tree-তে যোগ করুন।",
          "৩) আর কোনো unvisited প্রতিবেশী না থাকলে আগের vertex-এ backtrack করুন। সব vertex ভিজিট হওয়া পর্যন্ত চালান। (উদাহরণ: A-B-E-F-C-D; edge সংখ্যা সর্বদা V − 1)।"
        ]
      }
    ]
  },

  dm_p7: {
    stars: 4,
    marksSplit: "(a) ৩ + (b) ৩ + (c) ২.৭৫ = ৮.৭৫ নম্বর",
    examTip: "Rules of Inference প্রমাণে প্রতিটি স্টেপের পাশে premises ও applied rule (যেমন: Modus Ponens (1),(2)) লিখে দেবেন।",
    video: { title: "Propositional Logic — GATE Wallah", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=7zjhic8uTR4" },
    playlist: { title: "Discrete Math Bangla — Anisul Islam", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgH5QX0i9K3rYy9DVhk28m8enSo8xxiZ3" },
    sections: [
      {
        type: "table",
        heading: "(a) প্রধান Rules of Inference ও Fallacies",
        headers: ["নিয়ম / Fallacy", "ফর্ম (Premises ∴ Conclusion)"],
        rows: [
          ["Modus Ponens (MP)", "p,  p → q   ∴ q"],
          ["Modus Tollens (MT)", "¬q,  p → q   ∴ ¬p"],
          ["Hypothetical Syllogism", "p → q,  q → r   ∴ p → r"],
          ["Disjunctive Syllogism", "p ∨ q,  ¬p   ∴ q"],
          ["Universal Instantiation (UI)", "∀x P(x)   ∴ P(c)"],
          ["Fallacy: Affirming Consequent", "p → q,  q   ∴ p  (ভুল যুক্তি!)"],
          ["Fallacy: Denying Antecedent", "p → q,  ¬p   ∴ ¬q  (ভুল যুক্তি!)"]
        ]
      },
      {
        type: "steps",
        heading: "(b) Socrates Argument প্রমাণ",
        items: [
          "1. ∀x (Man(x) → Mortal(x))   [Premise]",
          "2. Man(Socrates)             [Premise]",
          "3. Man(Socrates) → Mortal(Socrates)  [UI from (1)]",
          "4. ∴ Mortal(Socrates)        [Modus Ponens from (2),(3)]।"
        ]
      },
      {
        type: "text",
        heading: "(c) Direct Proof: 'If n is an odd integer, then n² is odd'",
        content: "ধরি n একটি বিজোড় (odd) পূর্ণসংখ্যা। সংজ্ঞা অনুযায়ী এমন একটি পূর্ণসংখ্যা k আছে যেন n = 2k + 1।\nবর্গ করে পাই: n² = (2k + 1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1।\nযেহেতু m = 2k² + 2k একটি পূর্ণসংখ্যা, তাই n² = 2m + 1, অর্থাৎ n² একটি odd integer! (প্রমাণিত)।"
      }
    ]
  },

  dm_p8: {
    stars: 4,
    marksSplit: "Dijkstra (৫) + Expression Tree (৩.৭৫) = ৮.৭৫ নম্বর",
    examTip: "২০২৪-এ দুটোই এসেছে! Dijkstra টেবিলে প্রতি ইটারেশনে কোন vertex ফিক্স (S) হলো তা মার্ক করে দিন।",
    video: { title: "Dijkstra's Shortest Path — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=Gd92jSu_cZk" },
    playlist: { title: "Discrete Math Full — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiH2wwES9vPWsEL6ipTaUSl3" },
    sections: [
      {
        type: "steps",
        heading: "(a) Dijkstra's Algorithm ধাপসমূহ (Single-Source Shortest Path)",
        items: [
          "Initialization: dist[start] = 0 এবং বাকি সব vertex-এর dist = ∞; visited সেট S = ∅।",
          "Repeat: unvisited vertex-গুলোর মধ্যে যার dist[u] সর্বনিম্ন, তাকে বেছে নিয়ে S-এ যোগ করুন।",
          "Relaxation: u-এর প্রতিটি unvisited প্রতিবেশী v-এর জন্য: যদি dist[u] + w(u,v) < dist[v] হয়, তবে dist[v] আপডেট করুন।",
          "Termination: লক্ষ্য z ভিজিট হওয়া পর্যন্ত (বা সব vertex শেষ) চালান। শর্ত: edge weight নেগেটিভ থাকা যাবে না।"
        ]
      },
      {
        type: "code",
        heading: "(b) Expression Tree: ((x + y) ↑ 2) − ((x + 3) / 4)",
        lang: "text",
        content: `             (−)
           /     \\
         (↑)     (/)
        /   \\   /   \\
      (+)    2 (+)   4
     /   \\    /   \\
    x     y  x     3

• Preorder (Prefix — N-L-R):   − ↑ + x y 2 / + x 3 4
• Postorder (Postfix — L-R-N): x y + 2 ↑ x 3 + 4 / −
• যদি x=1, y=2 হয়: ((1+2)² − (1+3)/4) = 9 − 1 = 8।`
      }
    ]
  },

  dm_p9: {
    stars: 4,
    marksSplit: "(a) ৩.৫ + (b) ২.৫ + (c) ২.৭৫ = ৮.৭৫ নম্বর",
    examTip: "f∘g মানে আগে g কাজ করবে তারপর f: (f∘g)(x) = f(g(x)) — উল্টোটা করলে নম্বর কাটা যায়!",
    video: { title: "Discrete Math Full — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfJ27O0dvuMwafS3X8CecqUg" },
    playlist: { title: "Discrete Math Full — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfJ27O0dvuMwafS3X8CecqUg" },
    sections: [
      {
        type: "text",
        heading: "(a) Composite Function: f(x) = x² + 1,  g(x) = x + 2",
        content: "• (f ∘ g)(x) = f(g(x)) = f(x + 2) = (x + 2)² + 1 = x² + 4x + 5।\n• (g ∘ f)(x) = g(f(x)) = g(x² + 1) = (x² + 1) + 2 = x² + 3।\nলক্ষ্য করুন: f∘g ≠ g∘f (অর্থাৎ composition সাধারণত commutative নয়)।"
      },
      {
        type: "text",
        heading: "(b) Injective (1-to-1) ও Surjective (Onto) পরীক্ষা",
        content: "• Injective: f(a) = f(b) ধরে প্রমাণ করুন a = b। (যেমন f(x)=x² অন ℤ injective নয়, কারণ f(−1)=f(1)=1)।\n• Surjective: যেকোনো y ∈ codomain-এর জন্য x ∈ domain খুঁজুন যেন f(x) = y।"
      },
      {
        type: "table",
        heading: "(c) Bit Strings (U = {1,2,3,4,5,6,7,8,9,10}; A={2,4,7}, B={1,3,6,9})",
        headers: ["সেট / অপারেশন", "Bit String (1..10)", "ফলাফল সেট"],
        rows: [
          ["A", "0101001000", "{2, 4, 7}"],
          ["B", "1010010010", "{1, 3, 6, 9}"],
          ["A − B = A ∧ (¬B)", "0101001000", "{2, 4, 7}"],
          ["A ⊕ B (Symmetric Diff)", "1111011010", "{1, 2, 3, 4, 6, 7, 9}"]
        ]
      }
    ]
  },

  dm_p10: {
    stars: 3,
    marksSplit: "DNF/CNF (৪) + Planar K₄ (৪.৭৫) = ৮.৭৫ নম্বর",
    examTip: "K₄ planar প্রমাণ করতে অবশ্যই একটি crossing-free চিত্র আঁকবেন এবং Euler-এর e ≤ 3v − 6 শর্তটি যাচাই করবেন।",
    video: { title: "CNF & DNF Explained — Dr. GP", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=Qq_JphVGCmY" },
    playlist: { title: "Discrete Math Full — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiH2wwES9vPWsEL6ipTaUSl3" },
    sections: [
      {
        type: "steps",
        heading: "(a) DNF ও CNF রূপান্তর",
        items: [
          "DNF of p ∧ (p → q): = p ∧ (¬p ∨ q) = (p ∧ ¬p) ∨ (p ∧ q) [Distributive] = F ∨ (p ∧ q) = p ∧ q (এবং এটিই DNF; minterm form-ও p ∧ q)।",
          "CNF of p ↔ (¬p ∧ ¬q): [A↔B ≡ (¬A∨B)∧(¬B∨A)] ⇒ (¬p ∨ (¬p∧¬q)) ∧ (¬(¬p∧¬q) ∨ p) ≡ ¬p ∧ (p ∨ q ∨ p) ≡ ¬p ∧ (p ∨ q)।"
        ]
      },
      {
        type: "code",
        heading: "(b) Planar Graph ও K₄ কেন Planar?",
        lang: "text",
        content: `Euler's Formula (Connected Planar Graph): v − e + r = 2
এবং simple planar graph (v ≥ 3)-এ:  e ≤ 3v − 6।

K₄ পরীক্ষা: v = 4, e = 6। এখানে 3v − 6 = 3(4) − 6 = 6 ⇒ 6 ≤ 6 (শর্ত পূরণ!)।
Crossing-free চিত্র (একটি vertex ভেতরে রেখে ৩টি কোণের সাথে যোগ করুন):
        1
      / | \\
     /  4  \\       (মোট ৪টি face/region: v−e+r = 4−6+4 = 2 ✅)
    2-------3`
      }
    ]
  },

  // ============================================================================
  // MATH2131: DIFFERENTIAL EQUATIONS & OPTIMIZATION (m_p1 .. m_p10)
  // ============================================================================
  m_p1: {
    stars: 5,
    marksSplit: "৪.৫–৫ নম্বর (Q8a হুবহু রিপিট!)",
    examTip: "২০২৫, ২০২৪ ও ২০২২ — তিন বছরই একই সংখ্যা এসেছে! শেষে Hessian matrix (H₁₁<0 এবং det(H)>0) পরীক্ষা করে না দেখালে ১ মার্ক কাটা যায়।",
    video: { title: "Maxima & Minima of 2 Variables — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=gLIyYFPoXpc" },
    playlist: { title: "Differential Calculus 2.0 — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfLlRGC9VM7bYVhXhxULZydQ" },
    sections: [
      {
        type: "steps",
        heading: "সম্পূর্ণ সমাধান: P(x₁, x₂) = 20x₁ + 26x₂ + 4x₁x₂ − 4x₁² − 3x₂²",
        items: [
          "ধাপ ১ (First-Order Necessary Condition): ∂P/∂x₁ = 20 + 4x₂ − 8x₁ = 0 ⇒ 2x₁ − x₂ = 5 ... (i)",
          "∂P/∂x₂ = 26 + 4x₁ − 6x₂ = 0 ⇒ −2x₁ + 3x₂ = 13 ... (ii)",
          "ধাপ ২ (সমীকরণ সমাধান): (i) ও (ii) যোগ করে পাই 2x₂ = 18 ⇒ x₂ = 9। (i)-এ বসিয়ে পাই 2x₁ − 9 = 5 ⇒ x₁ = 7।",
          "ধাপ ৩ (Second-Order Sufficient Condition — Hessian Matrix): ∂²P/∂x₁² = −8, ∂²P/∂x₂² = −6, ∂²P/∂x₁∂x₂ = 4। H = [[−8, 4], [4, −6]]।",
          "H₁₁ = −8 < 0 এবং det(H) = (−8)(−6) − 4² = 48 − 16 = 32 > 0 ⇒ H Negative Definite, তাই (7, 9) একটি MAXIMUM!",
          "ধাপ ৪ (সর্বোচ্চ মুনাফা): P(7,9) = 20(7) + 26(9) + 4(7)(9) − 4(49) − 3(81) = 140 + 234 + 252 − 196 − 243 = 187 টাকা/একর।"
        ]
      }
    ]
  },

  m_p2: {
    stars: 5,
    marksSplit: "৫–৫.৫ নম্বর (Q8b হুবহু রিপিট!)",
    examTip: "পরীক্ষায় সাধারণত ২টি ইটারেশন করে থামা যথেষ্ট, তবে exact minimum (−1, 1.5)ᵀ পাশে উল্লেখ করে দিলে পরীক্ষক খুশি হন।",
    video: { title: "Steepest Descent Method — PrepStudio", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=NlLnJjNhKao" },
    playlist: { title: "Ordinary DE & Opt — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfLewoQPYjgg7SMBLjSV704v" },
    sections: [
      {
        type: "steps",
        heading: "সম্পূর্ণ সমাধান: min f(x₁,x₂) = x₁ − x₂ + 2x₁² + 2x₁x₂ + x₂², X₁ = (0,0)ᵀ",
        items: [
          "Gradient: ∇f(x₁, x₂) = [1 + 4x₁ + 2x₂,  −1 + 2x₁ + 2x₂]ᵀ।",
          "--- Iteration 1 --- X₁ = (0,0)ᵀ ⇒ f(X₁) = 0; g₁ = [1, −1]ᵀ; Search direction S₁ = −g₁ = [−1, 1]ᵀ।",
          "X(λ₁) = X₁ + λ₁S₁ = [−λ₁, λ₁]ᵀ ⇒ f(−λ₁, λ₁) = −λ₁ − λ₁ + 2λ₁² − 2λ₁² + λ₁² = λ₁² − 2λ₁।",
          "df/dλ₁ = 2λ₁ − 2 = 0 ⇒ λ₁ = 1। নতুন বিন্দু: X₂ = (−1, 1)ᵀ এবং f(X₂) = −1।",
          "--- Iteration 2 --- g₂ = [1−4+2, −1−2+2]ᵀ = [−1, −1]ᵀ; S₂ = −g₂ = [1, 1]ᵀ।",
          "X(λ₂) = [−1+λ₂, 1+λ₂]ᵀ ⇒ f = (−1+λ₂)−(1+λ₂)+2(1−2λ₂+λ₂²)+2(λ₂²−1)+(1+2λ₂+λ₂²) = 5λ₂² − 2λ₂ − 1।",
          "df/dλ₂ = 10λ₂ − 2 = 0 ⇒ λ₂ = 0.2। নতুন বিন্দু: X₃ = (−0.8, 1.2)ᵀ এবং f(X₃) = −1.20 (Exact min: (−1, 1.5)ᵀ, f* = −1.25)।"
        ]
      }
    ]
  },

  m_p3: {
    stars: 5,
    marksSplit: "৪.৫–৫ নম্বর (Q2b / Q4a হুবহু রিপিট!)",
    examTip: "প্রথমে ∂M/∂y = ∂N/∂x দেখিয়ে 'Hence Exact' লিখুন, তারপর ∫M dx (y constant) + ∫(y-only terms in N) dy = C সূত্র ব্যবহার করুন।",
    video: { title: "Exact Differential Eq — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=Ecc7SHqymPo" },
    playlist: { title: "ODE First Order — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfJ73RjAojkPl9FHIRPK6JrV" },
    sections: [
      {
        type: "text",
        heading: "Exact ODE ও প্রয়োজনীয় শর্তের প্রমাণ",
        content: "M(x,y)dx + N(x,y)dy = 0 কে Exact বলে যদি কোনো F(x,y) থাকে যেন dF = Mdx + Ndy (অর্থাৎ F_x = M ও F_y = N)। যদি F এর ২য় আংশিক অন্তরক অবিচ্ছিন্ন হয় তবে F_xy = F_yx ⇒ ∂M/∂y = ∂N/∂x (Clairaut's theorem)।"
      },
      {
        type: "steps",
        heading: "IVP সমাধান: (2x cos y + 3x²y)dx + (x³ − x² sin y − y)dy = 0,  y(0) = 2",
        items: [
          "এখানে M = 2x cos y + 3x²y এবং N = x³ − x² sin y − y।",
          "Exactness চেক: ∂M/∂y = −2x sin y + 3x² এবং ∂N/∂x = 3x² − 2x sin y। যেহেতু ∂M/∂y = ∂N/∂x, তাই এটি Exact!",
          "∫ M dx (y স্থির) = ∫ (2x cos y + 3x²y) dx = x² cos y + x³y।",
          "N-এর যে পদগুলোতে x নেই: শুধু (−y)। তাই ∫ (−y) dy = −y²/2।",
          "সাধারণ সমাধান: x² cos y + x³y − y²/2 = C।",
          "শর্ত y(0) = 2 বসিয়ে: 0 + 0 − 4/2 = C ⇒ C = −2। চূড়ান্ত উত্তর: x² cos y + x³y − y²/2 = −2।"
        ]
      }
    ]
  },

  m_p4: {
    stars: 5,
    marksSplit: "Homog (৪) + Bernoulli (৪.৭৫) = ৮.৭৫ নম্বর",
    examTip: "দুটিই ২০২৫ ও ২০২৪ সালে হুবহু একই সংখ্যা নিয়ে এসেছে! y=vx এবং z=y^(1−n) substitution আলাদাভাবে হাইলাইট করে লিখুন।",
    video: { title: "Homogeneous DE — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=f0fc6BK2GJo" },
    playlist: { title: "ODE 2.0 Full — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfIuZVt20v-eNZBfFLENrM1F" },
    sections: [
      {
        type: "steps",
        heading: "(a) Homogeneous ODE: (x³ + y³)dx − 3xy²dy = 0",
        items: [
          "যেহেতু প্রতিটি পদের degree = 3, এটি Homogeneous। ধরি y = vx ⇒ dy = v dx + x dv।",
          "বসিয়ে পাই: (x³ + v³x³)dx − 3x³v²(v dx + x dv) = 0 ⇒ (1 − 2v³)dx − 3v²x dv = 0।",
          "চলক পৃথকীকরণ: dx/x = [3v² / (1 − 2v³)] dv।",
          "সমাকলন (u = 1 − 2v³, du = −6v²dv): ln|x| = −½ ln|1 − 2v³| + C₁ ⇒ x²(1 − 2v³) = C।",
          "v = y/x বসিয়ে: x²(1 − 2y³/x³) = C ⇒ চূড়ান্ত উত্তর: x³ − 2y³ = Cx।"
        ]
      },
      {
        type: "steps",
        heading: "(b) Bernoulli DE: dy/dx + xy = xy²",
        items: [
          "এখানে n = 2। পুরো সমীকরণকে y² দিয়ে ভাগ: y⁻² dy/dx + x y⁻¹ = x।",
          "ধরি z = y⁻¹ ⇒ dz/dx = −y⁻² dy/dx। বসিয়ে পাই: dz/dx − xz = −x (Linear ODE!)।",
          "Integrating Factor (IF) = e^(∫−x dx) = e^(−x²/2)।",
          "সমাধান: z·e^(−x²/2) = ∫ −x e^(−x²/2) dx = e^(−x²/2) + C ⇒ z = 1 + Ce^(x²/2)।",
          "z = 1/y বসিয়ে চূড়ান্ত উত্তর: y = 1 / (1 + Ce^(x²/2))।"
        ]
      }
    ]
  },

  m_p5: {
    stars: 5,
    marksSplit: "(a) ৩ + (b) ৫.৭৫ = ৮.৭৫ নম্বর (Q5 ফিক্সড!)",
    examTip: "Power Series-এ a₂, a₃, a₄, a₅ পর্যন্ত মান বের করে শেষে y = a₀(...) + a₁(...) আকারে সাজিয়ে লিখুন।",
    video: { title: "Power Series & Frobenius — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=qCottDAh07Q" },
    playlist: { title: "ODE 2.0 Full — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfIuZVt20v-eNZBfFLENrM1F" },
    sections: [
      {
        type: "steps",
        heading: "(a) Regular Singular Point পরীক্ষা: x²y'' − xy' + 8(x² − 1)y = 0",
        items: [
          "Standard form: y'' + P(x)y' + Q(x)y = 0 ⇒ P(x) = −1/x,  Q(x) = 8(x² − 1)/x²।",
          "x₀ = 0-তে P ও Q analytic নয় (তাই x₀ = 0 একটি Singular point)।",
          "Regular পরীক্ষা: lim_{x→0} x·P(x) = −1 (finite!) এবং lim_{x→0} x²·Q(x) = −8 (finite!)।",
          "সিদ্ধান্ত: উভয় সীমাই সসীম হওয়ায় x₀ = 0 একটি Regular Singular Point!"
        ]
      },
      {
        type: "steps",
        heading: "(b) Power Series Solution: y'' + xy' + (x² + 2)y = 0 (powers of x)",
        items: [
          "ধরি y = ∑_{n=0}^∞ aₙxⁿ ⇒ y' = ∑ n aₙ x^{n−1},  y'' = ∑ n(n−1) aₙ x^{n−2}।",
          "সমীকরণে বসিয়ে xᵏ-এর সহগ শূন্য ধরলে Recurrence: (k+2)(k+1)a_{k+2} + (k+2)aₖ + a_{k−2} = 0।",
          "k=0: 2a₂ + 2a₀ = 0 ⇒ a₂ = −a₀  |  k=1: 6a₃ + 3a₁ = 0 ⇒ a₃ = −a₁/2।",
          "k=2: 12a₄ + 4a₂ + a₀ = 0 ⇒ 12a₄ − 3a₀ = 0 ⇒ a₄ = a₀/4।",
          "k=3: 20a₅ + 5a₃ + a₁ = 0 ⇒ 20a₅ − (3/2)a₁ = 0 ⇒ a₅ = (3/40)a₁।",
          "চূড়ান্ত ধারা: y = a₀(1 − x² + x⁴/4 − ...) + a₁(x − x³/2 + 3x⁵/40 − ...)।"
        ]
      }
    ]
  },

  m_p6: {
    stars: 5,
    marksSplit: "(a) ৩ + (b) ৩ + (c) ২.৭৫ = ৮.৭৫ নম্বর (Q1 সহজ!)",
    examTip: "sin y বা e^y থাকলে degree সংজ্ঞায়িত নয় (Not Defined) — কারণ সমীকরণটি derivatives/polynomial আকারে নেই; তবে y''+2y=sin y এর ক্ষেত্রে highest derivative y''-এ polynomial হওয়ায় degree 1!",
    video: { title: "Order & Degree of ODE — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=bjJZKTrCBNw" },
    playlist: { title: "ODE First Order — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfJ73RjAojkPl9FHIRPK6JrV" },
    sections: [
      {
        type: "table",
        heading: "(a)-(b) ২০২৫ Q1(b): Order ও Degree নির্ণয়",
        headers: ["ODE সমীকরণ", "Order", "Degree", "ব্যাখ্যা"],
        rows: [
          ["y'' + 5y² = 0", "2", "1", "সর্বোচ্চ derivative y'', এর ঘাত 1"],
          ["(y')² + 5y = x", "1", "2", "সর্বোচ্চ derivative y', এর ঘাত 2"],
          ["y''' + yy' = eˣ", "3", "1", "derivatives-এ polynomial; y'''-এর ঘাত 1"],
          ["y'' + 2y = sin y", "2", "1", "sin শুধু y-তে (derivative-এ নয়), তাই degree 1"]
        ]
      },
      {
        type: "text",
        heading: "(c) Forming ODE (y = cx²) এবং Separable সমাধান (x²y dx = xy³ dy)",
        content: "• y = cx² ⇒ y' = 2cx ⇒ c = y'/(2x)। মূল সমীকরণে বসিয়ে: y = (y'/2x)x² ⇒ xy' = 2y।\n• x²y dx = xy³ dy ⇒ উভয় পক্ষকে xy দিয়ে ভাগ: x dx = y² dy ⇒ সমাকলন করে x²/2 = y³/3 + C ⇒ 3x² − 2y³ = K।"
      }
    ]
  },

  m_p7: {
    stars: 4,
    marksSplit: "Q3: Undet Coeff (৪.৫) বা VoP (৪.২৫) = ৮.৭৫ নম্বর",
    examTip: "Wronskian W(y₁, y₂) = y₁y₂' − y₂y₁' কখনো ভুল করবেন না। Variation of Parameters-এ y_p = u₁y₁ + u₂y₂!",
    video: { title: "Variation of Parameters — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=bTeWAkfPbYY" },
    playlist: { title: "ODE 2.0 Full — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfIuZVt20v-eNZBfFLENrM1F" },
    sections: [
      {
        type: "steps",
        heading: "(a) Method of Undetermined Coefficients: y'' + 4y' + 9y = x² + 3x",
        items: [
          "Aux Eq: m² + 4m + 9 = 0 ⇒ m = −2 ± i√5 ⇒ y_c = e^(−2x)(c₁ cos √5x + c₂ sin √5x)।",
          "Trial Solution: y_p = Ax² + Bx + C ⇒ y_p' = 2Ax + B, y_p'' = 2A।",
          "সমীকরণে বসিয়ে: 9Ax² + (8A + 9B)x + (2A + 4B + 9C) = x² + 3x।",
          "সহগ তুলনা: 9A = 1 ⇒ A = 1/9;  8/9 + 9B = 3 ⇒ B = 19/81;  2/9 + 76/81 + 9C = 0 ⇒ C = −94/729।",
          "সাধারণ সমাধান: y = e^(−2x)(c₁ cos √5x + c₂ sin √5x) + (1/9)x² + (19/81)x − 94/729।"
        ]
      },
      {
        type: "steps",
        heading: "(b) Variation of Parameters: y'' + y = tan x",
        items: [
          "y_c = c₁ cos x + c₂ sin x ⇒ y₁ = cos x, y₂ = sin x, f(x) = tan x।",
          "W = y₁y₂' − y₂y₁' = cos²x + sin²x = 1।",
          "u₁ = −∫ (y₂ f)/W dx = −∫ sin x tan x dx = −∫(sec x − cos x)dx = −ln|sec x + tan x| + sin x।",
          "u₂ = ∫ (y₁ f)/W dx = ∫ cos x tan x dx = ∫ sin x dx = −cos x।",
          "y_p = u₁cos x + u₂sin x = −cos x ln|sec x + tan x| (sin x cos x কাটাকাটি যায়!)।",
          "চূড়ান্ত উত্তর: y = c₁ cos x + c₂ sin x − cos x ln|sec x + tan x|।"
        ]
      }
    ]
  },

  m_p8: {
    stars: 4,
    marksSplit: "(a) ৩ + (b) ৩.৫ + (c) ২.২৫ = ৮.৭৫ নম্বর (২০২৫ Q6!)",
    examTip: "২০২৫ সালে প্রথমবার পুরো ১০ মার্কসের নতুন প্রশ্ন এসেছে! (0,0) বিন্দুতে partial derivative বের করতে সবসময় limit-সংজ্ঞা ব্যবহার করবেন।",
    video: { title: "Gradient & Directional Deriv — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=GrlqXl3xnPk" },
    playlist: { title: "Differential Calculus 2.0 — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfLlRGC9VM7bYVhXhxULZydQ" },
    sections: [
      {
        type: "steps",
        heading: "(a) f(x,y) = xy/(x²+y²), f(0,0)=0: f_x, f_y বিদ্যমান কিন্তু Discontinuous",
        items: [
          "f_x(0,0) = lim_{h→0} [f(h,0) − f(0,0)] / h = lim 0/h = 0। একইভাবে f_y(0,0) = 0। (উভয়ই বিদ্যমান!)",
          "Continuity পরীক্ষা: y = mx পথ ধরে lim_{(x,y)→(0,0)} [x(mx)/(x²+m²x²)] = m/(1+m²)।",
          "যেহেতু সীমাটির মান ঢাল m-এর ওপর নির্ভর করে (m=0 হলে 0, m=1 হলে 1/2), তাই limit বিদ্যমান নয় ⇒ f(x,y) মূলবিন্দুতে discontinuous!"
        ]
      },
      {
        type: "steps",
        heading: "(b) f(x,y) = xy(x²−y²)/(x²+y²): প্রমাণ f_xy(0,0) ≠ f_yx(0,0)",
        items: [
          "সাধারণ বিন্দুতে: f_x(0, y) = lim_{h→0} [f(h,y)−0]/h = [hy(h²−y²)/(h²+y²)]/h = −y।",
          "f_y(x, 0) = lim_{k→0} [f(x,k)−0]/k = +x।",
          "সুতরাং f_xy(0,0) = ∂/∂y(f_x)|_{(0,0)} = lim_{k→0} [f_x(0,k)−0]/k = −1।",
          "এবং f_yx(0,0) = ∂/∂x(f_y)|_{(0,0)} = lim_{h→0} [f_y(h,0)−0]/h = +1 ⇒ −1 ≠ +1 (প্রমাণিত!)।"
        ]
      },
      {
        type: "text",
        heading: "(c) Directional Derivative সূত্র",
        content: "একক ভেক্টর u = v/||v|| বরাবর D_u f(x₀) = ∇f(x₀) · u। কাউন্টার-এক্সাম্পল: f=xy/(x²+y²)-এ সব directional derivative? না, শুধু অক্ষ বরাবর exists কিন্তু differentiable নয়।"
      }
    ]
  },

  m_p9: {
    stars: 4,
    marksSplit: "৫–৫.৫ নম্বর (Graphical LPP / Production Cost)",
    examTip: "সবগুলো constraint রেখার ছেদবিন্দু টেবিল করে প্রতিটিতে z মান নির্ণয় করুন এবং সর্বাধিক/সর্বনিম্ন বিন্দুটি স্পষ্ট চিহ্নিত করুন।",
    video: { title: "Graphical Method in LPP — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=2EvC1v1FI2k" },
    playlist: { title: "LPP Complete — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfLewoQPYjgg7SMBLjSV704v" },
    sections: [
      {
        type: "table",
        heading: "(a) Graphical LPP: max z = 2x + 3y  s.t. x+y≤30, x−y≥0, x≤20, y≤12, x,y≥0",
        headers: ["Feasible Corner Point (x, y)", "উৎপত্তি রেখা", "z = 2x + 3y"],
        rows: [
          ["(0, 0)", "x=0, y=0", "0"],
          ["(20, 0)", "x=20, y=0", "40"],
          ["(20, 10)", "x=20, x+y=30", "70"],
          ["(18, 12)", "y=12, x+y=30", "72  ← MAX"],
          ["(12, 12)", "y=12, x=y", "60"]
        ]
      },
      {
        type: "text",
        heading: "(b) ২০২৫ Q7(b): 2-Week Production & Inventory Cost Formulation",
        content: "ধরি x₁ = ১ম সপ্তাহের উৎপাদন, x₂ = ২য় সপ্তাহের উৎপাদন। চাহিদা ≥200 (সপ্তাহ ১), ≥400 (মোট)।\nউদ্বৃত্ত inventory = (x₁ − 200)। সুতরাং Objective Function:\nMinimize C(x₁, x₂) = 4x₁² + 4x₂² + 10(x₁ − 200)\nSubject to: x₁ ≥ 200,  x₁ + x₂ ≥ 400,  x₁, x₂ ≥ 0।"
      }
    ]
  },

  m_p10: {
    stars: 3,
    marksSplit: "IF IVP (৫) বা FONC (৩.৭৫)",
    examTip: "Integrating Factor অংকটি অত্যন্ত সহজ এবং ২০২৫ Q3(a)-তে ৫ মার্কসে এসেছে!",
    video: { title: "Integrating Factor Quick — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=nm6Lxwt1VRE" },
    playlist: { title: "ODE First Order — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfJ73RjAojkPl9FHIRPK6JrV" },
    sections: [
      {
        type: "steps",
        heading: "(a) IF IVP সমাধান: (x² + 1)y' + 4xy = x,  y(2) = 1",
        items: [
          "Standard form: y' + [4x/(x²+1)]y = x/(x²+1)।",
          "Integrating Factor (IF) = e^(∫ 4x/(x²+1) dx) = e^(2 ln(x²+1)) = (x² + 1)²।",
          "গুণ করে: d/dx[(x²+1)² y] = x(x²+1)।",
          "উভয় পক্ষে সমাকলন: (x²+1)² y = (x²+1)² / 4 + C ⇒ y = 1/4 + C / (x²+1)²।",
          "y(2) = 1 বসিয়ে: 1 = 1/4 + C/25 ⇒ C = 75/4। চূড়ান্ত উত্তর: y = 1/4 + 75 / [4(x²+1)²]।"
        ]
      },
      {
        type: "text",
        heading: "(b) First-Order Necessary Condition (FONC)",
        content: "Constrained মিনিমাইজেশনে x* একটি feasible local minimizer হওয়ার প্রয়োজনীয় শর্ত: প্রতিটি feasible direction d-এর জন্য ∇f(x*)ᵀ d ≥ 0 হতে হবে (অর্থাৎ কোনো descent feasible direction থাকতে পারবে না)। প্রদত্ত বিন্দু [1,3]ᵀ বা [0,3]ᵀ-এ ∇f(x*) বের করে ভেতরের দিকের ভেক্টরের সাথে dot product পরীক্ষা করবেন।"
      }
    ]
  }
};
