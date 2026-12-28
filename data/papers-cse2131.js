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
            title: "Definitions",
            body: "• Tautology: Always True (e.g., p ∨ ¬p).\n• Contradiction: Always False (e.g., p ∧ ¬p).\n• Contingency: Sometimes True and sometimes False (e.g., p → q)."
          },
          {
            label: "(b)",
            title: "Logical Equivalence Proof (without Truth Table)",
            body: "Step-by-step using logical laws:",
            code: `LHS = ¬(p ∨ (¬p ∧ q))
    ≡ ¬p ∧ ¬(¬p ∧ q)         [De Morgan's Law]
    ≡ ¬p ∧ (p ∨ ¬q)          [De Morgan's + Double Negation]
    ≡ (¬p ∧ p) ∨ (¬p ∧ ¬q)   [Distributive Law]
    ≡ F ∨ (¬p ∧ ¬q)          [Negation Law]
    ≡ ¬p ∧ ¬q = RHS          [Identity Law] (Proved)`
          },
          {
            label: "(c)",
            title: "Predicate and Quantifier Translations (4 Standard Patterns)",
            body: "1) \"All students speak Hindi\": ∀x (S(x) → H(x)).\n2) \"Some student is friendly\": ∃x (S(x) ∧ F(x)).\n3) \"Someone in Rajshahi likes logic programming\": ∃x (R(x) ∧ L(x)).\n4) \"No student dislikes logic programming\": ∀x (S(x) → L(x)) or ¬∃x (S(x) ∧ ¬L(x))."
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
          {
            label: "(a)",
            title: "Fallacies in Reasoning",
            body: "1) Affirming the Consequent: [(p → q) ∧ q] → p (Invalid. Example: \"If it rains, the road is wet; the road is wet, so it rained\" — a sprinkler could have wet the road).\n2) Denying the Antecedent: [(p → q) ∧ ¬p] → ¬q (Invalid)."
          },
          {
            label: "(b)",
            title: "Rules of Inference (Rahim Argument)",
            body: "Let w = \"Rahim works hard\", g = \"Rahim gets the job\", f = \"Rahim is free\". Pattern: (1) w → ¬f, (2) g → f, (3) w. By Modus Ponens on (1) and (3), we get ¬f. By Modus Tollens on (2) and ¬f, we conclude **∴ ¬g** (Rahim will not get the job)."
          },
          {
            label: "(c)",
            title: "\"Everyone has exactly one best friend\"",
            body: "Domain: all people; B(x, y) = \"y is x's best friend\".\n**∀x ∃y (B(x, y) ∧ ∀z (B(x, z) → z = y))** (existence and uniqueness)."
          }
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
          {
            label: "(a)",
            title: "Direct Proof: If n Is Odd, Then n² Is Odd",
            body: "Assume n is an odd integer. Then n = 2k + 1 for some integer k.\nSquaring both sides: n² = (2k + 1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1 = 2m + 1, where m = 2k² + 2k ∈ ℤ.\nTherefore, **n² is an odd integer**. (Proved)."
          },
          {
            label: "(b)",
            title: "Socrates Argument Proof",
            body: "1. ∀x (Man(x) → Mortal(x))  [Premise]\n2. Man(Socrates)  [Premise]\n3. Man(Socrates) → Mortal(Socrates)  [Universal Instantiation from (1)]\n4. **∴ Mortal(Socrates)**  [Modus Ponens from (2), (3)]"
          },
          {
            label: "(c)",
            title: "Quantifier Expansion on Domain {1,2,3} × {1,2,3}",
            body: "• ∀x ∃y P(x,y) ≡ (P(1,1) ∨ P(1,2) ∨ P(1,3)) ∧ (P(2,1) ∨ P(2,2) ∨ P(2,3)) ∧ (P(3,1) ∨ P(3,2) ∨ P(3,3)).\n• ∃x ∀y P(x,y) ≡ (P(1,1) ∧ P(1,2) ∧ P(1,3)) ∨ (P(2,1) ∧ P(2,2) ∧ P(2,3)) ∨ (P(3,1) ∧ P(3,2) ∧ P(3,3))."
          }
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
          {
            label: "(a)",
            title: "Composite Functions (f ∘ g and g ∘ f)",
            body: "• (f ∘ g)(x) = f(g(x)) = (x + 2)² + 1 = **x² + 4x + 5**.\n• (g ∘ f)(x) = g(f(x)) = (x² + 1) + 2 = **x² + 3**. (Note: f ∘ g ≠ g ∘ f)."
          },
          {
            label: "(b)",
            title: "Checking 4 Standard Relations (Symmetric / Antisymmetric / Asymmetric)",
            body: "Rules — Symmetric: (a,b) ⇒ (b,a). Antisymmetric: (a,b) ∧ (b,a) ⇒ a = b. Asymmetric: (a,b) ⇒ ¬(b,a) (no self-loops allowed):",
            table: {
              headers: ["Relation R", "Sym", "Antisym", "Asym"],
              rows: [
                ["{(1,1),(1,2),(2,1),(2,2),(3,4),(4,1),(4,4)}", "No", "No", "No"],
                ["{(1,1),(1,2),(2,1)}", "Yes", "No", "No"],
                ["{(1,1),(1,2),(1,4),(2,1),(2,2),(3,3),(4,1),(4,4)}", "Yes", "No", "No"],
                ["{(2,1),(3,1),(3,2),(4,1),(4,2),(4,3)}", "No", "Yes", "Yes"]
              ]
            }
          },
          {
            label: "(c)",
            title: "Binary Relation and 5 Properties",
            body: "A binary relation R on set A is any subset of A × A. Its main properties are: Reflexive, Irreflexive, Symmetric, Antisymmetric, and Transitive."
          }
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
          {
            label: "(a)",
            title: "Poset",
            body: "A set S with a relation ≼ that is Reflexive, Antisymmetric, and Transitive is called a Partially Ordered Set (Poset), written (S, ≼)."
          },
          {
            label: "(b)",
            title: "Hasse Diagram: ({2,4,5,6,10,12,20,25}, |)",
            body: "Minimal elements: **{2, 5}** | Maximal elements: **{12, 20, 25}** | No Greatest or Least element.",
            code: `   12      20      25
   /\\     /  \\     /
  4  6   /   10   /
   \\/   /   /  \\ /
    2  /   /    5    (edges: 2-4, 2-6, 4-12, 6-12, 4-20, 2-10, 5-10, 10-20, 5-25)`
          },
          {
            label: "(c)",
            title: "Warshall Transitive Closure W₀ → W₄",
            body: "Formula: W_k[i][j] = W_{k−1}[i][j] ∨ (W_{k−1}[i][k] ∧ W_{k−1}[k][j]).",
            code: `W0: [0 1 0 1 / 1 0 0 1 / 0 1 0 1 / 0 0 0 0]
W1 (k=1: col1={2}, row1={2,4}): add (2,2), (2,4) -> [0 1 0 1 / 1 1 0 1 / 0 1 0 1 / 0 0 0 0]
W2 (k=2: col2={1,2,3}, row2={1,2,4}): add (1,1), (3,1) -> [1 1 0 1 / 1 1 0 1 / 1 1 0 1 / 0 0 0 0]
W3 = W2, W4 = W3 = W2
Answer R* = {(1,1),(1,2),(1,4),(2,1),(2,2),(2,4),(3,1),(3,2),(3,4)}`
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
          {
            label: "(a)",
            title: "Proof of Handshaking Theorem",
            body: "∑_{v∈V} deg(v) = 2e. Proof: Each edge adds 1 to the degree of each of its two endpoints (a self-loop adds 2 to its vertex's degree). Hence, summing over all e edges yields 2e. Corollary: The number of odd-degree vertices is always even."
          },
          {
            label: "(b)",
            title: "Complete and Bipartite Graph Check (2-Coloring)",
            body: "Complete graph Kₙ: Every pair of distinct vertices is connected by one edge (total edges = n(n − 1)/2). Bipartite graph: V can be split into disjoint sets V₁ and V₂ so every edge joins V₁ and V₂. Test: Try 2-coloring the graph; if it contains any **odd-length cycle** (like a triangle K₃), it is **not bipartite**."
          },
          {
            label: "(c)",
            title: "Graph Representations",
            body: "Adjacency List, Adjacency Matrix (|V| × |V|), and Incidence Matrix (|V| × |E|). For the given Fig-2, form the symmetric 0-1 matrix by putting 1 wherever vertices i and j share an edge."
          }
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
          {
            label: "(a)",
            title: "Euler Path and Necessary & Sufficient Conditions",
            body: "An Euler path visits every **edge** of a graph exactly once. For a connected multigraph:\n• **Euler Circuit:** Exists iff every vertex has even degree (0 odd-degree vertices).\n• **Euler Path (not a circuit):** Exists iff exactly 2 vertices have odd degree (the start and end vertices)."
          },
          {
            label: "(b)",
            title: "Dijkstra's Shortest Path (Steps for Fig-3)",
            body: "1) Set dist[a] = 0, dist[v] = ∞ for all other vertices, and visited set S = ∅.\n2) Select the unvisited vertex u with the smallest dist[u] and add u to S.\n3) Relax each unvisited neighbor v: if (dist[u] + w(u, v) < dist[v]), update dist[v] = dist[u] + w(u, v).\n4) Stop when target z is added to S. (Requires non-negative edge weights.)"
          }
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
          {
            label: "(a)",
            title: "Full 3-ary Tree",
            body: "A rooted tree in which every internal vertex has exactly **3 children**. With i internal vertices: total vertices n = 3i + 1 and leaves l = 2i + 1."
          },
          {
            label: "(b)",
            title: "Expression Tree: ((x+y)↑2) − ((x+3)/4)",
            body: "Prefix (Preorder): **− ↑ + x y 2 / + x 3 4**.\nExample evaluation for x = 1, y = 2: (1 + 2)² − (1 + 3)/4 = 9 − 1 = **8**."
          },
          {
            label: "(c)",
            title: "DFS Spanning Tree Method",
            body: "Start at root A and move as deep as possible to unvisited neighbors (in alphabetical order). Backtrack when stuck. Keep only the tree edges (total V − 1 edges, no cycles)."
          }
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
          {
            label: "(a)",
            title: "Proposition and Truth Table",
            body: "A proposition is a declarative sentence that is either True or False, but not both. Basic connectives: ¬, ∧, ∨, →, ↔ (a 2-variable truth table has 4 rows)."
          },
          {
            label: "(b)",
            title: "Universal (∀) and Existential (∃) Quantifiers",
            body: "Universal (∀x P(x)): True if P(x) holds for every x in the domain. Existential (∃x P(x)): True if P(x) holds for at least one x in the domain."
          },
          {
            label: "(c)",
            title: "Mexico / Canada Translations (Rosen Standard)",
            body: "Let S(x) = \"x is a student in this class\", V(x, y) = \"x has visited y\".\n• \"Some student visited Mexico\": ∃x (S(x) ∧ V(x, Mexico)).\n• \"Every student visited Canada or Mexico\": ∀x (S(x) → (V(x, Canada) ∨ V(x, Mexico)))."
          }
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
          {
            label: "(a)",
            title: "Definitions",
            body: "Tautology: always True (T). Contradiction: always False (F). Contingency: sometimes T and sometimes F."
          },
          {
            label: "(b)",
            title: "Proof: p → (p ∨ q) Is a Tautology",
            body: "≡ ¬p ∨ (p ∨ q) [Implication] ≡ (¬p ∨ p) ∨ q [Associative] ≡ T ∨ q [Negation] ≡ **T**. (Proved)."
          },
          {
            label: "(c)",
            title: "DNF of p ∧ (p → q)",
            body: "≡ p ∧ (¬p ∨ q) [Implication] ≡ (p ∧ ¬p) ∨ (p ∧ q) [Distributive] ≡ F ∨ (p ∧ q) [Negation] ≡ **p ∧ q** (both DNF and PDNF)."
          }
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
          {
            label: "(a)",
            title: "Complement and Power Set",
            body: "Complement: Aᶜ = U − A. Power Set: P(A) is the set of all subsets of A (if |A| = n, then |P(A)| = 2ⁿ)."
          },
          {
            label: "(b)",
            title: "Injective and Surjective Check",
            body: "Injective (1-to-1): f(a) = f(b) ⇒ a = b. Surjective (Onto): for every y in the codomain, there exists x in the domain with f(x) = y. A function that is both is Bijective."
          },
          {
            label: "(c)",
            title: "Bit Strings (U = {1..10})",
            body: "A = 0101001000, B = 1010010010.\n• A − B = A ∧ (¬B) = 0101001000 = **{2, 4, 7}**.\n• A ⊕ B = A XOR B = 1111011010 = **{1, 2, 3, 4, 6, 7, 9}**."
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
          {
            label: "(a)",
            title: "Properties",
            body: "Reflexive, Irreflexive, Symmetric, Antisymmetric, Asymmetric, and Transitive."
          },
          {
            label: "(b)",
            title: "R = {(a,b) | a > b} on {1,2,3,4}",
            body: "R = {(2,1),(3,1),(3,2),(4,1),(4,2),(4,3)}. Its matrix is strictly lower-triangular (all diagonal entries are 0). It is Irreflexive, Antisymmetric, Asymmetric, and Transitive."
          },
          {
            label: "(c)",
            title: "Number of Reflexive Relations",
            body: "In an n × n relation matrix, all n diagonal entries must be 1 (1 choice each). Each of the remaining (n² − n) entries can be 0 or 1 (2 choices each). Total = **2^(n² − n)**."
          }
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
          {
            label: "(a)-(b)",
            title: "Poset and Hasse Diagram ({2,4,5,10,12,20,25}, |)",
            body: "Poset: Reflexive, Antisymmetric, and Transitive relation. Minimal elements: **{2, 5}**. Maximal elements: **{12, 20, 25}**. Covering edges: 2–4, 4–12, 4–20, 2–10, 5–10, 10–20, 5–25."
          },
          {
            label: "(c)",
            title: "Warshall Transitive Closure",
            body: "The given relation is already a strict order (i < j), so it is already transitive. Thus W₀ = W₁ = W₂ = W₃ = W₄:",
            code: `W0 = W4 = [ 0 1 1 1 / 0 0 1 1 / 0 0 0 1 / 0 0 0 0 ]
(No new 1 is added at k = 1, 2, 3, or 4 since (1,2),(2,3)->(1,3) and (1,3),(3,4)->(1,4) already exist.)`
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
          {
            label: "(a)",
            title: "Isomorphic vs. Homeomorphic Graphs",
            body: "Isomorphic: Have identical structure (same |V|, |E|, degree sequence, and an edge-preserving bijection). Homeomorphic: Can be obtained from the same graph by edge subdivision (inserting degree-2 vertices on edges)."
          },
          {
            label: "(b)",
            title: "Hamilton vs. Euler Circuit",
            body: "Euler circuit visits every **edge** exactly once. Hamilton circuit visits every **vertex** exactly once."
          },
          {
            label: "(c)",
            title: "Planar Graph and K₄ Test",
            body: "A graph is planar if it can be drawn in the plane without any edges crossing. For K₄: v = 4, e = 6, and 3v − 6 = 6, so e ≤ 3v − 6 holds. Placing one vertex inside a triangle of the other three produces a crossing-free drawing (with r = 4 regions, v − e + r = 2). Hence **K₄ is planar**."
          }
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
          {
            label: "(a)",
            title: "Pseudograph vs. Multigraph",
            body: "Multigraph: Allows multiple (parallel) edges between the same vertices, but no self-loops. Pseudograph: Allows both parallel edges and self-loops."
          },
          {
            label: "(b)",
            title: "Adjacency Matrix",
            body: "An n × n matrix where entry (i, j) equals the number of edges connecting vertex i and vertex j."
          },
          {
            label: "(c)",
            title: "Handshaking Proof + Eulerian & Hamiltonian Example",
            body: "Proof: Each edge has 2 endpoints, contributing 2 to the sum of degrees (a loop adds 2), so **∑ deg(v) = 2e**. Example: **C₄** (a 4-cycle) or **K₅** is both Eulerian (all degrees even) and Hamiltonian (contains a cycle through all vertices)."
          }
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
          {
            label: "(a)",
            title: "Graph vs. Tree and Induction Proof of (n − 1) Edges",
            body: "A tree is a connected, acyclic graph. Base (n = 1): 0 edges = 1 − 1. Hypothesis: assume every k-vertex tree has (k − 1) edges. Step: remove one leaf and its edge from a (k + 1)-vertex tree to get a k-vertex tree with (k − 1) edges. Adding the edge back gives (k − 1) + 1 = **k edges**. (Proved)."
          },
          {
            label: "(b)",
            title: "Balanced m-ary Tree and Euler Path Condition",
            body: "Balanced (height h): Every leaf is at level h or h − 1. Euler path (non-circuit): Connected multigraph with **exactly 2 odd-degree vertices**."
          },
          {
            label: "(c)",
            title: "DFS Spanning Tree (Root a)",
            body: "Start at a, visit unvisited neighbors in alphabetical order going as deep as possible, backtrack when stuck, and omit all cycle-forming back edges (leaving n − 1 tree edges)."
          }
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
          {
            label: "(a)",
            title: "Proposition and Quantifiers",
            body: "A proposition is a declarative statement that is either True or False. Quantifiers: ∀ (for all) and ∃ (there exists at least one)."
          },
          {
            label: "(b)",
            title: "Henry & Catherine Translation",
            body: "Let H = \"Henry eats halibut\" and C = \"Catherine eats kippers\".\n• \"If Henry eats halibut, then Catherine eats kippers\": **H → C**.\n• \"Henry eats halibut only if Catherine eats kippers\": **H → C**.\n• \"Neither Henry eats halibut nor Catherine eats kippers\": **¬H ∧ ¬C**."
          }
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
          {
            label: "(a)",
            title: "Proof: (p ∧ q) → (p ∨ q) Is a Tautology",
            body: "≡ ¬(p ∧ q) ∨ (p ∨ q) [Implication] ≡ (¬p ∨ ¬q) ∨ (p ∨ q) [De Morgan] ≡ (¬p ∨ p) ∨ (¬q ∨ q) [Commutative/Associative] ≡ T ∨ T [Negation] ≡ **T**. (Proved)."
          },
          {
            label: "(b)",
            title: "CNF of p ↔ (¬p ∧ ¬q)",
            body: "≡ (p → (¬p ∧ ¬q)) ∧ ((¬p ∧ ¬q) → p) ≡ (¬p ∨ (¬p ∧ ¬q)) ∧ (¬(¬p ∧ ¬q) ∨ p) [Implication] ≡ **¬p ∧ (p ∨ q)** [Absorption & De Morgan]."
          }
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
          {
            label: "(a)",
            title: "If n Is Odd, Then n² Is Odd",
            body: "Let n = 2k + 1 (k ∈ ℤ). Then n² = 4k² + 4k + 1 = 2(2k² + 2k) + 1, which is **odd**. (Proved)."
          },
          {
            label: "(b)",
            title: "f(x) = 2x + 3, g(x) = 3x + 2",
            body: "• (f ∘ g)(x) = 2(3x + 2) + 3 = **6x + 7**.\n• (g ∘ f)(x) = 3(2x + 3) + 2 = **6x + 11**."
          },
          {
            label: "(c)",
            title: "One-to-One and Onto Functions",
            body: "One-to-one (injective): Every element y in the codomain receives at most one arrow. Onto (surjective): Every element y in the codomain receives at least one arrow. (Draw arrow/Venn diagrams for one-to-one, onto, and bijective.)"
          }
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
          {
            label: "(a)",
            title: "Matrix Formulas for R⁻¹, R̄, and R²",
            body: "• M_{R⁻¹} = (M_R)ᵀ (transpose — swap rows and columns).\n• M_{R̄} (complement) = flip every 0 to 1 and every 1 to 0.\n• M_{R²} = M_R ⊙ M_R (Boolean matrix product: multiplication = AND, addition = OR)."
          },
          {
            label: "(b)",
            title: "Classification of 4 Relations",
            body: "Use the same 4-relation check table as in 2024 Q4(b)."
          }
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
            title: "Warshall's Algorithm: R = {(2,1),(2,3),(3,1),(3,4),(4,1),(4,3)} on {1,2,3,4}",
            body: "Step-by-step matrices W₀ → W₄:",
            code: `W0 = [0 0 0 0 / 1 0 1 0 / 1 0 0 1 / 1 0 1 0]
W1 (k=1: row1 = empty) => W1 = W0
W2 (k=2: col2 = empty) => W2 = W0
W3 (k=3: col3={2,4}, row3={1,4}) => add (2,4), (4,4)
   W3 = [0 0 0 0 / 1 0 1 1 / 1 0 0 1 / 1 0 1 1]
W4 (k=4: col4={2,3,4}, row4={1,3,4}) => add (3,3)
   W4 = [0 0 0 0 / 1 0 1 1 / 1 0 1 1 / 1 0 1 1]`
          },
          {
            label: "(b)",
            title: "Hasse Diagram ({2,4,5,10,12,20,25}, |)",
            body: "Minimal elements: **{2, 5}**. Maximal elements: **{12, 20, 25}**."
          }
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
          {
            label: "(a)",
            title: "Handshaking Proof and Drawing Graph from Matrix",
            body: "Proof: ∑ deg(v) = 2e (every edge contributes 1 to each of its 2 endpoints; a loop contributes 2). To draw the graph from a 4 × 4 matrix: place 4 vertices (a, b, c, d), draw k edges between i and j whenever M[i][j] = k, and draw a self-loop at i whenever diagonal entry M[i][i] = 1."
          }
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
          {
            label: "(a)",
            title: "Bipartite Check, Incidence Matrix, and Eulerian/Hamiltonian Graphs",
            body: "Check bipartiteness using 2-coloring (no odd cycle allowed). An incidence matrix has size |V| × |E|, with two 1s in each column (for non-loop edges). Examples of graphs that are both Eulerian (all degrees even) and Hamiltonian (cycle through all vertices): **C₄** and **K₅**."
          }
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
            title: "BST Insertion: 12, 5, 20, 9, 22, 11",
            body: "Inorder traversal: 5, 9, 11, 12, 20, 22:",
            code: `      12
     /  \\
    5    20
     \\     \\
      9     22
       \\
        11`
          },
          {
            label: "(b)",
            title: "Prim's MST Algorithm",
            body: "Start from any single vertex. At each step, add the **lowest-weight edge** connecting a visited vertex to an unvisited vertex (avoiding cycles). Stop when V − 1 edges are added. (Greedy algorithm; time complexity O(E log V))."
          }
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
