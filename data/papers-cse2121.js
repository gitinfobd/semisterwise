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
            title: "Data Structure সংজ্ঞা ও গুরুত্ব",
            body: "Data Structure (DS) হলো কম্পিউটারের মেমোরিতে ডেটাকে সুশৃঙ্খলভাবে সংরক্ষণ, সংগঠিত ও পরিচালনা করার একটি পদ্ধতি, যাতে দ্রুত ডেটা খোঁজা (search), যোগ (insert), মোছা (delete) ও আপডেট করা যায়।\nগুরুত্ব: (১) সময় বাঁচায় (কম Time Complexity, যেমন O(n) এর বদলে O(log n)), (২) মেমোরি অপচয় কমায়, (৩) বড় সমস্যাকে সহজ ও পুনঃব্যবহারযোগ্য (reusable) করে, (৪) অ্যালগরিদমকে কার্যকরভাবে বাস্তবায়ন করতে সাহায্য করে।"
          },
          {
            label: "(b)",
            title: "Static বনাম Dynamic Data Structure",
            body: "কম্পাইল-টাইমে মেমোরি নির্ধারিত থাকে নাকি রানটাইমে পরিবর্তিত হয় তার ভিত্তিতে DS দুই প্রকার:",
            table: {
              headers: ["বৈশিষ্ট্য", "Static DS", "Dynamic DS"],
              rows: [
                ["সাইজ", "Compile-time-এ ফিক্সড (বদলানো যায় না)", "Runtime-এ বাড়ে বা কমে (malloc/free)"],
                ["মেমোরি অবস্থান", "Contiguous (পাশাপাশি ঘর)", "Non-contiguous (পয়েন্টারে যুক্ত)"],
                ["অ্যাক্সেস স্পিড", "দ্রুত (O(1) random access)", "তুলনামূলক ধীর (O(n) traversal)"],
                ["উদাহরণ", "Array", "Linked List, Tree, Graph"]
              ]
            }
          },
          {
            label: "(c)",
            title: "DS বনাম Abstract Data Type (ADT)",
            body: "ADT বলে ‘কী অপারেশন হবে (WHAT)’, আর DS বলে ‘মেমোরিতে কীভাবে রাখা হবে (HOW)’।",
            table: {
              headers: ["মানদণ্ড", "ADT", "Data Structure"],
              rows: [
                ["ফোকাস", "লজিক্যাল ব্যবহার (push, pop, enqueue)", "বাস্তব মেমোরি স্টোরেজ ও কোড"],
                ["ভাষা-নির্ভরতা", "Language-independent", "Language ও memory-dependent"],
                ["উদাহরণ", "Stack ADT, List ADT, Queue ADT", "Array Stack, Singly Linked List"]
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
            title: "Adjacency List বনাম Matrix",
            body: "List-এর সুবিধা: (১) Sparse গ্রাফে স্পেস O(V+E) — বিশাল মেমোরি বাঁচে, (২) একটি নোডের সব প্রতিবেশী পেতে শুধু তার লিস্ট ঘুরলেই হয় O(deg(u)), (৩) নতুন ভার্টেক্স যোগ করা সহজ।\nকখন Matrix ভালো? (১) Dense Graph (E ≈ V²), (২) বারবার edge(u,v) আছে কিনা চেক করতে হলে (O(1)), (৩) Warshall/Floyd-Warshall বা ম্যাট্রিক্স পাওয়ার অ্যালগরিদমে।"
          },
          {
            label: "(b)",
            title: "10,000 Vertices ও 15,000 Edges মেমোরি হিসাব",
            body: "ধরি ১টি int = 4 bytes এবং ১টি pointer = 4 bytes (32-bit; 64-bit হলে 8 bytes)।",
            code: `Adjacency Matrix:
  মোট ঘর = V² = 10,000 × 10,000 = 100,000,000 cells
  মেমোরি = 10⁸ × 4 bytes = 400,000,000 bytes ≈ 381.5 MB (~400 MB)
  (এর ৯৯.৯৭% ঘরই ০ — মারাত্মক অপচয়!)

Adjacency List (Undirected):
  Head pointers = V × 4B = 10,000 × 4 = 40 KB
  Edge nodes (2E = 30,000, প্রতিটি {vertex+next} = 8B) = 240 KB
  মোট মেমোরি = 280 KB ≈ 0.28 MB (64-bit হলে ~560 KB)

সিদ্ধান্ত: Adjacency List ~৭০০ থেকে ১৪০০ গুণ কম মেমোরি নেয় — তাই List উত্তম!`
          },
          {
            label: "(c)",
            title: "Weighted Undirected Adjacency Matrix",
            body: "Undirected হওয়ায় M[i][j] = M[j][i] (সিমেট্রিক ম্যাট্রিক্স):",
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
            title: "৪ ধরনের Linked List-এর পার্থক্য",
            body: "প্রতিটি নোডে ডেটা ও পরবর্তী/পূর্ববর্তী নোডের ঠিকানা (pointer) থাকে।",
            table: {
              headers: ["বৈশিষ্ট্য", "Singly LL", "Doubly LL", "Circular Singly", "Circular Doubly"],
              rows: [
                ["পয়েন্টার", "১টি (next)", "২টি (prev, next)", "১টি (next)", "২টি (prev, next)"],
                ["শেষ নোডের next", "NULL", "NULL", "head", "head"],
                ["head-এর prev", "নেই", "NULL", "নেই", "tail"],
                ["ট্রাভার্সাল", "শুধু সামনে", "সামনে ও পেছনে", "বৃত্তাকার (সামনে)", "বৃত্তাকার (উভয়)"],
                ["উদাহরণ", "Stack/Queue", "Browser Back/Fwd", "Round-Robin CPU", "Playlist loop"]
              ]
            }
          },
          {
            label: "(b)",
            title: "Linked List বনাম Array",
            body: "সুবিধা: (১) ডাইনামিক সাইজ, (২) শুরু/মাঝে O(1) insert/delete (পয়েন্টার পেলে), (৩) মেমোরি আগে থেকে ফিক্স করতে হয় না।\nঅসুবিধা: (১) Random access নেই (O(n) লাগে), (২) অতিরিক্ত পয়েন্টার মেমোরি লাগে, (৩) Cache locality খারাপ।"
          },
          {
            label: "(c)",
            title: "Reverse Singly Linked List অ্যালগরিদম ও Dry Run",
            body: "৩টি পয়েন্টার (prev, curr, nextNode) দিয়ে একটিমাত্র লুপে O(n) সময় ও O(1) অতিরিক্ত স্পেসে উল্টে দেওয়া যায়:",
            code: `Algorithm REVERSE_SLL(head):
  1. prev ← NULL,  curr ← head
  2. While curr ≠ NULL do:
       nextNode   ← curr.next      // পরের নোড হারানো যাবে না!
       curr.next  ← prev           // তীর উল্টে দিন
       prev       ← curr           // prev এক ধাপ এগোন
       curr       ← nextNode       // curr এক ধাপ এগোন
  3. head ← prev
  4. Return head

Dry Run (10→20→30→40→NULL):
  Step 1: 10→NULL,        prev=10, curr=20
  Step 2: 20→10→NULL,     prev=20, curr=30
  Step 3: 30→20→10→NULL,  prev=30, curr=40
  Step 4: 40→30→20→10→NULL, prev=40, curr=NULL
  Output head = 40 (40→30→20→10→NULL)`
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
            title: "Tree-এর মূল সংজ্ঞাসমূহ",
            body: "• Tree: অ-রৈখিক (non-linear), চক্রবিহীন (acyclic) সংযুক্ত গ্রাফ যেখানে একটি root থাকে।\n• Root: সবচেয়ে ওপরের নোড (parent নেই)।\n• Leaf (External Node): যার কোনো child নেই (degree = 0)।\n• Parent / Child: ওপরের সংযুক্ত নোডটি Parent, সরাসরি নিচেরটি Child।\n• Degree of a node: একটি নোডের সরাসরি কতগুলো child আছে (Binary tree-তে সর্বোচ্চ ২)।"
          },
          {
            label: "(b)",
            title: "Binary Tree-এর Array Representation",
            body: "1-indexed অ্যারে A[1..n]-এ Complete/nearly-complete Binary Tree রাখা সহজ (0-indexed হলে left=2i+1, right=2i+2):",
            code: `       A(1)          A = [ _, A, B, C, D, E, _, F ]
      /    \\
   B(2)    C(3)      Parent(i)      = ⌊i / 2⌋
   /  \\       \\      Left Child(i)  = 2 × i
 D(4) E(5)    F(7)   Right Child(i) = 2 × i + 1`
          },
          {
            label: "(c)",
            title: "৩ ধরনের Depth-First Traversal (ওপরের ট্রির জন্য)",
            body: "• Preorder (N → L → R): আগে Root, তারপর Left, তারপর Right ⇒ A, B, D, E, C, F।\n• Inorder (L → N → R): আগে Left, তারপর Root, তারপর Right ⇒ D, B, E, A, C, F।\n• Postorder (L → R → N): আগে Left, তারপর Right, শেষে Root ⇒ D, E, B, F, C, A।"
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
            title: "C Code: নির্দিষ্ট Position থেকে নোড Delete",
            body: "pos == 1 হলে head এগিয়ে নিয়ে free করুন; অন্যথায় pos-1 পর্যন্ত গিয়ে লিংক বাইপাস করুন:",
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
            title: "C Code: Linked List থেকে Max ও Min নির্ণয়",
            body: "খালি লিস্ট চেক করে head->data কে শুরুতে max এবং min ধরুন:",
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
            title: "C Code: Even ও Odd উপাদান গণনা",
            body: "প্রতিটি নোডের data % 2 == 0 চেক করে কাউন্টার বাড়ান:",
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
            title: "Recursion ও এর ২টি অপরিহার্য উপাদান",
            body: "Recursion হলো এমন একটি প্রোগ্রামিং কৌশল যেখানে একটি ফাংশন সমস্যা সমাধানের জন্য নিজেকে নিজেই কল করে।\n২টি আবশ্যিক উপাদান:\n১) Base Case (Stopping Condition): যে শর্তে কল থামে (যেমন n ≤ 1 হলে return 1)। না থাকলে Stack Overflow হয়।\n২) Recursive Case: সমস্যাটিকে ছোট একই ধরনের সাব-প্রবলেমে ভেঙে নিজেকে কল করা (যেমন n × fact(n−1))।"
          },
          {
            label: "(b)",
            title: "Printer Job ম্যানেজমেন্টে Queue কেন?",
            body: "প্রিন্টার জব ম্যানেজ করতে Queue (FIFO — First-In, First-Out) ব্যবহৃত হয়। যে ব্যবহারকারী আগে প্রিন্ট কমান্ড পাঠান, তার ফাইলটি সবার আগে প্রিন্ট হয় (ন্যায্যতা/fairness বজায় থাকে)। নতুন জব Rear-এ enqueue হয় এবং প্রিন্ট শেষ হলে Front থেকে dequeue হয়।"
          },
          {
            label: "(c)",
            title: "Recursive Factorial C Function ও Trace",
            body: "Time Complexity: O(n), Call-Stack Space: O(n)।",
            code: `#include <stdio.h>
long long factorial(int n) {
    if (n <= 1) return 1;                 // Base Case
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
            title: "Heap / Priority Queue-এর ২টি বাস্তব ব্যবহার",
            body: "১) OS CPU Job Scheduling: উচ্চ অগ্রাধিকারের (high priority) প্রসেস আগে চালাতে।\n২) Graph Algorithms: Dijkstra's Shortest Path ও Prim's MST-তে O(log V) সময়ে সবচেয়ে ছোট দূরত্বের নোড বের করতে।"
          },
          {
            label: "(b)",
            title: "Heap Sort Step-by-Step: [25, 17, 31, 13, 2, 8, 19]",
            body: "সর্বদা আগে Build Max-Heap, তারপর root (সর্বোচ্চ) শেষের সাথে swap করে heapify(0):",
            code: `Build Max-Heap (i = ⌊7/2⌋-1 = 2 down to 0):
  i=2 (31>8,19) -> OK | i=1 (17>13,2) -> OK
  i=0 (25<31)   -> swap(25,31) ==> [31, 17, 25, 13, 2, 8, 19]

Sorting Steps (| এর ডানপাশ Sorted):
  Pass 1: swap(31,19) & heapify(0) -> [25, 17, 19, 13, 2, 8 | 31]
  Pass 2: swap(25,8)  & heapify(0) -> [19, 17, 8, 13, 2 | 25, 31]
  Pass 3: swap(19,2)  & heapify(0) -> [17, 13, 8, 2 | 19, 25, 31]
  Pass 4: swap(17,2)  & heapify(0) -> [13, 2, 8 | 17, 19, 25, 31]
  Pass 5: swap(13,8)  & heapify(0) -> [8, 2 | 13, 17, 19, 25, 31]
  Pass 6: swap(8,2)                -> [2, 8, 13, 17, 19, 25, 31] ✅`
          },
          {
            label: "(c)",
            title: "Heapify অপারেশন",
            body: "একটি নোড i যদি তার বাম (2i+1) বা ডান (2i+2) child থেকে ছোট হয় (Max-Heap-এ), তবে সবচেয়ে বড় child-এর সাথে swap করে নিচে নামাতে থাকাকেই Heapify বলে। এর সময় জটিলতা O(log n)।"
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
            title: "Graph পরিভাষা",
            body: "• Graph G=(V,E): Vertex (নোড) ও Edge (সংযোগ রেখা)-এর সংগ্রহ।\n• Vertex: গ্রাফের একক নোড। • Edge: দুটি vertex-এর সংযোগ।\n• Degree: একটি vertex-এর সাথে কয়টি edge যুক্ত (directed গ্রাফে in-degree ও out-degree)।\n• Path: এক vertex থেকে আরেক vertex-এ যাওয়ার পরপর সংযুক্ত vertex-এর ক্রম।"
          },
          {
            label: "(b)",
            title: "Adjacency Matrix Representation",
            body: "|V| × |V| সাইজের 2D অ্যারে M; (i,j)-তে edge থাকলে M[i][j]=1 (বা weight), না থাকলে 0। Space = O(V²), edge চেক = O(1)।"
          },
          {
            label: "(c)",
            title: "Graph Traversal ও BFS বনাম DFS পার্থক্য",
            body: "গ্রাফের প্রতিটি নোড ঠিক একবার করে ভিজিট করার পদ্ধতিকে Traversal বলে।",
            table: {
              headers: ["মানদণ্ড", "BFS", "DFS"],
              rows: [
                ["ডেটা স্ট্রাকচার", "Queue (FIFO)", "Stack (LIFO) / Recursion"],
                ["পদ্ধতি", "Level-by-level", "গভীরে গিয়ে backtrack"],
                ["Shortest Path (Unweighted)", "নিশ্চিত দেয়", "দেয় না"],
                ["Time Complexity", "O(V + E)", "O(V + E)"],
                ["প্রধান ব্যবহার", "Shortest hop, Broadcast", "Cycle detect, Topological sort"]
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
          { label: "(a)", title: "DS ও প্রয়োজনীয়তা", body: "ডেটাকে মেমোরিতে সুসংগঠিত রেখে দ্রুত অ্যাক্সেস ও প্রসেস করার গঠনই DS। এটি সময় (Time) ও মেমোরি (Space) দক্ষতা নিশ্চিত করে।" },
          {
            label: "(b)",
            title: "Linear বনাম Non-Linear DS",
            body: "ডেটাগুলো এক লাইনে সাজানো নাকি শাখা-প্রশাখায় সাজানো তার পার্থক্য:",
            table: {
              headers: ["বিষয়", "Linear DS", "Non-Linear DS"],
              rows: [
                ["বিন্যাস", "Sequential (পরপর একটির পর একটি)", "Hierarchical / Network"],
                ["ট্রাভার্সাল", "একটি পাসেই সব ডেটা পড়া যায়", "Multiple levels/paths লাগে"],
                ["উদাহরণ", "Array, Linked List, Stack, Queue", "Tree, Graph, Heap"]
              ]
            }
          },
          {
            label: "(c)",
            title: "Array Traversal অ্যালগরিদম",
            body: "Lower Bound (LB) থেকে Upper Bound (UB) পর্যন্ত প্রতিটি উপাদান ঠিক একবার প্রসেস করা:",
            code: `for (int i = 0; i < n; i++) {
    process(A[i]);  // যেমন: printf("%d ", A[i]);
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
          { label: "(a)", title: "LL সুবিধা ও অসুবিধা", body: "সুবিধা: ডাইনামিক মেমোরি, দ্রুত Insert/Delete। অসুবিধা: Random access নেই, অতিরিক্ত pointer মেমোরি, Reverse traversal কঠিন (SLL-এ)।" },
          { label: "(b)", title: "Deletion Mechanism (৩টি কেস)", body: "১) শুরুতে: temp=head; head=head->next; free(temp)। ২) মাঝে/শেষে: আগের নোড LOCP খুঁজে LOCP->next = LOC->next; free(LOC)। ৩) খালি লিস্ট: Underflow চেক (head==NULL)।" },
          {
            label: "(c)",
            title: "১০৫-নোডের Sorted LL সার্চ অপটিমাইজেশন",
            body: "পয়েন্টার ৩টি ৩৫টি করে সমান ব্লকে ভাগ করেছে: p→[1..35], q→[36..70], r→[71..105]।\nকৌশল: টার্গেট key-কে আগে q->data এবং r->data এর সাথে তুলনা করুন!\n• key < q->data হলে p থেকে শুরু (সর্বোচ্চ ৩৫ ধাপ)।\n• q->data ≤ key < r->data হলে q থেকে শুরু (সর্বোচ্চ ৩৫ ধাপ)।\n• key ≥ r->data হলে r থেকে শুরু (সর্বোচ্চ ৩৫ ধাপ)।\nফলাফল: Worst-case সার্চ ১০৫ থেকে কমে ৩৭ তুলনায় (২ + ৩৫) নেমে আসে — প্রায় ৩ গুণ দ্রুত!"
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
          { label: "(a)", title: "Stack বনাম Queue", body: "Stack হলো LIFO (এক প্রান্ত TOP); Queue হলো FIFO (দুই প্রান্ত FRONT ও REAR)। উভয়ই Array বা Linked List দিয়ে বাস্তবায়ন করা যায়।" },
          {
            label: "(b)",
            title: "Infix → Postfix Step-by-Step: A + (B - C * (D + E ↑ F) * G) * H",
            body: "Precedence: ↑ (right-assoc) > * / > + −। চূড়ান্ত উত্তর: A B C D E F ↑ + * G * - H * +",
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
            title: "push, pop, qinsert, qdelete (Array-based)",
            body: "Overflow ও Underflow চেক সবসময় সবার আগে:",
            code: `void push(int x){ if(top==MAX-1) printf("Overflow"); else st[++top]=x; }
int  pop(){ return (top==-1) ? -1 : st[top--]; }
void qinsert(int x){ if(rear==MAX-1) printf("Overflow"); else { if(front==-1) front=0; q[++rear]=x; } }
int  qdelete(){ return (front==-1||front>rear) ? -1 : q[front++]; }`
          },
          { label: "(d)", title: "Priority Queue", body: "এমন বিশেষ Queue যেখানে প্রতিটি উপাদানের একটি priority থাকে — FIFO নয়, সর্বোচ্চ priority-র উপাদান আগে সার্ভ হয়। সমান priority হলে FIFO।" }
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
          { label: "(a)", title: "প্রধান Hash Functions", body: "১) Division Method: h(k) = k mod m (m প্রাইম হলে ভালো)। ২) Mid-Square: k² এর মাঝের ডিজিট। ৩) Folding: k কে সমান অংশে ভাগ করে যোগ। ৪) Multiplication: ⌊m(kA mod 1)⌋।" },
          {
            label: "(b)",
            title: "Plus-3 Probing (m=10): hᵢ(k) = (k mod 10 + 3i) mod 10",
            body: "Keys: 12, 18, 13, 2, 3, 23, 5, 15। (যেহেতু gcd(3,10)=1, সব স্লট ভিজিট হয়):",
            table: {
              headers: ["Key", "k % 10", "Probes (i=0,1,2...)", "চূড়ান্ত Slot"],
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
          { label: "(c)", title: "True/False যাচাই (Linear probing x mod 10)", body: "Linear probing-এ: 12→2, 18→8, 13→3, 2→4, 3→5, 23→6, 5→7, 15→9। (সুতরাং 97 বা 5 ইত্যাদি নিয়ে প্রশ্নের স্টেটমেন্ট ওই স্লট অনুযায়ী True/False লিখবেন)।" }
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
          { label: "(a)", title: "Binary Search Tree (BST)", body: "এমন Binary Tree যেখানে প্রতি নোডের বাম সাবট্রির সব মান < নোড < ডান সাবট্রির সব মান। Search average: O(log n), Inorder সর্বদা Sorted।" },
          { label: "(b)", title: "Array Representation", body: "1-indexed: left = 2i, right = 2i+1, parent = ⌊i/2⌋। অনুপস্থিত নোডের ঘরে NULL/empty থাকে।" },
          { label: "(c)", title: "1137 নোডের Complete Binary Tree-এর Depth", body: "সূত্র: Depth = ⌊log₂ n⌋ + 1। এখানে 2¹⁰ = 1024 ≤ 1137 < 2048 = 2¹¹।\nসুতরাং ⌊log₂ 1137⌋ = 10 ⇒ Depth = 10 + 1 = 11 (root level 1 ধরলে; 0 ধরলে 10)।" },
          { label: "(d)", title: "Preorder Simulation (মডেল চিত্র ধরে স্ট্যান্ডার্ড পদ্ধতি)", body: "Stack দিয়ে Iterative Preorder: root push → pop করে প্রিন্ট → আগে Right push, তারপর Left push (যাতে Left আগে pop হয়!)। যেমন root=A, left=B(D,E), right=C(F) ⇒ A, B, D, E, C, F।" }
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
          { label: "(a)", title: "Huffman Coding", body: "Greedy ডেটা কমপ্রেশন অ্যালগরিদম যা বেশি ব্যবহৃত অক্ষরে ছোট কোড এবং কম ব্যবহৃত অক্ষরে বড় কোড দেয় (Prefix-free)। ধাপ: Min-heap/list-এ ফ্রিকোয়েন্সি সাজিয়ে প্রতিবার সবচেয়ে ছোট ২টি যোগ করে নতুন parent বানান (বাম=0, ডান=1)।" },
          { label: "(b)", title: "Two-Way Threaded Binary Tree", body: "সাধারণ Binary Tree-এর n+1টি NULL পয়েন্টার অপচয় না করে খালি left পয়েন্টারে Inorder Predecessor এবং খালি right পয়েন্টারে Inorder Successor রাখা হয়। পার্থক্য বোঝাতে lthread/rthread (0=thread, 1=child) ফ্ল্যাগ থাকে।" },
          {
            label: "(c)",
            title: "Binary Tree বনাম Threaded BT",
            body: "তুলনামূলক টেবিল:",
            table: {
              headers: ["বৈশিষ্ট্য", "Standard BT", "Threaded BT"],
              rows: [
                ["NULL পয়েন্টার", "n+1টি খালি (অপচয়)", "পুনঃব্যবহৃত (Thread)"],
                ["Inorder Traversal", "Recursion / Stack লাগে", "Stack ছাড়াই O(1) স্পেসে হয়"],
                ["Insert / Delete", "সহজ", "জটিল (Thread আপডেট করতে হয়)"]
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
          { label: "(a)", title: "Heap ও সুবিধা", body: "Complete Binary Tree যেখানে প্রতিটি parent ≥ child (Max-Heap)। সুবিধা: O(1) max lookup, O(log n) insert/delete, O(n log n) in-place Heap Sort।" },
          {
            label: "(b)",
            title: "Insertion-by-Insertion Max-Heap: 67, 29, 90, 48, 12, 34, 90, 9, 12",
            body: "শেষে বসিয়ে parent-এর চেয়ে বড় হলে ওপরে swap (sift-up):",
            code: `1. [67]
2. [67, 29]
3. [67, 29, 90] -> swap(90,67) -> [90, 29, 67]
4. [90, 29, 67, 48] -> swap(48,29) -> [90, 48, 67, 29]
5. [90, 48, 67, 29, 12] (12 < 48 OK)
6. [90, 48, 67, 29, 12, 34] (34 < 67 OK)
7. [90, 48, 67, 29, 12, 34, 90] -> swap(90,67) -> [90, 48, 90, 29, 12, 34, 67]
8. [90, 48, 90, 29, 12, 34, 67, 9] (9 < 29 OK)
9. [90, 48, 90, 29, 12, 34, 67, 9, 12] (12 < 29 OK) ✅`
          },
          { label: "(c)", title: "Recursion", body: "ফাংশন নিজেকে কল করা; Base case + Recursive case আবশ্যিক।" },
          { label: "(d)", title: "Pointer Array (Jagged Array) দিয়ে মেমোরি সাশ্রয়", body: "একটি 2D string/data টেবিলে সারিগুলোর দৈর্ঘ্য অসমান হলে rectangular array-তে সর্বোচ্চ কলামের সমান ফাঁকা জায়গা নষ্ট হয়। Array of Pointers (`char *names[]`) ব্যবহার করলে প্রতিটি সারি শুধু তার প্রয়োজনীয় সাইজের মেমোরি নেয় — প্রচুর RAM বাঁচে!" }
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
          { label: "(a)", title: "Graph সংজ্ঞা", body: "• Directed Graph (Digraph): এজগুলোর নির্দিষ্ট দিক থাকে (u→v)। • Weighted Graph: প্রতি এজের একটি খরচ/মান থাকে। • Strongly Connected: প্রতিটি u,v জোড়ার জন্য u→v এবং v→u উভয় দিকেই directed path থাকে।" },
          { label: "(b)", title: "B₄ ও Path Matrix P নিয়ম (মডেল চিত্র ধরে পদ্ধতি)", body: "m=4 হলে: B₄ = A + A² + A³ + A⁴ (সাধারণ ম্যাট্রিক্স গুণ)। যেখানে Aᵏ[i][j] = i থেকে j-তে ঠিক k-দৈর্ঘ্যের পথ সংখ্যা। Path Matrix P[i][j] = 1 যদি B₄[i][j] > 0, নাহলে 0। P-এর সবগুলো ঘর 1 হলেই গ্রাফটি Strongly Connected!" },
          { label: "(c)", title: "DFS Reachability Trace পদ্ধতি", body: "শুরুতে Stack=[C], STATUS[C]=2। pop করে প্রিন্ট করুন (STATUS=3) এবং তার সব unvisited (STATUS=1) প্রতিবেশী push করুন (STATUS=2)। Stack খালি হলে যা যা প্রিন্ট হয়েছে সেগুলোই C থেকে reachable nodes।" }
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
          { label: "(a)", title: "Linear Array ও দৈর্ঘ্য", body: "একই টাইপের ডেটার ক্রমিক (contiguous) সংগ্রহ। উপাদান সংখ্যা: Length = UB − LB + 1।" },
          { label: "(b)", title: "Binary Search (120 খোঁজা — O(log n))", body: "Sorted অ্যারেতে Beg=1, End=n, Mid=⌊(Beg+End)/2⌋। A[Mid]<120 হলে Beg=Mid+1; A[Mid]>120 হলে End=Mid−1; Beg>End হলে Not Found (120 না থাকলে ঠিক সেটাই রিপোর্ট করুন)।" },
          { label: "(c)", title: "2D Array Address সূত্র", body: "A[LB₁:UB₁, LB₂:UB₂]:\n• Row-Major: LOC(A[i,j]) = Base + w [ n₂(i − LB₁) + (j − LB₂) ]\n• Column-Major: LOC(A[i,j]) = Base + w [ n₁(j − LB₂) + (i − LB₁) ]।" }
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
          { label: "(a)", title: "কখন Array উত্তম?", body: "যখন সাইজ আগে থেকে জানা, ঘন ঘন index দিয়ে random access লাগে (O(1)), মেমোরি খুব সীমিত (no pointer overhead), বা Binary Search করতে হয়।" },
          { label: "(b)", title: "LL Insertion-এর ৪টি ধাপ", body: "১) Beginning: new->next=head; head=new। ২) After node P: new->next=P->next; P->next=new। ৩) End: tail->next=new; new->next=NULL। ৪) Sorted List: item > p->data থাকা পর্যন্ত prev, p এগিয়ে শেষে prev-এর পরে বসান।" },
          { label: "(c)", title: "Overflow বনাম Underflow", body: "Overflow: মেমোরি/অ্যারে পূর্ণ থাকা অবস্থায় নতুন ডেটা ঢোকানোর চেষ্টা (malloc returns NULL)। Underflow: খালি স্ট্রাকচার থেকে ডেটা মুছতে/পড়তে চাওয়া (head==NULL বা top==-1)।" }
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
          { label: "(a)", title: "Fixed-Length Bits হিসাব", body: "স্ট্রিং 'FDEGAACAAGAAFABAAB'-এর দৈর্ঘ্য = 18 অক্ষর। ইউনিক অক্ষর 7টি (A,B,C,D,E,F,G)।\nপ্রতি অক্ষরে ন্যূনতম বিট = ⌈log₂ 7⌉ = 3 bits।\nমোট বিট = 18 × 3 = 54 bits।" },
          {
            label: "(b)",
            title: "Huffman Tree for 'data structure' (১৪ অক্ষর, space সহ)",
            body: "ফ্রিকোয়েন্সি: t:3, a:2, r:2, u:2, d:1, s:1, c:1, e:1, space:1। প্রতিবার সর্বনিম্ন ২টি মার্জ করে prefix-free কোড:",
            table: {
              headers: ["অক্ষর", "Freq", "সর্বনিম্ন দৈর্ঘ্য (Optimal Len)", "Freq × Len"],
              rows: [
                ["t", "3", "2 bits", "6"],
                ["a, r, u", "2 প্রতিটি (মোট 6)", "3 bits প্রতিটি", "18"],
                ["d, s, c, e, space", "1 প্রতিটি (মোট 5)", "4 bits প্রতিটি", "20"]
              ]
            }
          },
          { label: "(c)", title: "Threaded BT সুবিধা/অসুবিধা", body: "সুবিধা: Stack/Recursion ছাড়াই দ্রুত Inorder, খালি পয়েন্টার সাশ্রয়। অসুবিধা: insert/delete জটিল, extra flag বিট লাগে।" }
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
          { label: "(a)", title: "Collision Resolution", body: "Open Hashing (Separate Chaining) এবং Closed Hashing / Open Addressing (Linear, Quadratic, Double Hashing, Plus-3)।" },
          {
            label: "(b)",
            title: "Chaining (k % 9) — 5, 29, 20, 0, 27, 26, 17, 18",
            body: "প্রতিটি বাকেট একটি লিংকড লিস্ট রাখে:",
            table: {
              headers: ["Bucket", "0", "1", "2", "3", "4", "5", "6", "7", "8"],
              rows: [["List", "0→27→18", "—", "29→20", "—", "—", "5", "—", "—", "26→17"]]
            }
          },
          { label: "(c)", title: "Linear Probing (k mod 10) — 12,18,13,2,3,23,5,15", body: "চূড়ান্ত টেবিল: [0:—, 1:—, 2:12, 3:13, 4:2, 5:3, 6:23, 7:5, 8:18, 9:15]। (15 রাখা হয়েছে স্লট 9-এ, 5 রাখা হয়েছে 7-এ, 23 রাখা হয়েছে 6-এ)।" }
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
          { label: "(a)", title: "Stack vs Queue", body: "Stack = LIFO (১ প্রান্ত, Recursion/Undo); Queue = FIFO (২ প্রান্ত, Printer/BFS)।" },
          {
            label: "(b)",
            title: "Infix → Postfix & Prefix ফলাফল",
            body: "(i) A + (B*C/5 − (D/E^F)*G)*H:\n• Postfix: A B C * 5 / D E F ^ / G * - H * +\n• Prefix:  + A * - / * B C 5 * / D ^ E F G H\n\n(ii) (1/2)*3 + 4^5 + 6*7:\n• Postfix: 1 2 / 3 * 4 5 ^ + 6 7 * +\n• Prefix:  + + * / 1 2 3 ^ 4 5 * 6 7"
          },
          { label: "(c)", title: "Postfix Eval: 18,6,/,6,2,+,*,12,4,/,-", body: "18/6=3 → [3] | 6+2=8 → [3,8] | 3×8=24 → [24] | 12/4=3 → [24,3] | 24−3 = 21।" }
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
          { label: "(a)", title: "Tree পরিভাষা", body: "• Siblings: একই parent-এর একাধিক child নোড। • Successor (Inorder): কোনো নোডের right subtree-এর সর্বনিম্ন নোড। • Level: Root থেকে কোনো নোডের দূরত্ব (root level 0 বা 1)।" },
          { label: "(b)", title: "Traversal পদ্ধতি (মডেল চিত্র ধরে)", body: "Pre: N-L-R | In: L-N-R | Post: L-R-N। (যেমন ট্রির মূল সংখ্যাগুলো BST-তে দিলে Inorder সর্বদা ছোট→বড় ক্রমে আসবে)।" },
          { label: "(c)", title: "BST Search ‘14’ ও Insert ‘5’ পদ্ধতি", body: "Root থেকে শুরু করে ছোট হলে বামে, বড় হলে ডানে যান। ‘14’ মিললে Found! ‘5’ খালি NULL পজিশনে না পৌঁছানো পর্যন্ত তুলনা করে leaf হিসেবে জোড়া দিন।" }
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
            body: "ASCII ডায়াগ্রাম ও Inorder চেক (20,45,50,55,77,83):",
            code: `       55
      /  \\
    50    77
   /        \\
  45         83
 /
20`
          },
          { label: "(b)", title: "Linked Representation of BT", body: "`struct Node { int data; struct Node *left, *right; };` — যেকোনো আকারের ট্রিতে কোনো মেমোরি অপচয় হয় না (skewed tree হলেও)।" },
          {
            label: "(c)",
            title: "Max-Heap Build: 88, 56, 95, 84, 56, 48, 90, 19, 12",
            body: "Insert-by-insert sift-up:",
            code: `1. [88]
2. [88, 56]
3. [88, 56, 95] -> swap(95,88) -> [95, 56, 88]
4. [95, 56, 88, 84] -> swap(84,56) -> [95, 84, 88, 56]
5. [95, 84, 88, 56, 56] (OK)
6. [95, 84, 88, 56, 56, 48] (OK)
7. [95, 84, 88, 56, 56, 48, 90] -> swap(90,88) -> [95, 84, 90, 56, 56, 48, 88]
8. [95, 84, 90, 56, 56, 48, 88, 19] (OK)
9. [95, 84, 90, 56, 56, 48, 88, 19, 12] (OK) ✅`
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
          { label: "(a)", title: "Traversal ও STATUS ফিল্ড", body: "২টি উপায়: BFS (Queue) এবং DFS (Stack)। ৩টি STATUS মান: 1 (Ready / unvisited), 2 (Waiting / in queue or stack), 3 (Processed / visited & done) — এটি cycle/infinite loop আটকায়।" },
          { label: "(b)", title: "Adjacency Matrix", body: "n×n বুলিয়ান ম্যাট্রিক্স যেখানে edge থাকলে 1, না থাকলে 0। Sparse গ্রাফে মেমোরি অপচয় বেশি।" },
          { label: "(c)", title: "City E→K Path (মডেল চিত্র ধরে স্ট্যান্ডার্ড নোট)", body: "সঠিক min-stops (অন্যতম কম সংখ্যক শহর) পাথ নিশ্চিত করতে BFS ব্যবহার করা উচিত, তবে DFS দিলে ব্যাকট্র্যাকিং করে E থেকে K পর্যন্ত সবকটি simple path বের করে সবচেয়ে কম edge-এর পাথটি নির্বাচন করবেন।" }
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
          { label: "(a)", title: "Linear vs Non-Linear ও Binary Search 110", body: "Linear: Array/LL/Stack/Queue; Non-linear: Tree/Graph। Binary Search: Beg/End/Mid নিয়ে প্রতিবার অর্ধেক বাদ দিন।" },
          {
            label: "(b)",
            title: "3D Array Address Calculation: Maze[5, -1, 4]",
            body: "Row-Major সূত্র: Base + w × [ ((E₁·L₂ + E₂)·L₃) + E₃ ]",
            code: `L₁ = 6 − 2 + 1 = 5,   L₂ = (−1) − (−4) + 1 = 4,   L₃ = 5 − 1 + 1 = 5
E₁ = 5 − 2 = 3,       E₂ = (−1) − (−4) = 3,       E₃ = 4 − 1 = 3

Row-Major Index = ((3 × 4 + 3) × 5) + 3 = (15 × 5) + 3 = 78
LOC(Maze[5,-1,4]) = 100 + 4 × 78 = 100 + 312 = 412 ✅
(Col-Majorও এখানে একই: ((3×4+3)×5)+3 = 78 → 412!)`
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
          { label: "(a)", title: "C++ STL Vector ও Graph Adjacency List", body: "`vector<int>` হলো ডাইনামিক সাইজের অ্যারে (`push_back`, `size`, `O(1)` access)। গ্রাফের জন্য `vector<int> adj[V];` ব্যবহার করলে Sparse গ্রাফে O(V+E) স্পেস লাগে।" },
          {
            label: "(b)",
            title: "Connected Components Count (DFS)",
            body: "সব নোডের জন্য loop চালিয়ে unvisited পেলে DFS কল ও count বাড়ান:",
            code: `void dfs(int u) {
    vis[u] = 1;
    for (int v : adj[u]) if (!vis[v]) dfs(v);
}
// Main: int comp=0; for(i=1..n) if(!vis[i]){ comp++; dfs(i); }`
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
          { label: "(a)", title: "Lower-Triangular Sparse Matrix 1D Formula", body: "Row i এর আগে (1+2+...+(i−1)) = i(i−1)/2 টি উপাদান থাকে। সুতরাং A[i,j] (1-indexed, i≥j) এর 1D অবস্থান = `i(i − 1)/2 + j`। (0-indexed হলে `i(i+1)/2 + j`)।" },
          { label: "(b)", title: "Infix → Postfix & Prefix: A+(B−C+D)*E/F+G↑H", body: "• Postfix: A B C - D + E * F / + G H ↑ +\n• Prefix:  + + A / * + - B C D E F ↑ G H" },
          { label: "(c)", title: "Array vs LL Access Time", body: "Array: O(1) (Base + w×(i−LB))। Linked List: O(n) (head থেকে ধাপে ধাপে পয়েন্টার ফলো করতে হয়)।" }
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
            title: "Recursive Delete k-th Node in SLL (C)",
            body: "Base case: head==NULL হলে return NULL; k==1 হলে এই নোড free করে head->next ফেরত দিন:",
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
          { label: "(b)", title: "Collision Techniques & Chaining k%9", body: "Collision: Separate Chaining vs Open Addressing (Linear/Quad/Double/Plus-3)।\nChaining m=9 (5,29,20,0,27,26,17,18): Bucket 0:[0→27→18], Bucket 2:[29→20], Bucket 5:[5], Bucket 8:[26→17]; বাকি সব NULL।" }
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
          { label: "(a)", title: "Binary Indexed Tree (Fenwick Tree)", body: "Array-ভিত্তিক ট্রির মাধ্যমে O(log n) সময়ে Point Update ও Prefix Sum বের করা হয়। মূল বিট ট্রিক: `LSB(i) = i & (-i)`। Update: `i += i & (-i)` (n পর্যন্ত); Query Sum: `i -= i & (-i)` (1 পর্যন্ত)।" },
          { label: "(b)", title: "Postfix Eval (52.5m সেট)", body: "18/6=3 | 6+2=8 | 3×8=24 | 12/4=3 | 24−3 = 21।" }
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
          { label: "(a)", title: "Depth of CBT (n=1129)", body: "2¹⁰=1024 ≤ 1129 < 2048=2¹¹ ⇒ Depth = ⌊log₂ 1129⌋ + 1 = 10 + 1 = 11।" },
          { label: "(b)", title: "Max-Heap বনাম Min-Heap", body: "Max-Heap: parent ≥ children (root সর্ববৃহৎ, Heap Sort ascending-এ ব্যবহৃত)। Min-Heap: parent ≤ children (root সর্বনিম্ন, Dijkstra/Prim-এ ব্যবহৃত)।" },
          { label: "(c)", title: "Max-Heap: 67,29,90,12,34,90,9,12", body: "67→[67] | 29→[67,29] | 90→[90,29,67] | 12→[90,29,67,12] | 34→[90,34,67,12,29] | 90→[90,34,90,12,29,67] | 9→[90,34,90,12,29,67,9] | 12→[90,34,90,12,29,67,9,12] ✅।" }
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
            title: "BST Insert: 40,60,50,33,35,55,11,12",
            body: "Inorder: 11,12,33,35,40,50,55,60 | Preorder: 40,33,11,12,35,60,50,55 | Postorder: 12,11,35,33,55,50,60,40।",
            code: `         40
       /    \\
     33      60
    /  \\    /
   11  35  50
    \\        \\
     12       55`
          },
          { label: "(b)", title: "CBT 10,00,000 (10⁶) নোডের Depth", body: "2¹⁹ = 524,288 ≤ 1,000,000 < 1,048,576 = 2²⁰ ⇒ Depth = ⌊log₂ 10⁶⌋ + 1 = 19 + 1 = 20।" }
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
          { label: "(a)", title: "Warshall's Shortest Path Recurrence", body: "Q₀ তৈরি করুন (0→∞)। তারপর প্রতিটি k=1..n এর জন্য: `Q_k[i][j] = min(Q_{k−1}[i][j], Q_{k−1}[i][k] + Q_{k−1}[k][j])`। Time: O(n³)।" },
          { label: "(b)", title: "DFS Reachable & STATUS Field", body: "STATUS: 1=Ready, 2=Waiting (Stack-এ আছে), 3=Processed। এটি না থাকলে একই নোড বারবার ভিজিট হয়ে ইনফিনিট লুপ হতো।" }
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
