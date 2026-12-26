"use strict";

// Real Deduplicated Question-Pattern Analysis (Part 1: CSE2121, CSE2111, CSE2131)
// Source: 217-page RU Affiliated Colleges Merged Past Papers PDF + Curriculum 2024–2025
// Duplicate 60/52.5 mark variants and duplicate PDF scan blocks counted strictly ONCE.

const RADAR_PART_1 = {
  CSE2121: {
    years: ["2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018"],
    summary: {
      headline: "২০২৫-এ বড় প্যাটার্ন পরিবর্তন: C প্রোগ্রাম, ADT, Graph Memory ও Heap Sort এখন টপ প্রায়োরিটি!",
      shiftAlert: "২০১৮–২০২৪ পর্যন্ত ইনফিক্স→পোস্টফিক্স, বাইনারি সার্চ ও হ্যাশিং নিয়মিত ছিল। কিন্তু ২০২৫-এ এসেছে Linked List C প্রোগ্রাম (Q5 পুরো!), ADT/Static-vs-Dynamic, Sparse Graph Adj List বনাম Matrix মেমোরি হিসাব, Heap Sort/Heapify ও BFS বনাম DFS। তাই ২০২৫-এর নতুন ধাঁচ + ২০১৮–২০২৪-এর ক্লাসিক পিলার—দুটোই রেডি রাখা জরুরি।",
      skipNote: "Binary Indexed Tree (শুধু ২০২২-এ ১ বার), STL Vector (শুধু ২০২২-এ ১ বার), 3D Array address (২০২৩–২৫ এ আসেনি — সূত্র জেনে রাখা যথেষ্ট)।"
    },
    matrix: [
      {
        id: "ds_ll",
        topic: "Linked List (Types, Insert/Delete, Reverse, C Programs)",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q3, Q5", "2024": "Q2", "2023": "Q2", "2022": "Q3c, Q4a", "2021": "Q2", "2020": "Q3", "2019": "Q3", "2018": "Q2" },
        total: "8/8",
        note: "২০২৫-এ ২০ নম্বরের প্রশ্ন (Q3+Q5) এসেছে শুধু Linked List থেকে — Reverse ও C কোড মাস্ট।"
      },
      {
        id: "ds_graph_rep",
        topic: "Graph Basics, Adj Matrix/List & Memory Analysis",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q2, Q8a-b", "2024": "Q8a-b", "2023": "Q8b", "2022": "Q8", "2021": "Q6a-b, Q7", "2020": "Q8a-b", "2019": "Q7a, Q8a", "2018": "Q6" },
        total: "8/8",
        note: "২০২৫-এ Sparse Graph (10k V, 15k E) memory comparison ও Weighted Adj Matrix এসেছে।"
      },
      {
        id: "ds_bfs_dfs",
        topic: "Graph Traversal: BFS vs DFS & Reachability / Path",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q8c", "2024": "Q8c", "2023": "Q8a,c", "2022": "Q8b,c", "2021": "Q7c", "2020": "—", "2019": "Q8b-c", "2018": "—" },
        total: "6/8",
        note: "টানা ৫ বছর (২০২১–২০২৫) আসছে। Adj List থেকে DFS ট্রেস ও BFS বনাম DFS পার্থক্য।"
      },
      {
        id: "ds_tree_trav",
        topic: "Tree Definitions, Array/Linked Rep & Pre/In/Postorder",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q4", "2024": "Q5b-d", "2023": "Q6a-b, Q7b", "2022": "Q6a, Q7b-c", "2021": "Q5", "2020": "Q6a-b", "2019": "Q6a-b", "2018": "Q5a,c" },
        total: "8/8",
        note: "প্রতি বছরই আসে! Root/leaf/degree, Binary Tree array rep ও ট্রাভার্সাল ট্রেসিং।"
      },
      {
        id: "ds_heap",
        topic: "Heap, Heapify, Heap Sort & Priority Queue Apps",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q7", "2024": "Q7a-b", "2023": "Q7c", "2022": "Q6b-c", "2021": "—", "2020": "—", "2019": "Q6c", "2018": "Q7a" },
        total: "6/8",
        note: "২০২২–২০২৫ টানা ৪ বছর! Max-heap build + ২০২৫-এ নতুন Heap Sort ও Heapify।"
      },
      {
        id: "ds_recursion",
        topic: "Recursion, Queue/Printer Job & ADT/Static vs Dynamic",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q1, Q6", "2024": "Q1a-b, Q7c", "2023": "—", "2022": "Q1a", "2021": "Q3a", "2020": "Q1a", "2019": "Q1a-b", "2018": "—" },
        total: "6/8",
        note: "২০২৫-এ নতুন ADT vs DS, Static vs Dynamic, Queue (printer job) ও Factorial C কোড।"
      },
      {
        id: "ds_stack_polish",
        topic: "Stack, Queue & Infix ↔ Postfix/Prefix Conversion / Eval",
        tier: "A",
        recentHot: true,
        hits: { "2025": "Q6b(Q)", "2024": "Q3", "2023": "Q5", "2022": "Q3b", "2021": "Q3", "2020": "Q5", "2019": "Q5", "2018": "Q3c, Q4" },
        total: "8/8",
        note: "২০২৫-এ বাদ গেলেও ৭ বছর টানা এসেছে — ২০২৬-এ কামব্যাকের হাই চান্স!"
      },
      {
        id: "ds_hash",
        topic: "Hash Table, Chaining (k%9) & Linear/Quad Probing",
        tier: "A",
        recentHot: true,
        hits: { "2025": "—", "2024": "Q4", "2023": "Q4", "2022": "Q4b-c", "2021": "Q4", "2020": "Q4", "2019": "Q4", "2018": "Q8" },
        total: "7/8",
        note: "২০১৮–২০২৪ টানা ৭ বছর! একই key (`5,29,20,0,27,26,17,18`) বারবার রিপিট হয়েছে।"
      },
      {
        id: "ds_bst",
        topic: "Binary Search Tree (BST): Insert, Search & Delete",
        tier: "A",
        recentHot: false,
        hits: { "2025": "—", "2024": "Q5a", "2023": "Q6c, Q7a", "2022": "Q7a", "2021": "Q6c", "2020": "Q7a", "2019": "Q7b", "2018": "Q5b, Q7c" },
        total: "7/8",
        note: "২০২৫-এ স্কিপ হওয়ায় ২০২৬-এ আবার আসার খুব সম্ভাবনা আছে।"
      },
      {
        id: "ds_warshall_huff",
        topic: "Warshall Shortest Path / Huffman Coding / Threaded BT",
        tier: "B",
        recentHot: false,
        hits: { "2025": "—", "2024": "Q6", "2023": "Q3", "2022": "Q8a", "2021": "Q8", "2020": "Q8c", "2019": "Q7c", "2018": "Q7b" },
        total: "7/8",
        note: "এক বছর Huffman, পরের বছর Warshall — দুটোই সহজ অ্যালগরিদম, ১ ঘণ্টায় দখল হবে।"
      },
      {
        id: "ds_array_bs",
        topic: "Array Basics, Binary Search & 2D/3D Address Calc",
        tier: "B",
        recentHot: false,
        hits: { "2025": "—", "2024": "Q1c, Q7d", "2023": "Q1", "2022": "Q1b-c", "2021": "Q1", "2020": "Q1b-c, Q2", "2019": "Q1c, Q2", "2018": "Q1" },
        total: "7/8",
        note: "২০২৫-এ বাদ গেছে; তবু Row/Column-Major সূত্র ও Binary Search trace দেখে যান।"
      }
    ],
    top10: [
      {
        id: "ds_p1", rank: 1, tier: "S", marks: "8.75 / 10",
        question: "Compare Singly, Doubly, Circular Singly & Circular Doubly Linked Lists. Write an algorithm/C program to reverse a singly linked list or delete a node at a given position.",
        reason: "৮/৮ বছর এসেছে। ২০২৫-এ একাই ২০ মার্কস (Q3 + Q5: reverse, delete pos, max/min, even/odd)।",
        solutionKey: "Reverse: prev=NULL, curr=head; while(curr){ next=curr->next; curr->next=prev; prev=curr; curr=next; } head=prev; | Delete pos p: traverse to p-1, bypass temp=p->next, free(temp)."
      },
      {
        id: "ds_p2", rank: 2, tier: "S", marks: "8.75 / 10",
        question: "Adjacency List vs Adjacency Matrix: for a sparse graph (e.g., 10,000 vertices, 15,000 edges), analyze memory requirements and construct a weighted adjacency matrix from given edges.",
        reason: "৮/৮ বছর। ২০২৫ Q2 সম্পূর্ণ এই টপিক + ২০২৪ Q8 ও ২০২৩ Q8।",
        solutionKey: "Matrix: V² = 10⁸ cells (~400 MB for 4-byte int). List: O(V + E) = 10k pointers + 30k edge nodes (~0.5 MB). Sparse graph-এ List অনেক সাশ্রয়ী; absent edge = 0 বা ∞।"
      },
      {
        id: "ds_p3", rank: 3, tier: "S", marks: "8.75 / 10",
        question: "Apply Heap Sort / Max-Heap insertion step-by-step on a given array (e.g., 25,17,31,13,2,8,19). Explain heapify operation & real-world uses of heap/priority queue.",
        reason: "২০২২–২০২৫ টানা ৪ বছর এসেছে (২০২৫ Q7, ২০২৪ Q7b, ২০২৩ Q7c, ২০২২ Q6c)।",
        solutionKey: "Build Max-Heap: bottom-up heapify from i = n/2 - 1 down to 0. Sort: swap A[0] with A[end], heap_size--, heapify(0). Uses: OS scheduling, Dijkstra, Priority Queue।"
      },
      {
        id: "ds_p4", rank: 4, tier: "S", marks: "8.75 / 10",
        question: "Differentiate between BFS and DFS graph traversal. Given an adjacency list or graph diagram, trace reachable nodes / shortest-hop path using DFS or BFS.",
        reason: "২০২১–২০২৫ টানা ৫ বছর এসেছে (২০২৫ Q8c, ২০২৪ Q8c, ২০২৩ Q8c, ২০২২ Q8b, ২০২১ Q7c)।",
        solutionKey: "BFS uses Queue (FIFO), finds shortest unweighted path, level-order. DFS uses Stack (LIFO)/Recursion, backtracking/cycle detection. STATUS = 1 (ready), 2 (waiting), 3 (processed)।"
      },
      {
        id: "ds_p5", rank: 5, tier: "S", marks: "8.75 / 10",
        question: "Define Data Structure vs Abstract Data Type (ADT) and Static vs Dynamic data structure. Explain recursion with its two essential components & write a recursive C function for factorial.",
        reason: "২০২৫-এর নতুন প্যাটার্নের Q1 ও Q6 — কনসেপচুয়াল + সহজ C কোডে পূর্ণ নম্বর!",
        solutionKey: "ADT defines WHAT operations (e.g. Stack push/pop), DS defines HOW stored (array/LL). Recursion components: (1) Base case (n<=1 return 1), (2) Recursive case (n*fact(n-1)). Queue manages printer jobs (FIFO)।"
      },
      {
        id: "ds_p6", rank: 6, tier: "S", marks: "8.75 / 10",
        question: "Explain array & linked representation of a Binary Tree. Define root, leaf, parent, child, degree, depth. Perform Preorder, Inorder & Postorder traversals on a given tree.",
        reason: "৮/৮ বছর এসেছে (২০২৫ Q4, ২০২৪ Q5b-d, ২০২৩ Q6b/Q7b, ২০২২ Q7c)।",
        solutionKey: "Array rep (1-indexed): left=2i, right=2i+1, parent=⌊i/2⌋. Depth of CBT with n nodes = ⌊log₂ n⌋ + 1. Pre: N-L-R | In: L-N-R | Post: L-R-N।"
      },
      {
        id: "ds_p7", rank: 7, tier: "A", marks: "8.75 / 10",
        question: "Convert an Infix expression (e.g., A + (B * C - (D / E ^ F) * G) * H) to Postfix & Prefix showing stack contents step-by-step, or evaluate a given Postfix expression.",
        reason: "২০১৮–২০২৪ টানা ৭ বছর এসেছে; ২০২৫-এ স্কিপ হওয়ায় ২০২৬-এ ফেরার তীব্র সম্ভাবনা।",
        solutionKey: "Precedence: ^ (3, right-assoc) > * / (2) > + - (1). Push '(' and operators; pop higher/equal precedence before pushing; on ')' pop until '('।"
      },
      {
        id: "ds_p8", rank: 8, tier: "A", marks: "8.75 / 10",
        question: "Explain collision resolution techniques in Hashing. Build a hash table using Chaining (h(k)=k mod 9) or Linear/Plus-3 Probing (h(k)=k mod 10) for given keys.",
        reason: "২০১৮–২০২৪ টানা ৭ বছর এসেছে (২০২৪ Q4, ২০২৩ Q4, ২০২২ Q4, ২০২১ Q4)।",
        solutionKey: "Chaining k%9: bucket holds linked list of collisions. Open addressing: Linear (h+i)%m | Quadratic (h+i²)%m | Plus-3 (h+3i)%m. Load factor α = n/m।"
      },
      {
        id: "ds_p9", rank: 9, tier: "A", marks: "8.75 / 10",
        question: "Construct a Binary Search Tree (BST) step-by-step by inserting given numbers, search for a key, and explain insertion/deletion rules.",
        reason: "২০১৮–২০২৪ টানা ৭ বছর এসেছে; ২০২৫-এ বাদ যাওয়ায় এবারের শক্ত প্রার্থী।",
        solutionKey: "Left < Root < Right. Delete 3 cases: (1) Leaf → remove, (2) 1 child → bypass, (3) 2 children → replace with Inorder Successor (min of right subtree)।"
      },
      {
        id: "ds_p10", rank: 10, tier: "B", marks: "8.75 / 10",
        question: "Find the shortest path matrix using Warshall's Algorithm on a 4×4 weighted matrix, OR build a Huffman coding tree for a given message/frequencies.",
        reason: "এক বছর পরপর অল্টারনেট করে (২০২৪ Huffman, ২০২৩ Huffman, ২০২২ Warshall, ২০২১ Huffman, ২০২০ Warshall)।",
        solutionKey: "Warshall: P[i][j] = min(P[i][j], P[i][k] + P[k][j]) for k=0..n-1. Huffman: repeatedly merge 2 smallest frequencies into parent node (0=left, 1=right)।"
      }
    ],
    roadmap: [
      { step: 1, title: "Linked List + C কোড (Reverse, Delete, Max/Min, Even/Odd)", tier: "S", estHours: "৩ ঘণ্টা", whyFirst: "২০২৫-এ একাই ২০ মার্কস এসেছে, ৮/৮ বছর কমন।", topicsCovered: "Singly/Doubly/Circular diff, Array vs LL, C pointer loops" },
      { step: 2, title: "Graph Rep, Sparse Memory, BFS vs DFS", tier: "S", estHours: "২.৫ ঘণ্টা", whyFirst: "২০২৫-এ Q2 ও Q8 মিলিয়ে প্রায় ২০ মার্কস।", topicsCovered: "V² vs V+E calculation, weighted matrix, DFS/BFS trace" },
      { step: 3, title: "Tree Basics, Traversals & Heap Sort / Heapify", tier: "S", estHours: "২.৫ ঘণ্টা", whyFirst: "টানা ৪ বছর Heap ও ৮/৮ বছর Tree Traversal।", topicsCovered: "Array rep 2i/2i+1, Pre/In/Post, Max-Heapify, Priority Queue" },
      { step: 4, title: "ADT, Static vs Dynamic, Queue & Recursion", tier: "S", estHours: "১.৫ ঘণ্টা", whyFirst: "২০২৫-এর নতুন কনসেপ্ট, সহজেই ফুল মার্কস।", topicsCovered: "ADT def, printer queue FIFO, recursive factorial C code" },
      { step: 5, title: "Stack Infix→Postfix, Hash Table & BST (Comeback Trio)", tier: "A", estHours: "৩ ঘণ্টা", whyFirst: "২০১৮–২০২৪ টানা ৭ বছর এসে ২০২৫-এ স্কিপ — এবার রিটার্ন চান্স বেশি!", topicsCovered: "Stack table, k%9 chaining, k mod 10 probing, BST insert" },
      { step: 6, title: "Warshall, Huffman & 2D/3D Array Address", tier: "B", estHours: "১.৫ ঘণ্টা", whyFirst: "ব্যাকআপ হিসেবে ১ ঘণ্টায় সূত্র-ভিত্তিক ফুল মার্কস।", topicsCovered: "Shortest path matrix, Huffman tree, Row/Column major" }
    ],
    pastPapers: [
      {
        year: "2025",
        meta: "60 / 52.5 Marks • 3 Hours • Affiliated Colleges (হুবহু একই প্রশ্ন)",
        questions: [
          "1. (a) What is a data structure? Why is it important in computer programming? (b) Static vs dynamic DS. (c) DS vs Abstract Data Type (ADT).",
          "2. (a) Advantages of adjacency list over adjacency matrix & when matrix is preferable. (b) Graph with 10,000 vertices and 15,000 edges — which representation & memory analysis? (c) Weighted undirected graph (A,B,4), (A,C,7), (B,C,2), (B,D,6), (C,D,3) — construct weighted adjacency matrix.",
          "3. (a) Differences among Singly, Doubly, Circular Singly, Circular Doubly linked lists. (b) Advantages & disadvantages of LL vs arrays. (c) Algorithm to reverse a singly linked list (10→20→30→40→NULL → 40→30→20→10→NULL).",
          "4. (a) Define tree, root, leaf, parent, child, degree of a node. (b) Array representation of a binary tree. (c) Preorder, inorder & postorder traversals.",
          "5. (a) Program to delete a node from a specified position in a SLL. (b) Program to find max & min in a LL. (c) Program to count even & odd elements in a LL.",
          "6. (a) What is recursion? Two essential components of a recursive function. (b) Which DS manages printer jobs & why? (c) Recursive C function for factorial of a positive integer.",
          "7. (a) Two real-world applications of heap/priority queue. (b) Apply heap sort on 25, 17, 31, 13, 2, 8, 19 showing heap after each major step. (c) Explain heapify operation.",
          "8. (a) Define graph, vertex, edge, degree, path. (b) Adjacency matrix representation. (c) Graph traversal & differentiate between BFS and DFS."
        ]
      },
      {
        year: "2024",
        meta: "52.5 Marks • 3 Hours • Session 2022–23",
        questions: [
          "1. (a) Define DS & necessity. (b) Linear vs nonlinear DS with examples. (c) How to traverse an array?",
          "2. (a) LL advantages & disadvantages. (b) Deleting mechanism in LL. (c) Sorted LL of 105 nodes with refs p(1st), q(36th), r(71st) — faster search start?",
          "3. (a) Stack vs queue & implementation. (b) Infix→Postfix: A + (B - C * (D + E ↑ F) * G) * H. (c) push(), pop(), qinsert(), qdelete(). (d) Priority queue.",
          "4. (a) Hash functions with examples. (b) Insert 12,18,13,2,3,23,5,15 into table len 10, h(k)=k mod 10 + 3 probing. (c) True/false statements for x mod 10.",
          "5. (a) BST. (b) Array rep of BT. (c) Depth of tree with 1137 nodes. (d) Simulate preorder traversal (figure).",
          "6. (a) Huffman coding tree. (b) Two-way threaded binary tree. (c) BT vs threaded BT.",
          "7. (a) Heap & advantages. (b) Maxheap: 67, 29, 90, 48, 12, 34, 90, 9, 12. (c) Recursion. (d) Pointer array saving memory for 2D array.",
          "8. (a) Strongly connected, directed & weighted graph. (b) Find A², A³, A⁴, B₄ & path matrix; strongly connected? (c) Reachable nodes from C using DFS (adjacency list table)."
        ]
      },
      {
        year: "2023",
        meta: "60 Marks • 3 Hours • Session 2021–22 & 2020–21",
        questions: [
          "1. (a) Linear array & number of elements. (b) Binary search simulation on 11..143 searching 120. (c) 2D array in memory.",
          "2. (a) When array is better than LL. (b) Insert into LL: beginning, after node, end, sorted list. (c) Overflow & underflow.",
          "3. (a) Fixed-length code bits for FDEGAACAAGAAFABAAB. (b) Huffman tree for 'data structure'. (c) Threaded BT advantages/disadvantages.",
          "4. (a) Collision resolution techniques. (b) Chaining hash table size 9, k%9 for 5,29,20,0,27,26,17,18. (c) Linear probing h(k)=k mod 10 MCQ for 12,18,13,2,3,23,5,15.",
          "5. (a) Stack vs queue. (b) Infix→Prefix & Postfix: (i) A+(B*C/5-(D/E^F)*G)*H (ii) (1/2)*3+4^5+6*7. (c) Postfix eval: 18,6,/,6,2,+,*,12,4,/,-.",
          "6. (a) Siblings, successor, level. (b) Pre/In/Postorder on fig 6. (c) Search '14' & insert '5' in BST fig 6.",
          "7. (a) Insert 55,77,50,83,45,20 into empty BST. (b) Linked rep of BT. (c) Maxheap: 88,56,95,84,56,48,90,19,12.",
          "8. (a) Graph traversal ways & STATUS field. (b) Adjacency matrix. (c) DFS path from city E to K with min stops."
        ]
      },
      {
        year: "2022",
        meta: "60 Marks (2020–21) & 52.5 Marks (2019–20)",
        questions: [
          "1. Linear vs nonlinear DS; Binary search 110; 3D Maze(2:6,-4:-1,1:5) base=100, w=4 → Maze[5,-1,4].",
          "2. Vector in STL; graph program using vector; connected components (or LL vs array & insert in 52.5m set).",
          "3. Sparse matrix 1D location; Infix→Prefix/Postfix (A+(B-C+D)*E/F+G↑H); array vs LL access time.",
          "4. Recursive delete k-th node from LL; hash collision techniques; chaining size 9 k%9 (5,29,20,0,27,26,17,18).",
          "5. Binary Indexed Tree (60m) / Stack array rep & Postfix eval 18,6,/,6,2,+,*,12,4,/,- (52.5m).",
          "6. CBT 1129 nodes depth; maxheap vs minheap; maxheap 67,29,90,12,34,90,9,12.",
          "7. BST insert 40,60,50,33,35,55,11,12; CBT 10,00,000 nodes depth; Pre/In/Postorder traversal.",
          "8. Warshall's shortest path matrix; DFS reachable from C; STATUS field significance."
        ]
      }
    ]
  },

  CSE2111: {
    years: ["2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017"],
    summary: {
      headline: "অত্যন্ত স্থিতিশীল ও প্রেডিক্টেবল প্রশ্ন! ৬–৭টি ফিক্সড ব্লক থেকেই প্রতি বছর ১০০% কমন।",
      shiftAlert: "২০২৫-এ কম্বিনেশনাল (XOR-4-NAND, K-Map, CLA, BCD Adder, MUX, Priority Encoder), সিকোয়েন্সিয়াল (Excitation Table, Master-Slave SR, Shift Register, Ripple/MOD-16) ও Verilog HDL (Q7d + পুরো Q8!) সমান গুরুত্ব পেয়েছে।",
      skipNote: "Java HDL vs Verilog (পুরনো ২০২৩/২০১৭-এ ১ বার), Magnetic core RAM (শুধু ২০১৭-এ) — বাদ দিন। RTL/ASM চার্টও গত ৯ বছরে একবারও আসেনি।"
    },
    matrix: [
      {
        id: "dsd_kmap",
        topic: "Universal NAND/NOR, XOR-4-NAND, Boolean Proof & K-Map",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q1", "2024": "Q2", "2023": "—", "2022": "Q2a-b", "2021": "Q2", "2020": "Q2", "2019": "—", "2018": "—", "2017": "—" },
        total: "5/9",
        note: "২০২৫ Q1 পুরোটা! K-Map with don't care ও Boolean algebra proof (y+xy'z+xz=x+y) বারবার আসে।"
      },
      {
        id: "dsd_adder_bcd",
        topic: "Half/Full Adder, CLA Adder & BCD Adder (+6 Correction)",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q2a-c, Q3a-b", "2024": "Q3a", "2023": "Q7b", "2022": "Q1c, Q2c", "2021": "Q3a-b", "2020": "Q5a, Q8c", "2019": "Q1b", "2018": "Q2a", "2017": "Q1c, Q3b" },
        total: "9/9",
        note: "৯/৯ বছর ১০০% গ্যারান্টেড! CLA vs Ripple Carry ও BCD Adder block diagram।"
      },
      {
        id: "dsd_mux_enc",
        topic: "MUX (4:1, 8:1), Decoder (74138) & Priority Encoder",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q4", "2024": "Q4b, Q6c", "2023": "Q6a-b", "2022": "Q3a-b", "2021": "Q4b-c", "2020": "Q5b-c", "2019": "Q2, Q5", "2018": "Q3", "2017": "Q2c, Q3" },
        total: "9/9",
        note: "৯/৯ বছর ১০০% গ্যারান্টেড! ২০২৫-এ 4:1 MUX + Priority Encoder vs Conventional।"
      },
      {
        id: "dsd_hdl",
        topic: "Verilog HDL (Features, 3 Modeling Styles & Code)",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q7d, Q8", "2024": "Q5, Q8b", "2023": "Q2", "2022": "Q8", "2021": "Q7, Q8", "2020": "Q3, Q4a", "2019": "Q8", "2018": "Q8", "2017": "Q8" },
        total: "9/9",
        note: "৯/৯ বছর ১০০% গ্যারান্টেড! ২০২৫-এ ১৩ মার্কস (Q7d + পুরো Q8)! Structural/Dataflow/Behavioral মাস্ট।"
      },
      {
        id: "dsd_counter",
        topic: "Sync vs Async Counters, MOD-N, Freq Divider & Design",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q6c, Q7a-c", "2024": "Q7b-c, Q8b", "2023": "Q6c, Q7a-b, Q8", "2022": "Q4b, Q6", "2021": "Q6b", "2020": "Q7, Q8a-b", "2019": "Q3b, Q4b", "2018": "Q5, Q6b", "2017": "Q5b-c, Q6" },
        total: "9/9",
        note: "৯/৯ বছর ১০০% গ্যারান্টেড! Freq divider (512kHz/2⁸), propagation delay ও JK counter design।"
      },
      {
        id: "dsd_shift",
        topic: "Shift Register (4-bit Bidirectional, Serial/Parallel, Johnson)",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q6a-b", "2024": "Q7a,c", "2023": "—", "2022": "Q4a, Q5", "2021": "Q6a", "2020": "Q6c", "2019": "Q4a, Q6a", "2018": "—", "2017": "Q5a" },
        total: "7/9",
        note: "২০২৫ Q6b ও ২০২৪ Q7a টানা ২ বছর হুবহু 4-bit bidirectional shift register + timing diagram!"
      },
      {
        id: "dsd_ff",
        topic: "Flip-Flops: Excitation Table, Conversion & Master-Slave",
        tier: "A",
        recentHot: true,
        hits: { "2025": "Q5", "2024": "Q8b(JK)", "2023": "Q1", "2022": "—", "2021": "Q5c", "2020": "Q6a-b", "2019": "Q1c-d", "2018": "Q6a", "2017": "—" },
        total: "7/9",
        note: "২০২৫ Q5 পুরোটা: D/T excitation table, Master-Slave SR timing, T from JK + characteristic eqs।"
      },
      {
        id: "dsd_code",
        topic: "Code Converters (Binary↔Gray, BCD↔Excess-3, Hamming)",
        tier: "A",
        recentHot: true,
        hits: { "2025": "Q3c", "2024": "Q1c, Q4a", "2023": "Q4, Q5a,c", "2022": "Q1a, Q3c", "2021": "Q1a, Q2b", "2020": "Q1c", "2019": "—", "2018": "Q1", "2017": "Q1b, Q4a" },
        total: "8/9",
        note: "২০২৫-এ Binary→Gray (XOR), ২০২৪-এ Hamming Code + weighted/unit-distance codes।"
      },
      {
        id: "dsd_mem_pla",
        topic: "Memory (SRAM/DRAM, ROM) & PLA / PAL / FPGA",
        tier: "A",
        recentHot: true,
        hits: { "2025": "—", "2024": "Q6a-b", "2023": "Q3", "2022": "Q7", "2021": "—", "2020": "—", "2019": "Q7", "2018": "Q7", "2017": "Q7b-c" },
        total: "6/9",
        note: "২০২৫-এ বাদ গেছে — ২০২৬-এ SRAM vs DRAM এবং PLA/PAL ফেরার প্রবল চান্স!"
      },
      {
        id: "dsd_comp_mult",
        topic: "Comparator (1-bit/4-bit) & 2-bit Binary Multiplier",
        tier: "B",
        recentHot: true,
        hits: { "2025": "Q2d", "2024": "Q3c", "2023": "—", "2022": "—", "2021": "Q3c", "2020": "Q3a", "2019": "—", "2018": "—", "2017": "Q2a, Q4b" },
        total: "5/9",
        note: "ছোট পার্ট (২–৩.৫ মার্কস)। 1-bit comparator সত্যক সারণি ও 2-bit multiplier ১০ মিনিটে হয়ে যায়।"
      }
    ],
    top10: [
      {
        id: "dsd_p1", rank: 1, tier: "S", marks: "8.75 / 10",
        question: "Explain HDL features, synthesis vs simulation, and the 3 Verilog modeling styles (Structural, Dataflow, Behavioral). Write Verilog HDL code for a Half Adder, 4-to-1 / 8-to-1 MUX, or JK-FF.",
        reason: "৯/৯ বছর ১০০%! ২০২৫-এ একাই ১৩ মার্কস (Q7d + Q8a-d), ২০২৪-এ ১২ মার্কস।",
        solutionKey: "Synthesis: HDL→gate-level netlist. Simulation: test behavior via testbench. Dataflow: `assign y = a & b;`. Behavioral: `always @(posedge clk) q <= d;`. Structural: gate/module instantiation."
      },
      {
        id: "dsd_p2", rank: 2, tier: "S", marks: "8.75 / 10",
        question: "Compare Ripple Carry Adder vs Carry Look-Ahead (CLA) Adder. Define BCD Adder with block diagram, explain why +6 (0110) correction is needed, and implement Full Adder from 2 Half Adders.",
        reason: "৯/৯ বছর ১০০%! ২০২৫ Q2a-c ও Q3a-b মিলিয়ে ১২ মার্কস।",
        solutionKey: "CLA: Gᵢ=AᵢBᵢ, Pᵢ=Aᵢ⊕Bᵢ → C₁=G₀+P₀C₀, C₂=G₁+P₁G₀+P₁P₀C₀ (constant delay). BCD correction C = K + Z₈Z₄ + Z₈Z₂; if C=1 add 0110 because 16−10=6 skipped invalid states (1010–1111)."
      },
      {
        id: "dsd_p3", rank: 3, tier: "S", marks: "8.75 / 10",
        question: "Explain a 4-to-1 MUX with truth table & logic diagram (or build 8:1 MUX using two 4:1 MUX). Differentiate Priority Encoder vs Conventional Encoder, and implement functions with 74138 Decoder.",
        reason: "৯/৯ বছর ১০০%! ২০২৫ Q4 পুরো ১০ মার্কস, ২০২৪ Q4b, ২০২৩ Q6a-b।",
        solutionKey: "4:1 MUX: Y = S₁'S₀'I₀ + S₁'S₀I₁ + S₁S₀'I₂ + S₁S₀I₃. Priority Encoder handles multiple active inputs simultaneously by outputting highest-priority input's binary code (uses valid bit V)."
      },
      {
        id: "dsd_p4", rank: 4, tier: "S", marks: "8.75 / 10",
        question: "Show circuit & timing diagram of a 4-bit Bidirectional Shift Register. Explain shift register modes & applications.",
        reason: "২০২৫ Q6b ও ২০২৪ Q7a টানা ২ বছর হুবহু এসেছে! মোট ৭/৯ বছর।",
        solutionKey: "Uses 4 D-FFs + 4 (2-to-1) MUXes controlled by Mode line M (M=1 Shift Right, M=0 Shift Left). Apps: Serial↔Parallel conversion, delay lines, ring/Johnson counters, UART."
      },
      {
        id: "dsd_p5", rank: 5, tier: "S", marks: "8.75 / 10",
        question: "Differentiate Synchronous vs Asynchronous Counters. Explain ripple/propagation delay, frequency divider (MOD-16 / 8th FF of 512kHz), and design a JK Synchronous Counter for a given sequence.",
        reason: "৯/৯ বছর ১০০%! ২০২৫ Q7 + ২০২৪ Q8b + ২০২৩ Q7-8।",
        solutionKey: "MOD-16 needs ⌈log₂16⌉ = 4 FFs. Freq divider: f_out = f_in / 2ⁿ (8th FF of 512kHz = 512/256 = 2kHz). Sync design: State table → Excitation table (JK) → K-Map → Circuit."
      },
      {
        id: "dsd_p6", rank: 6, tier: "S", marks: "8.75 / 10",
        question: "Draw XOR gate using only 4 NAND gates. Prove Boolean identities (e.g., y+xy'z+xz=x+y) & simplify a 4-variable K-Map with don't care conditions.",
        reason: "২০২৫ Q1 পুরো ১০ মার্কস, ২০২৪ Q2, ২০২১ Q2, ২০২০ Q2 — প্রায় প্রতি বছর।",
        solutionKey: "XOR 4-NAND: g1=NAND(A,B); g2=NAND(A,g1); g3=NAND(B,g1); Y=NAND(g2,g3). K-Map: group largest powers of 2 (8,4,2) using don't-cares only to enlarge groups of 1s."
      },
      {
        id: "dsd_p7", rank: 7, tier: "A", marks: "8.75 / 10",
        question: "What is the Excitation Table of a flip-flop & why is it needed? State characteristic equations (SR, JK, D, T), explain Master-Slave SR/JK FF with timing, and convert JK→T or D→T.",
        reason: "২০২৫ Q5 পুরো ১০ মার্কস + ২০২৩ Q1 + ২০২১ Q5c + ২০২০ Q6a-b।",
        solutionKey: "SR: Q+=S+R'Q | JK: Q+=JQ'+K'Q | D: Q+=D | T: Q+=T⊕Q. JK→T: tie J=K=T. D→T: D=T⊕Q. Master-Slave eliminates Race Around (edge/inverted-clock triggering)."
      },
      {
        id: "dsd_p8", rank: 8, tier: "A", marks: "8.75 / 10",
        question: "Distinguish between SRAM and DRAM (internal org of 64×4 / 8156 RAM). Define PLA & PAL differences in architecture and implement given Boolean functions using PAL/PLA.",
        reason: "২০২৫-এ বাদ গেছে — ২০২৪ Q6, ২০২৩ Q3, ২০২২ Q7-এ টানা এসেছে; ২০২৬-এ বড় কামব্যাক চান্স!",
        solutionKey: "SRAM: 6T flip-flop, fast, no refresh, cache. DRAM: 1T+1C, dense/cheap, needs refresh, main memory. Address lines for 256×8 = log₂256 = 8. PLA: prog AND + prog OR. PAL: prog AND + fixed OR."
      },
      {
        id: "dsd_p9", rank: 9, tier: "A", marks: "8.75 / 10",
        question: "Implement a 4-bit Binary-to-Gray Code converter using XOR gates, OR design BCD-to-Excess-3 converter, OR compute Hamming code for a given binary data word.",
        reason: "৮/৯ বছর এসেছে (২০২৫ Q3c, ২০২৪ Q4a, ২০২৩ Q4, ২০২২ Q3c)।",
        solutionKey: "Bin→Gray: G₃=B₃, G₂=B₃⊕B₂, G₁=B₂⊕B₁, G₀=B₁⊕B₀. Excess-3 = BCD + 3. Hamming parity bits placed at positions 2ⁱ (1,2,4,8...) covering bit indices where that power bit is 1."
      },
      {
        id: "dsd_p10", rank: 10, tier: "B", marks: "3–4",
        question: "State the truth table and logic circuit of a 1-bit Binary Magnitude Comparator, OR design a 2×2-bit combinational binary multiplier.",
        reason: "২০২৫ Q2d (1-bit comp) ও ২০২৪ Q3c (2-bit multiplier) — দ্রুত রিভিশনে ফিক্সড মার্কস।",
        solutionKey: "1-bit Comp: (A>B)=AB', (A<B)=A'B, (A=B)=(A⊕B)'. 2-bit Mult: z₀=x₀y₀, then two Half Adders combining x₁y₀, x₀y₁, x₁y₁."
      }
    ],
    roadmap: [
      { step: 1, title: "Verilog HDL (3 styles + code) & MUX/Encoder/Decoder", tier: "S", estHours: "৩ ঘণ্টা", whyFirst: "২০২৫-এ ২৩ মার্কস এসেছে এই দুই টপিক মিলিয়ে!", topicsCovered: "Synthesis vs Sim, Structural/Dataflow/Behavioral, 4:1 MUX, Priority Encoder" },
      { step: 2, title: "CLA Adder, BCD Adder (+6) & Full Adder", tier: "S", estHours: "২.৫ ঘণ্টা", whyFirst: "৯/৯ বছর ১০০% গ্যারান্টেড, ২০২৫-এ ১২ মার্কস।", topicsCovered: "CLA G/P eqs, BCD block diagram & correction logic" },
      { step: 3, title: "K-Map, Boolean Proof & XOR-4-NAND", tier: "S", estHours: "২ ঘণ্টা", whyFirst: "২০২৫ Q1 পুরোটা; সহজ গাণিতিক নম্বর।", topicsCovered: "4-NAND XOR, absorption/consensus proofs, K-Map w/ d" },
      { step: 4, title: "Counters, Frequency Divider & Bidirectional Shift Reg", tier: "S", estHours: "৩ ঘণ্টা", whyFirst: "৯/৯ বছর Counters + টানা ২ বছর Bidirectional Shift Reg।", topicsCovered: "MOD-N, 2ⁿ freq division, 4-bit shift reg timing, JK sync design" },
      { step: 5, title: "Flip-Flops, Excitation Table & SRAM/DRAM + PLA/PAL", tier: "A", estHours: "২.৫ ঘণ্টা", whyFirst: "২০২৫ Q5 FF + ২০২৬-এ PLA/SRAM কামব্যাক চান্স।", topicsCovered: "Master-Slave timing, JK→T conversion, PLA vs PAL fuse map" },
      { step: 6, title: "Code Converters (Gray/Excess-3/Hamming) & Comparator", tier: "B", estHours: "১.৫ ঘণ্টা", whyFirst: "দ্রুত কভার করা যায় এবং শর্ট কোয়েশ্চেনে আসে।", topicsCovered: "Bin→Gray XOR, Hamming check bits, 1-bit comparator" }
    ],
    pastPapers: [
      {
        year: "2025",
        meta: "60 / 52.5 Marks • 3 Hours • Affiliated Colleges (হুবহু একই প্রশ্ন)",
        questions: [
          "1. (a) Implement XOR gate using 4 NAND gates. (b) Prove: (i) y + xy'z + xz = x + y (ii) (x+y)'z + xy' = y'(x+z). (c) Simplify F(A,B,C,D) = Σ(1,3,7,8,11,15), d(0,2,5,9).",
          "2. (a) Implement full adder using two half-adders. (b) Ripple carry vs carry look-ahead adder. (c) BCD adder using 4-bit binary adder. (d) Truth table & circuit of 1-bit binary comparator.",
          "3. (a) Define BCD adder & explain operation with block diagram. (b) Why BCD addition requires correction after binary addition. (c) 4-bit binary-to-Gray code converter using XOR gates.",
          "4. (a) What is MSI logic circuit? Two examples. (b) 4-to-1 MUX truth table & logic diagram. (c) Priority encoder vs conventional encoder.",
          "5. (a) Excitation table of FF (D and T). (b) Master-slave SR flip-flop with timing diagram. (c) Design T-FF from JK-FF; characteristic eqs of SR, JK, D, T.",
          "6. (a) Shift register & applications. (b) Circuit & timing diagram of 4-bit bidirectional shift register. (c) Ripple effect in asynchronous circuit.",
          "7. (a) FFs required for MOD-16 counter. (b) Counter as frequency divider. (c) Why ripple counters have propagation delay. (d) Verilog HDL program for half adder.",
          "8. (a) HDL features & advantages. (b) Synthesis vs simulation. (c) Basic structure of Verilog HDL program with example. (d) Structural, dataflow & behavioral modeling in Verilog."
        ]
      },
      {
        year: "2024",
        meta: "52.5 Marks • 3 Hours • Affiliated Colleges",
        questions: [
          "1. (a) Why binary instead of decimal? (b) 136_b = 76_10, find b. (c) Weighted, non-weighted & unit-distance codes. (d) Represent 743 & -743 as 12-bit Sign-Magnitude & 2's Complement.",
          "2. (a) Why NAND & NOR are universal gates. (b) Simplify A(B+C')+A'(B+C)+BC & truth values. (c) K-Map: F(A,B,C,D)=Σ(2,5,7,9,12,14), d(0,1,4,6,10,13,15).",
          "3. (a) Ripple carry vs CLA adder. (b) 3-input majority HIGH logic circuit. (c) 2×2-bit binary multiplier circuit.",
          "4. (a) Compute Hamming code for (101100011001)_2. (b) Implement Y1=A'B'+AC+A'C', Y2=A'C+AC', Y3=B'C+BC' using 74XX138 3-to-8 decoder.",
          "5. (a) HDL & Verilog data types. (b) Invoke Verilog module from VHDL; half adder → full adder. (c) Verilog up-down control module for table.",
          "6. (a) DRAM vs SRAM. (b) ROM & 8156 2048-bit (256×8) SRAM address lines + diagram. (c) Full subtractor with decoder & 2 OR gates.",
          "7. (a) Bidirectional 4-bit shift register & timing diagram. (b) Sync vs async counter advantages + timing. (c) 4-bit twisted ring counter.",
          "8. (a) Purpose of buffer in digital circuits. (b) Verilog HDL code for given JK-FF module + sync counter: 0000→0001→0011→0111→1111→1110→1100→1000→0000."
        ]
      },
      {
        year: "2023",
        meta: "60 Marks • 3 Hours • Session 2021–22 & 2020–21",
        questions: [
          "1. (a) D-FF using NAND gates. (b) Latches vs FFs. (c) T-FF from D-FF.",
          "2. HDL data types; dataflow & behavioral descriptions; Java HDL vs Verilog.",
          "3. (a) PAL/PLA implement Y1=Σm(1,2,4,7), Y2=Σm(3,6) using PAL. (b) SRAM vs DRAM & 64×4 RAM internal org.",
          "4. (a) BCD to Excess-3 converter. (b) Convert 100100110101(BCD) to binary using weighted table.",
          "5. (a) BCD convert (123)_10 & (11011101001)_2. (b) Binary vs decimal. (c) Gray code advantages.",
          "6. (a) 4-input MUX & 8-input MUX from two 4-input. (b) DeMUX vs decoder. (c) Ripple counter & application.",
          "7. (a) Binary counter as freq divider. (b) 8th FF output freq for 512kHz. (c) Full adder circuit.",
          "8. (a) Async vs sync counter. (b) Design sync counter: 000, 010, 100, 110, 000..."
        ]
      },
      {
        year: "2022",
        meta: "60 Marks (2020–21) & 52.5 Marks (2019–20)",
        questions: [
          "1. (a) BCD conv (125)_10 & (101101011)_2. (b) Subtract using 1's comp. (c) Carry-look-ahead adder.",
          "2. (a) Why minimization? (b) K-Map NAND-only Σ(0,1,2,4,5,6,9,14) d(8,12,13). (c) Full adder with decoder & 2 OR gates.",
          "3. (a) 1-of-32 decoder using four 1-of-8. (b) Decimal-to-BCD priority encoder. (c) 3-bit bin→Gray converter.",
          "4. (a) 4-bit register w/ load control using RS-FF. (b) BCD ripple counter using JK-FF.",
          "5. (a) Serial vs parallel transfer. (b) Johnson counter operation.",
          "6. (a) Sync counter with JK-FF: 0,2,4,6,0. (b) MOD-8 sync up/down counter. (c) Presettable counters.",
          "7. (a) PLA & FPGA principles. (b) PLA vs PAL. (c) Basic FPGA architecture.",
          "8. (a) Why Verilog HDL? (b) 8-to-1 MUX Verilog. (c) Verilog code for Y=Σm(1,3,5,7,9,11,13,15)."
        ]
      }
    ]
  },

  CSE2131: {
    years: ["2024", "2023", "2022", "2020", "2019", "2018", "2017"],
    summary: {
      headline: "দ্রষ্টব্য: মার্জড PDF-এ ২০২৫-এর CSE2131 প্রশ্নপত্র ছিল না (২০১৭–২০২৪: ৭টি ইউনিক বছর বিশ্লেষিত)।",
      shiftAlert: "২০২০–২০২৪ টানা প্যাটার্নে Poset/Hasse ({2,4,5,10,12,20,25}, |), Warshall Transitive Closure, Quantifiers/Inference, Handshaking + Bipartite, Euler/Hamilton ও DFS Spanning Tree প্রায় প্রতি বছর হুবহু এসেছে!",
      skipNote: "কারিকুলাম ২০২৪–২৫ ও গত ৭ বছরের প্রশ্নে Counting (Pigeonhole) ও Recurrence Relations নেই — সময় নষ্ট করবেন না।"
    },
    matrix: [
      {
        id: "dm_poset",
        topic: "POSET, Hasse Diagram ({2,4,5,10,12,20,25},|) & Lattice",
        tier: "S",
        recentHot: true,
        hits: { "2024": "Q5a-b", "2023": "Q5a-b", "2022": "Q5c", "2020": "Q6a-b", "2019": "Q6", "2018": "Q6a", "2017": "Q5b-c" },
        total: "7/7",
        note: "৭/৭ বছর ১০০%! ২০২২, ২০২৩ ও ২০২৪ — টানা ৩ বছর হুবহু একই সেট {2,4,5,10,12,20,25} এসেছে!"
      },
      {
        id: "dm_warshall",
        topic: "Warshall's Algorithm (Transitive Closure) & Relation Matrix",
        tier: "S",
        recentHot: true,
        hits: { "2024": "Q5c", "2023": "Q5c", "2022": "Q4b, Q5b", "2020": "Q6c", "2019": "Q5c", "2018": "Q5b-c, Q6b", "2017": "Q5a" },
        total: "7/7",
        note: "৭/৭ বছর ১০০%! ২০২০–২০২৪ টানা ৪ বছর হুবহু Warshall transitive closure (4–5 মার্কস)।"
      },
      {
        id: "dm_prop_quant",
        topic: "Propositional Logic, Tautology, Predicates & Quantifiers",
        tier: "S",
        recentHot: true,
        hits: { "2024": "Q1, Q2c, Q3c", "2023": "Q1, Q2a-b", "2022": "Q1, Q2a-c", "2020": "Q1, Q2, Q3c", "2019": "Q1, Q2c", "2018": "Q1, Q3c-d", "2017": "Q1, Q2" },
        total: "7/7",
        note: "৭/৭ বছর ১০০%! Sentence→Logical expression translation ও Tautology/Contradiction।"
      },
      {
        id: "dm_euler_ham",
        topic: "Euler Path/Circuit (Conditions) & Hamilton Circuit",
        tier: "S",
        recentHot: true,
        hits: { "2024": "Q7a", "2023": "Q6b, Q7c, Q8b", "2022": "Q7c", "2020": "Q8a", "2019": "Q7c-d", "2018": "Q7c", "2017": "Q7b" },
        total: "7/7",
        note: "৭/৭ বছর ১০০%! Euler path-এর nec & suff condition ও Euler বনাম Hamilton পার্থক্য।"
      },
      {
        id: "dm_graph_bip",
        topic: "Handshaking Theorem, Bipartite Check & Adj/Incidence Matrix",
        tier: "S",
        recentHot: true,
        hits: { "2024": "Q6", "2023": "Q7a-b,c", "2022": "Q6, Q7a-b", "2020": "Q7", "2019": "Q7a", "2018": "Q7a-b", "2017": "Q6b-c" },
        total: "7/7",
        note: "৭/৭ বছর ১০০%! Handshaking proof (∑deg(v)=2e) ও চিত্র দেখে Bipartite কিনা ব্যাখ্যা।"
      },
      {
        id: "dm_tree_span",
        topic: "Spanning Tree (DFS / Prim / Kruskal) & Expression Tree",
        tier: "S",
        recentHot: true,
        hits: { "2024": "Q8", "2023": "Q8a,c", "2022": "Q8", "2020": "Q8b-c", "2019": "Q8", "2018": "Q8", "2017": "Q8" },
        total: "7/7",
        note: "৭/৭ বছর ১০০%! ২০২৪, ২০২৩ ও ২০২০-এ DFS spanning tree; ২০২৪ ও ২০১৯-এ ((x+y)↑2) prefix tree!"
      },
      {
        id: "dm_inference",
        topic: "Rules of Inference, Fallacies & Proof Methods (Odd n²)",
        tier: "A",
        recentHot: true,
        hits: { "2024": "Q2a-b, Q3a-b", "2023": "—", "2022": "Q3a", "2020": "Q3a-b", "2019": "Q2b, Q3a", "2018": "Q2, Q3b", "2017": "Q3" },
        total: "6/7",
        note: "২০২৪-এ বড় comeback (Q2+Q3)! Socrates argument, Fallacies ও 'If n odd → n² odd'।"
      },
      {
        id: "dm_rel_props",
        topic: "Binary Relations (Properties, Sym/Antisym/Asym, Count)",
        tier: "A",
        recentHot: true,
        hits: { "2024": "Q4b-c", "2023": "Q4", "2022": "Q4a,c, Q5a", "2020": "Q5", "2019": "Q4c, Q5a-b", "2018": "Q5a, Q6c", "2017": "Q4" },
        total: "7/7",
        note: "৭/৭ বছর! হুবহু একই ৪টি relation sets `{(1,1),(1,2),(2,1)...}` ও `a>b` বারবার আসে।"
      },
      {
        id: "dm_fn_set",
        topic: "Functions (f∘g, Injective/Surjective) & Bit Strings / Sets",
        tier: "A",
        recentHot: true,
        hits: { "2024": "Q4a", "2023": "Q3", "2022": "Q3b-c", "2020": "Q4", "2019": "Q3b-c, Q4a-b", "2018": "Q4", "2017": "—" },
        total: "6/7",
        note: "২০২৪ Q4a, ২০২৩ Q3, ২০২২ Q3b — composite function `f∘g` ও bit-string set ops।"
      },
      {
        id: "dm_dnf_dijk",
        topic: "DNF/CNF Normal Forms, Dijkstra & Planar / Isomorphism",
        tier: "B",
        recentHot: true,
        hits: { "2024": "Q7b (Dijk)", "2023": "Q2c (DNF), Q6a,c", "2022": "Q2d (CNF)", "2020": "—", "2019": "Q2a, Q7b", "2018": "Q3a, Q7a", "2017": "Q6d, Q7a,c" },
        total: "6/7",
        note: "২০২৪-এ নতুন Dijkstra (5 মার্কস)! DNF/CNF ও Planar K₄/K₅ একবার দেখে রাখা ভালো।"
      }
    ],
    top10: [
      {
        id: "dm_p1", rank: 1, tier: "S", marks: "8.75 / 10",
        question: "Define Poset. Draw the Hasse diagram for ({2, 4, 5, 6, 10, 12, 20, 25}, |) and find its maximal & minimal elements. Also use Warshall's Algorithm to find the transitive closure of a given relation on {1,2,3,4}.",
        reason: "৭/৭ বছর ১০০%! ২০২৪ Q5, ২০২৩ Q5 ও ২০২২ Q5-এ হুবহু একই Poset set ও Warshall's Algorithm!",
        solutionKey: "Minimal: {2, 5} | Maximal: {12, 20, 25}. Warshall: W₀ = M_R; for k=1..4 update W_k[i][j] = W_{k-1}[i][j] OR (W_{k-1}[i][k] AND W_{k-1}[k][j])."
      },
      {
        id: "dm_p2", rank: 2, tier: "S", marks: "8.75 / 10",
        question: "Define tautology, contradiction & contingency. Translate English sentences into logical expressions using predicates, quantifiers (∀, ∃) & connectives (including 'Everyone has exactly one best friend').",
        reason: "৭/৭ বছর ১০০%! প্রতি বছর Q1-এ পুরো ৮.৭৫–১০ মার্কস আসে।",
        solutionKey: "Exactly one best friend: ∀x ∃y (B(x,y) ∧ ∀z (B(x,z) → z=y)). Equivalence: ¬(p ∨ (¬p ∧ q)) ≡ ¬p ∧ ¬(¬p ∧ q) ≡ ¬p ∧ (p ∨ ¬q) ≡ ¬p ∧ ¬q."
      },
      {
        id: "dm_p3", rank: 3, tier: "S", marks: "8.75 / 10",
        question: "Define binary relation & its properties. Determine whether given relations on {1,2,3,4} are symmetric, antisymmetric & asymmetric. Represent {(a,b) | a>b} in arrow diagram, 0-1 matrix & graph.",
        reason: "৭/৭ বছর! ২০২৪ Q4b-c, ২০২৩ Q4, ২০২২ Q4c-Q5a। রিফ্লেক্সিভ কাউন্ট = 2^(n²-n)।",
        solutionKey: "Symmetric: (a,b)⇒(b,a). Antisymmetric: (a,b)∧(b,a)⇒a=b. Asymmetric: (a,b)⇒¬(b,a) (no self-loops). {(1,1)} is symmetric AND antisymmetric, NOT asymmetric."
      },
      {
        id: "dm_p4", rank: 4, tier: "S", marks: "8.75 / 10",
        question: "State & prove the Handshaking Theorem (∑deg(v) = 2e). Define complete & bipartite graphs; check if a given graph is bipartite and represent graphs using adjacency / incidence matrix.",
        reason: "৭/৭ বছর ১০০%! ২০২৪ Q6, ২০২৩ Q7b-c, ২০২২ Q6b-c, Q7a-b।",
        solutionKey: "Proof: Each edge contributes 1 to the degree of each of its 2 endpoints → sum = 2e. Bipartite test: try 2-coloring (no odd-length cycle like triangle K₃ allowed!)."
      },
      {
        id: "dm_p5", rank: 5, tier: "S", marks: "8.75 / 10",
        question: "Explain Euler path/circuit & Hamilton circuit with examples. State the necessary & sufficient condition for a connected multigraph to have an Euler path / circuit.",
        reason: "৭/৭ বছর ১০০%! ২০২৪ Q7a, ২০২৩ Q6b/Q8b, ২০২২ Q7c, ২০২০ Q8a।",
        solutionKey: "Euler circuit: ALL vertices have EVEN degree. Euler path (non-circuit): EXACTLY 2 vertices have ODD degree. Euler visits every EDGE once; Hamilton visits every VERTEX once."
      },
      {
        id: "dm_p6", rank: 6, tier: "S", marks: "8.75 / 10",
        question: "Define spanning tree & m-ary / balanced tree. Use DFS to find a spanning tree from a given root showing steps & diagram. (Also prove tree with n vertices has n−1 edges.)",
        reason: "৭/৭ বছর ১০০%! ২০২৪ Q8c, ২০২৩ Q8a/c, ২০২০ Q8c।",
        solutionKey: "DFS spanning tree: push root, go as deep as possible visiting unvisited neighbors in alphabetical order, backtrack when stuck, draw tree edges only. Edges = n−1 (induction on n)."
      },
      {
        id: "dm_p7", rank: 7, tier: "A", marks: "8.75 / 10",
        question: "Explain Rules of Inference (Modus Ponens, Modus Tollens, Hypothetical Syllogism, Universal Instantiation) & fallacies. Prove hypotheses lead to conclusion & prove 'If n is odd, then n² is odd'.",
        reason: "২০২৪ Q2 & Q3 (১৭ মার্কস!), ২০২২ Q3a, ২০২০ Q3, ২০১৯ Q2b/Q3a।",
        solutionKey: "Socrates: Universal Instantiation + Modus Ponens. Fallacy examples: Affirming the consequent, Denying the antecedent. Odd proof: n=2k+1 ⇒ n²=4k²+4k+1 = 2(2k²+2k)+1 (odd)."
      },
      {
        id: "dm_p8", rank: 8, tier: "A", marks: "4–5",
        question: "Find shortest path from a to z in a weighted graph using Dijkstra's Algorithm (2024 Q7b), OR construct ordered rooted tree for ((x+y)↑2)−((x+3)/4) and find preorder / prefix value.",
        reason: "২০২৪-এ দুটোই নতুন/ফিরতি এসেছে (Dijkstra 5m + Expression Tree 4m)! ২০১৯ Q8a-তেও ছিল।",
        solutionKey: "Dijkstra: maintain dist[], pick min unvisited u, relax neighbors dist[v]=min(dist[v], dist[u]+w(u,v)). Prefix: root→left→right = − ↑ + x y 2 / + x 3 4."
      },
      {
        id: "dm_p9", rank: 9, tier: "A", marks: "3–4",
        question: "Define composite function and find f∘g and g∘f (e.g., f(x)=x²+1, g(x)=x+2). Also test injectivity/surjectivity or compute A−B and A⊕B using bit strings.",
        reason: "৬/৭ বছর এসেছে (২০২৪ Q4a, ২০২৩ Q3b-c, ২০২২ Q3b, ২০২০ Q4)।",
        solutionKey: "(f∘g)(x) = f(g(x)) = (x+2)²+1 = x²+4x+5. (g∘f)(x) = g(f(x)) = (x²+1)+2 = x²+3. Bit strings: A−B = A AND (NOT B), A⊕B = A XOR B."
      },
      {
        id: "dm_p10", rank: 10, tier: "B", marks: "3–4",
        question: "Obtain DNF / CNF of a compound proposition (e.g., p ∧ (p → q) or p ↔ (¬p ∧ ¬q)), OR explain Planar Graph (check K₄) and Graph Isomorphism / Homeomorphism.",
        reason: "২০২৩ Q2c (DNF) ও Q6a,c; ২০২২ Q2d (CNF)। ১ ঘণ্টায় কভার করার মতো শর্ট প্রশ্ন।",
        solutionKey: "Convert → to ¬A∨B, apply De Morgan's inward, then distribute ∧ over ∨ for DNF (or ∨ over ∧ for CNF). K₄ is planar because v=4, e=6 ≤ 3v−6 (=6) and can be drawn without edge crossings."
      }
    ],
    roadmap: [
      { step: 1, title: "Poset, Hasse Diagram & Warshall's Transitive Closure", tier: "S", estHours: "২ ঘণ্টা", whyFirst: "২০২২–২৪ টানা ৩ বছর হুবহু একই Poset & Warshall!", topicsCovered: "D_divisibility Hasse, max/min, W0..W4 boolean matrix" },
      { step: 2, title: "Logic Translation, Tautology, Rules of Inference & Odd Proof", tier: "S", estHours: "২.৫ ঘণ্টা", whyFirst: "Section A-এর ২টি পুরো প্রশ্ন এখান থেকে নিশ্চিত।", topicsCovered: "∀/∃ translation, Modus Ponens/Tollens, fallacies, odd n²" },
      { step: 3, title: "Handshaking, Bipartite, Euler vs Hamilton & Matrices", tier: "S", estHours: "২.৫ ঘণ্টা", whyFirst: "৭/৭ বছর ১০০% কমন Section B-র কোর।", topicsCovered: "∑deg=2e, odd cycle test, adj/incidence matrix, Euler conds" },
      { step: 4, title: "DFS Spanning Tree, Expression Tree & Dijkstra", tier: "S", estHours: "২ ঘণ্টা", whyFirst: "প্রতি বছর Q8 + ২০২৪-এ নতুন Dijkstra ৫ মার্কস!", topicsCovered: "DFS tree steps, n−1 edges proof, prefix/postfix, Dijkstra table" },
      { step: 5, title: "Binary Relations, Functions (f∘g) & Bit Strings", tier: "A", estHours: "২ ঘণ্টা", whyFirst: "Section A-র ৩য় প্রশ্ন নিরাপদ করে।", topicsCovered: "Sym/antisym/asym, M_R transpose/R², f∘g, bitstring XOR" },
      { step: 6, title: "DNF/CNF Normal Forms & Planar/Isomorphism", tier: "B", estHours: "১ ঘণ্টা", whyFirst: "ক্লাসিক শর্ট প্রশ্ন ব্যাকআপ।", topicsCovered: "Eliminate →, De Morgan, K4 planar, degree sequence" }
    ],
    pastPapers: [
      {
        year: "2024",
        meta: "52.5 Marks • 3 Hours • Session 2022–23 (মার্জড PDF-এর সর্বশেষ)",
        questions: [
          "1. (a) Contradiction, tautology & contingency. (b) Show ¬(p∨(¬p∧q)) ≡ ¬p∧¬q. (c) Translate 4 statements using predicates & quantifiers (Hindi, friendly, Rajshahi, logic prog).",
          "2. (a) Fallacies in reasoning w/ examples. (b) Rules of inference: 'Rahim works hard...' → 'Rahim will not get the job'. (c) 'Everyone has exactly one best friend'.",
          "3. (a) Prove 'If n is an odd integer, then n² is odd'. (b) Rules of inference in Socrates argument. (c) Expand P(x,y) quantifiers on domain {1,2,3}×{1,2,3}.",
          "4. (a) Composite fn f∘g, g∘f for f(x)=x²+1, g(x)=x+2. (b) Check sym/antisym/asym for 4 relations on {1,2,3,4}. (c) Binary relation & properties.",
          "5. (a) Define poset. (b) Hasse diagram for ({2,4,5,6,10,12,20,25},|) & maximal/minimal. (c) Warshall's transitive closure for R={(1,2),(2,1),(1,4),(3,2),(2,4),(3,4)}.",
          "6. (a) Graph & Handshaking theorem. (b) Complete & bipartite; is Fig-1 bipartite? (c) Graph representations & adj matrix of Fig-2.",
          "7. (a) Euler path + nec & suff condition. (b) Dijkstra shortest path between a and z in Fig-3.",
          "8. (a) Full 3-ary tree. (b) Ordered rooted tree for ((x+y)↑2)-((x+3)/4), preorder & prefix eval. (c) Spanning tree via DFS from root A in Fig-4."
        ]
      },
      {
        year: "2023",
        meta: "60 Marks • 3 Hours • Session 2021–22 & 2020–21",
        questions: [
          "1. (a) Proposition & truth table. (b) Universal & existential quantifiers. (c) Mexico / Canada statements.",
          "2. (a) Tautology, contradiction, contingency. (b) Prove p→(p∨q). (c) DNF of p∧(p→q).",
          "3. (a) Complement & power set. (b) f,g injective/surjective check. (c) Bit strings for A={2,4,7}, B={1,3,6,9}; A−B & A⊕B.",
          "4. (a) Binary relation properties. (b) R={(a,b)|a>b} on {1,2,3,4}. (c) Number of reflexive relations on n elements.",
          "5. (a) Poset. (b) Hasse ({2,4,5,10,12,20,25},|). (c) Warshall's for {(1,2),(1,3),(1,4),(2,3),(2,4),(3,4)}.",
          "6. (a) Isomorphic & homeomorphic graphs. (b) Hamilton vs Euler circuit. (c) Planar graph; is K₄ planar?",
          "7. (a) Pseudograph vs multigraph. (b) Adjacency matrix. (c) Prove Handshaking theorem + draw Eulerian & Hamiltonian graph.",
          "8. (a) Graph vs tree + prove n−1 edges. (b) Balanced m-ary tree + Euler path condition. (c) DFS spanning tree from root a."
        ]
      },
      {
        year: "2022",
        meta: "60 Marks (2020–21) & 52.5 Marks (2019–20)",
        questions: [
          "1. Proposition & truth table; quantifiers; 'Henry eats halibut / Catherine eats kippers'.",
          "2. Tautology/contradiction; (p∧q)→(p∨q) without truth table; equiv truth table; CNF of p↔(¬p∧¬q).",
          "3. Prove n odd ⇒ n² odd; f∘g & g∘f (f=2x+3, g=3x+2); 1-to-1 & onto + Venn diagram.",
          "4. Binary relation properties; M_R find R⁻¹, R̄, R²; sym/antisym/asym 4 relations.",
          "5. {(a,b)|a>b} rep; Warshall's {(2,1),(2,3),(3,1),(3,4),(4,1),(4,3)}; Hasse ({2,4,5,10,12,20,25},|).",
          "6. Pseudograph vs multigraph; Handshaking proof; draw graph from 4×4 adj matrix.",
          "7. Bipartite check (fig); incidence matrix (fig); Eulerian & Hamiltonian graphs.",
          "8. Tree vs graph; BST 12,5,20,9,22,11; spanning tree & Prim's algorithm."
        ]
      }
    ]
  }
};
