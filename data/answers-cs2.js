"use strict";

// Exam-Script Ready Full Answers — Part 2: CSE2131 & MATH2131 (20 Answers)
// All algebra verified step-by-step; all video & playlist links verified live via YouTube oEmbed.

const ANSWERS_CS2 = {
  // ============================================================================
  // CSE2131: DISCRETE MATHEMATICS (dm_p1 .. dm_p10)
  // ============================================================================
  dm_p1: {
    stars: 5,
    marksSplit: "(a) 2 + (b) 3 + (c) 3.75 = 8.75 marks",
    examTip: "২০২২–২৪ টানা ৩ বছর হুবহু একই Poset {2,4,5,10,12,20,25} এসেছে! Hasse Diagram-এ কোনো self-loop, arrow বা transitive edge আঁকবেন না।",
    video: { title: "Transitive Closure (Warshall) — KnowledgeGATE", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=Hu4pEt-TGJo" },
    playlist: { title: "Discrete Math Full — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiH2wwES9vPWsEL6ipTaUSl3" },
    sections: [
      {
        type: "text",
        heading: "(a) Poset (Partially Ordered Set)",
        content: "A set S together with a relation R on S is called a Poset, written (S, R), if R is:\n1. Reflexive: aRa for every a ∈ S.\n2. Antisymmetric: if aRb and bRa, then a = b.\n3. Transitive: if aRb and bRc, then aRc.\nExample: The divisibility relation '|' on a set of positive integers is a Poset."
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

Covering edges: 2-4, 2-6, 4-12, 6-12, 4-20, 2-10, 5-10, 10-20, 5-25
(No arrows, no self-loops, and no transitive shortcut edges.)

• Greatest element: None (more than one maximal element).
• Least element: None (more than one minimal element).
• Without 6, for {2, 4, 5, 10, 12, 20, 25}:
  Covering edges are 2-4, 4-12, 4-20, 2-10, 5-10, 10-20, 5-25.`
      },
      {
        type: "code",
        heading: "(c) Warshall's Algorithm — R = {(1,2),(2,1),(1,4),(3,2),(2,4),(3,4)} on {1,2,3,4}",
        lang: "text",
        content: `Formula: W_k[i][j] = W_{k-1}[i][j] OR (W_{k-1}[i][k] AND W_{k-1}[k][j])

W0 (M_R):          W1 (k=1: col1={2}, row1={2,4}):     W2 (k=2: col2={1,2,3}, row2={1,2,4}):
[0 1 0 1]          [0 1 0 1]  (2,1)&(1,2)->(2,2)=1    [1 1 0 1]  (1,2)&(2,1)->(1,1)=1
[1 0 0 1]   ==>    [1 1 0 1]  (2,1)&(1,4)->(2,4)=1    [1 1 0 1]  (3,2)&(2,1)->(3,1)=1
[0 1 0 1]          [0 1 0 1]                          [1 1 0 1]
[0 0 0 0]          [0 0 0 0]                          [0 0 0 0]

W3 (k=3: col3 = empty) => W3 = W2
W4 (k=4: row4 = empty) => W4 = W3 = W2

Final Transitive Closure (W4):
R* = {(1,1),(1,2),(1,4),(2,1),(2,2),(2,4),(3,1),(3,2),(3,4)} (9 pairs).`
      }
    ]
  },

  dm_p2: {
    stars: 5,
    marksSplit: "(a) 2 + (b) 3 + (c) 3.75 = 8.75 marks",
    examTip: "Logical Equivalence প্রমাণে প্রতিটি ধাপের পাশে নিয়মের নাম (De Morgan's, Distributive, Absorption ইত্যাদি) অবশ্যই লিখুন।",
    video: { title: "Propositional Logic — GATE Wallah", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=7zjhic8uTR4" },
    playlist: { title: "Discrete Math Bangla — Anisul Islam", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgH5QX0i9K3rYy9DVhk28m8enSo8xxiZ3" },
    sections: [
      {
        type: "table",
        heading: "(a) Tautology, Contradiction, and Contingency",
        headers: ["Term", "Definition", "Example"],
        rows: [
          ["Tautology", "A compound proposition that is always True (T) for all truth assignments.", "p ∨ ¬p"],
          ["Contradiction", "A compound proposition that is always False (F) for all truth assignments.", "p ∧ ¬p"],
          ["Contingency", "A compound proposition that is neither a tautology nor a contradiction (True in some cases, False in others).", "p → q"]
        ]
      },
      {
        type: "steps",
        heading: "(b) Proof without Truth Table: ¬(p ∨ (¬p ∧ q)) ≡ ¬p ∧ ¬q",
        items: [
          "LHS = ¬(p ∨ (¬p ∧ q))",
          "≡ ¬p ∧ ¬(¬p ∧ q)          [De Morgan's Law]",
          "≡ ¬p ∧ (¬(¬p) ∨ ¬q)       [De Morgan's Law]",
          "≡ ¬p ∧ (p ∨ ¬q)           [Double Negation Law]",
          "≡ (¬p ∧ p) ∨ (¬p ∧ ¬q)    [Distributive Law]",
          "≡ F ∨ (¬p ∧ ¬q)           [Negation Law]",
          "≡ **¬p ∧ ¬q** = RHS       [Identity Law] (Proved)."
        ]
      },
      {
        type: "table",
        heading: "(c) Translating Sentences using Predicates and Quantifiers (∀, ∃)",
        headers: ["English Sentence", "Logical Expression"],
        rows: [
          ["Everyone has exactly one best friend.", "∀x ∃y (B(x,y) ∧ ∀z (B(x,z) → z = y))"],
          ["All students in this class can speak Hindi.", "∀x (C(x) → H(x))"],
          ["Some student in Rajshahi is friendly.", "∃x (R(x) ∧ F(x))"],
          ["No student likes logic programming.", "∀x (S(x) → ¬L(x))  or  ¬∃x (S(x) ∧ L(x))"]
        ]
      }
    ]
  },

  dm_p3: {
    stars: 5,
    marksSplit: "(a) 2.5 + (b) 3.5 + (c) 2.75 = 8.75 marks",
    examTip: "মনে রাখুন: {(1,1)} নিজে Symmetric ও Antisymmetric দুটোই, কিন্তু Asymmetric নয় (কারণ self-loop আছে)।",
    video: { title: "Discrete Math Playlist — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiH2wwES9vPWsEL6ipTaUSl3" },
    playlist: { title: "Discrete Math Full — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfJ27O0dvuMwafS3X8CecqUg" },
    sections: [
      {
        type: "table",
        heading: "(a)-(b) Relation Properties on {1,2,3,4} for 4 Standard Relations",
        headers: ["Relation R", "Symmetric?", "Antisymmetric?", "Asymmetric?"],
        rows: [
          ["R₁ = {(1,1),(1,2),(2,1),(2,2),(3,4),(4,1),(4,4)}", "No ((3,4) ∈ R, (4,3) ∉ R)", "No ((1,2),(2,1) ∈ R)", "No"],
          ["R₂ = {(1,1),(1,2),(2,1)}", "Yes", "No", "No"],
          ["R₃ = {(1,1),(1,2),(1,4),(2,1),(2,2),(3,3),(4,1),(4,4)}", "Yes", "No", "No"],
          ["R₄ = {(2,1),(3,1),(3,2),(4,1),(4,2),(4,3)} (i.e., a > b)", "No", "Yes", "Yes (no self-loop)"]
        ]
      },
      {
        type: "code",
        heading: "(c) 0-1 Matrix for R = {(a,b) | a > b} on {1,2,3,4} and Reflexive Relation Count",
        lang: "text",
        content: `Matrix M_R (row = a, col = b):
    1 2 3 4
1 [ 0 0 0 0 ]
2 [ 1 0 0 0 ]     Pairs: (2,1), (3,1), (3,2), (4,1), (4,2), (4,3)
3 [ 1 1 0 0 ]
4 [ 1 1 1 0 ]

Number of Reflexive Relations on an n-element set:
- All n diagonal entries (i, i) must be 1 (only 1 choice each).
- The remaining (n^2 - n) off-diagonal entries can be 0 or 1 (2 choices each).
- Total Reflexive Relations = 2^(n^2 - n).`
      }
    ]
  },

  dm_p4: {
    stars: 5,
    marksSplit: "(a) 3 + (b) 3 + (c) 2.75 = 8.75 marks",
    examTip: "Handshaking Theorem প্রমাণের সাথে সাথে 'odd degree-র vertex সংখ্যা সর্বদা জোড়' corollary টিও ২ লাইনে লিখে দেবেন।",
    video: { title: "Handshaking Theorem — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=Led6YwVxko0" },
    playlist: { title: "Discrete Math Full — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfJ27O0dvuMwafS3X8CecqUg" },
    sections: [
      {
        type: "steps",
        heading: "(a) Handshaking Theorem: Statement and Proof",
        items: [
          "Statement: For any undirected graph G = (V, E) with e edges, the sum of the degrees of all vertices equals twice the number of edges: **∑_{v∈V} deg(v) = 2e**.",
          "Proof: Each edge {u, v} connects two endpoints, u and v. Therefore, every edge adds 1 to deg(u) and 1 to deg(v), contributing 2 to the total degree sum. A self-loop also contributes 2 to its vertex's degree. Counting across all e edges gives ∑ deg(v) = 2e. (Proved).",
          "Corollary: The sum of the degrees of all odd-degree vertices must be even (since 2e is even and the sum of even degrees is even). Therefore, every undirected graph has an even number of vertices of odd degree."
        ]
      },
      {
        type: "text",
        heading: "(b) Complete Graph and Bipartite Graph (2-Coloring Test)",
        content: "• Complete Graph (Kₙ): A simple graph with exactly one edge between every pair of distinct vertices. Total edges = n(n − 1)/2.\n• Bipartite Graph: A simple graph whose vertex set V can be partitioned into two disjoint sets V₁ and V₂ such that every edge connects a vertex in V₁ to a vertex in V₂. Quick test: A graph is bipartite if and only if it is 2-colorable (i.e., it contains no odd-length cycle such as a triangle K₃)."
      },
      {
        type: "text",
        heading: "(c) Adjacency Matrix vs. Incidence Matrix",
        content: "An Adjacency Matrix has size |V| × |V|; entry (i, j) is 1 if vertices i and j are adjacent (0 otherwise). An Incidence Matrix has size |V| × |E|; entry (i, j) is 1 if vertex i is incident to edge eⱼ (0 otherwise). Without self-loops, every column sum of an Incidence Matrix is 2."
      }
    ]
  },

  dm_p5: {
    stars: 5,
    marksSplit: "(a) 4 + (b) 4.75 = 8.75 marks",
    examTip: "'Euler = Edge' আর 'Hamilton = Vertex' — এই শর্টকাট দিয়ে তুলনা টেবিল শুরু করুন এবং degree condition দুটি বোল্ড/বক্স করুন।",
    video: { title: "Euler Path & Circuit — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=FoiLXsV-bnI" },
    playlist: { title: "Discrete Math Full — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiH2wwES9vPWsEL6ipTaUSl3" },
    sections: [
      {
        type: "table",
        heading: "(a) Euler Path/Circuit vs. Hamilton Path/Circuit",
        headers: ["Criterion", "Euler (Edge-based)", "Hamilton (Vertex-based)"],
        rows: [
          ["Traversal rule", "Visits every EDGE exactly once.", "Visits every VERTEX exactly once."],
          ["Repetition / omission", "Vertices may be repeated.", "Edges may be omitted."],
          ["Necessary & sufficient condition", "Simple, exact degree condition exists (see part b).", "No simple necessary and sufficient degree condition is known (NP-complete)."],
          ["Example", "K₅ (every vertex has degree 4, even ⇒ Eulerian).", "Cycle Cₙ, Complete graph Kₙ (n ≥ 3)."]
        ]
      },
      {
        type: "steps",
        heading: "(b) Euler Conditions for a Connected Multigraph",
        items: [
          "**Euler Circuit** (starts and ends at the same vertex): Exists if and only if every vertex has **even degree** (0 odd-degree vertices).",
          "**Euler Path** (starts and ends at different vertices, not a circuit): Exists if and only if **exactly two** vertices have **odd degree** (these two must be the start and end vertices).",
          "Proof of Necessity: Whenever the trail passes through an intermediate vertex, it enters along one edge and leaves along another, pairing up its incident edges (even degree). For a circuit, the starting vertex also pairs its first outgoing edge with its last incoming edge, so its degree is even as well."
        ]
      }
    ]
  },

  dm_p6: {
    stars: 5,
    marksSplit: "(a) 2.5 + (b) 3 + (c) 3.25 = 8.75 marks",
    examTip: "n−1 edges প্রমাণটি Induction দিয়ে লিখলে ৫ লাইনেই ফুল মার্কস পাওয়া যায়, আর DFS spanning tree-তে back-edge গুলো dotted বা বাদ দিয়ে আঁকুন।",
    video: { title: "Spanning Tree Examples — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=h6cUkkaKNHw" },
    playlist: { title: "Discrete Math Full — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiH2wwES9vPWsEL6ipTaUSl3" },
    sections: [
      {
        type: "text",
        heading: "(a) Spanning Tree and Balanced m-ary Tree",
        content: "• Spanning Tree: A subgraph T of a connected graph G that contains all vertices of G and is a tree (connected and acyclic).\n• Full m-ary Tree: Every internal vertex has exactly m children (total vertices n = mi + 1, where i is the number of internal vertices).\n• Balanced m-ary Tree (of height h): All leaves lie at level h or level h − 1."
      },
      {
        type: "steps",
        heading: "(b) Proof by Induction: A Tree with n Vertices Has Exactly (n − 1) Edges",
        items: [
          "Base Case (n = 1): A tree with 1 vertex has 0 edges, and 0 = 1 − 1. True.",
          "Inductive Hypothesis: Assume every tree with k vertices has (k − 1) edges.",
          "Inductive Step (n = k + 1): Take any tree T with (k + 1) vertices. Remove one leaf vertex v together with its single incident edge e. The remaining graph T' is still connected and acyclic, so T' is a tree with k vertices.",
          "By the inductive hypothesis, T' has (k − 1) edges. Adding e back gives (k − 1) + 1 = **k = (k + 1) − 1** edges in T. (Proved by induction)."
        ]
      },
      {
        type: "steps",
        heading: "(c) Steps to Build a DFS Spanning Tree",
        items: [
          "1. Start at the root vertex v₁ and move as deeply as possible by picking an unvisited neighbor (usually in alphabetical order).",
          "2. Add each edge leading to a newly discovered vertex to the spanning tree.",
          "3. When no unvisited neighbor remains, backtrack to the previous vertex and continue until all vertices are visited. (Example path: A-B-E-F-C-D; total edges = V − 1)."
        ]
      }
    ]
  },

  dm_p7: {
    stars: 4,
    marksSplit: "(a) 3 + (b) 3 + (c) 2.75 = 8.75 marks",
    examTip: "Rules of Inference প্রমাণে প্রতিটি স্টেপের পাশে premises ও applied rule (যেমন: Modus Ponens (1),(2)) লিখে দেবেন।",
    video: { title: "Propositional Logic — GATE Wallah", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=7zjhic8uTR4" },
    playlist: { title: "Discrete Math Bangla — Anisul Islam", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgH5QX0i9K3rYy9DVhk28m8enSo8xxiZ3" },
    sections: [
      {
        type: "table",
        heading: "(a) Key Rules of Inference and Fallacies",
        headers: ["Rule / Fallacy", "Form (Premises ∴ Conclusion)"],
        rows: [
          ["Modus Ponens (MP)", "p,  p → q   ∴ q"],
          ["Modus Tollens (MT)", "¬q,  p → q   ∴ ¬p"],
          ["Hypothetical Syllogism", "p → q,  q → r   ∴ p → r"],
          ["Disjunctive Syllogism", "p ∨ q,  ¬p   ∴ q"],
          ["Universal Instantiation (UI)", "∀x P(x)   ∴ P(c)"],
          ["Fallacy: Affirming the Consequent", "p → q,  q   ∴ p  (Invalid)"],
          ["Fallacy: Denying the Antecedent", "p → q,  ¬p   ∴ ¬q  (Invalid)"]
        ]
      },
      {
        type: "steps",
        heading: "(b) Proof of the Socrates Argument",
        items: [
          "1. ∀x (Man(x) → Mortal(x))            [Premise]",
          "2. Man(Socrates)                      [Premise]",
          "3. Man(Socrates) → Mortal(Socrates)   [Universal Instantiation from (1)]",
          "4. **∴ Mortal(Socrates)**             [Modus Ponens from (2), (3)]"
        ]
      },
      {
        type: "text",
        heading: "(c) Direct Proof: 'If n is an odd integer, then n² is odd'",
        content: "Assume n is an odd integer. By definition, there exists an integer k such that n = 2k + 1.\nSquaring both sides:\nn² = (2k + 1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1.\nSince m = 2k² + 2k is an integer, n² = 2m + 1. Therefore, **n² is an odd integer**. (Proved)."
      }
    ]
  },

  dm_p8: {
    stars: 4,
    marksSplit: "Dijkstra (5) + Expression Tree (3.75) = 8.75 marks",
    examTip: "২০২৪-এ দুটোই এসেছে! Dijkstra টেবিলে প্রতি ইটারেশনে কোন vertex ফিক্স (S) হলো তা মার্ক করে দিন।",
    video: { title: "Dijkstra's Shortest Path — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=Gd92jSu_cZk" },
    playlist: { title: "Discrete Math Full — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiH2wwES9vPWsEL6ipTaUSl3" },
    sections: [
      {
        type: "steps",
        heading: "(a) Steps of Dijkstra's Algorithm (Single-Source Shortest Path)",
        items: [
          "Initialization: Set dist[start] = 0 and dist[v] = ∞ for all other vertices. Set visited set S = ∅.",
          "Selection: Among all unvisited vertices, pick vertex u with the smallest dist[u] and add u to S.",
          "Relaxation: For each unvisited neighbor v of u, if dist[u] + w(u, v) < dist[v], update dist[v] = dist[u] + w(u, v).",
          "Termination: Repeat until the destination z is added to S (or all vertices are visited). Note: All edge weights must be non-negative."
        ]
      },
      {
        type: "code",
        heading: "(b) Expression Tree: ((x + y) ↑ 2) − ((x + 3) / 4)",
        lang: "text",
        content: `             (-)
           /     \\
         (^)     (/)
        /   \\   /   \\
      (+)    2 (+)   4
     /   \\    /   \\
    x     y  x     3

Note: '^' denotes exponentiation (↑).
• Preorder  (Prefix  — N-L-R): - ↑ + x y 2 / + x 3 4
• Postorder (Postfix — L-R-N): x y + 2 ↑ x 3 + 4 / -
• Evaluation for x = 1, y = 2: ((1 + 2)^2 - (1 + 3)/4) = 9 - 1 = 8.`
      }
    ]
  },

  dm_p9: {
    stars: 4,
    marksSplit: "(a) 3.5 + (b) 2.5 + (c) 2.75 = 8.75 marks",
    examTip: "f∘g মানে আগে g কাজ করবে তারপর f: (f∘g)(x) = f(g(x)) — উল্টোটা করলে নম্বর কাটা যায়!",
    video: { title: "Discrete Math Full — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfJ27O0dvuMwafS3X8CecqUg" },
    playlist: { title: "Discrete Math Full — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfJ27O0dvuMwafS3X8CecqUg" },
    sections: [
      {
        type: "text",
        heading: "(a) Composite Functions: f(x) = x² + 1, g(x) = x + 2",
        content: "• (f ∘ g)(x) = f(g(x)) = f(x + 2) = (x + 2)² + 1 = **x² + 4x + 5**.\n• (g ∘ f)(x) = g(f(x)) = g(x² + 1) = (x² + 1) + 2 = **x² + 3**.\nSince f ∘ g ≠ g ∘ f, function composition is not commutative in general."
      },
      {
        type: "text",
        heading: "(b) Testing Injective (One-to-One) and Surjective (Onto)",
        content: "• Injective (1-to-1): Assume f(a) = f(b) and show a = b. (Example: f(x) = x² on ℤ is not injective because f(−1) = f(1) = 1.)\n• Surjective (Onto): For every y in the codomain, find an x in the domain such that f(x) = y."
      },
      {
        type: "table",
        heading: "(c) Bit Strings (U = {1,2,3,4,5,6,7,8,9,10}; A = {2,4,7}, B = {1,3,6,9})",
        headers: ["Set / Operation", "Bit String (positions 1..10)", "Resulting Set"],
        rows: [
          ["A", "0101001000", "{2, 4, 7}"],
          ["B", "1010010010", "{1, 3, 6, 9}"],
          ["A − B = A ∧ (¬B)", "0101001000", "**{2, 4, 7}**"],
          ["A ⊕ B (Symmetric Difference)", "1111011010", "**{1, 2, 3, 4, 6, 7, 9}**"]
        ]
      }
    ]
  },

  dm_p10: {
    stars: 3,
    marksSplit: "DNF/CNF (4) + Planar K₄ (4.75) = 8.75 marks",
    examTip: "K₄ planar প্রমাণ করতে অবশ্যই একটি crossing-free চিত্র আঁকবেন এবং Euler-এর e ≤ 3v − 6 শর্তটি যাচাই করবেন।",
    video: { title: "CNF & DNF Explained — Dr. GP", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=Qq_JphVGCmY" },
    playlist: { title: "Discrete Math Full — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiH2wwES9vPWsEL6ipTaUSl3" },
    sections: [
      {
        type: "steps",
        heading: "(a) DNF and CNF Conversions",
        items: [
          "DNF of p ∧ (p → q): ≡ p ∧ (¬p ∨ q) [Implication] ≡ (p ∧ ¬p) ∨ (p ∧ q) [Distributive] ≡ F ∨ (p ∧ q) [Negation] ≡ **p ∧ q** (this is in both DNF and principal DNF).",
          "CNF of p ↔ (¬p ∧ ¬q): Using A ↔ B ≡ (¬A ∨ B) ∧ (¬B ∨ A), we get (¬p ∨ (¬p ∧ ¬q)) ∧ (¬(¬p ∧ ¬q) ∨ p) ≡ ¬p ∧ (p ∨ q ∨ p) [Absorption & De Morgan] ≡ **¬p ∧ (p ∨ q)**."
        ]
      },
      {
        type: "code",
        heading: "(b) Planar Graph and Why K₄ Is Planar",
        lang: "text",
        content: `Euler's Formula (connected planar graph): v - e + r = 2
Necessary condition for simple planar graphs (v >= 3): e <= 3v - 6.

Check for K4:
  v = 4, e = 6
  3v - 6 = 3(4) - 6 = 6  =>  6 <= 6 (condition satisfied).

Crossing-free drawing (place vertex 4 inside triangle 1-2-3):
        1
      / | \\
     /  4  \\       Regions (faces) r = 4
    2-------3      Check Euler: v - e + r = 4 - 6 + 4 = 2 (Planar).`
      }
    ]
  },

  // ============================================================================
  // MATH2131: DIFFERENTIAL EQUATIONS & OPTIMIZATION (m_p1 .. m_p10)
  // ============================================================================
  m_p1: {
    stars: 5,
    marksSplit: "4.5–5 marks (Q8a repeated verbatim)",
    examTip: "২০২৫, ২০২৪ ও ২০২২ — তিন বছরই একই সংখ্যা এসেছে! শেষে Hessian matrix (H₁₁<0 এবং det(H)>0) পরীক্ষা করে না দেখালে ১ মার্ক কাটা যায়।",
    video: { title: "Maxima & Minima of 2 Variables — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=gLIyYFPoXpc" },
    playlist: { title: "Differential Calculus 2.0 — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfLlRGC9VM7bYVhXhxULZydQ" },
    sections: [
      {
        type: "steps",
        heading: "Complete Solution: P(x₁, x₂) = 20x₁ + 26x₂ + 4x₁x₂ − 4x₁² − 3x₂²",
        items: [
          "Step 1 (First-Order Necessary Condition): ∂P/∂x₁ = 20 + 4x₂ − 8x₁ = 0 ⇒ 2x₁ − x₂ = 5 ... (i)",
          "∂P/∂x₂ = 26 + 4x₁ − 6x₂ = 0 ⇒ −2x₁ + 3x₂ = 13 ... (ii)",
          "Step 2 (Solve the system): Add (i) and (ii): 2x₂ = 18 ⇒ x₂ = 9. Substitute into (i): 2x₁ − 9 = 5 ⇒ x₁ = 7.",
          "Step 3 (Second-Order Sufficient Condition — Hessian Matrix): ∂²P/∂x₁² = −8, ∂²P/∂x₂² = −6, ∂²P/∂x₁∂x₂ = 4. Thus H = [[−8, 4], [4, −6]].",
          "Since H₁₁ = −8 < 0 and det(H) = (−8)(−6) − 4² = 48 − 16 = 32 > 0, H is negative definite. Therefore, (7, 9) is a **local (and global) maximum**.",
          "Step 4 (Maximum Profit): P(7, 9) = 20(7) + 26(9) + 4(7)(9) − 4(49) − 3(81) = 140 + 234 + 252 − 196 − 243 = **Tk. 187 per acre**."
        ]
      }
    ]
  },

  m_p2: {
    stars: 5,
    marksSplit: "5–5.5 marks (Q8b repeated verbatim)",
    examTip: "পরীক্ষায় সাধারণত ২টি ইটারেশন করে থামা যথেষ্ট, তবে exact minimum (−1, 1.5)ᵀ পাশে উল্লেখ করে দিলে পরীক্ষক খুশি হন।",
    video: { title: "Steepest Descent Method — PrepStudio", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=NlLnJjNhKao" },
    playlist: { title: "Ordinary DE & Opt — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfLewoQPYjgg7SMBLjSV704v" },
    sections: [
      {
        type: "steps",
        heading: "Complete Solution: min f(x₁,x₂) = x₁ − x₂ + 2x₁² + 2x₁x₂ + x₂², X₁ = (0,0)ᵀ",
        items: [
          "Gradient: ∇f(x₁, x₂) = [1 + 4x₁ + 2x₂, −1 + 2x₁ + 2x₂]ᵀ.",
          "Iteration 1: At X₁ = (0, 0)ᵀ, f(X₁) = 0, g₁ = [1, −1]ᵀ, search direction S₁ = −g₁ = [−1, 1]ᵀ.",
          "X(λ₁) = X₁ + λ₁S₁ = [−λ₁, λ₁]ᵀ ⇒ f(−λ₁, λ₁) = −λ₁ − λ₁ + 2λ₁² − 2λ₁² + λ₁² = λ₁² − 2λ₁.",
          "Set df/dλ₁ = 2λ₁ − 2 = 0 ⇒ λ₁ = 1. New point: **X₂ = (−1, 1)ᵀ**, f(X₂) = −1.",
          "Iteration 2: g₂ = [1 − 4 + 2, −1 − 2 + 2]ᵀ = [−1, −1]ᵀ, S₂ = −g₂ = [1, 1]ᵀ.",
          "X(λ₂) = [−1 + λ₂, 1 + λ₂]ᵀ ⇒ f = (−1 + λ₂) − (1 + λ₂) + 2(1 − 2λ₂ + λ₂²) + 2(λ₂² − 1) + (1 + 2λ₂ + λ₂²) = 5λ₂² − 2λ₂ − 1.",
          "Set df/dλ₂ = 10λ₂ − 2 = 0 ⇒ λ₂ = 0.2. New point: **X₃ = (−0.8, 1.2)ᵀ**, f(X₃) = −1.20. (Exact minimum: (−1, 1.5)ᵀ, f* = −1.25.)"
        ]
      }
    ]
  },

  m_p3: {
    stars: 5,
    marksSplit: "4.5–5 marks (Q2b / Q4a repeated verbatim)",
    examTip: "প্রথমে ∂M/∂y = ∂N/∂x দেখিয়ে 'Hence Exact' লিখুন, তারপর ∫M dx (y constant) + ∫(y-only terms in N) dy = C সূত্র ব্যবহার করুন।",
    video: { title: "Exact Differential Eq — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=Ecc7SHqymPo" },
    playlist: { title: "ODE First Order — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfJ73RjAojkPl9FHIRPK6JrV" },
    sections: [
      {
        type: "text",
        heading: "Exact ODE and Proof of Necessary Condition",
        content: "An ODE M(x,y)dx + N(x,y)dy = 0 is called Exact if there exists a function F(x,y) such that dF = Mdx + Ndy (i.e., ∂F/∂x = M and ∂F/∂y = N). If the second partial derivatives of F are continuous, then by Clairaut's theorem F_xy = F_yx, which gives **∂M/∂y = ∂N/∂x**."
      },
      {
        type: "steps",
        heading: "IVP Solution: (2x cos y + 3x²y)dx + (x³ − x² sin y − y)dy = 0, y(0) = 2",
        items: [
          "Here M = 2x cos y + 3x²y and N = x³ − x² sin y − y.",
          "Check exactness: ∂M/∂y = −2x sin y + 3x² and ∂N/∂x = 3x² − 2x sin y. Since ∂M/∂y = ∂N/∂x, the ODE is Exact.",
          "Integrate M w.r.t. x (keeping y constant): ∫(2x cos y + 3x²y)dx = x² cos y + x³y.",
          "Integrate terms in N free of x w.r.t. y: ∫(−y)dy = −y²/2.",
          "General solution: x² cos y + x³y − y²/2 = C.",
          "Apply y(0) = 2: 0 + 0 − 4/2 = C ⇒ C = −2. Final answer: **x² cos y + x³y − y²/2 = −2**."
        ]
      }
    ]
  },

  m_p4: {
    stars: 5,
    marksSplit: "Homogeneous (4) + Bernoulli (4.75) = 8.75 marks",
    examTip: "দুটিই ২০২৫ ও ২০২৪ সালে হুবহু একই সংখ্যা নিয়ে এসেছে! y=vx এবং z=y^(1−n) substitution আলাদাভাবে হাইলাইট করে লিখুন।",
    video: { title: "Homogeneous DE — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=f0fc6BK2GJo" },
    playlist: { title: "ODE 2.0 Full — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfIuZVt20v-eNZBfFLENrM1F" },
    sections: [
      {
        type: "steps",
        heading: "(a) Homogeneous ODE: (x³ + y³)dx − 3xy²dy = 0",
        items: [
          "Every term has degree 3, so the ODE is homogeneous. Let y = vx, so dy = v dx + x dv.",
          "Substitute: (x³ + v³x³)dx − 3x³v²(v dx + x dv) = 0 ⇒ (1 − 2v³)dx − 3v²x dv = 0.",
          "Separate variables: dx/x = [3v² / (1 − 2v³)]dv.",
          "Integrate (set u = 1 − 2v³, du = −6v²dv): ln|x| = −½ ln|1 − 2v³| + C₁ ⇒ x²(1 − 2v³) = C.",
          "Substitute back v = y/x: x²(1 − 2y³/x³) = C ⇒ **x³ − 2y³ = Cx**."
        ]
      },
      {
        type: "steps",
        heading: "(b) Bernoulli DE: dy/dx + xy = xy²",
        items: [
          "Here n = 2. Divide by y²: y⁻² dy/dx + x y⁻¹ = x.",
          "Let z = y⁻¹, so dz/dx = −y⁻² dy/dx. Substituting gives the linear ODE: dz/dx − xz = −x.",
          "Integrating Factor: IF = e^(∫−x dx) = e^(−x²/2).",
          "Solve: z·e^(−x²/2) = ∫−x e^(−x²/2)dx = e^(−x²/2) + C ⇒ z = 1 + Ce^(x²/2).",
          "Substitute back z = 1/y: **y = 1 / (1 + Ce^(x²/2))**."
        ]
      }
    ]
  },

  m_p5: {
    stars: 5,
    marksSplit: "(a) 3 + (b) 5.75 = 8.75 marks (Q5 fixed)",
    examTip: "Power Series-এ a₂, a₃, a₄, a₅ পর্যন্ত মান বের করে শেষে y = a₀(...) + a₁(...) আকারে সাজিয়ে লিখুন।",
    video: { title: "Power Series & Frobenius — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=qCottDAh07Q" },
    playlist: { title: "ODE 2.0 Full — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfIuZVt20v-eNZBfFLENrM1F" },
    sections: [
      {
        type: "steps",
        heading: "(a) Test for Regular Singular Point: x²y'' − xy' + 8(x² − 1)y = 0",
        items: [
          "Standard form y'' + P(x)y' + Q(x)y = 0 gives P(x) = −1/x and Q(x) = 8(x² − 1)/x².",
          "P(x) and Q(x) are not analytic at x₀ = 0, so x₀ = 0 is a singular point.",
          "Check regularity: lim_{x→0} x·P(x) = −1 (finite) and lim_{x→0} x²·Q(x) = −8 (finite).",
          "Since both limits are finite, **x₀ = 0 is a Regular Singular Point**."
        ]
      },
      {
        type: "steps",
        heading: "(b) Power Series Solution: y'' + xy' + (x² + 2)y = 0 (in powers of x)",
        items: [
          "Let y = ∑_{n=0}^∞ aₙxⁿ, so y' = ∑ n aₙ x^{n−1} and y'' = ∑ n(n−1) aₙ x^{n−2}.",
          "Substitute into the ODE and set the coefficient of xᵏ to zero. Recurrence: (k + 2)(k + 1)a_{k+2} + (k + 2)aₖ + a_{k−2} = 0 (with a₋₂ = a₋₁ = 0).",
          "k = 0: 2a₂ + 2a₀ = 0 ⇒ a₂ = −a₀.  |  k = 1: 6a₃ + 3a₁ = 0 ⇒ a₃ = −a₁/2.",
          "k = 2: 12a₄ + 4a₂ + a₀ = 0 ⇒ 12a₄ − 3a₀ = 0 ⇒ a₄ = a₀/4.",
          "k = 3: 20a₅ + 5a₃ + a₁ = 0 ⇒ 20a₅ − (3/2)a₁ = 0 ⇒ a₅ = (3/40)a₁.",
          "Series solution: **y = a₀(1 − x² + x⁴/4 − ...) + a₁(x − x³/2 + 3x⁵/40 − ...)**."
        ]
      }
    ]
  },

  m_p6: {
    stars: 5,
    marksSplit: "(a) 3 + (b) 3 + (c) 2.75 = 8.75 marks (easy Q1)",
    examTip: "sin y বা e^y থাকলে degree সংজ্ঞায়িত নয় (Not Defined) — কারণ সমীকরণটি derivatives/polynomial আকারে নেই; তবে y''+2y=sin y এর ক্ষেত্রে highest derivative y''-এ polynomial হওয়ায় degree 1!",
    video: { title: "Order & Degree of ODE — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=bjJZKTrCBNw" },
    playlist: { title: "ODE First Order — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfJ73RjAojkPl9FHIRPK6JrV" },
    sections: [
      {
        type: "table",
        heading: "(a)-(b) 2025 Q1(b): Order and Degree of ODEs",
        headers: ["ODE Equation", "Order", "Degree", "Reason"],
        rows: [
          ["y'' + 5y² = 0", "2", "1", "Highest derivative is y''; its power is 1."],
          ["(y')² + 5y = x", "1", "2", "Highest derivative is y'; its power is 2."],
          ["y''' + yy' = eˣ", "3", "1", "Polynomial in derivatives; power of y''' is 1."],
          ["y'' + 2y = sin y", "2", "1", "sin acts only on y (not on a derivative), so degree is 1."]
        ]
      },
      {
        type: "text",
        heading: "(c) Forming ODE (y = cx²) and Separable ODE (x²y dx = xy³ dy)",
        content: "• From y = cx²: differentiate to get y' = 2cx ⇒ c = y'/(2x). Substitute into y = cx²: y = (y'/2x)x² ⇒ **xy' − 2y = 0**.\n• Solve x²y dx = xy³ dy: divide by xy to get x dx = y² dy. Integrate: x²/2 = y³/3 + C ⇒ **3x² − 2y³ = K**."
      }
    ]
  },

  m_p7: {
    stars: 4,
    marksSplit: "Q3: Undetermined Coeff (4.5) or VoP (4.25) = 8.75 marks",
    examTip: "Wronskian W(y₁, y₂) = y₁y₂' − y₂y₁' কখনো ভুল করবেন না। Variation of Parameters-এ y_p = u₁y₁ + u₂y₂!",
    video: { title: "Variation of Parameters — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=bTeWAkfPbYY" },
    playlist: { title: "ODE 2.0 Full — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfIuZVt20v-eNZBfFLENrM1F" },
    sections: [
      {
        type: "steps",
        heading: "(a) Method of Undetermined Coefficients: y'' + 4y' + 9y = x² + 3x",
        items: [
          "Auxiliary equation: m² + 4m + 9 = 0 ⇒ m = −2 ± i√5 ⇒ y_c = e^(−2x)(c₁ cos √5x + c₂ sin √5x).",
          "Trial particular solution: y_p = Ax² + Bx + C ⇒ y_p' = 2Ax + B, y_p'' = 2A.",
          "Substitute into the ODE: 9Ax² + (8A + 9B)x + (2A + 4B + 9C) = x² + 3x.",
          "Match coefficients: 9A = 1 ⇒ A = 1/9;  8/9 + 9B = 3 ⇒ B = 19/81;  2/9 + 76/81 + 9C = 0 ⇒ C = −94/729.",
          "General solution: **y = e^(−2x)(c₁ cos √5x + c₂ sin √5x) + (1/9)x² + (19/81)x − 94/729**."
        ]
      },
      {
        type: "steps",
        heading: "(b) Variation of Parameters: y'' + y = tan x",
        items: [
          "Complementary solution: y_c = c₁ cos x + c₂ sin x, so y₁ = cos x, y₂ = sin x, and f(x) = tan x.",
          "Wronskian: W = y₁y₂' − y₂y₁' = cos²x + sin²x = 1.",
          "u₁ = −∫(y₂ f)/W dx = −∫sin x tan x dx = −∫(sec x − cos x)dx = −ln|sec x + tan x| + sin x.",
          "u₂ = ∫(y₁ f)/W dx = ∫cos x tan x dx = ∫sin x dx = −cos x.",
          "y_p = u₁ cos x + u₂ sin x = −cos x ln|sec x + tan x| (the sin x cos x terms cancel).",
          "General solution: **y = c₁ cos x + c₂ sin x − cos x ln|sec x + tan x|**."
        ]
      }
    ]
  },

  m_p8: {
    stars: 4,
    marksSplit: "(a) 3 + (b) 3.5 + (c) 2.25 = 8.75 marks (2025 Q6)",
    examTip: "২০২৫ সালে প্রথমবার পুরো ১০ মার্কসের নতুন প্রশ্ন এসেছে! (0,0) বিন্দুতে partial derivative বের করতে সবসময় limit-সংজ্ঞা ব্যবহার করবেন।",
    video: { title: "Gradient & Directional Deriv — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=GrlqXl3xnPk" },
    playlist: { title: "Differential Calculus 2.0 — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfLlRGC9VM7bYVhXhxULZydQ" },
    sections: [
      {
        type: "steps",
        heading: "(a) f(x,y) = xy/(x²+y²), f(0,0) = 0: f_x, f_y Exist but f Is Discontinuous",
        items: [
          "f_x(0,0) = lim_{h→0} [f(h,0) − f(0,0)]/h = lim_{h→0} 0/h = 0. Similarly, f_y(0,0) = 0. Both partial derivatives exist.",
          "Continuity test along the line y = mx: lim_{(x,y)→(0,0)} [x(mx)/(x² + m²x²)] = m/(1 + m²).",
          "Since the limit depends on the slope m (0 for m = 0, 1/2 for m = 1), the limit does not exist. Hence **f(x,y) is discontinuous at (0,0)**."
        ]
      },
      {
        type: "steps",
        heading: "(b) f(x,y) = xy(x²−y²)/(x²+y²), f(0,0) = 0: Prove f_xy(0,0) ≠ f_yx(0,0)",
        items: [
          "f_x(0, y) = lim_{h→0} [f(h, y) − 0]/h = lim_{h→0} [hy(h² − y²)/(h² + y²)]/h = −y.",
          "f_y(x, 0) = lim_{k→0} [f(x, k) − 0]/k = lim_{k→0} [xk(x² − k²)/(x² + k²)]/k = +x.",
          "Therefore, f_xy(0,0) = lim_{k→0} [f_x(0, k) − 0]/k = −1.",
          "And f_yx(0,0) = lim_{h→0} [f_y(h, 0) − 0]/h = +1. Hence **f_xy(0,0) = −1 ≠ +1 = f_yx(0,0)**. (Proved)."
        ]
      },
      {
        type: "text",
        heading: "(c) Directional Derivative Formula",
        content: "In the direction of a unit vector u = v/||v||, the directional derivative is **D_u f(x₀) = ∇f(x₀) · u**. Counterexample: For f(x,y) = xy/(x²+y²) with f(0,0) = 0, partial derivatives exist along both axes at (0,0), yet f is not continuous and therefore not differentiable at (0,0)."
      }
    ]
  },

  m_p9: {
    stars: 4,
    marksSplit: "5–5.5 marks (Graphical LPP / Production Cost)",
    examTip: "সবগুলো constraint রেখার ছেদবিন্দু টেবিল করে প্রতিটিতে z মান নির্ণয় করুন এবং সর্বাধিক/সর্বনিম্ন বিন্দুটি স্পষ্ট চিহ্নিত করুন।",
    video: { title: "Graphical Method in LPP — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=2EvC1v1FI2k" },
    playlist: { title: "LPP Complete — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfLewoQPYjgg7SMBLjSV704v" },
    sections: [
      {
        type: "table",
        heading: "(a) Graphical LPP: max z = 2x + 3y  s.t. x+y≤30, x−y≥0, x≤20, y≤12, x,y≥0",
        headers: ["Feasible Corner Point (x, y)", "Intersecting Lines", "z = 2x + 3y"],
        rows: [
          ["(0, 0)", "x = 0, y = 0", "0"],
          ["(20, 0)", "x = 20, y = 0", "40"],
          ["(20, 10)", "x = 20, x + y = 30", "70"],
          ["(18, 12)", "y = 12, x + y = 30", "**72 (MAX)**"],
          ["(12, 12)", "y = 12, x = y", "60"]
        ]
      },
      {
        type: "text",
        heading: "(b) 2025 Q7(b): 2-Week Production & Inventory Cost Formulation",
        content: "Let x₁ = production in week 1, x₂ = production in week 2. Demand is ≥ 200 (week 1) and ≥ 400 (total).\nCarried-over inventory = (x₁ − 200). Formulation:\n**Minimize C(x₁, x₂) = 4x₁² + 4x₂² + 10(x₁ − 200)**\nSubject to: x₁ ≥ 200,  x₁ + x₂ ≥ 400,  x₁, x₂ ≥ 0."
      }
    ]
  },

  m_p10: {
    stars: 3,
    marksSplit: "IF IVP (5) or FONC (3.75)",
    examTip: "Integrating Factor অংকটি অত্যন্ত সহজ এবং ২০২৫ Q3(a)-তে ৫ মার্কসে এসেছে!",
    video: { title: "Integrating Factor Quick — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=nm6Lxwt1VRE" },
    playlist: { title: "ODE First Order — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLU6SqdYcYsfJ73RjAojkPl9FHIRPK6JrV" },
    sections: [
      {
        type: "steps",
        heading: "(a) IF IVP Solution: (x² + 1)y' + 4xy = x, y(2) = 1",
        items: [
          "Standard form: y' + [4x/(x² + 1)]y = x/(x² + 1).",
          "Integrating Factor: IF = e^(∫ 4x/(x² + 1)dx) = e^(2 ln(x² + 1)) = (x² + 1)².",
          "Multiply through: d/dx[(x² + 1)² y] = x(x² + 1).",
          "Integrate both sides: (x² + 1)² y = (x² + 1)² / 4 + C ⇒ y = 1/4 + C / (x² + 1)².",
          "Apply y(2) = 1: 1 = 1/4 + C/25 ⇒ C = 75/4. Final answer: **y = 1/4 + 75 / [4(x² + 1)²]**."
        ]
      },
      {
        type: "text",
        heading: "(b) First-Order Necessary Condition (FONC)",
        content: "In constrained minimization, a necessary condition for x* to be a local minimizer is that **∇f(x*)ᵀ d ≥ 0** for every feasible direction d at x* (i.e., no feasible descent direction exists). At a given point such as [1, 3]ᵀ or [0, 3]ᵀ, compute ∇f(x*) and test its dot product with vectors pointing into the feasible region."
      }
    ]
  }
};
