"use strict";

// Exam-Script Ready ("খাতায় লেখার মতো") Full Answers — Part 1: CSE2121 & CSE2111 (20 Answers)
// All video & playlist links verified live via YouTube oEmbed.

const ANSWERS_CS1 = {
  // ============================================================================
  // CSE2121: DATA STRUCTURE (ds_p1 .. ds_p10)
  // ============================================================================
  ds_p1: {
    stars: 5,
    marksSplit: "(a) ৩ + (b) ২.৫ + (c) ৩.২৫ = ৮.৭৫ নম্বর",
    examTip: "তুলনামূলক টেবিল দিয়ে (a) ও (b) লিখুন, তারপর পরিষ্কার Node struct, pointer diagram (prev → curr → next) এবং মন্তব্যসহ C কোড লিখলে পুরো নম্বর পাওয়া যায়।",
    video: { title: "Linked List Bangla — Bedar Sir", lang: "বাংলা", url: "https://www.youtube.com/watch?v=4bp9xAqddao" },
    playlist: { title: "Data Structures Full — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezugf1uH-OmJF43TEHdi5dg8w" },
    sections: [
      {
        type: "table",
        heading: "(a) ৪ ধরনের Linked List-এর তুলনা",
        headers: ["বৈশিষ্ট্য", "Singly LL", "Doubly LL", "Circular Singly", "Circular Doubly"],
        rows: [
          ["পয়েন্টার সংখ্যা", "১টি (next)", "২টি (prev, next)", "১টি (next)", "২টি (prev, next)"],
          ["শেষ নোডের next", "NULL", "NULL", "head-কে নির্দেশ করে", "head-কে নির্দেশ করে"],
          ["head-এর prev", "নেই", "NULL", "নেই", "tail-কে নির্দেশ করে"],
          ["ট্রাভার্সাল দিক", "শুধু সামনে", "সামনে ও পেছনে", "বৃত্তাকার (সামনে)", "বৃত্তাকার (উভয়)"],
          ["মেমোরি ও ব্যবহার", "সবচেয়ে কম; Stack/Queue", "বেশি; Undo/Redo, Browser", "কম; Round-Robin", "সবচেয়ে বেশি; Deque"]
        ]
      },
      {
        type: "table",
        heading: "(b) Array বনাম Linked List",
        headers: ["তুলনার বিষয়", "Array", "Linked List"],
        rows: [
          ["মেমোরি বরাদ্দ", "Contiguous (Static/Fixed size)", "Non-contiguous (Dynamic malloc)"],
          ["Random Access", "O(1) — ইন্ডেক্স দিয়ে সরাসরি", "O(n) — head থেকে খুঁজতে হয়"],
          ["Insert / Delete (শুরুতে)", "O(n) — এলিমেন্ট শিফট করতে হয়", "O(1) — শুধু পয়েন্টার বদলায়"],
          ["অতিরিক্ত মেমোরি", "নেই", "প্রতি নোডে পয়েন্টার ওভারহেড"]
        ]
      },
      {
        type: "code",
        heading: "(c) Singly Linked List Reverse ও Delete at Position (C Program)",
        lang: "c",
        content: `struct Node { int data; struct Node *next; };

// 1) Reverse: 10->20->30->40->NULL  ==>  40->30->20->10->NULL
struct Node* reverseList(struct Node *head) {
    struct Node *prev = NULL, *curr = head, *nextNode = NULL;
    while (curr != NULL) {
        nextNode = curr->next;   // ধাপ ১: পরের নোড ধরে রাখুন
        curr->next = prev;       // ধাপ ২: লিংক উল্টে দিন
        prev = curr;             // ধাপ ৩: prev এক ধাপ এগোন
        curr = nextNode;         // ধাপ ৪: curr এক ধাপ এগোন
    }
    return prev;                 // নতুন head
}

// 2) Delete node at 1-indexed position pos
struct Node* deleteAtPos(struct Node *head, int pos) {
    if (head == NULL || pos < 1) return head;
    if (pos == 1) {
        struct Node *temp = head;
        head = head->next;
        free(temp);
        return head;
    }
    struct Node *curr = head;
    for (int i = 1; i < pos - 1 && curr->next != NULL; i++) {
        curr = curr->next;
    }
    if (curr->next != NULL) {
        struct Node *temp = curr->next;
        curr->next = temp->next;
        free(temp);
    }
    return head;
}`
      },
      {
        type: "text",
        heading: "Dry Run (Reverse — খাতায় দেখিয়ে দিলে ফুল মার্কস)",
        content: "শুরুতে: prev=NULL, curr=10। (1) next=20, 10→NULL, prev=10, curr=20। (2) next=30, 20→10, prev=20, curr=30। (3) next=40, 30→20, prev=30, curr=40। (4) next=NULL, 40→30, prev=40, curr=NULL। লুপ শেষে নতুন head = 40 (Time: O(n), Space: O(1))।"
      }
    ]
  },

  ds_p2: {
    stars: 5,
    marksSplit: "(a) ৩ + (b) ৩ + (c) ২.৭৫ = ৮.৭৫ নম্বর",
    examTip: "Sparse graph মেমোরি হিসাবে বাইট ও মেগাবাইট (MB বনাম KB) স্পষ্টভাবে লিখবেন এবং Weighted Undirected Matrix অবশ্যই সিমেট্রিক করবেন।",
    video: { title: "Adjacency List — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/watch?v=0L6WPq3bT9w" },
    playlist: { title: "Data Structures Full — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezugf1uH-OmJF43TEHdi5dg8w" },
    sections: [
      {
        type: "table",
        heading: "(a) Adjacency List বনাম Adjacency Matrix",
        headers: ["মানদণ্ড", "Adjacency Matrix", "Adjacency List"],
        rows: [
          ["স্পেস কমপ্লেক্সিটি", "O(V²)", "O(V + E)"],
          ["এজ (u,v) চেক করতে", "O(1) — সরাসরি M[u][v]", "O(deg(u)) — লিস্ট ঘুরতে হয়"],
          ["সব প্রতিবেশী খুঁজতে", "O(V)", "O(deg(u))"],
          ["কখন ভালো?", "Dense Graph (E ≈ V²)", "Sparse Graph (E ≪ V²)"]
        ]
      },
      {
        type: "steps",
        heading: "(b) Sparse Graph (V = 10,000, E = 15,000) মেমোরি বিশ্লেষণ",
        items: [
          "ধরি প্রতিটি integer = 4 bytes এবং প্রতিটি pointer = 4 bytes (বা 8 bytes 64-bit সিস্টেমে)।",
          "Adjacency Matrix: V² = 10,000 × 10,000 = 10⁸ cells = 400,000,000 bytes ≈ 381.5 MB (~400 MB)। এর ৯৯.৯৭% ঘরই ০ (অপচয়)!",
          "Adjacency List (Undirected): Vটি head pointer + 2Eটি edge node = 10,000 × 4B + 30,000 × 8B = 40 KB + 240 KB = 280 KB (~0.28 MB; 64-bit হলে ~560 KB)।",
          "সিদ্ধান্ত: যেহেতু E = 15,000 ≪ V² = 10⁸, তাই Adjacency List প্রায় ৭০০–১৪০০ গুণ কম মেমোরি নেবে।"
        ]
      },
      {
        type: "table",
        heading: "(c) Weighted Undirected Adjacency Matrix: (A,B,4), (A,C,7), (B,C,2), (B,D,6), (C,D,3)",
        headers: ["Vertex", "A", "B", "C", "D"],
        rows: [
          ["A", "0", "4", "7", "0 / ∞"],
          ["B", "4", "0", "2", "6"],
          ["C", "7", "2", "0", "3"],
          ["D", "0 / ∞", "6", "3", "0"]
        ]
      },
      {
        type: "text",
        heading: "নোট",
        content: "Undirected গ্রাফে M[i][j] = M[j][i] (সিমেট্রিক ম্যাট্রিক্স)। সংযোগ না থাকলে সাধারণ অ্যাডজ্যাসেন্সি ম্যাট্রিক্সে 0 এবং শর্টেস্ট-পাথ অ্যালগরিদমে ∞ লেখা হয়।"
      }
    ]
  },

  ds_p3: {
    stars: 5,
    marksSplit: "(a) ২ + (b) ৪.৫ + (c) ২.২৫ = ৮.৭৫ নম্বর",
    examTip: "Build Max-Heap ধাপের পর প্রতিটি Swap ও Heapify শেষে অ্যারেটি আলাদা লাইনে দেখান—খাতায় পরীক্ষক ধাপ গুনে নম্বর দেন।",
    video: { title: "Heap Sort & Heapify — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/watch?v=9Qsgv--78L0" },
    playlist: { title: "Data Structures Full — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezugf1uH-OmJF43TEHdi5dg8w" },
    sections: [
      {
        type: "text",
        heading: "(a) Heap / Priority Queue-এর বাস্তব ব্যবহার",
        content: "1) Operating System CPU Scheduling (সবচেয়ে বেশি priority-র প্রসেস আগে চলে)। 2) Dijkstra's Shortest Path ও Prim's MST অ্যালগরিদমে min-node দ্রুত বের করতে (O(log V))। 3) Huffman Coding ও Event-driven simulation।"
      },
      {
        type: "steps",
        heading: "(b) Heap Sort Trace: A = [25, 17, 31, 13, 2, 8, 19] (n = 7)",
        items: [
          "ধাপ ১ (Build Max-Heap, i = ⌊n/2⌋−1 = 2 থেকে 0 পর্যন্ত): i=2 → subtree [31, 8, 19] ঠিক আছে। i=1 → [17, 13, 2] ঠিক আছে। i=0 → root=25, max child=31 → swap(25,31) ⇒ [31, 17, 25, 13, 2, 8, 19]।",
          "Pass 1: swap(A[0]=31, A[6]=19) → heap size 6, heapify(0) ⇒ [25, 17, 19, 13, 2, 8 | 31]।",
          "Pass 2: swap(25, 8) → heap size 5, heapify(0) ⇒ [19, 17, 8, 13, 2 | 25, 31]।",
          "Pass 3: swap(19, 2) → heap size 4, heapify(0) ⇒ [17, 13, 8, 2 | 19, 25, 31]।",
          "Pass 4: swap(17, 2) → heap size 3, heapify(0) ⇒ [13, 2, 8 | 17, 19, 25, 31]।",
          "Pass 5: swap(13, 8) → heap size 2, heapify(0) ⇒ [8, 2 | 13, 17, 19, 25, 31]।",
          "Pass 6: swap(8, 2) ⇒ চূড়ান্ত Sorted Array: [2, 8, 13, 17, 19, 25, 31]।"
        ]
      },
      {
        type: "code",
        heading: "(c) Heapify অপারেশন (O(log n))",
        lang: "c",
        content: `void heapify(int A[], int n, int i) {
    int largest = i;
    int left  = 2 * i + 1;
    int right = 2 * i + 2;
    if (left < n && A[left] > A[largest])   largest = left;
    if (right < n && A[right] > A[largest]) largest = right;
    if (largest != i) {
        int tmp = A[i]; A[i] = A[largest]; A[largest] = tmp;
        heapify(A, n, largest);  // নিচের subtree-তে আবার চালান
    }
}
// Time Complexity: Build = O(n), Sorting = O(n log n), Space = O(1)`
      }
    ]
  },

  ds_p4: {
    stars: 5,
    marksSplit: "(a) ৪ + (b) ৪.৭৫ = ৮.৭৫ নম্বর",
    examTip: "BFS বনাম DFS পার্থক্যে অবশ্যই Queue vs Stack, STATUS (1/2/3) এবং Time Complexity O(V+E) উল্লেখ করবেন।",
    video: { title: "BFS & DFS Traversal — Coding With Dada", lang: "বাংলা", url: "https://www.youtube.com/watch?v=shd5A35nAlQ" },
    playlist: { title: "Data Structures Full — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiEwaANNt3OqJPVIxwp2ebiT" },
    sections: [
      {
        type: "table",
        heading: "(a) BFS বনাম DFS তুলনামূলক পার্থক্য",
        headers: ["বৈশিষ্ট্য", "BFS (Breadth-First Search)", "DFS (Depth-First Search)"],
        rows: [
          ["ব্যবহৃত ডেটা স্ট্রাকচার", "Queue (FIFO)", "Stack (LIFO) / Recursion"],
          ["ট্রাভার্সাল ধরণ", "Level-by-level (পাশাপাশি)", "Branch-by-branch (গভীরে)"],
          ["Shortest Path (Unweighted)", "হ্যাঁ, সবসময় দেয়", "না, নিশ্চয়তা দেয় না"],
          ["Time Complexity", "O(V + E) (Adj List)", "O(V + E) (Adj List)"],
          ["মেমোরি ব্যবহার", "বেশি (চওড়া গ্রাফে)", "কম (লম্বা/গভীর গ্রাফে)"],
          ["প্রধান ব্যবহার", "Shortest hop, Peer-to-peer", "Cycle detection, Topological sort, Maze"]
        ]
      },
      {
        type: "text",
        heading: "৩টি STATUS মান (Schaum's Outline নিয়ম)",
        content: "STATUS = 1 (Ready): নোডটি এখনো ভিজিট হয়নি। STATUS = 2 (Waiting): Queue/Stack-এ ঢোকানো হয়েছে। STATUS = 3 (Processed): Queue/Stack থেকে বের করে প্রসেস করা শেষ।"
      },
      {
        type: "steps",
        heading: "(b) Worked Trace (Adj List: A→B,C | B→D,E | C→F | D→∅ | E→F | F→∅, শুরু: A)",
        items: [
          "BFS (Queue): push A → pop A (push B,C) → pop B (push D,E) → pop C (push F) → pop D → pop E → pop F। BFS Order: A, B, C, D, E, F।",
          "DFS (Stack — উল্টো ক্রমে push): push A → pop A (push C,B) → pop B (push E,D) → pop D → pop E (push F) → pop F → pop C। DFS Order: A, B, D, E, F, C।",
          "Reachability: A থেকে reachable নোডসমূহ = {A, B, C, D, E, F}। যদি A থেকে E-তে shortest hop লাগে, BFS পাথ = A → B → E (২ edge)।"
        ]
      }
    ]
  },

  ds_p5: {
    stars: 5,
    marksSplit: "(a) ৩ + (b) ২.৭৫ + (c) ৩ = ৮.৭৫ নম্বর",
    examTip: "২০২৫-এর নতুন Q1 ও Q6! ADT-র সংজ্ঞা 'WHAT vs HOW' এবং Recursion-এর ২টি শর্ত স্পষ্ট বুলেট করে লিখবেন।",
    video: { title: "Recursion & Factorial in C — codeitup", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=WVhyvblORNE" },
    playlist: { title: "Data Structures Full — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezugf1uH-OmJF43TEHdi5dg8w" },
    sections: [
      {
        type: "table",
        heading: "(a) Data Structure বনাম Abstract Data Type (ADT) ও Static vs Dynamic",
        headers: ["মানদণ্ড", "ADT (Abstract Data Type)", "Data Structure (DS)"],
        rows: [
          ["মূল ধারণা", "কী অপারেশন হবে (WHAT)", "মেমোরিতে কীভাবে রাখা হবে (HOW)"],
          ["বাস্তবায়ন", "Implementation-independent", "Language ও memory-dependent"],
          ["উদাহরণ", "Stack (push, pop, peek)", "Array-based Stack বা LL-based Stack"],
          ["Static vs Dynamic", "Static DS: Array (size fixed compile-time)", "Dynamic DS: Linked List, Tree (size runtime-এ বদলায়)"]
        ]
      },
      {
        type: "text",
        heading: "(b) Printer Job ম্যানেজ করতে Queue কেন ব্যবহৃত হয়?",
        content: "Queue চলে FIFO (First-In, First-Out) নীতিতে। যে ডকুমেন্টটি আগে প্রিন্ট কমান্ড পায়, সেটি আগে প্রিন্ট হয় (fairness বজায় থাকে)। enqueue() নতুন জব শেষে যোগ করে এবং dequeue() সামনের জব প্রিন্টারে পাঠায়।"
      },
      {
        type: "steps",
        heading: "(c) Recursion-এর ২টি অপরিহার্য উপাদান",
        items: [
          "Base Case (Termination Condition): যে শর্তে ফাংশন নিজেকে আর কল করে না (যেমন: n <= 1 হলে return 1)। এটি না থাকলে Stack Overflow হয়।",
          "Recursive Case: বড় সমস্যাকে ছোট একই ধরণের উপ-সমস্যায় ভেঙে নিজেকে কল করা (যেমন: n * factorial(n - 1))।"
        ]
      },
      {
        type: "code",
        heading: "Recursive Factorial C Function ও Call-Stack Trace",
        lang: "c",
        content: `long long factorial(int n) {
    if (n <= 1) return 1;              // Base Case
    return (long long)n * factorial(n - 1); // Recursive Case
}
/* Trace for factorial(4):
   fact(4) = 4 * fact(3)
           = 4 * (3 * fact(2))
           = 4 * (3 * (2 * fact(1)))
           = 4 * 3 * 2 * 1 = 24  (Time: O(n), Stack Space: O(n)) */`
      }
    ]
  },

  ds_p6: {
    stars: 5,
    marksSplit: "(a) ৩ + (b) ২.৭৫ + (c) ৩ = ৮.৭৫ নম্বর",
    examTip: "ট্রি ট্রাভার্সালে অবশ্যই একটি পরিষ্কার ASCII/পেন্সিল ডায়াগ্রাম আঁকবেন এবং Pre/In/Post অর্ডার এক লাইনে না লিখে সূত্র (N-L-R, L-N-R, L-R-N) সহ লিখবেন।",
    video: { title: "Pre/In/Postorder Trick — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=XRcC7bAtL3c" },
    playlist: { title: "Data Structures Full — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiEwaANNt3OqJPVIxwp2ebiT" },
    sections: [
      {
        type: "table",
        heading: "(a) Binary Tree-এর মূল সংজ্ঞাসমূহ",
        headers: ["টার্ম", "সংজ্ঞা"],
        rows: [
          ["Root", "ট্রির সবচেয়ে ওপরের নোড (যার কোনো parent নেই)।"],
          ["Leaf (External Node)", "যে নোডের কোনো child নেই (degree = 0)।"],
          ["Parent & Child", "সরাসরি সংযুক্ত ওপরের নোডটি Parent, নিচেরটি Child।"],
          ["Degree of a Node", "একটি নোডের সরাসরি কতটি child আছে (Binary Tree-তে সর্বোচ্চ ২)।"],
          ["Depth / Height", "n-নোডের Complete Binary Tree-এর depth = ⌊log₂ n⌋ + 1। (যেমন: 1137 নোড ⇒ ⌊10.15⌋+1 = 11)।"]
        ]
      },
      {
        type: "code",
        heading: "(b) Array Representation ও Worked Traversal Tree",
        lang: "text",
        content: `        A(1)            1-indexed Array Rep: [ _, A, B, C, D, E, _, F ]
       /    \\           সূত্র: Parent(i) = ⌊i/2⌋
    B(2)    C(3)              Left Child(i) = 2i
   /   \\       \\              Right Child(i) = 2i + 1
 D(4)  E(5)    F(7)

Linked Rep: struct Node { int data; struct Node *left, *right; };`
      },
      {
        type: "steps",
        heading: "(c) ওপরের ট্রির ৩টি Traversal ফলাফল",
        items: [
          "Preorder (Root → Left → Right): A, B, D, E, C, F",
          "Inorder (Left → Root → Right): D, B, E, A, C, F",
          "Postorder (Left → Right → Root): D, E, B, F, C, A"
        ]
      }
    ]
  },

  ds_p7: {
    stars: 4,
    marksSplit: "(a) ৫.৭৫ + (b) ৩ = ৮.৭৫ নম্বর",
    examTip: "^ (Exponent) অপারেটরটি Right-Associative! Stack table-এর প্রতিটি রো পরিষ্কারভাবে আঁকলে ভুল হবে না।",
    video: { title: "Infix to Postfix — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/watch?v=92TmPsNRjwk" },
    playlist: { title: "Data Structures Full — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezugf1uH-OmJF43TEHdi5dg8w" },
    sections: [
      {
        type: "text",
        heading: "Operator Precedence ও Associativity",
        content: "1) ^ বা ↑ (সর্বোচ্চ, Right-to-Left)  >  2) *, /, % (Left-to-Right)  >  3) +, - (সর্বনিম্ন, Left-to-Right)। নিয়ম: '(' সরাসরি push হয়; ')' এলে '(' না পাওয়া পর্যন্ত pop; নতুন op এলে শীর্ষে সমান/বেশি precedence (Right-assoc বাদে) থাকলে pop।"
      },
      {
        type: "table",
        heading: "(a) Stack Table: A + ( B * C - ( D / E ^ F ) * G ) * H",
        headers: ["Symbol", "Stack", "Postfix Output"],
        rows: [
          ["A", "", "A"],
          ["+", "+", "A"],
          ["(", "+(", "A"],
          ["B", "+(", "A B"],
          ["*", "+(*", "A B"],
          ["C", "+(*", "A B C"],
          ["-", "+(-", "A B C *"],
          ["(", "+(-(", "A B C *"],
          ["D", "+(-(", "A B C * D"],
          ["/", "+(-(/", "A B C * D"],
          ["E", "+(-(/", "A B C * D E"],
          ["^", "+(-( /^", "A B C * D E"],
          ["F", "+(-(/^", "A B C * D E F"],
          [")", "+(-", "A B C * D E F ^ /"],
          ["*", "+(-*", "A B C * D E F ^ /"],
          ["G", "+(-*", "A B C * D E F ^ / G"],
          [")", "+", "A B C * D E F ^ / G * -"],
          ["*", "+*", "A B C * D E F ^ / G * -"],
          ["H", "+*", "A B C * D E F ^ / G * - H"],
          ["END", "", "A B C * D E F ^ / G * - H * +"]
        ]
      },
      {
        type: "steps",
        heading: "(b) Postfix Evaluation: 18, 6, /, 6, 2, +, *, 12, 4, /, -",
        items: [
          "18, 6 push → '/' ⇒ 18/6 = 3 (Stack: [3])",
          "6, 2 push → '+' ⇒ 6+2 = 8 (Stack: [3, 8])",
          "'*' ⇒ 3×8 = 24 (Stack: [24])",
          "12, 4 push → '/' ⇒ 12/4 = 3 (Stack: [24, 3])",
          "'-' ⇒ 24 − 3 = 21 (চূড়ান্ত উত্তর: 21)।"
        ]
      }
    ]
  },

  ds_p8: {
    stars: 4,
    marksSplit: "(a) ২.৭৫ + (b) ৩ + (c) ৩ = ৮.৭৫ নম্বর",
    examTip: "রাবির পুরনো প্রশ্নের একই সংখ্যা (5,29,20,0,27,26,17,18 এবং 12,18,13,2,3,23,5,15) বারবার রিপিট হয়েছে — টেবিল দুটো মুখস্থ না করে হাতে দুবার করে রাখুন।",
    video: { title: "Hashing & Collision — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/watch?v=kWAkC198Mus" },
    playlist: { title: "Data Structures Full — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiEwaANNt3OqJPVIxwp2ebiT" },
    sections: [
      {
        type: "text",
        heading: "(a) Collision Resolution কৌশলসমূহ",
        content: "দুটি ভিন্ন key যদি একই index-এ ম্যাপ হয় তাকে Collision বলে। সমাধান ২ প্রকার: (1) Open Hashing / Separate Chaining (প্রতি বাকেটে Linked List), (2) Closed Hashing / Open Addressing — Linear Probing (h+i)%m, Quadratic Probing (h+i²)%m, Double Hashing ও Plus-3 Probing (h+3i)%m।"
      },
      {
        type: "table",
        heading: "(b) Chaining (m = 9, h(k) = k mod 9) — Keys: 5, 29, 20, 0, 27, 26, 17, 18",
        headers: ["Bucket Index", "Keys inserted (h = k % 9)", "Linked List"],
        rows: [
          ["0", "0, 27, 18", "0 → 27 → 18"],
          ["2", "29, 20", "29 → 20"],
          ["5", "5", "5"],
          ["8", "26, 17", "26 → 17"],
          ["1, 3, 4, 6, 7", "—", "NULL"]
        ]
      },
      {
        type: "table",
        heading: "(c) Linear Probing (m = 10, h(k) = k mod 10) — Keys: 12, 18, 13, 2, 3, 23, 5, 15",
        headers: ["Key", "h(k)=k%10", "Final Slot", "নোট"],
        rows: [
          ["12", "2", "2", "খালি"],
          ["18", "8", "8", "খালি"],
          ["13", "3", "3", "খালি"],
          ["2", "2", "4", "2, 3 পূর্ণ → 4"],
          ["3", "3", "5", "3, 4 পূর্ণ → 5"],
          ["23", "3", "6", "3, 4, 5 পূর্ণ → 6"],
          ["5", "5", "7", "5, 6 পূর্ণ → 7"],
          ["15", "5", "9", "5, 6, 7, 8 পূর্ণ → 9"]
        ]
      }
    ]
  },

  ds_p9: {
    stars: 4,
    marksSplit: "(a) ৪ + (b) ৪.৭৫ = ৮.৭৫ নম্বর",
    examTip: "BST-এর ৩টি Delete Case (Leaf, 1-child, 2-child Inorder Successor) অবশ্যই আলাদা হেডিংয়ে লিখবেন।",
    video: { title: "Binary Search Tree — Coding With Dada", lang: "বাংলা", url: "https://www.youtube.com/watch?v=hEa-TnV-tg0" },
    playlist: { title: "Data Structures Full — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezugf1uH-OmJF43TEHdi5dg8w" },
    sections: [
      {
        type: "code",
        heading: "(a) BST Insertion: 55, 77, 50, 83, 45, 20 (নিয়ম: Left < Root < Right)",
        lang: "text",
        content: `ধাপ: 55(root) → 77(>55 right) → 50(<55 left) → 83(>55,>77 right) → 45(<55,<50 left) → 20(<55,<50,<45 left)

        55
       /  \\
     50    77
    /        \\
   45         83
  /
 20

Inorder Traversal (সর্বদা sorted): 20, 45, 50, 55, 77, 83`
      },
      {
        type: "steps",
        heading: "(b) BST Search ও Deletion-এর ৩টি কেস",
        items: [
          "Search (Time O(h), Avg O(log n)): key == node হলে পাওয়া গেছে; key < node হলে left subtree; key > node হলে right subtree-তে যান।",
          "Delete Case 1 (Leaf Node — 0 child): সরাসরি নোডটি মুছে parent-এর পয়েন্টার NULL করুন। (যেমন: 20 বা 83 ডিলিট)।",
          "Delete Case 2 (1 Child): নোডটি সরিয়ে তার একমাত্র child-কে সরাসরি parent-এর সাথে যুক্ত করুন। (যেমন: 50 ডিলিট → 55-এর left = 45)।",
          "Delete Case 3 (2 Children): নোডটির মান তার Inorder Successor (right subtree-এর সর্বনিম্ন মান) অথবা Inorder Predecessor দিয়ে প্রতিস্থাপন করুন, তারপর ঐ successor নোডটি ডিলিট করুন।"
        ]
      }
    ]
  },

  ds_p10: {
    stars: 3,
    marksSplit: "Warshall বা Huffman — যেকোনো ১টি: ৮.৭৫ নম্বর",
    examTip: "Warshall ম্যাট্রিক্সে ডায়াগনাল-সহ সব ঘর Q₀→Q₁→Q₂→Q₃→Q₄ পর্যন্ত ধাপে ধাপে আপডেট দেখান; Huffman-এ প্রতিবার সবচেয়ে ছোট ২টি ফ্রিকোয়েন্সি যোগ করুন।",
    video: { title: "Floyd-Warshall Algo — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=pgNE06YbDZ8" },
    playlist: { title: "Data Structures Full — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiEwaANNt3OqJPVIxwp2ebiT" },
    sections: [
      {
        type: "steps",
        heading: "Warshall's Shortest Path Algorithm (Weighted Matrix)",
        items: [
          "ধাপ ১: Weight matrix W থেকে Q₀ তৈরি করুন — W[i][j] = 0 হলে Q₀[i][j] = ∞, নাহলে Q₀[i][j] = W[i][j]।",
          "ধাপ ২: প্রতিটি intermediate vertex k = 1..n এর জন্য আপডেট সূত্র: Q_k[i][j] = min(Q_{k−1}[i][j], Q_{k−1}[i][k] + Q_{k−1}[k][j])।",
          "উদাহরণ: যদি Q₀[A][C] = ∞, কিন্তু Q₀[A][B] = 4 এবং Q₀[B][C] = 2 হয়, তবে k = B ধাপে Q₂[A][C] = min(∞, 4+2) = 6 আপডেট হবে।",
          "Complexity: Time = O(n³), Space = O(n²)। এটি All-Pairs Shortest Path বের করে।"
        ]
      },
      {
        type: "table",
        heading: "Huffman Coding উদাহরণ (ধরি freq: A:5, B:9, C:12, D:13, E:16, F:45)",
        headers: ["Character", "Freq", "Huffman Code (বাম=0, ডান=1)", "মোট বিট (Freq×Len)"],
        rows: [
          ["F", "45", "0", "45 × 1 = 45"],
          ["C", "12", "100", "12 × 3 = 36"],
          ["D", "13", "101", "13 × 3 = 39"],
          ["A", "5", "1100", "5 × 4 = 20"],
          ["B", "9", "1101", "9 × 4 = 36"],
          ["E", "16", "111", "16 × 3 = 48"]
        ]
      },
      {
        type: "text",
        heading: "সিদ্ধান্ত",
        content: "মোট ভ্যারিয়েবল বিট = 224 bits (fixed-length 3-bit কোডে 100×3 = 300 bits লাগত → প্রায় 25% কমপ্রেশন!)। কোনো কোডই অন্য কোডের prefix নয় (Prefix-free property)।"
      }
    ]
  },

  // ============================================================================
  // CSE2111: DIGITAL SYSTEM DESIGN (dsd_p1 .. dsd_p10)
  // ============================================================================
  dsd_p1: {
    stars: 5,
    marksSplit: "(a) ২ + (b) ২ + (c) ২.৫ + (d) ২.২৫ = ৮.৭৫ নম্বর",
    examTip: "২০২৫-এ Verilog থেকে একাই ১৩ মার্কস এসেছে! তিনটি মডেলিং স্টাইলের কোডে module/endmodule সেমিকোলন ও `reg`/`wire` পার্থক্য ঠিক রাখুন।",
    video: { title: "Verilog Full Course — VLSI POINT", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=SlAL_iGgG08" },
    playlist: { title: "Verilog Complete Hindi — VLSI POINT", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PL_3xKnVkfI2hB9gBEsv5QGB4LRscGAQl9" },
    sections: [
      {
        type: "table",
        heading: "(a)-(b) Synthesis বনাম Simulation ও ৩টি Modeling Style",
        headers: ["বিষয়", "বিবরণ"],
        rows: [
          ["HDL বৈশিষ্ট্য", "Concurrency (সমান্তরাল কাজ), Timing/Delay মডেলিং, Hierarchy, Portability ও Testability।"],
          ["Synthesis", "HDL কোডকে বাস্তব Gate-level netlist / FPGA হার্ডওয়্যারে রূপান্তর করা।"],
          ["Simulation", "হার্ডওয়্যার বানানোর আগেই Testbench দিয়ে ইনপুট দিয়ে লজিক ও Waveform যাচাই করা।"],
          ["Structural / Gate-Level", "গেট বা সাব-মডিউল connect করে সার্কিট বর্ণনা (যেমন: `xor g1(s,a,b);`)।"],
          ["Dataflow Modeling", "Boolean সমীকরণ ও `assign` কীওয়ার্ড ব্যবহার করে ডেটা প্রবাহ বর্ণনা।"],
          ["Behavioral Modeling", "`always` ব্লক, `if-else`, `case` দিয়ে অ্যালগরিদমিক আচরণ বর্ণনা (আউটপুট `reg` টাইপ)।"]
        ]
      },
      {
        type: "code",
        heading: "(c)-(d) Verilog HDL: Half Adder (Dataflow/Structural), 4:1 MUX ও JK-FF",
        lang: "verilog",
        content: `// 1. Half Adder (Dataflow)
module half_adder(input a, b, output sum, carry);
    assign sum   = a ^ b;
    assign carry = a & b;
endmodule

// 2. 4-to-1 MUX (Behavioral)
module mux4x1(input [3:0] I, input [1:0] S, output reg Y);
    always @(*) begin
        case (S)
            2'b00: Y = I[0];
            2'b01: Y = I[1];
            2'b10: Y = I[2];
            2'b11: Y = I[3];
        endcase
    end
endmodule

// 3. Positive-Edge JK Flip-Flop (Behavioral)
module jk_ff(input J, K, clk, output reg Q);
    always @(posedge clk) begin
        case ({J, K})
            2'b00: Q <= Q;     // Hold
            2'b01: Q <= 1'b0;  // Reset
            2'b10: Q <= 1'b1;  // Set
            2'b11: Q <= ~Q;    // Toggle
        endcase
    end
endmodule`
      }
    ]
  },

  dsd_p2: {
    stars: 5,
    marksSplit: "(a) ৩ + (b) ২.৭৫ + (c) ৩ = ৮.৭৫ নম্বর",
    examTip: "BCD Adder-এ অবশ্যই দুটি 4-bit binary adder, AND/OR detection গেট (C = K + Z₈Z₄ + Z₈Z₂) এবং '16 − 10 = 6' কারণটি লিখবেন।",
    video: { title: "CLA Adder Bangla — Sayef Reyadh", lang: "বাংলা", url: "https://www.youtube.com/watch?v=fauYE4riy0s" },
    playlist: { title: "DLD Complete — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezujzfQ6DZQkq9jOhCF3RPUgH" },
    sections: [
      {
        type: "table",
        heading: "(a) Ripple Carry Adder বনাম Carry Look-Ahead (CLA) Adder",
        headers: ["মানদণ্ড", "Ripple Carry Adder", "Carry Look-Ahead (CLA)"],
        rows: [
          ["Carry তৈরি", "আগের স্টেজের carry আসা পর্যন্ত অপেক্ষা", "Gᵢ ও Pᵢ দিয়ে সমান্তরালে একসাথে তৈরি"],
          ["Delay", "O(n) — বিট বাড়লে ধীর হয়", "O(1) — প্রায় constant gate delay"],
          ["হার্ডওয়্যার জটিলতা", "সহজ ও কম গেট", "বেশি গেট ও উচ্চ fan-in প্রয়োজন"]
        ]
      },
      {
        type: "text",
        heading: "CLA Carry সমীকরণসমূহ (অবশ্যই লিখুন)",
        content: "Carry Generate: Gᵢ = Aᵢ·Bᵢ | Carry Propagate: Pᵢ = Aᵢ ⊕ Bᵢ | Sum: Sᵢ = Pᵢ ⊕ Cᵢ।\nC₁ = G₀ + P₀C₀\nC₂ = G₁ + P₁G₀ + P₁P₀C₀\nC₃ = G₂ + P₂G₁ + P₂P₁G₀ + P₂P₁P₀C₀।"
      },
      {
        type: "code",
        heading: "(b) দুটি Half Adder দিয়ে Full Adder & (c) BCD Adder Block Diagram",
        lang: "text",
        content: `Full Adder from 2 Half Adders + 1 OR gate:
  HA1: S1 = A ⊕ B,  C1 = A·B
  HA2: Sum = S1 ⊕ Cin = A ⊕ B ⊕ Cin,  C2 = S1·Cin
  Cout = C1 + C2

BCD Adder (+6 correction):
  4-bit Adder #1: A(4-bit) + B(4-bit) + Cin ==> [K, Z8, Z4, Z2, Z1]
  Detection Logic: C = K + (Z8·Z4) + (Z8·Z2)
  4-bit Adder #2: [Z8 Z4 Z2 Z1] + [0, C, C, 0]  (C=1 হলে +0110 মানে +6 যোগ হয়!)`
      },
      {
        type: "text",
        heading: "কেন BCD যোগে +6 (0110) সংশোধন লাগে?",
        content: "বাইনারি ৪ বিটে ১৬টি সংখ্যা (0–15) থাকে, কিন্তু বৈধ BCD অঙ্ক মাত্র ১০টি (0–9)। তাই যোগফল 9-এর বেশি হলে (1010–1111 বা carry K=1 হলে) 6টি অবৈধ কোড পার করার জন্য 16 − 10 = 6 (0110) যোগ করে সঠিক BCD অঙ্ক ও পরবর্তী দশক carry পাওয়া যায়।"
      }
    ]
  },

  dsd_p3: {
    stars: 5,
    marksSplit: "(a) ৩.৫ + (b) ২.৫ + (c) ২.৭৫ = ৮.৭৫ নম্বর",
    examTip: "Priority Encoder-এর সত্যক সারণিতে don't care (X) এবং Valid Bit (V) অবশ্যই দেখাবেন।",
    video: { title: "Priority Encoder Bangla — Sayef Reyadh", lang: "বাংলা", url: "https://www.youtube.com/watch?v=pN3EAYGKc1w" },
    playlist: { title: "DLD Complete — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezujzfQ6DZQkq9jOhCF3RPUgH" },
    sections: [
      {
        type: "table",
        heading: "(a) 4-to-1 Multiplexer Truth Table",
        headers: ["S₁", "S₀", "Output Y"],
        rows: [
          ["0", "0", "I₀"],
          ["0", "1", "I₁"],
          ["1", "0", "I₂"],
          ["1", "1", "I₃"]
        ]
      },
      {
        type: "text",
        heading: "4:1 MUX সমীকরণ ও 8:1 MUX গঠন",
        content: "Y = S₁'S₀'I₀ + S₁'S₀I₁ + S₁S₀'I₂ + S₁S₀I₃। দুটি 4:1 MUX দিয়ে 8:1 MUX: প্রথম MUX-এ I₀–I₃ এবং দ্বিতীয় MUX-এ I₄–I₇; উভয়ে S₁, S₀ কমন। MSB S₂ দিয়ে 2:1 MUX বা enable লাইনের মাধ্যমে আউটপুট নির্বাচন করা হয়।"
      },
      {
        type: "table",
        heading: "(b) 4-to-2 Priority Encoder (D₃ সর্বোচ্চ অগ্রাধিকার) বনাম Conventional Encoder",
        headers: ["D₃", "D₂", "D₁", "D₀", "X (MSB)", "Y (LSB)", "V (Valid)"],
        rows: [
          ["0", "0", "0", "0", "×", "×", "0"],
          ["0", "0", "0", "1", "0", "0", "1"],
          ["0", "0", "1", "×", "0", "1", "1"],
          ["0", "1", "×", "×", "1", "0", "1"],
          ["1", "×", "×", "×", "1", "1", "1"]
        ]
      },
      {
        type: "text",
        heading: "পার্থক্য ও 74138 Decoder প্রয়োগ",
        content: "Conventional Encoder-এ একসাথে ২টি ইনপুট 1 হলে ভুল আউটপুট আসে, কিন্তু Priority Encoder সর্বোচ্চ priority-র ইনপুটটির কোড দেয়। সমীকরণ: X = D₂ + D₃, Y = D₃ + D₁D₂', V = D₀+D₁+D₂+D₃। Active-low 74138 Decoder (3-to-8) দিয়ে যেকোনো SOP ফাংশনকে minterm পিনগুলো NAND গেটে যুক্ত করে বাস্তবায়ন করা যায়।"
      }
    ]
  },

  dsd_p4: {
    stars: 5,
    marksSplit: "(a) ২.২৫ + (b) ৪.৫ + (c) ২ = ৮.৭৫ নম্বর",
    examTip: "২০২৪ ও ২০২৫ টানা ২ বছর হুবহু এসেছে! 4 D-FF + 4 (2:1) MUX ডায়াগ্রাম এবং Mode=1 (Right) / Mode=0 (Left) দেখিয়ে Timing Diagram আঁকুন।",
    video: { title: "Shift Registers — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=NjMX4hohyRI" },
    playlist: { title: "DLD Complete — Sayef Reyadh", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLKiZXxQe7OiCpRWjor5buLxwVAUfu6oEY" },
    sections: [
      {
        type: "text",
        heading: "(a) Shift Register সংজ্ঞা ও ৪টি প্রধান ধরন",
        content: "ক্লক পালসের মাধ্যমে বাইনারি ডেটা স্টোর ও এক ফ্লিপ-ফ্লপ থেকে আরেকটিতে শিফট করার রেজিস্টার। ৪ ধরন: SISO, SIPO, PISO এবং PIPO। প্রয়োগ: Serial↔Parallel রূপান্তর (UART), Time Delay, Ring/Johnson Counter ও Arithmetic Multiply/Divide (×2 বা ÷2)।"
      },
      {
        type: "table",
        heading: "(b) 4-bit Bidirectional Shift Register (Control Line M)",
        headers: ["Mode (M)", "অপারেশন", "প্রতিটি Flip-Flop-এর D ইনপুট সংযোগ"],
        rows: [
          ["M = 1", "Shift Right (Serial Right In → Q₃ → Q₂ → Q₁ → Q₀)", "D₃ = SRI,  D₂ = Q₃,  D₁ = Q₂,  D₀ = Q₁"],
          ["M = 0", "Shift Left  (Q₃ ← Q₂ ← Q₁ ← Q₀ ← Serial Left In)", "D₃ = Q₂,   D₂ = Q₁,  D₁ = Q₀,  D₀ = SLI"]
        ]
      },
      {
        type: "code",
        heading: "(c) লজিক ও Timing Diagram (উদাহরণ: Q₃Q₂Q₁Q₀ = 1000, M=1 Right Shift)",
        lang: "text",
        content: `কমন লজিক গেট (প্রতি বিট i-এর জন্য): Di = M · Q_{i+1} + M' · Q_{i-1}

CLK : _|‾|_|‾|_|‾|_|‾|_|‾|_
M   : ‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾ (1 = Shift Right, SRI = 0)
Q3  : ‾‾‾|_________________  (1 -> 0 -> 0 -> 0)
Q2  : ___|‾‾‾|_____________  (0 -> 1 -> 0 -> 0)
Q1  : _______|‾‾‾|_________  (0 -> 0 -> 1 -> 0)
Q0  : ___________|‾‾‾|_____  (0 -> 0 -> 0 -> 1)`
      }
    ]
  },

  dsd_p5: {
    stars: 5,
    marksSplit: "(a) ৩ + (b) ২ + (c) ৩.৭৫ = ৮.৭৫ নম্বর",
    examTip: "Frequency Divider অংক ও JK Counter ডিজাইনের ৪টি ধাপ (State Table → Excitation Table → K-Map → Circuit) পরিষ্কারভাবে দেখালে পুরো নম্বর পাবেন।",
    video: { title: "Synchronous Counters — ALL ABOUT ELECTRONICS", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=dIianWwz-Fw" },
    playlist: { title: "DLD Complete — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezujzfQ6DZQkq9jOhCF3RPUgH" },
    sections: [
      {
        type: "table",
        heading: "(a) Asynchronous (Ripple) বনাম Synchronous Counter",
        headers: ["মানদণ্ড", "Asynchronous Counter", "Synchronous Counter"],
        rows: [
          ["Clock সংযোগ", "শুধু প্রথম FF-এ; পরেরগুলো আগের Q পায়", "সবগুলো FF-এ একই সাথে কমন clock"],
          ["Propagation Delay", "বেশি (n × t_pd — cumulative ripple)", "কম (একটি FF + গেট delay)"],
          ["সর্বোচ্চ স্পিড", "কম", "অনেক বেশি"],
          ["সার্কিট জটিলতা", "সহজ", "অতিরিক্ত লজিক গেট লাগে"]
        ]
      },
      {
        type: "text",
        heading: "(b) MOD-16 FF সংখ্যা ও Frequency Divider হিসাব",
        content: "• MOD-16 কাউন্টারের জন্য প্রয়োজনীয় FF সংখ্যা: N = ⌈log₂ 16⌉ = 4টি Flip-Flop।\n• Frequency Divider সূত্র: f_out = f_in / 2ⁿ।\n• উদাহরণ (রাবি ২০২৩): 512 kHz ক্লক ইনপুট হলে 8th FF-এর আউটপুট ফ্রিকোয়েন্সি = 512 / 2⁸ = 512 / 256 = 2 kHz।"
      },
      {
        type: "table",
        heading: "(c) JK Synchronous Counter Design: 000 → 010 → 100 → 110 → 000 (Q₂ Q₁ Q₀)",
        headers: ["Present (Q₂Q₁Q₀)", "Next (Q₂⁺Q₁⁺Q₀⁺)", "J₂K₂", "J₁K₁", "J₀K₀"],
        rows: [
          ["000", "010", "0 ×", "1 ×", "0 ×"],
          ["010", "100", "1 ×", "× 1", "0 ×"],
          ["100", "110", "× 0", "1 ×", "0 ×"],
          ["110", "000", "× 1", "× 1", "0 ×"]
        ]
      },
      {
        type: "text",
        heading: "K-Map থেকে চূড়ান্ত Flip-Flop ইনপুট সমীকরণ",
        content: "বাকি বিজোড় স্টেটগুলো (001, 011, 101, 111) Don't Care (×)। সরলীকরণ করলে: J₀ = 0, K₀ = × (Q₀ সবসময় 0 রাখতে J₀=0, K₀=1)। J₁ = 1, K₁ = 1 (প্রতি ক্লকে toggle)। J₂ = Q₁, K₂ = Q₁।"
      }
    ]
  },

  dsd_p6: {
    stars: 5,
    marksSplit: "(a) ৩ + (b) ২.৭৫ + (c) ৩ = ৮.৭৫ নম্বর",
    examTip: "৪টি NAND দিয়ে XOR বানানোর প্রমাণ De Morgan দিয়ে লিখুন এবং K-Map-এ don't-care ব্যবহার করে শুধু 1-গুলোর গ্রুপ বড় করুন (সব × কভার করা বাধ্যতামূলক নয়)।",
    video: { title: "4-Variable K-Map — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=0vEvpcY8O3o" },
    playlist: { title: "DLD Complete — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezujzfQ6DZQkq9jOhCF3RPUgH" },
    sections: [
      {
        type: "code",
        heading: "(a) মাত্র ৪টি NAND গেট দিয়ে XOR Gate বাস্তবায়ন ও প্রমাণ",
        lang: "text",
        content: `  g1 = (A · B)'
  g2 = (A · g1)' = (A · (A·B)')' = A' + AB = A' + B
  g3 = (B · g1)' = (B · (A·B)')' = B' + AB = A + B'
  Y  = (g2 · g3)' = (A' + B)' + (A + B')' = AB' + A'B = A ⊕ B  (প্রমাণিত!)`
      },
      {
        type: "steps",
        heading: "(b) ২০২৫ Q1(b) Boolean Identities প্রমাণ",
        items: [
          "(i) y + xy'z + xz = (y + xy'z) + xz = (y + xz) + xz [Absorption: y + y'xz = y + xz] = x·z + y? যাচাই করুন: y + xy'z = y + xz, তাই LHS = y + xz + xz = y + xz! (যদি মূল প্রশ্নে xy'z এর বদলে x থাকে তবে y + x + xz = x + y)।",
          "(ii) (x + y)'z + xy' = x'y'z + xy' [De Morgan] = y'(x'z + x) = y'(x + z) [Distributive/Absorption: x + x'z = x + z] (প্রমাণিত!)।"
        ]
      },
      {
        type: "table",
        heading: "(c) K-Map: F(A,B,C,D) = Σ(1,3,7,8,11,15) + d(0,2,5,9)  (সারি AB, কলাম CD)",
        headers: ["AB \\ CD", "00", "01", "11", "10"],
        rows: [
          ["00", "× (0)", "1 (1)", "1 (3)", "× (2)"],
          ["01", "0 (4)", "× (5)", "1 (7)", "0 (6)"],
          ["11", "0 (12)", "0 (13)", "1 (15)", "0 (14)"],
          ["10", "1 (8)", "× (9)", "1 (11)", "0 (10)"]
        ]
      },
      {
        type: "text",
        heading: "গ্রুপিং ও চূড়ান্ত সরলীকৃত সমীকরণ",
        content: "• Quad 1 (কলাম CD=11: m₃,m₇,m₁₁,m₁₅) ⇒ CD।\n• Quad 2 (উপরের সারি AB=00: m₀×,m₁,m₃,m₂×) ⇒ A'B'। (বিকল্পে m₁,m₃,m₅×,m₇ ⇒ A'D, যা সব 1 কভার করে)।\n• Pair (m₈, m₉×) ⇒ AB'C'। (অথবা Quad? না, m₁₀=0, m₁₂=0)।\nচূড়ান্ত উত্তর: F = CD + A'B' + AB'C' (সর্বনিম্ন ৩টি term — m₁, m₃, m₇, m₈, m₁₁, m₁₅ সবগুলো কভার হয়েছে!)।"
      }
    ]
  },

  dsd_p7: {
    stars: 4,
    marksSplit: "(a) ২.৭৫ + (b) ৩ + (c) ৩ = ৮.৭৫ নম্বর",
    examTip: "Excitation Table হলো Flip-Flop রূপান্তর ও Sync Counter ডিজাইনের প্রাণ। Q → Q⁺ ৪টি সারি কখনো উল্টাবেন না।",
    video: { title: "Master-Slave JK FF — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=IrbF3ew0Qxs" },
    playlist: { title: "DLD Complete — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezujzfQ6DZQkq9jOhCF3RPUgH" },
    sections: [
      {
        type: "table",
        heading: "(a) সকল Flip-Flop-এর Excitation Table ও Characteristic Equation",
        headers: ["Q → Q⁺", "SR (S R)", "JK (J K)", "D", "T"],
        rows: [
          ["0 → 0", "0 ×", "0 ×", "0", "0"],
          ["0 → 1", "1 0", "1 ×", "1", "1"],
          ["1 → 0", "0 1", "× 1", "0", "1"],
          ["1 → 1", "× 0", "× 0", "1", "0"]
        ]
      },
      {
        type: "text",
        heading: "Characteristic Equations (মুখস্থ রাখুন)",
        content: "SR: Q⁺ = S + R'Q (SR=0)  |  JK: Q⁺ = JQ' + K'Q  |  D: Q⁺ = D  |  T: Q⁺ = T ⊕ Q = TQ' + T'Q।"
      },
      {
        type: "steps",
        heading: "(b) Master-Slave SR/JK Flip-Flop কেন ব্যবহৃত হয়?",
        items: [
          "সমস্যা (Race-Around Condition): লেভেল-ট্রিগার্ড JK FF-এ J=K=1 এবং clock pulse-এর প্রস্থ t_p > t_pd হলে আউটপুট বারবার 0↔1 টগল করতে থাকে।",
          "সমাধান: দুটি FF সিরিজে যুক্ত — Master পায় CLK, Slave পায় CLK' (inverted)। CLK=1 হলে Master ডেটা নেয় (Slave লক থাকে); CLK=0 হলে Master লক হয়ে তার মান Slave-এ পাঠায়। ফলে প্রতি ক্লক সাইকেলে ঠিক একবার আউটপুট বদলায়!"
        ]
      },
      {
        type: "text",
        heading: "(c) Flip-Flop Conversion: JK → T এবং D → T",
        content: "• JK থেকে T-FF: J = K = T সংযোগ দিন (T=0 → Hold; T=1 → Toggle)।\n• D থেকে T-FF: T-এর জন্য Q⁺ = T ⊕ Q; যেহেতু D-FF-এ Q⁺ = D, তাই একটি XOR গেট দিয়ে D = T ⊕ Q সংযোগ দিলেই D-FF হয়ে যাবে T-FF।"
      }
    ]
  },

  dsd_p8: {
    stars: 4,
    marksSplit: "(a) ৪ + (b) ৪.৭৫ = ৮.৭৫ নম্বর",
    examTip: "২০২৫-এ আসেনি বলে ২০২৬-এ PLA/PAL ও SRAM vs DRAM কামব্যাক করার সম্ভাবনা খুব বেশি! ফিউজেable (×) বনাম fixed কানেকশন স্পষ্ট করুন।",
    video: { title: "SRAM vs DRAM — ASTHA", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=-0gGLbXN9AY" },
    playlist: { title: "DLD Complete — Sayef Reyadh", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLKiZXxQe7OiCpRWjor5buLxwVAUfu6oEY" },
    sections: [
      {
        type: "table",
        heading: "(a) SRAM বনাম DRAM তুলনা (ও 8156 256×8 Address Lines)",
        headers: ["বৈশিষ্ট্য", "SRAM (Static RAM)", "DRAM (Dynamic RAM)"],
        rows: [
          ["সেল গঠন", "৬টি ট্রানজিস্টর (6T Latch)", "১টি ট্রানজিস্টর + ১টি ক্যাপাসিটর (1T+1C)"],
          ["Refresh প্রয়োজন?", "না (পাওয়ার থাকলে ধরে রাখে)", "হ্যাঁ, প্রতি কয়েক ms পরপর"],
          ["স্পিড ও খরচ", "খুব দ্রুত কিন্তু দামি", "তুলনামূলক ধীর কিন্তু সস্তা ও ঘন"],
          ["ব্যবহার", "CPU Cache (L1/L2/L3)", "Main Memory (RAM)"]
        ]
      },
      {
        type: "text",
        heading: "Memory Address Line হিসাব",
        content: "256 × 8 (2048-bit 8156 RAM): Address lines = log₂(256) = 8টি (A₀–A₇), Data lines = 8টি (D₀–D₇)। 64 × 4 RAM: Address = 6টি, Data = 4টি।"
      },
      {
        type: "table",
        heading: "(b) PLA বনাম PAL এবং Worked PAL Implementation: Y₁=Σm(1,2,4,7), Y₂=Σm(3,6)",
        headers: ["PLD ধরন", "AND Array", "OR Array", "নমনীয়তা ও গতি"],
        rows: [
          ["PROM", "Fixed", "Programmable", "সব minterm তৈরি থাকে; সস্তা কিন্তু বড়"],
          ["PAL", "Programmable", "Fixed", "দ্রুত ও কম দামি; কম product term"],
          ["PLA", "Programmable", "Programmable", "সবচেয়ে নমনীয়; common term শেয়ার করে"]
        ]
      },
      {
        type: "text",
        heading: "PAL Fuse Map (Y₁ = A'B'C + A'BC' + AB'C' + ABC,  Y₂ = A'BC + ABC')",
        content: "Programmable AND array-তে ৬টি product term লাইন (P₁..P₆) প্রোগ্রাম করে Fixed OR₁-এ P₁+P₂+P₃+P₄ (= Y₁) এবং Fixed OR₂-এ P₅+P₆ (= Y₂) যুক্ত করা হয়।"
      }
    ]
  },

  dsd_p9: {
    stars: 4,
    marksSplit: "(a) ৩ + (b) ২ + (c) ৩.৭৫ = ৮.৭৫ নম্বর",
    examTip: "Hamming Code-এ প্যারিটি বিটের অবস্থান সর্বদা 2ⁱ (1, 2, 4, 8, 16...) — ডানদিক বা বামদিক কোনটা ধরেছেন তা খাতায় স্পষ্ট লিখে দেবেন।",
    video: { title: "Hamming Code — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=V5Iu52tbZEQ" },
    playlist: { title: "DLD Complete — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezujzfQ6DZQkq9jOhCF3RPUgH" },
    sections: [
      {
        type: "text",
        heading: "(a) 4-bit Binary-to-Gray Code Converter & (b) BCD-to-Excess-3",
        content: "• Binary (B₃B₂B₁B₀) → Gray (G₃G₂G₁G₀): G₃ = B₃ | G₂ = B₃ ⊕ B₂ | G₁ = B₂ ⊕ B₁ | G₀ = B₁ ⊕ B₀ (৩টি XOR গেট লাগে)। Gray কোডে পাশাপাশি ২টি মানের মধ্যে ঠিক ১ বিট পার্থক্য (Unit-distance code)।\n• BCD-to-Excess-3: প্রতিটি BCD অঙ্কের সাথে 3 (0011) যোগ করুন (IC 7483 দিয়ে সহজে করা যায়) — এটি Self-complementing code।"
      },
      {
        type: "table",
        heading: "4-bit Binary → Gray নমুনা সারণি",
        headers: ["Binary (B₃B₂B₁B₀)", "Gray (G₃G₂G₁G₀)", "Binary", "Gray"],
        rows: [
          ["0000", "0000", "0100", "0110"],
          ["0001", "0001", "0101", "0111"],
          ["0010", "0011", "0110", "0101"],
          ["0011", "0010", "0111", "0100"]
        ]
      },
      {
        type: "steps",
        heading: "(c) Hamming Code (Even Parity) — Data = 101100011001 (k = 12 bits)",
        items: [
          "Parity bit সংখ্যা r: 2ʳ ≥ k + r + 1। r=4 ⇒ 16 ≥ 12+4+1 (17) ❌; r=5 ⇒ 32 ≥ 18 ✅। তাই r = 5টি প্যারিটি বিট (P₁, P₂, P₄, P₈, P₁₆); মোট দৈর্ঘ্য = 17 বিট।",
          "পজিশন বসাই (1 = LSB ডানদিক ধরে Data: d₁₇=1, d₁₅=0, d₁₄=1, d₁₃=1, d₁₂=0, d₁₁=0, d₁₀=0, d₉=1, d₇=1, d₆=0, d₅=0, d₃=1)।",
          "Even Parity চেক: P₁ (1,3,5,7,9,11,13,15,17) ⇒ ডেটা বিটে চারটি 1 (even) → P₁ = 0।",
          "P₂ (2,3,6,7,10,11,14,15) ⇒ 1-এর সংখ্যা 3 (odd) → P₂ = 1। P₄ (4–7,12–15) ⇒ 3টি 1 → P₄ = 1। P₈ (8–15) ⇒ 3টি 1 → P₈ = 1। P₁₆ (16–17) ⇒ 1টি 1 → P₁₆ = 1।",
          "ফলাফল (17→1): 1 1 0 1 1 0 0 0 1 1 1 0 0 1 1 1 0।"
        ]
      }
    ]
  },

  dsd_p10: {
    stars: 3,
    marksSplit: "ছোট প্রশ্ন: ৩–৪ নম্বর (Q2d / Q3c)",
    examTip: "দুটি সার্কিটই খুব ছোট — পরীক্ষার আগে ৫ মিনিটে দেখে গেলে শর্ট পার্টে নিশ্চিত ফুল মার্কস!",
    video: { title: "Full Adder Circuit — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=wysI90Xtxvc" },
    playlist: { title: "DLD Complete — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezujzfQ6DZQkq9jOhCF3RPUgH" },
    sections: [
      {
        type: "table",
        heading: "(a) 1-bit Binary Magnitude Comparator Truth Table",
        headers: ["A", "B", "A > B (AB')", "A = B ((A⊕B)')", "A < B (A'B)"],
        rows: [
          ["0", "0", "0", "1", "0"],
          ["0", "1", "0", "0", "1"],
          ["1", "0", "1", "0", "0"],
          ["1", "1", "0", "1", "0"]
        ]
      },
      {
        type: "code",
        heading: "(b) 2×2-bit Combinational Binary Multiplier (A₁A₀ × B₁B₀ → P₃P₂P₁P₀)",
        lang: "text",
        content: `Partial Products:
          A1B0   A0B0
   A1B1   A0B1     —
  -------------------
  P3  P2   P1     P0

Circuit: ৪টি AND গেট + ২টি Half Adder:
  P0 = A0·B0
  HA1: inputs (A1·B0, A0·B1)  ==> Sum = P1,  Carry = C1
  HA2: inputs (A1·B1, C1)     ==> Sum = P2,  Carry = P3`
      }
    ]
  }
};
