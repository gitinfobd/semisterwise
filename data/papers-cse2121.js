"use strict";

// RU CSE 2-1 Exam Radar (v6.0) — CSE2121 Data Structure
// Complete Set-Wise Solved Past Papers: 2025, 2024, 2023, 2022 (32 Questions)
// Every question includes: star rating, repeat badge, exam-ready parts, & Bangla guide (কী·কেন·কীভাবে, ট্রিক, চেকলিস্ট).

const PAPERS_CSE2121 = [
  // ============================ 2025 (8 Qs) ============================
  {
    year: "2025",
    meta: "60 / 52.5 Marks • 3 Hours • Affiliated Colleges (সর্বশেষ প্যাটার্ন)",
    questions: [
      {
        id: "cse2121_2025_q1",
        qNo: "Q1",
        stars: 5,
        repeatBadge: "২০২৫ নতুন প্যাটার্ন · কনসেপ্ট বেসিক (৪/৮ বছর)",
        question: "(a) What is a data structure? Why is it important in computer programming? (b) Static vs dynamic DS. (c) DS vs Abstract Data Type (ADT).",
        parts: [
          {
            label: "(a)",
            title: "Definition and Importance of Data Structure",
            body: "A Data Structure (DS) is a way of storing, organizing, and managing data in computer memory so that searching, inserting, deleting, and updating can be done efficiently.\nImportance: (1) Saves time (lower time complexity, e.g., O(log n) instead of O(n)). (2) Reduces memory waste. (3) Makes large problems simple and reusable. (4) Helps implement algorithms effectively."
          },
          {
            label: "(b)",
            title: "Static vs Dynamic Data Structure",
            body: "Based on whether memory size is fixed at compile-time or changes at runtime:",
            table: {
              headers: ["Feature", "Static DS", "Dynamic DS"],
              rows: [
                ["Size", "Fixed at compile-time (cannot resize)", "Grows or shrinks at runtime (malloc/free)"],
                ["Memory layout", "Contiguous (adjacent blocks)", "Non-contiguous (linked by pointers)"],
                ["Access speed", "Fast (O(1) random access)", "Slower (O(n) traversal)"],
                ["Example", "Array", "Linked List, Tree, Graph"]
              ]
            }
          },
          {
            label: "(c)",
            title: "DS vs Abstract Data Type (ADT)",
            body: "An ADT defines WHAT operations are performed; a DS defines HOW data is stored and implemented in memory.",
            table: {
              headers: ["Criterion", "ADT", "Data Structure"],
              rows: [
                ["Focus", "Logical behavior (push, pop, enqueue)", "Actual memory storage and code"],
                ["Language dependence", "Language-independent", "Language- and memory-dependent"],
                ["Example", "Stack ADT, List ADT, Queue ADT", "Array Stack, Singly Linked List"]
              ]
            }
          }
        ],
        guide: {
          kiKenoKivabe: "কী: DS হলো ডেটা সাজানোর বক্স, আর ADT হলো সেই বক্সের ইউজার ম্যানুয়াল। কেন: ডেটা ঠিকমতো না সাজালে ১ লক্ষ রেকর্ড খুঁজতে প্রোগ্রাম স্লো হয়ে যাবে। কীভাবে: পরীক্ষায় (b) ও (c) দুটিতেই টেবিল করে ৪টি করে পয়েন্ট ও উদাহরণ দিন।",
          memorizeTrick: "‘WHAT = ADT, HOW = DS’ এবং ‘Static = Fixed Array, Dynamic = Flexible Linked List’ — এই দুই লাইনে পুরো প্রশ্ন মাথায় থাকবে।",
          fullMarksTip: "তিনটি পার্টে ২টি টেবিল + অন্তত ৪টি গুরুত্বের পয়েন্ট + ১টি করে বাস্তব উদাহরণ (Stack ADT vs Array/LL implementation) লিখুন।"
        }
      },
      {
        id: "cse2121_2025_q2",
        qNo: "Q2",
        stars: 5,
        repeatBadge: "রিপিট: ৮/৮ বছর (২০২৫, ২৪, ২৩, ২২...)",
        question: "(a) Advantages of adjacency list over adjacency matrix & when matrix is preferable. (b) Graph with 10,000 vertices and 15,000 edges — which representation & memory analysis? (c) Weighted undirected graph (A,B,4), (A,C,7), (B,C,2), (B,D,6), (C,D,3) — construct weighted adjacency matrix.",
        parts: [
          {
            label: "(a)",
            title: "Adjacency List vs Adjacency Matrix",
            body: "Advantages of Adjacency List: (1) Saves huge memory on sparse graphs with O(V + E) space. (2) Finds all neighbors of vertex u in O(deg(u)) time. (3) Easy to add a new vertex.\nWhen Matrix is preferable: (1) Dense graphs (E ≈ V²). (2) Frequent edge(u, v) lookup in O(1) time. (3) Warshall / Floyd-Warshall or matrix-power algorithms."
          },
          {
            label: "(b)",
            title: "Memory Analysis for 10,000 Vertices and 15,000 Edges",
            body: "Assume 1 integer = 4 bytes and 1 pointer = 4 bytes (32-bit; on 64-bit, pointer = 8 bytes).",
            code: `Adjacency Matrix:
  Total cells = V^2 = 10,000 x 10,000 = 100,000,000 cells
  Memory      = 10^8 x 4 bytes = 400,000,000 bytes ≈ 381.5 MB (~400 MB)
  (About 99.97% of cells are 0 — massive waste!)

Adjacency List (Undirected):
  Head pointers = V x 4 B = 10,000 x 4 = 40 KB
  Edge nodes (2E = 30,000, each {vertex + next} = 8 B) = 240 KB
  Total memory = 280 KB ≈ 0.28 MB (64-bit ≈ 560 KB)

Conclusion: Adjacency List uses ~700 to 1,400x less memory — choose List.`
          },
          {
            label: "(c)",
            title: "Weighted Undirected Adjacency Matrix",
            body: "Since the graph is undirected, M[i][j] = M[j][i] (symmetric matrix):",
            table: {
              headers: ["Vertex", "A", "B", "C", "D"],
              rows: [
                ["A", "0", "4", "7", "0 / ∞"],
                ["B", "4", "0", "2", "6"],
                ["C", "7", "2", "0", "3"],
                ["D", "0 / ∞", "6", "3", "0"]
              ]
            }
          }
        ],
        guide: {
          kiKenoKivabe: "কী: গ্রাফকে মেমোরিতে রাখার ২টি উপায় (ছক বনাম লিস্ট)। কেন: ১০ হাজার শহর কিন্তু মাত্র ১৫ হাজার রাস্তা থাকলে ম্যাট্রিক্সে ১০ কোটি ঘর বানানো অর্থহীন। কীভাবে: আগে V²×4B বনাম V×4 + 2E×8B দেখিয়ে MB/KB কনভার্ট করে সিদ্ধান্ত লিখুন।",
          memorizeTrick: "‘কম এজ = Sparse = List বাঁচে; ঘন এজ = Dense = Matrix সাঁচে’। Matrix-এ (A,D) নেই তাই ডায়াগনালের মতোই 0 (বা শর্টেস্ট পাথে ∞)।",
          fullMarksTip: "বাইট থেকে KB/MB ভাগফল স্পষ্ট লিখবেন এবং Undirected গ্রাফে ম্যাট্রিক্স সিমেট্রিক (A→B এবং B→A উভয়ই 4) আছে কিনা দুবার চেক করবেন।"
        }
      },
      {
        id: "cse2121_2025_q3",
        qNo: "Q3",
        stars: 5,
        repeatBadge: "রিপিট: ৮/৮ বছর · ২০২৫-এ একাই ২০ মার্কস!",
        question: "(a) Differences among Singly, Doubly, Circular Singly, Circular Doubly linked lists. (b) Advantages & disadvantages of LL vs arrays. (c) Algorithm to reverse a singly linked list (10→20→30→40→NULL → 40→30→20→10→NULL).",
        parts: [
          {
            label: "(a)",
            title: "Comparison of 4 Types of Linked Lists",
            body: "Each node stores data and pointer(s) to the next and/or previous node.",
            table: {
              headers: ["Feature", "Singly LL", "Doubly LL", "Circular Singly", "Circular Doubly"],
              rows: [
                ["Pointers", "1 (next)", "2 (prev, next)", "1 (next)", "2 (prev, next)"],
                ["Last node's next", "NULL", "NULL", "head", "head"],
                ["head's prev", "None", "NULL", "None", "tail"],
                ["Traversal", "Forward only", "Forward & backward", "Circular (forward)", "Circular (both ways)"],
                ["Example", "Stack / Queue", "Browser Back/Fwd", "Round-Robin CPU", "Playlist loop"]
              ]
            }
          },
          {
            label: "(b)",
            title: "Linked List vs Array",
            body: "Advantages: (1) Dynamic size. (2) O(1) insert/delete at beginning or at a known pointer. (3) No need to fix size in advance.\nDisadvantages: (1) No random access (O(n) search). (2) Extra memory for pointers. (3) Poor cache locality."
          },
          {
            label: "(c)",
            title: "Reverse Singly Linked List Algorithm and Dry Run",
            body: "Uses 3 pointers (prev, curr, nextNode) in one loop — Time: O(n), Extra Space: O(1).",
            code: `Algorithm REVERSE_SLL(head):
  1. prev = NULL,  curr = head
  2. While curr != NULL do:
       nextNode  = curr.next      // save the next node first
       curr.next = prev           // reverse the pointer
       prev      = curr           // advance prev
       curr      = nextNode       // advance curr
  3. head = prev
  4. Return head

Dry Run (10->20->30->40->NULL):
  Step 1: 10->NULL,            prev=10, curr=20
  Step 2: 20->10->NULL,        prev=20, curr=30
  Step 3: 30->20->10->NULL,    prev=30, curr=40
  Step 4: 40->30->20->10->NULL, prev=40, curr=NULL
  Output: head = 40  (40->30->20->10->NULL)`
          }
        ],
        guide: {
          kiKenoKivabe: "কী: ৩-পয়েন্টার রিলে রেস। কেন: curr.next উল্টে দিলে সামনের রাস্তা হারিয়ে যায়, তাই আগেই nextNode-এ ধরে রাখতে হয়। কীভাবে: ৪ লাইনের ক্রম (Save → Flip → Move prev → Move curr) মেনে Dry Run দেখান।",
          memorizeTrick: "‘S-F-P-C’ (Save next, Flip arrow, Prev moves, Curr moves)। এই ক্রম ভাঙলেই লিস্ট ছিঁড়ে যাবে!",
          fullMarksTip: "৪-কলামের তুলনা টেবিল + Time O(n) ও Space O(1) + Dry Run এর ৪টি ধাপ লিখলে ৮.৭৫-এ ৮.৭৫!"
        }
      },
      {
        id: "cse2121_2025_q4",
        qNo: "Q4",
        stars: 5,
        repeatBadge: "রিপিট: ৮/৮ বছর (প্রতি বছর ফিক্সড!)",
        question: "(a) Define tree, root, leaf, parent, child, degree of a node. (b) Array representation of a binary tree. (c) Preorder, inorder & postorder traversals.",
        parts: [
          {
            label: "(a)",
            title: "Core Definitions of a Tree",
            body: "• Tree: a non-linear, acyclic connected graph with a designated root.\n• Root: the topmost node (has no parent).\n• Leaf (External Node): a node with no children (degree = 0).\n• Parent / Child: the connected node above is the parent; the node directly below is the child.\n• Degree of a node: number of direct children of a node (at most 2 in a binary tree)."
          },
          {
            label: "(b)",
            title: "Array Representation of a Binary Tree",
            body: "A complete or nearly complete binary tree fits cleanly in a 1-indexed array A[1..n] (for 0-indexed: left = 2i + 1, right = 2i + 2):",
            code: `       A(1)          A = [ _, A, B, C, D, E, _, F ]
      /    \\
   B(2)    C(3)      Parent(i)      = floor(i / 2)
   /  \\       \\      Left Child(i)  = 2 * i
 D(4) E(5)    F(7)   Right Child(i) = 2 * i + 1`
          },
          {
            label: "(c)",
            title: "Three Depth-First Traversals (for the Above Tree)",
            body: "• Preorder (N → L → R): Root, then Left, then Right ⇒ **A, B, D, E, C, F**.\n• Inorder (L → N → R): Left, then Root, then Right ⇒ **D, B, E, A, C, F**.\n• Postorder (L → R → N): Left, then Right, then Root ⇒ **D, E, B, F, C, A**."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: ফ্যামিলি ট্রির মতো হায়ারার্কিক্যাল ডেটা। কেন: সার্চিং ও ফোল্ডার সিস্টেম দ্রুত করতে। কীভাবে: Pre মানে Root আগে, In মানে মাঝখানে, Post মানে শেষে — আর L সবসময় R-এর আগে!",
          memorizeTrick: "‘Pre = প্রথমে N, In = মাঝখানে N, Post = শেষে N’। Array index ১ থেকে শুরু করলে Left = দ্বিগুণ (2i), Right = দ্বিগুণ+১ (2i+1)।",
          fullMarksTip: "নিজে একটি ছোট্ট ৬-নোডের ট্রি এঁকে সেটির Array ও ৩টি Traversal লিখে দেখান — খাতা পরিষ্কার ও আকর্ষণীয় হবে।"
        }
      },
      {
        id: "cse2121_2025_q5",
        qNo: "Q5",
        stars: 5,
        repeatBadge: "রিপিট: ২০২৫ পুরো Q5 C প্রোগ্রাম (হাই প্রায়োরিটি!)",
        question: "(a) Program to delete a node from a specified position in a SLL. (b) Program to find max & min in a LL. (c) Program to count even & odd elements in a LL.",
        parts: [
          {
            label: "(a)",
            title: "C Code: Delete a Node at a Given Position",
            body: "If pos == 1, move head forward and free the old node; otherwise walk to pos − 1 and bypass the target node:",
            code: `struct Node* deleteAtPos(struct Node *head, int pos) {
    if (head == NULL || pos < 1) return head;
    if (pos == 1) {
        struct Node *tmp = head;
        head = head->next;
        free(tmp);
        return head;
    }
    struct Node *p = head;
    for (int i = 1; i < pos - 1 && p->next != NULL; i++) p = p->next;
    if (p->next != NULL) {
        struct Node *tmp = p->next;
        p->next = tmp->next;
        free(tmp);
    }
    return head;
}`
          },
          {
            label: "(b)",
            title: "C Code: Find Maximum and Minimum in a Linked List",
            body: "Check for an empty list, then initialize both max and min to head->data:",
            code: `void findMaxMin(struct Node *head) {
    if (head == NULL) { printf("Empty List\\n"); return; }
    int mx = head->data, mn = head->data;
    for (struct Node *p = head->next; p != NULL; p = p->next) {
        if (p->data > mx) mx = p->data;
        if (p->data < mn) mn = p->data;
    }
    printf("Max = %d, Min = %d\\n", mx, mn);
}`
          },
          {
            label: "(c)",
            title: "C Code: Count Even and Odd Elements",
            body: "Traverse the list and increment even if data % 2 == 0, otherwise increment odd:",
            code: `void countEvenOdd(struct Node *head) {
    int even = 0, odd = 0;
    for (struct Node *p = head; p != NULL; p = p->next) {
        if (p->data % 2 == 0) even++;
        else odd++;
    }
    printf("Even = %d, Odd = %d\\n", even, odd);
}`
          }
        ],
        guide: {
          kiKenoKivabe: "কী: সিঙ্গলি লিংকড লিস্টের ৩টি মৌলিক ট্রাভার্সাল/ডিলিশন কোড। কেন: ২০২৫ সালে শুধু লিস্ট কোড দিয়েই পুরো ১০ মার্কসের প্রশ্ন করেছে। কীভাবে: তিনটিতেই একই লুপ `for (p = head; p != NULL; p = p->next)` ব্যবহার করুন।",
          memorizeTrick: "‘লিস্ট কোড মানেই head NULL চেক → temp পয়েন্টার দিয়ে ঘোরা → delete করলে free(tmp)’। max/min-এ কখনো 0 ধরবেন না, `head->data` ধরবেন!",
          fullMarksTip: "Negative সংখ্যা থাকলেও যেন ঠিক কাজ করে তাই `mx = mn = head->data;` এবং `free(tmp);` লেখা বাধ্যতামূলক।"
        }
      },
      {
        id: "cse2121_2025_q6",
        qNo: "Q6",
        stars: 5,
        repeatBadge: "রিপিট: ৬/৮ বছর (Recursion + Queue)",
        question: "(a) What is recursion? Two essential components of a recursive function. (b) Which DS manages printer jobs & why? (c) Recursive C function for factorial of a positive integer.",
        parts: [
          {
            label: "(a)",
            title: "Recursion and Its 2 Essential Components",
            body: "Recursion is a programming technique in which a function calls itself to solve a problem.\nTwo essential components:\n1) Base Case (Stopping Condition): the condition that stops further calls (e.g., if n ≤ 1 return 1). Without it, Stack Overflow occurs.\n2) Recursive Case: reduces the problem into a smaller copy of itself and calls the function again (e.g., n × fact(n − 1))."
          },
          {
            label: "(b)",
            title: "Why Is a Queue Used for Printer Jobs?",
            body: "A Queue (FIFO — First-In, First-Out) manages printer jobs so that the first job submitted is printed first (maintaining fairness). New jobs are enqueued at the rear and completed jobs are dequeued from the front."
          },
          {
            label: "(c)",
            title: "Recursive Factorial C Function and Trace",
            body: "Time Complexity: O(n), Call-Stack Space: O(n).",
            code: `#include <stdio.h>
long long factorial(int n) {
    if (n <= 1) return 1;                   // Base Case
    return (long long)n * factorial(n - 1); // Recursive Case
}
// Trace: fact(4) = 4 * fact(3) = 4 * 3 * fact(2) = 4 * 3 * 2 * 1 = 24`
          }
        ],
        guide: {
          kiKenoKivabe: "কী: ফাংশনের নিজেকে কল করা (Recursion) এবং লাইন ধরে প্রিন্ট (Queue)। কেন: বড় জটিল সমস্যা (যেমন Factorial, Tree Traversal) ছোট স্টেপে সহজে লেখা যায়। কীভাবে: Base Case আগে, Recursive Case পরে লিখে ১টি সংখ্যা (n=4) ট্রেস করে দেখান।",
          memorizeTrick: "‘Recursion = Base + Step (B-S)’, ‘Printer = লাইনে দাঁড়ানো মানুষ = Queue (FIFO)’।",
          fullMarksTip: "n == 0 এর জন্যও 0! = 1 যেন কাজ করে তাই `if (n <= 1) return 1;` লিখুন ও `fact(4) = 24` ট্রেসটি দেখান।"
        }
      },
      {
        id: "cse2121_2025_q7",
        qNo: "Q7",
        stars: 5,
        repeatBadge: "রিপিট: ৬/৮ বছর (২০২২–২০২৫ টানা ৪ বছর!)",
        question: "(a) Two real-world applications of heap/priority queue. (b) Apply heap sort on 25, 17, 31, 13, 2, 8, 19 showing heap after each major step. (c) Explain heapify operation.",
        parts: [
          {
            label: "(a)",
            title: "Two Real-World Applications of Heap / Priority Queue",
            body: "1) OS CPU Job Scheduling: executes the highest-priority process first.\n2) Graph Algorithms: Dijkstra's Shortest Path and Prim's MST extract the minimum-distance node in O(log V) time."
          },
          {
            label: "(b)",
            title: "Heap Sort Step-by-Step: [25, 17, 31, 13, 2, 8, 19]",
            body: "First build a Max-Heap, then repeatedly swap the root (max) with the last element and call heapify(0):",
            code: `Build Max-Heap (i = floor(7/2) - 1 = 2 down to 0):
  i=2 (31 > 8,19) -> OK | i=1 (17 > 13,2) -> OK
  i=0 (25 < 31)   -> swap(25, 31) ==> [31, 17, 25, 13, 2, 8, 19]

Sorting Steps (right of | is sorted):
  Pass 1: swap(31, 19) & heapify(0) -> [25, 17, 19, 13, 2, 8 | 31]
  Pass 2: swap(25, 8)  & heapify(0) -> [19, 17, 8, 13, 2 | 25, 31]
  Pass 3: swap(19, 2)  & heapify(0) -> [17, 13, 8, 2 | 19, 25, 31]
  Pass 4: swap(17, 2)  & heapify(0) -> [13, 2, 8 | 17, 19, 25, 31]
  Pass 5: swap(13, 8)  & heapify(0) -> [8, 2 | 13, 17, 19, 25, 31]
  Pass 6: swap(8, 2)                -> [2, 8, 13, 17, 19, 25, 31]`
          },
          {
            label: "(c)",
            title: "Heapify Operation",
            body: "In a Max-Heap, if node i is smaller than its left (2i + 1) or right (2i + 2) child, swap it with the larger child and repeat downward until the heap property holds. Time complexity: **O(log n)**."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: অ্যারের ভেতরেই Max-Heap বানিয়ে সবচেয়ে বড় সংখ্যাটাকে এক এক করে পেছনে পাঠানো। কেন: Worst-case-এও O(n log n) ও O(1) অতিরিক্ত স্পেস! কীভাবে: i = n/2−1 থেকে উল্টো দিকে Build করে প্রতিটি Pass-এর পর `|` দাগ দিয়ে Sorted অংশ আলাদা করুন।",
          memorizeTrick: "‘Build = নিচ থেকে ওপরে (n/2-1→0), Sort = Root ও শেষে swap তারপর ছোট করো’।",
          fullMarksTip: "৬টি Pass প্রতিটি আলাদা লাইনে দেখালে এবং Complexity: Build O(n), Sort O(n log n), Space O(1) লিখলে ফুল মার্কস নিশ্চিত!"
        }
      },
      {
        id: "cse2121_2025_q8",
        qNo: "Q8",
        stars: 5,
        repeatBadge: "রিপিট: ৮/৮ বছর (BFS vs DFS টানা ৫ বছর!)",
        question: "(a) Define graph, vertex, edge, degree, path. (b) Adjacency matrix representation. (c) Graph traversal & differentiate between BFS and DFS.",
        parts: [
          {
            label: "(a)",
            title: "Graph Terminology",
            body: "• Graph G = (V, E): a collection of vertices (nodes) and edges (links).\n• Vertex: a single node in a graph. • Edge: a connection between two vertices.\n• Degree: number of edges connected to a vertex (in-degree and out-degree for directed graphs).\n• Path: a sequence of adjacent vertices leading from one vertex to another."
          },
          {
            label: "(b)",
            title: "Adjacency Matrix Representation",
            body: "A |V| × |V| 2D array M where M[i][j] = 1 (or weight) if an edge exists from i to j, and 0 otherwise. Space: O(V²), edge check: O(1)."
          },
          {
            label: "(c)",
            title: "Graph Traversal and BFS vs DFS",
            body: "Graph traversal means visiting every reachable node exactly once.",
            table: {
              headers: ["Criterion", "BFS", "DFS"],
              rows: [
                ["Data structure", "Queue (FIFO)", "Stack (LIFO) / Recursion"],
                ["Method", "Level-by-level", "Go deep, then backtrack"],
                ["Shortest path (unweighted)", "Guaranteed", "Not guaranteed"],
                ["Time complexity", "O(V + E)", "O(V + E)"],
                ["Main uses", "Shortest hop, broadcast", "Cycle detection, topological sort"]
              ]
            }
          }
        ],
        guide: {
          kiKenoKivabe: "কী: গ্রাফের সব নোড ঘোরার ২টি কৌশল (BFS=পাশাপাশি, DFS=গভীরে)। কেন: নেটওয়ার্ক রাউটিং ও সাইকেল ধরার জন্য। কীভাবে: BFS মনে রাখতে পানির ঢেউ (Queue), DFS মনে রাখতে গোলকধাঁধায় হাঁটা (Stack)।",
          memorizeTrick: "‘B-Q-L’ (BFS → Queue → Level-order), ‘D-S-D’ (DFS → Stack → Depth-first)।",
          fullMarksTip: "STATUS ফিল্ডের ৩টি মান (1=Ready, 2=Waiting, 3=Processed) বাড়তি ১ লাইনে লিখলে ফুল মার্কস নিশ্চিত!"
        }
      }
    ]
  },

  // ============================ 2024 (8 Qs) ============================
  {
    year: "2024",
    meta: "52.5 Marks • 3 Hours • Session 2022–23",
    questions: [
      {
        id: "cse2121_2024_q1",
        qNo: "Q1",
        stars: 4,
        repeatBadge: "রিপিট: ৭/৮ বছর (বেসিক কনসেপ্ট)",
        question: "(a) Define DS & necessity. (b) Linear vs nonlinear DS with examples. (c) How to traverse an array?",
        parts: [
          { label: "(a)", title: "Definition and Necessity of DS", body: "A data structure organizes data in memory for fast access and processing. It ensures time and space efficiency in programs." },
          {
            label: "(b)",
            title: "Linear vs Non-Linear DS",
            body: "Difference based on whether elements form a sequence or a hierarchy/network:",
            table: {
              headers: ["Feature", "Linear DS", "Non-Linear DS"],
              rows: [
                ["Arrangement", "Sequential (one after another)", "Hierarchical / Network"],
                ["Traversal", "Single pass visits all items", "Requires multiple levels or paths"],
                ["Example", "Array, Linked List, Stack, Queue", "Tree, Graph, Heap"]
              ]
            }
          },
          {
            label: "(c)",
            title: "Array Traversal Algorithm",
            body: "Process every element from Lower Bound (LB) to Upper Bound (UB) exactly once:",
            code: `for (int i = 0; i < n; i++) {
    process(A[i]);  // e.g., printf("%d ", A[i]);
} // Time: O(n), Space: O(1)`
          }
        ],
        guide: {
          kiKenoKivabe: "কী: সোজা লাইন বনাম গাছ/ম্যাপের মতো ডেটা। কেন: সব সমস্যা লাইনে সমাধান হয় না (যেমন ফোল্ডার ট্রি, ম্যাপ)। কীভাবে: টেবিলে ৩–৪টি পয়েন্ট + লুপ কোড দিন।",
          memorizeTrick: "‘AL-SQ = Linear’ (Array, LL, Stack, Queue), ‘TG = Non-Linear’ (Tree, Graph)।",
          fullMarksTip: "UB−LB+1 দৈর্ঘ্য সূত্রটি (c) পার্টে উল্লেখ করলে পরীক্ষক খুশি হন।"
        }
      },
      {
        id: "cse2121_2024_q2",
        qNo: "Q2",
        stars: 5,
        repeatBadge: "রিপিট: ৮/৮ বছর (Linked List Core)",
        question: "(a) LL advantages & disadvantages. (b) Deleting mechanism in LL. (c) Sorted LL of 105 nodes with refs p(1st), q(36th), r(71st) — faster search start?",
        parts: [
          { label: "(a)", title: "LL Advantages and Disadvantages", body: "Advantages: dynamic memory, fast insert/delete. Disadvantages: no random access, extra pointer memory, hard reverse traversal (in SLL)." },
          { label: "(b)", title: "Deletion Mechanism (3 Cases)", body: "1) Beginning: temp = head; head = head->next; free(temp). 2) Middle / End: find previous node LOCP, set LOCP->next = LOC->next; free(LOC). 3) Empty list: check underflow (head == NULL)." },
          {
            label: "(c)",
            title: "Faster Search in a 105-Node Sorted LL",
            body: "The three pointers split the list into equal blocks of 35 nodes: p → [1..35], q → [36..70], r → [71..105].\nStrategy: compare the target key with q->data and r->data first:\n• If key < q->data: start from p (at most 35 steps).\n• If q->data ≤ key < r->data: start from q (at most 35 steps).\n• If key ≥ r->data: start from r (at most 35 steps).\nResult: worst-case comparisons drop from 105 to **37 (2 + 35)** — about 3× faster."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: স্কিপ-পয়েন্টার দিয়ে Sorted Linked List দ্রুত খোঁজা। কেন: লিস্টে binary search হয় না, তাই p/q/r জাম্প-পয়েন্টের মতো কাজ করে। কীভাবে: ৩টি ভাগ (1–35, 36–70, 71–105) দেখিয়ে comparative check লিখুন।",
          memorizeTrick: "‘১০৫ ÷ ৩ = ৩৫!’ — মাঝের পয়েন্টার q ও r চেক করলেই ৩ ভাগের ২ ভাগ বাদ পড়ে!",
          fullMarksTip: "(b)-তে Underflow শর্ত এবং (c)-তে ২টি অতিরিক্ত তুলনা (q ও r) সহ মোট ৩৭ ধাপ হিসাবটি স্পষ্ট লিখবেন।"
        }
      },
      {
        id: "cse2121_2024_q3",
        qNo: "Q3",
        stars: 4,
        repeatBadge: "রিপিট: ৮/৮ বছর (২০২৫-এ স্কিপ → ২০২৬ হট!)",
        question: "(a) Stack vs queue & implementation. (b) Infix→Postfix: A + (B - C * (D + E ↑ F) * G) * H. (c) push(), pop(), qinsert(), qdelete(). (d) Priority queue.",
        parts: [
          { label: "(a)", title: "Stack vs Queue", body: "Stack is LIFO (one end: TOP). Queue is FIFO (two ends: FRONT and REAR). Both can be implemented using arrays or linked lists." },
          {
            label: "(b)",
            title: "Infix → Postfix Step-by-Step: A + (B - C * (D + E ↑ F) * G) * H",
            body: "Precedence: ↑ (right-assoc) > * / > + −. Final answer: **A B C D E F ↑ + * G * - H * +**",
            table: {
              headers: ["Symbol", "Stack", "Postfix"],
              rows: [
                ["A + (", "+(", "A"],
                ["B -", "+(-", "A B"],
                ["C * (", "+(-*(", "A B C"],
                ["D + E ↑ F", "+(-*(+↑", "A B C D E F"],
                [")", "+(-*", "A B C D E F ↑ +"],
                ["* G", "+(-*", "A B C D E F ↑ + * G"],
                [")", "+", "A B C D E F ↑ + * G * -"],
                ["* H", "+*", "A B C D E F ↑ + * G * - H"],
                ["END", "", "A B C D E F ↑ + * G * - H * +"]
              ]
            }
          },
          {
            label: "(c)",
            title: "push, pop, qinsert, qdelete (Array-Based)",
            body: "Always check overflow and underflow first:",
            code: `void push(int x){ if(top==MAX-1) printf("Overflow"); else st[++top]=x; }
int  pop(){ return (top==-1) ? -1 : st[top--]; }
void qinsert(int x){ if(rear==MAX-1) printf("Overflow"); else { if(front==-1) front=0; q[++rear]=x; } }
int  qdelete(){ return (front==-1||front>rear) ? -1 : q[front++]; }`
          },
          { label: "(d)", title: "Priority Queue", body: "A special queue where every item has a priority. The highest-priority item is served first (not strictly FIFO). Equal-priority items follow FIFO order." }
        ],
        guide: {
          kiKenoKivabe: "কী: Stack (LIFO) ব্যবহার করে ব্র্যাকেটযুক্ত এক্সপ্রেশন Postfix করা। কেন: কম্পিউটার ব্র্যাকেট ছাড়াই সহজে হিসাব করতে পারে। কীভাবে: আগে E↑F, তারপর D+..., তারপর C*...*G, তারপর B-..., তারপর *H, শেষে A+...।" ,
          memorizeTrick: "‘LIFO = প্লেটের স্তূপ (Stack), FIFO = টিকিট লাইন (Queue)’। ‘+’ থাকলে ‘*’ তার ওপরে বসবে, কিন্তু ‘*’ থাকলে ‘+’ এলে ‘*’ আগে বের হবে!",
          fullMarksTip: "৪টি কোডেই Overflow/Underflow চেক ও ↑ এর Right-Associativity উল্লেখ করবেন।"
        }
      },
      {
        id: "cse2121_2024_q4",
        qNo: "Q4",
        stars: 4,
        repeatBadge: "রিপিট: ৭/৮ বছর (২০২৫-এ স্কিপ → ২০২৬ হট!)",
        question: "(a) Hash functions with examples. (b) Insert 12,18,13,2,3,23,5,15 into table len 10, h(k)=k mod 10 + 3 probing. (c) True/false statements for x mod 10.",
        parts: [
          { label: "(a)", title: "Main Hash Functions", body: "1) Division Method: h(k) = k mod m (best when m is prime). 2) Mid-Square: middle digits of k². 3) Folding: split k into equal parts and add them. 4) Multiplication: ⌊m(kA mod 1)⌋." },
          {
            label: "(b)",
            title: "Plus-3 Probing (m = 10): hᵢ(k) = (k mod 10 + 3i) mod 10",
            body: "Keys: 12, 18, 13, 2, 3, 23, 5, 15. Since gcd(3, 10) = 1, every slot is visited. Final table: **[null, 5, 12, 13, 15, 2, 3, null, 18, 23]**.",
            table: {
              headers: ["Key", "k % 10", "Probes (i = 0, 1, 2...)", "Final Slot"],
              rows: [
                ["12", "2", "2", "2"],
                ["18", "8", "8", "8"],
                ["13", "3", "3", "3"],
                ["2", "2", "2(×) → 5", "5"],
                ["3", "3", "3(×) → 6", "6"],
                ["23", "3", "3(×) → 6(×) → 9", "9"],
                ["5", "5", "5(×) → 8(×) → 1", "1"],
                ["15", "5", "5(×) → 8(×) → 1(×) → 4", "4"]
              ]
            }
          },
          { label: "(c)", title: "True/False Verification (Linear Probing x mod 10)", body: "With linear probing: 12 → 2, 18 → 8, 13 → 3, 2 → 4, 3 → 5, 23 → 6, 5 → 7, 15 → 9. Mark each given statement True or False using these final slots." }
        ],
        guide: {
          kiKenoKivabe: "কী: ফাংশন দিয়ে সরাসরি অ্যারের ইন্ডেক্সে ডেটা রাখা (Hashing)। কেন: O(1) সময়ে খোঁজার জন্য। কীভাবে: সংঘর্ষ (Collision) হলে প্রতিবার +3 যোগ করে mod 10 করুন।",
          memorizeTrick: "‘3 + 10 সহ-মৌলিক (gcd=1) তাই কোনো ঘর বাদ পড়বে না!’ খালি স্লট: [0:empty, 1:5, 2:12, 3:13, 4:15, 5:2, 6:3, 7:empty, 8:18, 9:23]।",
          fullMarksTip: "শেষে ০ থেকে ৯ পর্যন্ত পুরো Hash Table-টি ১ লাইনে দেখিয়ে দিন।"
        }
      },
      {
        id: "cse2121_2024_q5",
        qNo: "Q5",
        stars: 4,
        repeatBadge: "রিপিট: ৮/৮ বছর (Tree Depth প্রতিবার আসে)",
        question: "(a) BST. (b) Array rep of BT. (c) Depth of tree with 1137 nodes. (d) Simulate preorder traversal (figure).",
        parts: [
          { label: "(a)", title: "Binary Search Tree (BST)", body: "A binary tree where every node satisfies: left subtree values < node < right subtree values. Average search: O(log n). Inorder traversal is always sorted." },
          { label: "(b)", title: "Array Representation", body: "1-indexed: left = 2i, right = 2i + 1, parent = ⌊i / 2⌋. Missing nodes remain NULL / empty." },
          { label: "(c)", title: "Depth of a Complete Binary Tree with 1137 Nodes", body: "Formula: Depth = ⌊log₂ n⌋ + 1. Since 2¹⁰ = 1024 ≤ 1137 < 2048 = 2¹¹, ⌊log₂ 1137⌋ = 10 ⇒ **Depth = 11** (root level = 1; or 10 if root level = 0)." },
          { label: "(d)", title: "Preorder Simulation (Iterative Method Using a Stack)", body: "Push root → pop and print → push Right child first, then Left child (so Left pops first). Example: root = A, left = B(D, E), right = C(F) ⇒ **A, B, D, E, C, F**." }
        ],
        guide: {
          kiKenoKivabe: "কী: BST-র নিয়ম ও Complete Tree-র গভীরতা সূত্র। কেন: ব্যালান্সড ট্রিতে কতগুলো তুলনা লাগবে তা Depth থেকেই জানা যায়। কীভাবে: n এর চেয়ে ছোট বা সমান ২-এর ঘাত খুঁজে +১ করুন।",
          memorizeTrick: "‘2¹⁰ = 1024’ — ১ হাজারের একটু বেশি নোড (1129 বা 1137) মানেই Depth = 11! আর 10⁶ মানেই 2²⁰ ≈ 1048576 তাই Depth = 20!",
          fullMarksTip: "2¹⁰=1024 < 1137 < 2¹¹=2048 দেখিয়ে লিখলে ও root-level=1 স্পষ্ট উল্লেখ করলে ১ নম্বরও কাটবে না।"
        }
      },
      {
        id: "cse2121_2024_q6",
        qNo: "Q6",
        stars: 3,
        repeatBadge: "রিপিট: ৫/৮ বছর (Huffman/Threaded অল্টারনেট)",
        question: "(a) Huffman coding tree. (b) Two-way threaded binary tree. (c) BT vs threaded BT.",
        parts: [
          { label: "(a)", title: "Huffman Coding", body: "A greedy compression algorithm that gives shorter codes to frequent characters and longer codes to rare ones (prefix-free). Steps: sort frequencies, repeatedly merge the two smallest nodes into a new parent (left = 0, right = 1)." },
          { label: "(b)", title: "Two-Way Threaded Binary Tree", body: "Instead of wasting the n + 1 NULL pointers in a binary tree, an empty left pointer stores the inorder predecessor and an empty right pointer stores the inorder successor. Flags (lthread / rthread: 0 = thread, 1 = child) tell them apart." },
          {
            label: "(c)",
            title: "Binary Tree vs Threaded Binary Tree",
            body: "Comparison table:",
            table: {
              headers: ["Feature", "Standard BT", "Threaded BT"],
              rows: [
                ["NULL pointers", "n + 1 empty (wasted)", "Reused as threads"],
                ["Inorder traversal", "Needs recursion or stack", "No stack needed; O(1) space"],
                ["Insert / Delete", "Simple", "Complex (must update threads)"]
              ]
            }
          }
        ],
        guide: {
          kiKenoKivabe: "কী: ফাইল ছোট করার কোড (Huffman) ও খালি পয়েন্টার কাজে লাগানোর ট্রি (Threaded)। কেন: সাধারণ ট্রিতে অর্ধেকের বেশি পয়েন্টার NULL হয়ে পড়ে থাকে। কীভাবে: lthread/rthread বিট ও n+1 NULL ফর্মুলা উল্লেখ করুন।",
          memorizeTrick: "‘n-নোড Binary Tree-তে n+1টি NULL’ — এই সংখ্যাগুলোকে thread করে Inorder হাঁটতে আর Stack লাগে না!",
          fullMarksTip: "Threaded BT-এর node struct `{data, left, right, lthread, rthread}` এঁকে দেখান।"
        }
      },
      {
        id: "cse2121_2024_q7",
        qNo: "Q7",
        stars: 5,
        repeatBadge: "রিপিট: ৬/৮ বছর (২০২২–২০২৫ টানা ৪ বছর!)",
        question: "(a) Heap & advantages. (b) Maxheap: 67, 29, 90, 48, 12, 34, 90, 9, 12. (c) Recursion. (d) Pointer array saving memory for 2D array.",
        parts: [
          { label: "(a)", title: "Heap and Its Advantages", body: "A complete binary tree where every parent ≥ its children (Max-Heap). Advantages: O(1) max lookup, O(log n) insert/delete, O(n log n) in-place Heap Sort." },
          {
            label: "(b)",
            title: "Insertion-by-Insertion Max-Heap: 67, 29, 90, 48, 12, 34, 90, 9, 12",
            body: "Insert at the end and swap upward while larger than the parent (sift-up):",
            code: `1. [67]
2. [67, 29]
3. [67, 29, 90] -> swap(90, 67) -> [90, 29, 67]
4. [90, 29, 67, 48] -> swap(48, 29) -> [90, 48, 67, 29]
5. [90, 48, 67, 29, 12] (12 < 48, OK)
6. [90, 48, 67, 29, 12, 34] (34 < 67, OK)
7. [90, 48, 67, 29, 12, 34, 90] -> swap(90, 67) -> [90, 48, 90, 29, 12, 34, 67]
8. [90, 48, 90, 29, 12, 34, 67, 9] (9 < 29, OK)
9. [90, 48, 90, 29, 12, 34, 67, 9, 12] (12 < 29, OK)`
          },
          { label: "(c)", title: "Recursion", body: "A function calling itself. Must include a base case and a recursive case." },
          { label: "(d)", title: "Saving Memory with a Pointer Array (Jagged Array)", body: "When rows of a 2D table or string list have unequal lengths, a rectangular array wastes space equal to the longest row. An array of pointers (char *names[]) allocates only the exact bytes needed for each row, saving significant RAM." }
        ],
        guide: {
          kiKenoKivabe: "কী: একেক করে Max-Heap তৈরি + Jagged Pointer Array। কেন: নামের লিস্টে 'Ali'(4B) আর 'Mohammad'(9B) একই 50B ঘরে রাখা অপচয়। কীভাবে: Heap insert-এ প্রতিটি সংখ্যার পরেই parent ⌊i/2⌋ চেক করুন।",
          memorizeTrick: "‘Insert = শেষে বসাও, বাবা ছোট হলে ওপরে ওঠাও (Sift-Up)’।",
          fullMarksTip: "৯টি সংখ্যার প্রতিটি ধাপ ও শেষে চূড়ান্ত Max-Heap ট্রি চিত্র আঁকুন।"
        }
      },
      {
        id: "cse2121_2024_q8",
        qNo: "Q8",
        stars: 5,
        repeatBadge: "রিপিট: ৮/৮ বছর (Graph + Path Matrix)",
        question: "(a) Strongly connected, directed & weighted graph. (b) Find A², A³, A⁴, B₄ & path matrix; strongly connected? (c) Reachable nodes from C using DFS (adjacency list table).",
        parts: [
          { label: "(a)", title: "Graph Definitions", body: "• Directed Graph (Digraph): edges have a direction (u → v).\n• Weighted Graph: each edge has a cost or weight.\n• Strongly Connected: for every pair (u, v), there is a directed path from u to v and from v to u." },
          { label: "(b)", title: "B₄ and Path Matrix P Rule (Standard Method)", body: "For m = 4: B₄ = A + A² + A³ + A⁴ (using normal matrix multiplication), where Aᵏ[i][j] counts paths of exact length k from i to j. Set P[i][j] = 1 if B₄[i][j] > 0, else 0. If every entry of P is 1, the graph is **strongly connected**." },
          { label: "(c)", title: "DFS Reachability Trace Method", body: "Start with Stack = [C], STATUS[C] = 2. Pop a node, print it (STATUS = 3), and push all unvisited neighbors (STATUS = 1 → 2). When the stack becomes empty, all printed nodes are reachable from C." }
        ],
        guide: {
          kiKenoKivabe: "কী: Aᵏ মানে k-ধাপের পথ, আর সব যোগ করে Bₘ নিলে সব পথ পাওয়া যায়। কেন: কোনো ঘর ০ থাকলে এক নোড থেকে আরেক নোডে যাওয়ার রাস্তাই নেই। কীভাবে: B₄-এর অ-শূন্য ঘর = 1 বসালেই Path Matrix P।",
          memorizeTrick: "‘B = যোগফল, P = 0 ছাড়া সব 1’ — একটি ০ থাকলেই Strongly Connected নয়!",
          fullMarksTip: "পরীক্ষার হলে ম্যাট্রিক্স গুণের প্রতিটি সারি×কলাম রাফ চেক করবেন যেন ১টি সংখ্যাও ভুল না হয়।"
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
        id: "cse2121_2023_q1",
        qNo: "Q1",
        stars: 3,
        repeatBadge: "রিপিট: ৭/৮ বছর (২০২৫-এ স্কিপ)",
        question: "(a) Linear array & number of elements. (b) Binary search simulation on 11..143 searching 120. (c) 2D array in memory.",
        parts: [
          { label: "(a)", title: "Linear Array and Number of Elements", body: "A contiguous collection of same-type data items. Number of elements: **Length = UB − LB + 1**." },
          { label: "(b)", title: "Binary Search (Target = 120, O(log n))", body: "In a sorted array, set Beg = 1, End = n, Mid = ⌊(Beg + End) / 2⌋. If A[Mid] < 120, set Beg = Mid + 1; if A[Mid] > 120, set End = Mid − 1. If Beg > End, report Not Found." },
          { label: "(c)", title: "2D Array Address Formulas", body: "For A[LB₁:UB₁, LB₂:UB₂]:\n• Row-Major: LOC(A[i, j]) = Base + w [ n₂(i − LB₁) + (j − LB₂) ]\n• Column-Major: LOC(A[i, j]) = Base + w [ n₁(j − LB₂) + (i − LB₁) ]" }
        ],
        guide: {
          kiKenoKivabe: "কী: অর্ধেক অর্ধেক করে খোঁজা ও 2D গ্রিডকে 1D RAM-এ বসানো। কেন: RAM লিনিয়ার, তাই সূত্র দিয়ে ঠিকানা বের হয়। কীভাবে: প্রতিটি iteration-এ Beg, End, Mid, A[Mid] টেবিলে দেখান।",
          memorizeTrick: "‘Row-Major = সারি×কলাম-সংখ্যা (n₂) + কলাম’, ‘Col-Major = কলাম×সারি-সংখ্যা (n₁) + সারি’।",
          fullMarksTip: "UB−LB+1 সূত্রটি (a) পার্টে ও w (element byte size) (c) পার্টে স্পষ্ট উল্লেখ করুন।"
        }
      },
      {
        id: "cse2121_2023_q2",
        qNo: "Q2",
        stars: 5,
        repeatBadge: "রিপিট: ৮/৮ বছর (Linked List Insert)",
        question: "(a) When array is better than LL. (b) Insert into LL: beginning, after node, end, sorted list. (c) Overflow & underflow.",
        parts: [
          { label: "(a)", title: "When Is an Array Better Than a Linked List?", body: "When size is known in advance, frequent O(1) index access is needed, memory is tight (no pointer overhead), or binary search is required." },
          { label: "(b)", title: "4 Cases of Insertion into a Linked List", body: "1) Beginning: new->next = head; head = new. 2) After node P: new->next = P->next; P->next = new. 3) End: tail->next = new; new->next = NULL. 4) Sorted list: move prev and p forward while item > p->data, then insert after prev." },
          { label: "(c)", title: "Overflow vs Underflow", body: "Overflow: trying to insert when memory/array is full (malloc returns NULL). Underflow: trying to delete or read from an empty structure (head == NULL or top == -1)." }
        ],
        guide: {
          kiKenoKivabe: "কী: নতুন নোডকে ঠিক জায়গায় জোড়া দেওয়া। কেন: পয়েন্টারের ক্রম ভুললে পুরো লিস্ট হারিয়ে যায়। কীভাবে: আগে নতুন নোডের next ঠিক করুন, তারপর আগের নোডকে নতুনে পয়েন্ট করুন।",
          memorizeTrick: "‘আগে নতুন হাত ধরো, পরে পুরোনো হাত ছাড়ো!’ — new->next = P->next আগে, P->next = new পরে।",
          fullMarksTip: "৪টি কেসের জন্যই ছোট্ট ২-লাইন পয়েন্টার সিউডোকোড ও Overflow চেক লিখুন।"
        }
      },
      {
        id: "cse2121_2023_q3",
        qNo: "Q3",
        stars: 3,
        repeatBadge: "রিপিট: ৫/৮ বছর (Huffman Coding)",
        question: "(a) Fixed-length code bits for FDEGAACAAGAAFABAAB. (b) Huffman tree for 'data structure'. (c) Threaded BT advantages/disadvantages.",
        parts: [
          { label: "(a)", title: "Fixed-Length Bits Calculation", body: "String 'FDEGAACAAGAAFABAAB' has length = 18 characters and **7 unique characters** (A, B, C, D, E, F, G).\nMinimum bits per character = ⌈log₂ 7⌉ = 3 bits.\nTotal bits = 18 × 3 = **54 bits**." },
          {
            label: "(b)",
            title: "Huffman Tree for 'data structure' (14 chars, including space)",
            body: "Frequencies: {d:1, a:2, t:3, ' ':1, s:1, r:2, u:2, c:1, e:1}. Repeatedly merge the two lowest frequencies to build prefix-free codes (total **44 bits** vs 14 × 4 = **56 fixed bits**):",
            table: {
              headers: ["Character", "Freq", "Code Length", "Freq × Len"],
              rows: [
                ["t", "3", "2 bits", "6"],
                ["a, r, u", "2 each (6 total)", "3 bits each", "18"],
                ["d, s, c, e, space", "1 each (5 total)", "4 bits each", "20"]
              ]
            }
          },
          { label: "(c)", title: "Threaded BT Advantages and Disadvantages", body: "Advantages: fast inorder traversal without stack or recursion; reuses NULL pointers. Disadvantages: harder insert/delete; needs extra flag bits." }
        ],
        guide: {
          kiKenoKivabe: "কী: বেশি আসা অক্ষরে ছোট কোড দিয়ে ডেটা কম্প্রেস করা। কেন: 'data structure'-এ space সহ ৯টি ইউনিক অক্ষর → Fixed-length 4-bit-এ 14×4=56 bits লাগত, Huffman-এ মাত্র 44 bits! কীভাবে: প্রতিবার টেবিলের সবচেয়ে ছোট ২টি যোগ করে ট্রি বানান।",
          memorizeTrick: "‘Fixed = ⌈log₂(unique)⌉ × total length’। Huffman-এ মোট বিট যাচাই করতে সবগুলোর (freq×depth) যোগ করুন।",
          fullMarksTip: "space অক্ষরটি গুনতে ভুলবেন না (14 chars, 44 bits total vs 56 fixed bits)!"
        }
      },
      {
        id: "cse2121_2023_q4",
        qNo: "Q4",
        stars: 4,
        repeatBadge: "রিপিট: ৭/৮ বছর (একই keys ৩ বার রিপিট!)",
        question: "(a) Collision resolution techniques. (b) Chaining hash table size 9, k%9 for 5,29,20,0,27,26,17,18. (c) Linear probing h(k)=k mod 10 MCQ for 12,18,13,2,3,23,5,15.",
        parts: [
          { label: "(a)", title: "Collision Resolution", body: "Open Hashing (Separate Chaining) and Closed Hashing / Open Addressing (Linear Probing, Quadratic Probing, Double Hashing, Plus-3 Probing)." },
          {
            label: "(b)",
            title: "Chaining (k % 9) — 5, 29, 20, 0, 27, 26, 17, 18",
            body: "Each bucket holds a linked list:",
            table: {
              headers: ["Bucket", "0", "1", "2", "3", "4", "5", "6", "7", "8"],
              rows: [["List", "0→27→18", "—", "29→20", "—", "—", "5", "—", "—", "26→17"]]
            }
          },
          { label: "(c)", title: "Linear Probing (k mod 10) — 12, 18, 13, 2, 3, 23, 5, 15", body: "Final table: **[0:—, 1:—, 2:12, 3:13, 4:2, 5:3, 6:23, 7:5, 8:18, 9:15]**. (15 is in slot 9, 5 is in slot 7, and 23 is in slot 6.)" }
        ],
        guide: {
          kiKenoKivabe: "কী: একই ভাগশেষে একাধিক সংখ্যা পড়লে কোথায় রাখব। কেন: ডেটা ওভাররাইট রোধ করতে। কীভাবে: Chaining-এ বাকেটে লিস্ট জোড়া দিন; Linear Probing-এ +1 করে পরের খালি ঘরে বসান।",
          memorizeTrick: "‘9 দিয়ে ভাগ: অঙ্কগুলোর যোগফলই ভাগশেষ!’ (27→9→0, 29→11→2, 26→8) — ২ সেকেন্ডে হিসাব!",
          fullMarksTip: "শেষে পুরো 0..8 বা 0..9 অ্যারে সারি দেখিয়ে দিন।"
        }
      },
      {
        id: "cse2121_2023_q5",
        qNo: "Q5",
        stars: 4,
        repeatBadge: "রিপিট: ৮/৮ বছর (Postfix eval 18,6,/... রিপিট!)",
        question: "(a) Stack vs queue. (b) Infix→Prefix & Postfix: (i) A+(B*C/5-(D/E^F)*G)*H (ii) (1/2)*3+4^5+6*7. (c) Postfix eval: 18,6,/,6,2,+,*,12,4,/,-.",
        parts: [
          { label: "(a)", title: "Stack vs Queue", body: "Stack = LIFO (1 end; used in recursion and undo). Queue = FIFO (2 ends; used in printer queue and BFS)." },
          {
            label: "(b)",
            title: "Infix → Postfix and Prefix Results",
            body: "(i) A + (B * C / 5 − (D / E ^ F) * G) * H:\n• Postfix: **A B C * 5 / D E F ^ / G * - H * +**\n• Prefix:  **+ A * - / * B C 5 * / D ^ E F G H**\n\n(ii) (1 / 2) * 3 + 4 ^ 5 + 6 * 7:\n• Postfix: **1 2 / 3 * 4 5 ^ + 6 7 * +**\n• Prefix:  **+ + * / 1 2 3 ^ 4 5 * 6 7**"
          },
          { label: "(c)", title: "Postfix Eval: 18, 6, /, 6, 2, +, *, 12, 4, /, -", body: "18 / 6 = 3 → [3] | 6 + 2 = 8 → [3, 8] | 3 × 8 = 24 → [24] | 12 / 4 = 3 → [24, 3] | 24 − 3 = **21**." }
        ],
        guide: {
          kiKenoKivabe: "কী: অপারেটরকে পেছনে (Postfix) বা সামনে (Prefix) নিয়ে যাওয়া। কেন: অপারেটর অগ্রাধিকারের ঝামেলা ছাড়া দ্রুত মূল্যায়ন। কীভাবে: Prefix করতে স্ট্রিং উল্টে, ব্র্যাকেট বদলে, Postfix করে আবার উল্টে দিন!",
          memorizeTrick: "‘Postfix Eval-এ আগে pop করাটা ডানে বসে (a op b, যেখানে আগে pop = b)’ — বিয়োগ ও ভাগে সাবধান!",
          fullMarksTip: "পরীক্ষায় শুধু উত্তর না লিখে (i)-এর Stack table দেখান এবং (c)-তে প্রতিটি ধাপের Stack দেখান।"
        }
      },
      {
        id: "cse2121_2023_q6",
        qNo: "Q6",
        stars: 4,
        repeatBadge: "রিপিট: ৮/৮ বছর (Tree + BST)",
        question: "(a) Siblings, successor, level. (b) Pre/In/Postorder on fig 6. (c) Search '14' & insert '5' in BST fig 6.",
        parts: [
          { label: "(a)", title: "Tree Terminology", body: "• Siblings: children that share the same parent.\n• Successor (Inorder): the smallest node in a node's right subtree.\n• Level: distance from the root (root is at level 0 or 1)." },
          { label: "(b)", title: "Traversal Method (Apply to Given Figure)", body: "Preorder: N–L–R | Inorder: L–N–R | Postorder: L–R–N. (For any BST, Inorder always outputs values in sorted ascending order.)" },
          { label: "(c)", title: "BST Search '14' and Insert '5' Method", body: "Start at the root: go left if smaller, right if larger. When '14' matches, report Found. For '5', follow comparisons until reaching NULL, then attach 5 as a new leaf." }
        ],
        guide: {
          kiKenoKivabe: "কী: BST-র অবস্থান ও তুলনা নিয়ম। কেন: সার্চিং ও ডিলিশন O(log n)-এ করতে। কীভাবে: ইনসার্ট করার সময় কখনো আগের কোনো নোডের জায়গা বদলাবেন না — সবসময় নতুন leaf হিসেবে বসে!",
          memorizeTrick: "‘Siblings = আপন ভাইবোন (এক বাবা)’; ‘Inorder Successor = ডানে যাও, তারপর শুধু বামে যাও’।",
          fullMarksTip: "Search path (যেমন 20 → 12 → 15 → 14) তীর দিয়ে দেখান।"
        }
      },
      {
        id: "cse2121_2023_q7",
        qNo: "Q7",
        stars: 5,
        repeatBadge: "রিপিট: ৬/৮ বছর (Max-Heap + BST)",
        question: "(a) Insert 55,77,50,83,45,20 into empty BST. (b) Linked rep of BT. (c) Maxheap: 88,56,95,84,56,48,90,19,12.",
        parts: [
          {
            label: "(a)",
            title: "BST Insert: 55, 77, 50, 83, 45, 20",
            body: "Tree diagram and inorder check (20, 45, 50, 55, 77, 83):",
            code: `       55
      /  \\
    50    77
   /        \\
  45         83
 /
20`
          },
          { label: "(b)", title: "Linked Representation of Binary Tree", body: "struct Node { int data; struct Node *left, *right; }; — wastes no array slots even for skewed trees." },
          {
            label: "(c)",
            title: "Max-Heap Build: 88, 56, 95, 84, 56, 48, 90, 19, 12",
            body: "Insert-by-insert sift-up:",
            code: `1. [88]
2. [88, 56]
3. [88, 56, 95] -> swap(95, 88) -> [95, 56, 88]
4. [95, 56, 88, 84] -> swap(84, 56) -> [95, 84, 88, 56]
5. [95, 84, 88, 56, 56] (OK)
6. [95, 84, 88, 56, 56, 48] (OK)
7. [95, 84, 88, 56, 56, 48, 90] -> swap(90, 88) -> [95, 84, 90, 56, 56, 48, 88]
8. [95, 84, 90, 56, 56, 48, 88, 19] (OK)
9. [95, 84, 90, 56, 56, 48, 88, 19, 12] (OK)`
          }
        ],
        guide: {
          kiKenoKivabe: "কী: ক্রম অনুযায়ী BST ও Max-Heap নির্মাণ। কেন: দুটোতেই ordering rule আলাদা (BST: left<root<right; Heap: parent≥children)। কীভাবে: BST-তে ইনপুট ক্রম পরিবর্তন হলে ট্রি বদলে যায়!",
          memorizeTrick: "‘BST = ডানে বড় বামে ছোট; Heap = বাবা সবসময় ছেলেমেয়েদের চেয়ে বড়!’",
          fullMarksTip: "শেষে Max-Heap-টি অ্যারে ও ট্রি উভয় রূপে দেখালে পূর্ণ নম্বর নিশ্চিত।"
        }
      },
      {
        id: "cse2121_2023_q8",
        qNo: "Q8",
        stars: 5,
        repeatBadge: "রিপিট: ৮/৮ বছর (Graph Traversal)",
        question: "(a) Graph traversal ways & STATUS field. (b) Adjacency matrix. (c) DFS path from city E to K with min stops.",
        parts: [
          { label: "(a)", title: "Traversal Ways and STATUS Field", body: "Two ways: BFS (Queue) and DFS (Stack). Three STATUS values: 1 (Ready / unvisited), 2 (Waiting / in queue or stack), 3 (Processed / visited and finished). STATUS prevents cycles and infinite loops." },
          { label: "(b)", title: "Adjacency Matrix", body: "An n × n Boolean matrix with 1 where an edge exists and 0 otherwise. Wastes memory on sparse graphs." },
          { label: "(c)", title: "City E → K Path (Standard Note)", body: "To guarantee minimum stops (fewest edges), BFS should be used. If DFS is required, use backtracking to list all simple paths from E to K and select the path with the fewest edges." }
        ],
        guide: {
          kiKenoKivabe: "কী: গ্রাফ ভিজিট করার STATUS ট্র্যাকার। কেন: গ্রাফে চক্র (cycle) থাকলে STATUS না রাখলে প্রোগ্রাম অসীম লুপে আটকে যাবে। কীভাবে: 1→2→3 পরিবর্তন ধাপে দেখান।",
          memorizeTrick: "‘1 = কাঁচা (Ready), 2 = চুলায় (Waiting), 3 = রান্না শেষ (Processed)’।",
          fullMarksTip: "E→K প্রশ্নে ‘DFS সবসময় min-stops দেয় না, কিন্তু BFS দেয়’ — এই নোটটি লিখলে পরীক্ষক মুগ্ধ হবেন!"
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
        id: "cse2121_2022_q1",
        qNo: "Q1",
        stars: 3,
        repeatBadge: "রিপিট: ৩D Address (২০২৩–২৫ আসেনি, ব্যাকআপ)",
        question: "Linear vs nonlinear DS; Binary search 110; 3D Maze(2:6,-4:-1,1:5) base=100, w=4 → Maze[5,-1,4].",
        parts: [
          { label: "(a)", title: "Linear vs Non-Linear and Binary Search for 110", body: "Linear: Array, LL, Stack, Queue. Non-linear: Tree, Graph. Binary Search: repeatedly check Mid = ⌊(Beg + End) / 2⌋ and discard half the array each step." },
          {
            label: "(b)",
            title: "3D Array Address Calculation: Maze[5, -1, 4]",
            body: "Row-Major formula: Base + w × [ ((E₁ · L₂ + E₂) · L₃) + E₃ ]",
            code: `L1 = 6 - 2 + 1 = 5,     L2 = (-1) - (-4) + 1 = 4,     L3 = 5 - 1 + 1 = 5
E1 = 5 - 2 = 3,         E2 = (-1) - (-4) = 3,         E3 = 4 - 1 = 3

Row-Major Index = ((3 * 4 + 3) * 5) + 3 = (15 * 5) + 3 = 78
LOC(Maze[5, -1, 4]) = 100 + 4 * 78 = 100 + 312 = 412
(Column-Major also gives 412: ((3 * 4 + 3) * 5) + 3 = 78 -> 412)`
          }
        ],
        guide: {
          kiKenoKivabe: "কী: 3D অ্যারের নির্দিষ্ট ঘরের RAM ঠিকানা বের করা। কেন: কম্পিউটারের RAM 1D তাই মাল্টিপ্লায়ার দিয়ে ফ্ল্যাট করা হয়। কীভাবে: আগে L=(UB−LB+1) ও E=(i−LB) বের করে ((E₁L₂+E₂)L₃+E₃) সূত্র বসান।",
          memorizeTrick: "‘L = রেঞ্জ+1, E = ইনডেক্স−শুরু’ — Row-Major-এ L₂, L₃ দিয়ে বাম থেকে ডানে গুণ!",
          fullMarksTip: "Negative LB (−4) এর চিহ্ন সাবধানে হিসাব করবেন: (−1)−(−4) = +3!"
        }
      },
      {
        id: "cse2121_2022_q2",
        qNo: "Q2",
        stars: 2,
        repeatBadge: "রেয়ার টপিক (শুধু ২০২২ ৬০m সেটে ১ বার)",
        question: "Vector in STL; graph program using vector; connected components (or LL vs array & insert in 52.5m set).",
        parts: [
          { label: "(a)", title: "C++ STL Vector and Graph Adjacency List", body: "vector<int> is a dynamic array with push_back(), size(), and O(1) access. Using vector<int> adj[V]; stores sparse graphs in O(V + E) space." },
          {
            label: "(b)",
            title: "Count Connected Components Using DFS",
            body: "Loop through all nodes; whenever a node is unvisited, increment count and start DFS:",
            code: `void dfs(int u) {
    vis[u] = 1;
    for (int v : adj[u]) if (!vis[v]) dfs(v);
}
// In main(): int comp = 0; for (i = 1..n) if (!vis[i]) { comp++; dfs(i); }`
          }
        ],
        guide: {
          kiKenoKivabe: "কী: C++ Vector দিয়ে সহজে Adjacency List ও আলাদা দ্বীপ (Component) গোনা। কেন: স্ট্যান্ডার্ড C-এর malloc চেয়ে ছোট কোডে কাজ হয়। কীভাবে: মূল লুপে যতবার নতুন DFS শুরু হয়, ততটি Component!",
          memorizeTrick: "‘কতবার DFS চালু = ততটি Connected Component’।",
          fullMarksTip: "52.5m সেটে এটার বদলে LL vs Array ছিল — তাই LL insert ও সাথে রিভিশন রাখবেন।"
        }
      },
      {
        id: "cse2121_2022_q3",
        qNo: "Q3",
        stars: 4,
        repeatBadge: "রিপিট: ৮/৮ বছর (Infix→Postfix + Sparse)",
        question: "Sparse matrix 1D location; Infix→Prefix/Postfix (A+(B-C+D)*E/F+G↑H); array vs LL access time.",
        parts: [
          { label: "(a)", title: "Lower-Triangular Sparse Matrix 1D Formula", body: "Before row i there are 1 + 2 + ... + (i − 1) = i(i − 1)/2 elements. So the 1D index of A[i, j] (1-indexed, i ≥ j) is **i(i − 1)/2 + j** (0-indexed: i(i + 1)/2 + j)." },
          { label: "(b)", title: "Infix → Postfix & Prefix: A + (B − C + D) * E / F + G ↑ H", body: "• Postfix: **A B C - D + E * F / + G H ↑ +**\n• Prefix:  **+ + A / * + - B C D E F ↑ G H**" },
          { label: "(c)", title: "Array vs Linked List Access Time", body: "Array: **O(1)** via Base + w × (i − LB). Linked List: **O(n)** because traversal must follow pointers from head." }
        ],
        guide: {
          kiKenoKivabe: "কী: Sparse Triangular Matrix-এর শূন্য বাদ দিয়ে 1D-তে সাজানো। কেন: অর্ধেক ঘরই ০ তাই ৫০% RAM বাঁচে। কীভাবে: i-তম সারির আগে i(i−1)/2 ঘর যোগ করে j যোগ করুন।",
          memorizeTrick: "‘A[4,2] ⇒ (4×3)/2 + 2 = 6 + 2 = 8!’ (নিজে ১,২,৩,৪ সারি গুনে যাচাই করা যায়)।",
          fullMarksTip: "বাম-থেকে-ডান associativity-তে B−C+D এবং *E/F ভুল করবেন না!"
        }
      },
      {
        id: "cse2121_2022_q4",
        qNo: "Q4",
        stars: 5,
        repeatBadge: "রিপিট: ৮/৮ বছর (Recursive LL + Chaining)",
        question: "Recursive delete k-th node from LL; hash collision techniques; chaining size 9 k%9 (5,29,20,0,27,26,17,18).",
        parts: [
          {
            label: "(a)",
            title: "Recursive Delete of k-th Node in SLL (C)",
            body: "Base case: if head == NULL return NULL; if k == 1, free this node and return head->next:",
            code: `struct Node* delK(struct Node *head, int k) {
    if (head == NULL || k < 1) return head;
    if (k == 1) {
        struct Node *nxt = head->next;
        free(head);
        return nxt;
    }
    head->next = delK(head->next, k - 1);
    return head;
}`
          },
          { label: "(b)", title: "Collision Techniques and Chaining (k % 9)", body: "Techniques: Separate Chaining vs Open Addressing (Linear, Quadratic, Double Hashing, Plus-3).\nChaining m = 9 (5, 29, 20, 0, 27, 26, 17, 18): Bucket 0: [0 → 27 → 18], Bucket 2: [29 → 20], Bucket 5: [5], Bucket 8: [26 → 17]; all other buckets are NULL." }
        ],
        guide: {
          kiKenoKivabe: "কী: Recursion দিয়ে k-তম নোড মোছা। কেন: k প্রতি কলে ১ করে কমতে কমতে যখন k==1 হয়, ঠিক তখনই টার্গেট নোডটি সামনে থাকে। কীভাবে: `head->next = delK(head->next, k-1)` এক লাইনেই লিংক জোড়া লেগে যায়।",
          memorizeTrick: "‘k-1 পাঠাও, k==1 হলে কেটে পরেরটা রিটার্ন করো’।",
          fullMarksTip: "2022 ও 2023-এ একই chaining keys এসেছে — ০..৮ সবকটি বাকেট টেবিলে লিখুন।"
        }
      },
      {
        id: "cse2121_2022_q5",
        qNo: "Q5",
        stars: 2,
        repeatBadge: "রেয়ার (BIT শুধু ২০২২-এ ১ বার; Stack নিয়মিত)",
        question: "Binary Indexed Tree (60m) / Stack array rep & Postfix eval 18,6,/,6,2,+,*,12,4,/,- (52.5m).",
        parts: [
          { label: "(a)", title: "Binary Indexed Tree (Fenwick Tree)", body: "An array-based tree that supports point updates and prefix-sum queries in O(log n) time. Key bit trick: LSB(i) = i & (-i). Update: i += i & (-i) while i ≤ n. Query sum: i -= i & (-i) while i ≥ 1." },
          { label: "(b)", title: "Postfix Evaluation (52.5m Set)", body: "18 / 6 = 3 | 6 + 2 = 8 | 3 × 8 = 24 | 12 / 4 = 3 | 24 − 3 = **21**." }
        ],
        guide: {
          kiKenoKivabe: "কী: Prefix Sum দ্রুত আপডেট করার স্মার্ট অ্যারে (BIT)। কেন: সাধারণ Prefix Sum-এ ১টি মান বদলালে O(n) লাগে, BIT-তে O(log n)। কীভাবে: শুধু `i += i & -i` এবং `i -= i & -i` দুটো লাইন মনে রাখুন।",
          memorizeTrick: "‘Update = যোগ (+), Query = বিয়োগ (−), বিট = i & (−i)’।",
          fullMarksTip: "এটা রেয়ার টপিক — শুধু ২টি সূত্র ও Postfix eval-এর ধাপ জানলেই যথেষ্ট।"
        }
      },
      {
        id: "cse2121_2022_q6",
        qNo: "Q6",
        stars: 5,
        repeatBadge: "রিপিট: ৬/৮ বছর (Heap টানা ৪ বছর!)",
        question: "CBT 1129 nodes depth; maxheap vs minheap; maxheap 67,29,90,12,34,90,9,12.",
        parts: [
          { label: "(a)", title: "Depth of Complete Binary Tree (n = 1129)", body: "2¹⁰ = 1024 ≤ 1129 < 2048 = 2¹¹ ⇒ Depth = ⌊log₂ 1129⌋ + 1 = 10 + 1 = **11**." },
          { label: "(b)", title: "Max-Heap vs Min-Heap", body: "Max-Heap: parent ≥ children (root is largest; used in ascending Heap Sort). Min-Heap: parent ≤ children (root is smallest; used in Dijkstra and Prim)." },
          { label: "(c)", title: "Max-Heap: 67, 29, 90, 12, 34, 90, 9, 12", body: "67 → [67] | 29 → [67, 29] | 90 → [90, 29, 67] | 12 → [90, 29, 67, 12] | 34 → [90, 34, 67, 12, 29] | 90 → [90, 34, 90, 12, 29, 67] | 9 → [90, 34, 90, 12, 29, 67, 9] | 12 → **[90, 34, 90, 12, 29, 67, 9, 12]**." }
        ],
        guide: {
          kiKenoKivabe: "কী: 1129 নোডের ট্রির উচ্চতা ও Max-Heap গঠন। কেন: 2024 Q7-এর সাথে প্রায় হুবহু একই সংখ্যা! কীভাবে: `34` বসানোর পর তার parent `29` ছোট হওয়ায় swap হয়।",
          memorizeTrick: "‘Max = বড় মাথায়, Min = ছোট মাথায়’।",
          fullMarksTip: "শেষে ডুপ্লিকেট 90 দুটিই যেন ট্রিতে থাকে তা গুনে দেখবেন (মোট ৮টি উপাদান)।"
        }
      },
      {
        id: "cse2121_2022_q7",
        qNo: "Q7",
        stars: 4,
        repeatBadge: "রিপিট: ৭/৮ বছর (BST + Depth)",
        question: "BST insert 40,60,50,33,35,55,11,12; CBT 10,00,000 nodes depth; Pre/In/Postorder traversal.",
        parts: [
          {
            label: "(a)",
            title: "BST Insert: 40, 60, 50, 33, 35, 55, 11, 12",
            body: "Inorder: **11, 12, 33, 35, 40, 50, 55, 60** | Preorder: **40, 33, 11, 12, 35, 60, 50, 55** | Postorder: **12, 11, 35, 33, 55, 50, 60, 40**.",
            code: `         40
       /    \\
     33      60
    /  \\    /
   11  35  50
    \\        \\
     12       55`
          },
          { label: "(b)", title: "Depth of CBT with 1,000,000 (10⁶) Nodes", body: "2¹⁹ = 524,288 ≤ 1,000,000 < 1,048,576 = 2²⁰ ⇒ Depth = ⌊log₂ 10⁶⌋ + 1 = 19 + 1 = **20**." }
        ],
        guide: {
          kiKenoKivabe: "কী: BST নির্মাণ ও ১০ লক্ষ নোডের উচ্চতা! কেন: মাত্র ২০ ধাপেই ১০ লক্ষ ডেটার মধ্যে খোঁজা সম্ভব — এটাই O(log n)-এর শক্তি! কীভাবে: 2¹⁰ ≈ 10³, তাই 2²⁰ ≈ 10⁶।",
          memorizeTrick: "‘হাজারে ১০, লক্ষে ১৭, দশ লক্ষে ২০!’",
          fullMarksTip: "Inorder traversal ছোট→বড় ক্রমে মিলিয়ে নিজের BST সঠিক হয়েছে কিনা যাচাই করুন।"
        }
      },
      {
        id: "cse2121_2022_q8",
        qNo: "Q8",
        stars: 4,
        repeatBadge: "রিপিট: ৮/৮ বছর (Warshall + DFS)",
        question: "Warshall's shortest path matrix; DFS reachable from C; STATUS field significance.",
        parts: [
          { label: "(a)", title: "Warshall's Shortest Path Recurrence", body: "Create Q₀ (replace 0 with ∞). Then for each k = 1..n: Q_k[i][j] = min(Q_{k−1}[i][j], Q_{k−1}[i][k] + Q_{k−1}[k][j]). Time complexity: **O(n³)**." },
          { label: "(b)", title: "DFS Reachable and STATUS Field", body: "STATUS: 1 = Ready, 2 = Waiting (in stack), 3 = Processed. Without STATUS, cycles would cause nodes to be visited forever (infinite loop)." }
        ],
        guide: {
          kiKenoKivabe: "কী: সব জোড়া শহরের সবচেয়ে ছোট রাস্তা বের করা। কেন: সরাসরি রাস্তা না থাকলে বা লম্বা হলে মাঝের শহর k দিয়ে ঘুরপথে ছোট হতে পারে। কীভাবে: প্রতি ধাপে k-তম সারি ও কলাম অপরিবর্তিত থাকে!",
          memorizeTrick: "‘i→j বনাম i→k→j — যেটা ছোট সেটাই বসাও!’",
          fullMarksTip: "প্রতিটি k ধাপে Q₁, Q₂, Q₃, Q₄ ম্যাট্রিক্স পরিষ্কারভাবে লিখবেন।"
        }
      }
    ]
  }
];
