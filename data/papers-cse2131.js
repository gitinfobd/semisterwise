"use strict";

// RU CSE 2-1 Exam Radar (v6.0) — CSE2131 Discrete Mathematics
// Complete Set-Wise Solved Past Papers: 2024, 2023, 2022 (24 Questions)
// Note: 2025 CSE2131 paper was NOT present in the merged source PDF.
// Every question includes: star rating, repeat badge, exam-ready parts, & Bangla guide.

const PAPERS_CSE2131 = [
  // ============================ 2024 (8 Qs) ============================
  {
    year: "2024",
    meta: "52.5 Marks • 3 Hours • Session 2022–23 (মার্জড PDF-এর সর্বশেষ)",
    questions: [
      {
        id: "cse2131_2024_q1",
        qNo: "Q1",
        stars: 5,
        repeatBadge: "রিপিট: ৭/৭ বছর ১০০% গ্যারান্টেড!",
        question: "(a) Contradiction, tautology & contingency. (b) Show ¬(p∨(¬p∧q)) ≡ ¬p∧¬q. (c) Translate 4 statements using predicates & quantifiers (Hindi, friendly, Rajshahi, logic prog).",
        parts: [
          {
            label: "(a)",
            title: "সংজ্ঞাসমূহ",
            body: "• Tautology: সর্বদা True (যেমন p∨¬p)। • Contradiction: সর্বদা False (যেমন p∧¬p)। • Contingency: কখনো True কখনো False (যেমন p→q)।"
          },
          {
            label: "(b)",
            title: "Logical Equivalence প্রমাণ (Truth Table ছাড়া)",
            body: "ধাপে ধাপে সূত্রের নামসহ:",
            code: `LHS = ¬(p ∨ (¬p ∧ q))
    ≡ ¬p ∧ ¬(¬p ∧ q)         [De Morgan's Law]
    ≡ ¬p ∧ (p ∨ ¬q)          [De Morgan's + Double Negation]
    ≡ (¬p ∧ p) ∨ (¬p ∧ ¬q)   [Distributive Law]
    ≡ F ∨ (¬p ∧ ¬q)          [Negation Law]
    ≡ ¬p ∧ ¬q = RHS          [Identity Law] ✅`
          },
          {
            label: "(c)",
            title: "Predicate ও Quantifiers অনুবাদ (স্ট্যান্ডার্ড ৪টি ধাঁচ)",
            body: "১) “All students speak Hindi”: `∀x (S(x) → H(x))`।\n২) “Some student is friendly”: `∃x (S(x) ∧ F(x))`।\n৩) “Someone in Rajshahi likes logic programming”: `∃x (R(x) ∧ L(x))`।\n৪) “No student dislikes logic programming”: `∀x (S(x) → L(x))` বা `¬∃x (S(x) ∧ ¬L(x))`।"
          }
        ],
        guide: {
          kiKenoKivabe: "কী: সত্যতা যাচাই ও ইংরেজি বাক্যকে গণিতের ভাষায় লেখা। কেন: AI, Database query ও প্রোগ্রাম ভেরিফিকেশনের ভিত্তি এটি। কীভাবে: ∀ (সবাই) এর সাথে সর্বদা → এবং ∃ (কেউ কেউ) এর সাথে সর্বদা ∧ ব্যবহার করুন!",
          memorizeTrick: "‘∀ ⇒ → (Arrow)’ এবং ‘∃ ⇒ ∧ (AND)’ — এই নিয়ম কখনো ভাঙবেন না!",
          fullMarksTip: "প্রতিটি equivalence লাইনের ডানপাশে [Law name] উল্লেখ করা বাধ্যতামূলক।"
        }
      },
      {
        id: "cse2131_2024_q2",
        qNo: "Q2",
        stars: 4,
        repeatBadge: "রিপিট: ৬/৭ বছর (২০২৪-এ বড় comeback!)",
        question: "(a) Fallacies in reasoning w/ examples. (b) Rules of inference: 'Rahim works hard...' → 'Rahim will not get the job'. (c) 'Everyone has exactly one best friend'.",
        parts: [
          { label: "(a)", title: "Fallacies (ভুল যুক্তির ফাঁদ)", body: "১) Affirming the Consequent: `[(p→q) ∧ q] → p` (ভুল! ‘বৃষ্টি হলে রাস্তা ভিজবে; রাস্তা ভিজা, তাই বৃষ্টি হয়েছে’ — পানি ছিটানোও হতে পারে)।\n২) Denying the Antecedent: `[(p→q) ∧ ¬p] → ¬q` (ভুল!)।" },
          { label: "(b)", title: "Rules of Inference (রহিম যুক্তি)", body: "ধরি w=works hard, g=gets job, f=free। উদাহরণ প্যাটার্ন: (1) w→¬f (2) g→f (3) w (Modus Ponens (1),(3) ⇒ ¬f; Modus Tollens (2),¬f ⇒ **∴ ¬g** — Rahim will not get the job)!" },
          { label: "(c)", title: "‘Everyone has exactly one best friend’", body: "ডোমেইন সব মানুষ, B(x,y) = ‘y is x's best friend’:\n**`∀x ∃y (B(x, y) ∧ ∀z (B(x, z) → z = y))`** (অস্তিত্ব + অনন্যতা)।" }
        ],
        guide: {
          kiKenoKivabe: "কী: ভুল যুক্তি ধরা ও ইউনিকনেস লজিক লেখা। কেন: ‘exactly one’ বলতে গেলে বলতে হয় ১জন আছে এবং অন্য কেউ হলে সে ওই একই ব্যক্তি (z=y)। কীভাবে: MP ও MT দিয়ে ধাপে সিদ্ধান্তে আসুন।",
          memorizeTrick: "‘Exactly One = ∀x ∃y (আছে ∧ সব z ওই y-ই)’।",
          fullMarksTip: "(b)-তে অবশ্যই প্রতিটি premise ও MP/MT নিয়মের নাম লিখবেন।"
        }
      },
      {
        id: "cse2131_2024_q3",
        qNo: "Q3",
        stars: 5,
        repeatBadge: "রিপিট: ৬/৭ বছর (Odd n² + Socrates)",
        question: "(a) Prove 'If n is an odd integer, then n² is odd'. (b) Rules of inference in Socrates argument. (c) Expand P(x,y) quantifiers on domain {1,2,3}×{1,2,3}.",
        parts: [
          { label: "(a)", title: "Direct Proof: n odd ⇒ n² odd", body: "ধরি n একটি বিজোড় পূর্ণসংখ্যা। সুতরাং কোনো পূর্ণসংখ্যা k-এর জন্য n = 2k + 1।\nবর্গ করে: n² = (2k+1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1 = 2m + 1 (যেখানে m = 2k²+2k ∈ ℤ)।\nসুতরাং n² একটি odd integer। (প্রমাণিত ✅)" },
          { label: "(b)", title: "Socrates Argument প্রমাণ", body: "1. ∀x (Man(x) → Mortal(x)) [Premise]\n2. Man(Socrates) [Premise]\n3. Man(Socrates) → Mortal(Socrates) [Universal Instantiation, (1)]\n4. ∴ Mortal(Socrates) [Modus Ponens, (2),(3)] ✅।" },
          { label: "(c)", title: "Domain {1,2,3}×{1,2,3}-এ Quantifier Expansion", body: "• `∀x ∃y P(x,y)` ≡ `(P(1,1)∨P(1,2)∨P(1,3)) ∧ (P(2,1)∨P(2,2)∨P(2,3)) ∧ (P(3,1)∨P(3,2)∨P(3,3))`।\n• `∃x ∀y P(x,y)` ≡ `(P(1,1)∧P(1,2)∧P(1,3)) ∨ (P(2,1)∧P(2,2)∧P(2,3)) ∨ (P(3,1)∧P(3,2)∧P(3,3))`।" }
        ],
        guide: {
          kiKenoKivabe: "কী: Direct proof, UI+MP এবং Finite Domain-এ ∀/∃ খোলা। কেন: ∀ মানে সবগুলোর AND, আর ∃ মানে সবগুলোর OR। কীভাবে: ভেতরের quantifier আগে খুলুন, বাইরেরটি পরে!",
          memorizeTrick: "‘∀ = ∧ (গুণ), ∃ = ∨ (যোগ)’ — তাই 3×3 হলে মোট ৯টি পদ থাকবে।",
          fullMarksTip: "(a)-তে ‘where m = 2k²+2k is an integer’ বাক্যটি লিখতে ভুলবেন না।"
        }
      },
      {
        id: "cse2131_2024_q4",
        qNo: "Q4",
        stars: 4,
        repeatBadge: "রিপিট: ৭/৭ বছর (Relations + f∘g)",
        question: "(a) Composite fn f∘g, g∘f for f(x)=x²+1, g(x)=x+2. (b) Check sym/antisym/asym for 4 relations on {1,2,3,4}. (c) Binary relation & properties.",
        parts: [
          { label: "(a)", title: "Composite Functions (f∘g ও g∘f)", body: "• (f∘g)(x) = f(g(x)) = (x + 2)² + 1 = **x² + 4x + 5**।\n• (g∘f)(x) = g(f(x)) = (x² + 1) + 2 = **x² + 3**। (f∘g ≠ g∘f)।" },
          {
            label: "(b)",
            title: "৪টি স্ট্যান্ডার্ড রিলেশন পরীক্ষা (Symmetric/Antisymmetric/Asymmetric)",
            body: "নিয়ম: Sym: (a,b)⇒(b,a); Antisym: (a,b)∧(b,a)⇒a=b; Asym: (a,b)⇒¬(b,a) (no self-loop):",
            table: {
              headers: ["Relation R", "Sym", "Antisym", "Asym"],
              rows: [
                ["{(1,1),(1,2),(2,1),(2,2),(3,4),(4,1),(4,4)}", "না", "না", "না"],
                ["{(1,1),(1,2),(2,1)}", "হ্যাঁ", "না", "না"],
                ["{(1,1),(1,2),(1,4),(2,1),(2,2),(3,3),(4,1),(4,4)}", "হ্যাঁ", "না", "না"],
                ["{(2,1),(3,1),(3,2),(4,1),(4,2),(4,3)}", "না", "হ্যাঁ", "হ্যাঁ"]
              ]
            }
          },
          { label: "(c)", title: "Binary Relation ও ৫টি ধর্ম", body: "A×A এর যেকোনো উপসেট R। ধর্ম: Reflexive, Irreflexive, Symmetric, Antisymmetric ও Transitive।" }
        ],
        guide: {
          kiKenoKivabe: "কী: ফাংশন বসানো ও রিলেশনের প্রতিসাম্য যাচাই। কেন: {(1,1)} থাকলে Antisymmetric হতে বাধা নেই, কিন্তু Asymmetric হতে self-loop (a,a) সম্পূর্ণ নিষিদ্ধ! কীভাবে: আগে self-loop চেক করে Asym বাদ দিন।",
          memorizeTrick: "‘Self-loop থাকলে Asymmetric কখনোই না! কিন্তু Antisymmetric হতে পারে!’",
          fullMarksTip: "‘না’ লিখলে অবশ্যই ১টি counterexample জোড়া (যেমন (3,4) আছে, (4,3) নেই) পাশে লিখে দিন।"
        }
      },
      {
        id: "cse2131_2024_q5",
        qNo: "Q5",
        stars: 5,
        repeatBadge: "রিপিট: ৭/৭ বছর ১০০% (টানা ৩ বছর হুবহু!)",
        question: "(a) Define poset. (b) Hasse diagram for ({2,4,5,6,10,12,20,25},|) & maximal/minimal. (c) Warshall's transitive closure for R={(1,2),(2,1),(1,4),(3,2),(2,4),(3,4)}.",
        parts: [
          { label: "(a)", title: "Poset", body: "Reflexive + Antisymmetric + Transitive সম্পর্কযুক্ত সেট (S, ≼) কে Poset বলে।" },
          {
            label: "(b)",
            title: "Hasse Diagram: ({2,4,5,6,10,12,20,25}, |)",
            body: "Minimal: **{2, 5}** | Maximal: **{12, 20, 25}** | কোনো Greatest বা Least নেই।",
            code: `   12      20      25
   /\\     /  \\     /
  4  6   /   10   /
   \\/   /   /  \\ /
    2  /   /    5    (edges: 2→4→12, 2→6→12, 2→4→20, 2→10→20, 5→10→20, 5→25)`
          },
          {
            label: "(c)",
            title: "Warshall Transitive Closure W₀ → W₄",
            body: "সূত্র: W_k[i][j] = W_{k−1}[i][j] ∨ (W_{k−1}[i][k] ∧ W_{k−1}[k][j])।",
            code: `W0: [0 1 0 1 / 1 0 0 1 / 0 1 0 1 / 0 0 0 0]
W1 (k=1: col={2},row={2,4}): (2,2)=1, (2,4)=1 -> [0 1 0 1 / 1 1 0 1 / 0 1 0 1 / 0 0 0 0]
W2 (k=2: col={1,2,3},row={1,2,4}): (1,1)=1, (3,1)=1 -> [1 1 0 1 / 1 1 0 1 / 1 1 0 1 / 0 0 0 0]
W3 = W2, W4 = W3 = W2
উত্তর R* = {(1,1),(1,2),(1,4),(2,1),(2,2),(2,4),(3,1),(3,2),(3,4)} ✅`
          }
        ],
        guide: {
          kiKenoKivabe: "কী: ভাগশেষ-মুক্ত বিভাজ্যতার Hasse ডায়াগ্রাম ও পরোক্ষ সংযোগ ম্যাট্রিক্স। কেন: ২০২২, ২০২৩ ও ২০২৪ টানা ৩ বছর প্রায় হুবহু একই প্রশ্ন! কীভাবে: k-তম কলামের 1-সারি × k-তম সারির 1-কলাম কার্তেসীয় জোড় করে 1 বসান।",
          memorizeTrick: "‘Hasse-তে ৩টা নিষেধ: Arrow নেই, Loop নেই, Shortcut (transitive edge) নেই!’",
          fullMarksTip: "৪×৪ প্রতিটি ম্যাট্রিক্স W₀, W₁, W₂, W₃, W₄ আলাদাভাবে লিখে দিন।"
        }
      },
      {
        id: "cse2131_2024_q6",
        qNo: "Q6",
        stars: 5,
        repeatBadge: "রিপিট: ৭/৭ বছর ১০০% (Handshaking + Bipartite)",
        question: "(a) Graph & Handshaking theorem. (b) Complete & bipartite; is Fig-1 bipartite? (c) Graph representations & adj matrix of Fig-2.",
        parts: [
          { label: "(a)", title: "Handshaking Theorem প্রমাণ", body: "∑_{v∈V} deg(v) = 2e। প্রমাণ: প্রতিটি edge তার ২টি প্রান্তবিন্দুর degree ১ করে বাড়ায় (loop ২ বাড়ায়), তাই মোট যোগফল সর্বদা 2e। Corollary: odd-degree vertex সংখ্যা সর্বদা EVEN।" },
          { label: "(b)", title: "Complete ও Bipartite Check (2-Coloring)", body: "Complete Kₙ: সব জোড়ায় edge (মোট n(n−1)/2 edge)। Bipartite: V = V₁ ⊔ V₂ এবং সব edge দুই সেটের মাঝে। পরীক্ষা: লাল-নীল 2-coloring চেষ্টা করুন; কোনো **odd-length cycle** (যেমন ত্রিভুজ K₃) থাকলেই Bipartite নয়!" },
          { label: "(c)", title: "Graph Representations", body: "Adjacency List, Adjacency Matrix (|V|×|V|) ও Incidence Matrix (|V|×|E|)। প্রদত্ত Fig-2 এর vertex জোড়াগুলো দেখে সিমেট্রিক 0-1 ম্যাট্রিক্স লিখুন।" }
        ],
        guide: {
          kiKenoKivabe: "কী: হাত মেলানোর উপপাদ্য ও ২-দলীয় গ্রাফ পরীক্ষা। কেন: প্রতি জোড়া হাত মেলালে ২টি হাত কাজে লাগে ⇒ 2e! কীভাবে: চিত্রে কোনো ত্রিভুজ/পঞ্চভুজ (odd cycle) পেলেই লিখে দিন ‘Not Bipartite’।",
          memorizeTrick: "‘Odd cycle = NOT Bipartite’ (ত্রিভুজ মানেই ফেল, চতুর্ভুজ মানেই পাস!)।",
          fullMarksTip: "Bipartite চেক করার পর V₁ ও V₂ সেট আলাদা করে লিখুন।"
        }
      },
      {
        id: "cse2131_2024_q7",
        qNo: "Q7",
        stars: 5,
        repeatBadge: "রিপিট: ৭/৭ বছর (Euler + নতুন Dijkstra!)",
        question: "(a) Euler path + nec & suff condition. (b) Dijkstra shortest path between a and z in Fig-3.",
        parts: [
          { label: "(a)", title: "Euler Path ও শর্তাবলি", body: "যে পথ গ্রাফের প্রতিটি **edge** ঠিক একবার ভ্রমণ করে। Necessary & Sufficient শর্ত (Connected multigraph):\n• **Euler Circuit:** প্রতিটি vertex-এর degree EVEN (0টি odd vertex)।\n• **Euler Path (Circuit নয়):** ঠিক ২টি vertex-এর degree ODD (শুরু ও শেষ বিন্দু)।" },
          { label: "(b)", title: "Dijkstra's Shortest Path (ধাপসমূহ, Fig-3 মডেল)", body: "১) dist[a]=0, বাকি সব ∞, visited S=∅।\n২) unvisited-দের মধ্যে সর্বনিম্ন dist[u] বেছে নিন ও S-এ যোগ করুন।\n৩) প্রতিবেশী v-এর জন্য relax: `if (dist[u] + w(u,v) < dist[v]) dist[v] = dist[u] + w(u,v)`।\n৪) লক্ষ্য z ফিক্স না হওয়া পর্যন্ত চালান। নেগেটিভ এজ থাকতে পারবে না!" }
        ],
        guide: {
          kiKenoKivabe: "কী: সব এজ একবার ঘোরা (Euler) ও সর্বনিম্ন খরচের রাস্তা (Dijkstra)। কেন: নেটওয়ার্ক রাউটিং ও GPS-এ Dijkstra ব্যবহৃত হয়। কীভাবে: প্রতি ইটারেশনে কোন vertex ফিক্স হলো ও নতুন dist[] টেবিলে দেখান।",
          memorizeTrick: "‘Euler = ০ বা ২ odd degree’ (০ হলে Circuit, ২ হলে Path)।",
          fullMarksTip: "Dijkstra-তে শেষে shortest path (যেমন a→c→d→z) ও মোট weight আলাদাভাবে লিখুন।"
        }
      },
      {
        id: "cse2131_2024_q8",
        qNo: "Q8",
        stars: 5,
        repeatBadge: "রিপিট: ৭/৭ বছর ১০০% (DFS Tree + Expression Tree)",
        question: "(a) Full 3-ary tree. (b) Ordered rooted tree for ((x+y)↑2)-((x+3)/4), preorder & prefix eval. (c) Spanning tree via DFS from root A in Fig-4.",
        parts: [
          { label: "(a)", title: "Full 3-ary Tree", body: "যে rooted tree-তে প্রতিটি internal vertex-এর ঠিক **৩টি** child থাকে। সূত্র: iটি internal node হলে মোট vertex n = 3i + 1 ও leaves l = 2i + 1।" },
          {
            label: "(b)",
            title: "Expression Tree: ((x+y)↑2) − ((x+3)/4)",
            body: "Prefix (Preorder): **`− ↑ + x y 2 / + x 3 4`**। (যেমন x=1, y=2 ⇒ (3)² − (4/4) = 9 − 1 = **8**)।"
          },
          { label: "(c)", title: "DFS Spanning Tree পদ্ধতি", body: "Root A থেকে শুরু করে unvisited প্রতিবেশী alphabetical order-এ ধরে গভীরে যান; আটকালে backtrack। শুধু tree-edge গুলো আঁকুন (মোট V−1টি edge, কোনো cycle থাকবে না)।" }
        ],
        guide: {
          kiKenoKivabe: "কী: বীজগাণিতিক রাশির ট্রি ও DFS দিয়ে cycle-free Spanning Tree। কেন: কম্পাইলার এভাবেই এক্সপ্রেশন পড়ে। কীভাবে: সবার শেষে যে অপারেটর কাজ করে (`−`) সেটিই Root!",
          memorizeTrick: "‘Full m-ary ⇒ n = mi + 1’; ‘সর্বশেষ অপারেটর = Root’।",
          fullMarksTip: "Tree-তে n−1 edge আছে কিনা ও সব vertex যুক্ত কিনা শেষে গুনে দেখুন।"
        }
      }
    ]
  },

  // ============================ 2023 (8 Qs) ============================
  {
    year: "2023",
    meta: "60 Marks • 3 Hours • Session 2021–22 & 2020–21",
    questions: [
      {
        id: "cse2131_2023_q1",
        qNo: "Q1",
        stars: 4,
        repeatBadge: "রিপিট: ৭/৭ বছর (Logic Basics)",
        question: "(a) Proposition & truth table. (b) Universal & existential quantifiers. (c) Mexico / Canada statements.",
        parts: [
          { label: "(a)", title: "Proposition ও Truth Table", body: "যে ঘোষণামূলক বাক্য হয় True নয় False (দুটোই একসাথে নয়)। মূল connectives: ¬, ∧, ∨, →, ↔ (২টি চলকের জন্য ৪ সারি truth table)।" },
          { label: "(b)", title: "∀ ও ∃ Quantifiers", body: "Universal (∀x P(x)): ডোমেইনের সবার জন্য সত্য। Existential (∃x P(x)): কমপক্ষে একজনের জন্য সত্য।" },
          { label: "(c)", title: "Mexico / Canada অনুবাদ (Rosen স্ট্যান্ডার্ড)", body: "ধরি S(x)=student in class, V(x,y)=x visited y:\n• “Some student visited Mexico”: `∃x (S(x) ∧ V(x, Mexico))`।\n• “Every student visited Canada or Mexico”: `∀x (S(x) → (V(x, Canada) ∨ V(x, Mexico)))`।" }
        ],
        guide: {
          kiKenoKivabe: "কী: যুক্তিবাক্যের মূল উপাদান। কেন: গাণিতিক প্রমাণ ও লজিক প্রোগ্রামিংয়ের শুরু এখান থেকে। কীভাবে: ∀ এর সাথে →, ∃ এর সাথে ∧ ব্যবহার করুন।",
          memorizeTrick: "‘প্রশ্ন, আদেশ, ইচ্ছা = Proposition নয়! (যেমন: x+1=5 ও নয় যতক্ষণ x না জানা)’।",
          fullMarksTip: "Truth table-এ p→q শুধুমাত্র T→F হলে F হয় — এটা যেন ঠিক থাকে।"
        }
      },
      {
        id: "cse2131_2023_q2",
        qNo: "Q2",
        stars: 4,
        repeatBadge: "রিপিট: ৬/৭ বছর (DNF / Normal Forms)",
        question: "(a) Tautology, contradiction, contingency. (b) Prove p→(p∨q). (c) DNF of p∧(p→q).",
        parts: [
          { label: "(a)", title: "সংজ্ঞা", body: "Tautology = সর্বদা T; Contradiction = সর্বদা F; Contingency = মিশ্র।" },
          { label: "(b)", title: "প্রমাণ: p → (p ∨ q) একটি Tautology", body: "≡ ¬p ∨ (p ∨ q) [Implication] ≡ (¬p ∨ p) ∨ q [Associative] ≡ T ∨ q [Negation] ≡ **T** ✅।" },
          { label: "(c)", title: "DNF of p ∧ (p → q)", body: "≡ p ∧ (¬p ∨ q) ≡ (p ∧ ¬p) ∨ (p ∧ q) [Distributive] ≡ F ∨ (p ∧ q) ≡ **p ∧ q** (এটিই DNF এবং PDNF)।" }
        ],
        guide: {
          kiKenoKivabe: "কী: implication সরিয়ে AND-এর OR (DNF) বানানো। কেন: ডিজিটাল সার্কিটে SOP মানেই DNF। কীভাবে: প্রথমে A→B কে ¬A∨B করুন, তারপর বণ্টন (Distribute) করুন।",
          memorizeTrick: "‘DNF = SOP (জোড়া AND-দের মাঝে OR); CNF = POS (জোড়া OR-দের মাঝে AND)’।",
          fullMarksTip: "প্রতিটি লাইনে ব্যবহৃত law-এর নাম লিখবেন।"
        }
      },
      {
        id: "cse2131_2023_q3",
        qNo: "Q3",
        stars: 3,
        repeatBadge: "রিপিট: ৬/৭ বছর (Sets + Bit Strings)",
        question: "(a) Complement & power set. (b) f,g injective/surjective check. (c) Bit strings for A={2,4,7}, B={1,3,6,9}; A−B & A⊕B.",
        parts: [
          { label: "(a)", title: "Complement ও Power Set", body: "Complement Aᶜ = U − A। Power Set P(A) = A-এর সকল উপসেটের সেট (|A|=n হলে |P(A)|=2ⁿ)।" },
          { label: "(b)", title: "Injective ও Surjective পরীক্ষা", body: "Injective (1-to-1): f(a)=f(b) ⇒ a=b। Surjective (Onto): প্রতিটি y ∈ codomain-এর জন্য ∃x ∈ domain যেন f(x)=y। উভয় হলে Bijective।" },
          {
            label: "(c)",
            title: "Bit Strings (U = {1..10})",
            body: "A=`0101001000`, B=`1010010010` ⇒\n• A − B = A ∧ (¬B) = `0101001000` = **{2, 4, 7}**\n• A ⊕ B = A XOR B = `1111011010` = **{1, 2, 3, 4, 6, 7, 9}**।"
          }
        ],
        guide: {
          kiKenoKivabe: "কী: বিট-মাস্ক দিয়ে সেট অপারেশন। কেন: কম্পিউটারে সেট দ্রুত প্রসেস করতে bitwise AND/OR/XOR ব্যবহৃত হয়। কীভাবে: U={1..10} ক্রমে উপাদান থাকলে 1, না থাকলে 0 বসান।",
          memorizeTrick: "‘A∪B = OR, A∩B = AND, A−B = AND NOT, A⊕B = XOR’।",
          fullMarksTip: "বিট-স্ট্রিংয়ের সাথে চূড়ান্ত সেট রূপও লিখে দেবেন।"
        }
      },
      {
        id: "cse2131_2023_q4",
        qNo: "Q4",
        stars: 4,
        repeatBadge: "রিপিট: ৭/৭ বছর (Relations & Count)",
        question: "(a) Binary relation properties. (b) R={(a,b)|a>b} on {1,2,3,4}. (c) Number of reflexive relations on n elements.",
        parts: [
          { label: "(a)", title: "Properties", body: "Reflexive, Irreflexive, Symmetric, Antisymmetric, Asymmetric, Transitive।" },
          { label: "(b)", title: "R={(a,b)|a>b} on {1,2,3,4}", body: "R = {(2,1),(3,1),(3,2),(4,1),(4,2),(4,3)}। Matrix: lower-triangular strict (diagonal 0)। এটি Irreflexive, Antisymmetric, Asymmetric ও Transitive।" },
          { label: "(c)", title: "Reflexive Relation সংখ্যা", body: "n×n ম্যাট্রিক্সে ডায়াগনালের nটি ঘর অবশ্যই 1 (১ উপায়)। বাকি (n²−n)টি ঘরের প্রতিটি 0 বা 1 হতে পারে (২ উপায়)। মোট = **2^(n² − n)**।" }
        ],
        guide: {
          kiKenoKivabe: "কী: ম্যাট্রিক্সের ঘর গুনে রিলেশন সংখ্যা নির্ণয়। কেন: মোট relation = 2^(n²), কিন্তু reflexive-এ ডায়াগনাল ফিক্সড! কীভাবে: n² থেকে n বাদ দিলেই n²−n।",
          memorizeTrick: "‘Total = 2^(n²), Reflexive = 2^(n²−n), Symmetric = 2^(n(n+1)/2)’।",
          fullMarksTip: "n=3 হলে 2⁶=64 একটি উদাহরণ দিলে দারুণ হবে।"
        }
      },
      {
        id: "cse2131_2023_q5",
        qNo: "Q5",
        stars: 5,
        repeatBadge: "রিপিট: ৭/৭ বছর ১০০% (Hasse + Warshall)",
        question: "(a) Poset. (b) Hasse ({2,4,5,10,12,20,25},|). (c) Warshall's for {(1,2),(1,3),(1,4),(2,3),(2,4),(3,4)}.",
        parts: [
          { label: "(a)-(b)", title: "Poset ও Hasse ({2,4,5,10,12,20,25}, |)", body: "Minimal: {2, 5}; Maximal: {12, 20, 25}। Edges: 2→4, 4→12, 4→20, 2→10, 5→10, 10→20, 5→25।" },
          {
            label: "(c)",
            title: "Warshall Transitive Closure",
            body: "লক্ষ্য করুন: প্রদত্ত রিলেশনটি ইতোমধ্যেই i < j (strict order), অর্থাৎ Transitive! তাই W₀ = W₁ = W₂ = W₃ = W₄ = W₀:",
            code: `W0 = W4 = [ 0 1 1 1 / 0 0 1 1 / 0 0 0 1 / 0 0 0 0 ]
(কারণ (1,2),(2,3)->(1,3) আগেই আছে; (1,3),(3,4)->(1,4) আগেই আছে!) ✅`
          }
        ],
        guide: {
          kiKenoKivabe: "কী: আগে থেকেই Transitive রিলেশনে Warshall চালানো! কেন: পরীক্ষক দেখতে চান আপনি মুখস্থ করেছেন নাকি নিয়ম বোঝেন। কীভাবে: k=1..4 প্রতিটি ধাপ দেখিয়ে লিখুন ‘no new 1 added’।",
          memorizeTrick: "‘Upper triangular (সব i<j) সবসময় নিজেই Transitive’!",
          fullMarksTip: "৪টি ধাপে অপরিবর্তিত ম্যাট্রিক্স দেখিয়ে ‘Already transitive’ নোট লিখবেন।"
        }
      },
      {
        id: "cse2131_2023_q6",
        qNo: "Q6",
        stars: 4,
        repeatBadge: "রিপিট: ৬/৭ বছর (Planar + Isomorphism)",
        question: "(a) Isomorphic & homeomorphic graphs. (b) Hamilton vs Euler circuit. (c) Planar graph; is K₄ planar?",
        parts: [
          { label: "(a)", title: "Isomorphic vs Homeomorphic", body: "Isomorphic: vertex সংযোগ/গঠন হুবহু এক (একই |V|, |E|, degree sequence ও bijection আছে)। Homeomorphic: একই গ্রাফ থেকে edge subdivision (মাঝে degree-2 vertex যোগ) করে পাওয়া যায়।" },
          { label: "(b)", title: "Hamilton vs Euler", body: "Euler = প্রতিটি Edge ঠিক একবার; Hamilton = প্রতিটি Vertex ঠিক একবার।" },
          { label: "(c)", title: "Planar Graph ও K₄ পরীক্ষা", body: "যে গ্রাফকে কোনো edge ক্রসিং ছাড়া সমতলে আঁকা যায়। K₄-এ v=4, e=6 এবং 3v−6 = 6 (e ≤ 3v−6 পূরণ!)। একটি vertex ভেতরে রেখে আঁকলেই crossing-free হয় ⇒ **K₄ Planar** ✅।" }
        ],
        guide: {
          kiKenoKivabe: "কী: গ্রাফের সমতা ও সমতলে আঁকার যোগ্যতা। কেন: PCB সার্কিট বোর্ডে তার যেন ক্রস না করে তা Planar থেকেই আসে। কীভাবে: K₄-এর ত্রিভুজের মাঝখানে ৪র্থ বিন্দু বসান!",
          memorizeTrick: "‘K₄ = Planar (e=6 ≤ 6); K₅ = Non-Planar (e=10 > 9); K₃,₃ = Non-Planar’।",
          fullMarksTip: "Euler-এর v − e + r = 2 চেক (4 − 6 + 4 = 2) ও crossing-free চিত্র আঁকুন।"
        }
      },
      {
        id: "cse2131_2023_q7",
        qNo: "Q7",
        stars: 5,
        repeatBadge: "রিপিট: ৭/৭ বছর (Handshaking + Euler/Hamilton)",
        question: "(a) Pseudograph vs multigraph. (b) Adjacency matrix. (c) Prove Handshaking theorem + draw Eulerian & Hamiltonian graph.",
        parts: [
          { label: "(a)", title: "Pseudograph vs Multigraph", body: "Multigraph: একাধিক parallel edge অনুমতি আছে, কিন্তু self-loop নেই। Pseudograph: parallel edge ও self-loop দুটোই অনুমতি আছে।" },
          { label: "(b)", title: "Adjacency Matrix", body: "n×n ম্যাট্রিক্স যেখানে entry (i,j) = i ও j এর মধ্যকার edge সংখ্যা।" },
          { label: "(c)", title: "Handshaking Proof + Eulerian & Hamiltonian উদাহরণ", body: "প্রমাণ: ∑deg(v)=2e (প্রতি edge ২টি প্রান্ত)। উদাহরণ: **C₄ (চতুর্ভুজ)** বা **K₅** একই সাথে Eulerian (সব deg even) এবং Hamiltonian (সব vertex একবার ঘুরে ফেরা যায়)!" }
        ],
        guide: {
          kiKenoKivabe: "কী: গ্রাফের ধরন ও সহজতম Euler+Hamilton গ্রাফ। কেন: C₄-তে ৪টি vertex-এর সবার deg=2 (even)! কীভাবে: শুধু একটি বর্গক্ষেত্র এঁকে লেবেল দিলেই উভয় শর্ত পূরণ!",
          memorizeTrick: "‘Multi = শুধু ডাবল রাস্তা; Pseudo = ডাবল রাস্তা + নিজের লুপ’।",
          fullMarksTip: "C₄ এঁকে ‘Euler: e₁→e₂→e₃→e₄, Hamilton: v₁→v₂→v₃→v₄→v₁’ দেখিয়ে দিন।"
        }
      },
      {
        id: "cse2131_2023_q8",
        qNo: "Q8",
        stars: 5,
        repeatBadge: "রিপিট: ৭/৭ বছর (Tree n−1 + DFS Spanning)",
        question: "(a) Graph vs tree + prove n−1 edges. (b) Balanced m-ary tree + Euler path condition. (c) DFS spanning tree from root a.",
        parts: [
          { label: "(a)", title: "Graph vs Tree ও (n−1) Edges Induction প্রমাণ", body: "Tree হলো connected ও cycle-free graph। Base (n=1): 0 edge = 1−1। ধরি k-vertex tree-তে k−1 edge। (k+1)-vertex tree থেকে ১টি leaf ও তার ১টি edge সরিয়ে নিলে k-vertex tree থাকে (k−1 edge)। সুতরাং মোট edge = (k−1)+1 = k ✅।" },
          { label: "(b)", title: "Balanced m-ary ও Euler Path শর্ত", body: "Balanced (height h): সব leaf level h বা h−1 এ। Euler Path (non-circuit): connected এবং ঠিক ২টি odd-degree vertex।" },
          { label: "(c)", title: "DFS Spanning Tree (Root a)", body: "a থেকে alphabetical order-এ যতদূর সম্ভব গভীরে যান, backtrack করুন, cycle-তৈরিকারী back-edge বাদ দিন (মোট n−1 edge থাকবে)।" }
        ],
        guide: {
          kiKenoKivabe: "কী: যেকোনো ট্রিতে edge সংখ্যা ঠিক n−1 তার ইনডাকশন প্রমাণ। কেন: ১টি edge বেশি দিলেই cycle তৈরি হয়, ১টি কমালেই ভেঙে যায়। কীভাবে: ১টি পাতা (leaf) কেটে k-এ নেমে যাও!",
          memorizeTrick: "‘n−1 প্রমাণ = Base n=1 → Leaf কাটো → +1 যোগ করো’।",
          fullMarksTip: "Spanning tree চিত্রে অবশ্যই মূল গ্রাফের back-edge গুলো dotted বা বাদ রাখবেন।"
        }
      }
    ]
  },

  // ============================ 2022 (8 Qs) ============================
  {
    year: "2022",
    meta: "60 Marks (2020–21) & 52.5 Marks (2019–20)",
    questions: [
      {
        id: "cse2131_2022_q1",
        qNo: "Q1",
        stars: 4,
        repeatBadge: "রিপিট: ৭/৭ বছর (Logic & Quantifiers)",
        question: "Proposition & truth table; quantifiers; 'Henry eats halibut / Catherine eats kippers'.",
        parts: [
          { label: "(a)", title: "Proposition ও Quantifiers", body: "সত্য বা মিথ্যা ঘোষণামূলক বাক্য; ∀ (সবাই) ও ∃ (অন্তত একজন)।" },
          { label: "(b)", title: "Henry & Catherine অনুবাদ", body: "ধরি H = Henry eats halibut, C = Catherine eats kippers: “If Henry eats halibut, then Catherine eats kippers” ⇒ `H → C`; “Only if” ⇒ `H → C`; “Neither” ⇒ `¬H ∧ ¬C`।" }
        ],
        guide: {
          kiKenoKivabe: "কী: ইংরেজি শর্তবাক্যকে connectives দিয়ে লেখা। কেন: ‘p only if q’ মানেই p → q (উল্টো নয়!)। কীভাবে: প্রতিটি সরল বাক্যকে একটি অক্ষর ধরে বসান।",
          memorizeTrick: "‘p only if q ⇒ p → q’; ‘q if p ⇒ p → q’; ‘p unless q ⇒ ¬q → p’।",
          fullMarksTip: "পার্থক্য দেখাতে ২×২ truth table যোগ করে দিন।"
        }
      },
      {
        id: "cse2131_2022_q2",
        qNo: "Q2",
        stars: 4,
        repeatBadge: "রিপিট: ৬/৭ বছর (CNF + Tautology)",
        question: "Tautology/contradiction; (p∧q)→(p∨q) without truth table; equiv truth table; CNF of p↔(¬p∧¬q).",
        parts: [
          { label: "(a)", title: "প্রমাণ: (p∧q)→(p∨q) একটি Tautology", body: "≡ ¬(p∧q) ∨ (p∨q) ≡ (¬p∨¬q) ∨ (p∨q) ≡ (¬p∨p) ∨ (¬q∨q) ≡ T ∨ T ≡ **T** ✅।" },
          { label: "(b)", title: "CNF of p ↔ (¬p ∧ ¬q)", body: "≡ (p → (¬p∧¬q)) ∧ ((¬p∧¬q) → p) ≡ (¬p ∨ (¬p∧¬q)) ∧ (¬(¬p∧¬q) ∨ p) ≡ **¬p ∧ (p ∨ q)** ✅।" }
        ],
        guide: {
          kiKenoKivabe: "কী: Equivalence আইন দিয়ে Tautology প্রমাণ ও CNF। কেন: De Morgan ও Absorption দিলে truth table ছাড়াই ৪ লাইনে প্রমাণ শেষ! কীভাবে: p ↔ B কে আগে দুই দিকের → তে ভাঙুন।",
          memorizeTrick: "‘Absorption: ¬p ∨ (¬p ∧ ¬q) ≡ ¬p!’",
          fullMarksTip: "শেষে truth table দিয়ে মনে মনে চেক করে নেবেন।"
        }
      },
      {
        id: "cse2131_2022_q3",
        qNo: "Q3",
        stars: 4,
        repeatBadge: "রিপিট: ৬/৭ বছর (Odd n² + f∘g)",
        question: "Prove n odd ⇒ n² odd; f∘g & g∘f (f=2x+3, g=3x+2); 1-to-1 & onto + Venn diagram.",
        parts: [
          { label: "(a)", title: "Odd n ⇒ Odd n²", body: "n = 2k+1 ⇒ n² = 4k²+4k+1 = 2(2k²+2k)+1 (odd) ✅।" },
          { label: "(b)", title: "f(x)=2x+3, g(x)=3x+2", body: "• (f∘g)(x) = 2(3x+2)+3 = **6x + 7**।\n• (g∘f)(x) = 3(2x+3)+2 = **6x + 11**।" },
          { label: "(c)", title: "1-to-1 ও Onto", body: "1-to-1: প্রতিটি y-এ সর্বোচ্চ ১টি তীর আসে। Onto: codomain-এর প্রতিটি y-এ অন্তত ১টি তীর আসে। (ডিম্বাকার Venn/Arrow চিত্র আঁকুন)।" }
        ],
        guide: {
          kiKenoKivabe: "কী: Composite function ও ম্যাপিং টাইপ। কেন: এখানে দুটোই linear তাই উভয়ই bijection। কীভাবে: f∘g মানে f-এর x-এর জায়গায় পুরো g(x) বসান।",
          memorizeTrick: "‘ডানপাশের ফাংশনটাকে বামপাশের পেটে ঢোকাও!’",
          fullMarksTip: "1-to-1, onto ও bijective তিনটি ছোট arrow diagram আঁকুন।"
        }
      },
      {
        id: "cse2131_2022_q4",
        qNo: "Q4",
        stars: 4,
        repeatBadge: "রিপিট: ৭/৭ বছর (Matrix R⁻¹, R̄, R²)",
        question: "Binary relation properties; M_R find R⁻¹, R̄, R²; sym/antisym/asym 4 relations.",
        parts: [
          { label: "(a)", title: "ম্যাট্রিক্স থেকে R⁻¹, R̄, R² সূত্র", body: "• **M_{R⁻¹}** = (M_R)ᵀ (Transpose — সারি-কলাম বদল)।\n• **M_{R̄}** (Complement) = সব 0→1 এবং 1→0। \n• **M_{R²}** = M_R ⊙ M_R (Boolean Matrix Multiplication: গুণ=AND, যোগ=OR)।" },
          { label: "(b)", title: "4 Relations Classification", body: "2024 Q4(b) এর হুবহু একই ৪টি রিলেশন চেক টেবিল।" }
        ],
        guide: {
          kiKenoKivabe: "কী: বুলিয়ান ম্যাট্রিক্স দিয়ে রিলেশন অপারেশন। কেন: ১+১=১ (২ নয়!)। কীভাবে: R⁻¹ এ উল্টো, R̄ এ কমপ্লিমেন্ট, R² এ বুলিয়ান গুণ!",
          memorizeTrick: "‘Inverse = Transpose, Complement = Flip, Composition = Boolean ⊙’।",
          fullMarksTip: "R² তে যেন ২ না লিখে সবসময় 1 লেখেন।"
        }
      },
      {
        id: "cse2131_2022_q5",
        qNo: "Q5",
        stars: 5,
        repeatBadge: "রিপিট: ৭/৭ বছর ১০০% (Hasse + Warshall)",
        question: "{(a,b)|a>b} rep; Warshall's {(2,1),(2,3),(3,1),(3,4),(4,1),(4,3)}; Hasse ({2,4,5,10,12,20,25},|).",
        parts: [
          {
            label: "(a)",
            title: "Warshall: R = {(2,1),(2,3),(3,1),(3,4),(4,1),(4,3)} on {1,2,3,4}",
            body: "W₀ → W₄ ধাপে ধাপে:",
            code: `W0 = [0 0 0 0 / 1 0 1 0 / 1 0 0 1 / 1 0 1 0]
W1 (k=1: row1=∅) = W0
W2 (k=2: col2=∅) = W0
W3 (k=3: col3={2,4}, row3={1,4}) -> add (2,4),(4,4)
   W3 = [0 0 0 0 / 1 0 1 1 / 1 0 0 1 / 1 0 1 1]
W4 (k=4: col4={2,3,4}, row4={1,3,4}) -> add (3,3)
   W4 = [0 0 0 0 / 1 0 1 1 / 1 0 1 1 / 1 0 1 1] ✅`
          },
          { label: "(b)", title: "Hasse ({2,4,5,10,12,20,25}, |)", body: "Minimal: {2,5}; Maximal: {12,20,25}।" }
        ],
        guide: {
          kiKenoKivabe: "কী: ৩ থেকে ৪ এবং ৪ থেকে ৩ এ যাওয়া যায় বলে self-loop (3,3) ও (4,4) তৈরি হয়! কীভাবে: W₃-এ কলাম ৩ × সারি ৩, W₄-এ কলাম ৪ × সারি ৪ চেক করুন।",
          memorizeTrick: "‘Row বা Col পুরো ০ থাকলে ওই ধাপে কোনো পরিবর্তন হয় না!’ (W₁, W₂ ফ্রি পাস!)।",
          fullMarksTip: "শেষে R* সেটটিও তালিকা করে লিখবেন।"
        }
      },
      {
        id: "cse2131_2022_q6",
        qNo: "Q6",
        stars: 4,
        repeatBadge: "রিপিট: ৭/৭ বছর (Handshaking + Matrix→Graph)",
        question: "Pseudograph vs multigraph; Handshaking proof; draw graph from 4×4 adj matrix.",
        parts: [
          { label: "(a)", title: "Handshaking ও গ্রাফ আঁকা", body: "∑deg(v)=2e প্রমাণ (প্রতি edge ২ প্রান্ত)। 4×4 ম্যাট্রিক্স থেকে ৪টি vertex (a,b,c,d) আঁকুন: M[i][j]=k হলে kটি edge এবং M[i][i] ডায়াগনালে 1 হলে self-loop আঁকবেন।" }
        ],
        guide: {
          kiKenoKivabe: "কী: ম্যাট্রিক্স থেকে আসল গ্রাফ পুনরুদ্ধার। কেন: ডায়াগনালের মান মানেই self-loop, আর 2 বা 3 মানেই parallel edges! কীভাবে: শুধু upper-triangle পড়ুন (undirected হলে)।",
          memorizeTrick: "‘Diagonal = Loop, মান > 1 = Parallel Edges’।",
          fullMarksTip: "আঁকা শেষে প্রতিটি vertex-এর degree গুনে ∑deg=2e মিলিয়ে দেখুন।"
        }
      },
      {
        id: "cse2131_2022_q7",
        qNo: "Q7",
        stars: 5,
        repeatBadge: "রিপিট: ৭/৭ বছর (Bipartite + Euler/Hamilton)",
        question: "Bipartite check (fig); incidence matrix (fig); Eulerian & Hamiltonian graphs.",
        parts: [
          { label: "(a)", title: "Bipartite, Incidence Matrix ও Euler/Hamilton", body: "2-coloring / odd-cycle test; Incidence matrix size |V|×|E| (প্রতি কলামে ২টি 1)। Eulerian (সব deg even) ও Hamiltonian (cycle through all vertices) — উদাহরণ C₄ ও K₅।" }
        ],
        guide: {
          kiKenoKivabe: "কী: গ্রাফের রঙ, ম্যাট্রিক্স ও ট্যুর। কেন: ৭/৭ বছরই এই ৩টি থেকে প্রশ্ন আসে। কীভাবে: Incidence কলামের যোগফল ২ হচ্ছে কি না চেক করুন।",
          memorizeTrick: "‘Adjacency = V×V, Incidence = V×E (প্রতি কলামে ২)’।",
          fullMarksTip: "নিজের আঁকা গ্রাফে প্রতিটি vertex-এর degree লিখে দেখাবেন।"
        }
      },
      {
        id: "cse2131_2022_q8",
        qNo: "Q8",
        stars: 4,
        repeatBadge: "রিপিট: ৭/৭ বছর (Spanning Tree / Prim)",
        question: "Tree vs graph; BST 12,5,20,9,22,11; spanning tree & Prim's algorithm.",
        parts: [
          {
            label: "(a)",
            title: "BST Insert: 12, 5, 20, 9, 22, 11",
            body: "Inorder: 5, 9, 11, 12, 20, 22:",
            code: `      12
     /  \\
    5    20
     \\     \\
      9     22
       \\
        11`
          },
          { label: "(b)", title: "Prim's MST Algorithm", body: "যেকোনো ১টি vertex থেকে শুরু → প্রতি ধাপে visited ও unvisited সেটের মধ্যকার **সবচেয়ে কম weight-এর edge** যোগ করুন (cycle এড়িয়ে) → মোট V−1টি edge হলে শেষ! (Greedy, O(E log V))।" }
        ],
        guide: {
          kiKenoKivabe: "কী: সবচেয়ে কম খরচে সব শহর সংযুক্ত করা (MST)। কেন: বিদ্যুৎ লাইন/ফাইবার অপটিক কেবল খরচ কমাতে। কীভাবে: প্রতিবার শুধু যুক্ত অংশের সীমানায় থাকা সবচেয়ে ছোট edge নিন।",
          memorizeTrick: "‘Prim = একটি গাছ বড় করো; Kruskal = সবচেয়ে ছোট edge গুলো আলাদা নিয়ে জোড়া দাও’।",
          fullMarksTip: "শেষে মোট Minimum Spanning Tree Weight যোগ করে লিখবেন।"
        }
      }
    ]
  }
];
