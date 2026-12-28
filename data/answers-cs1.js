"use strict";

// Exam-Script Ready ("খাতায় লেখার মতো") Full Answers — Part 1: CSE2121 & CSE2111 (20 Answers)
// All video & playlist links verified live via YouTube oEmbed.

const ANSWERS_CS1 = {
  // ============================================================================
  // CSE2121: DATA STRUCTURE (ds_p1 .. ds_p10)
  // ============================================================================
  ds_p1: {
    stars: 5,
    marksSplit: "(a) 3 + (b) 2.5 + (c) 3.25 = 8.75 marks",
    examTip: "তুলনামূলক টেবিল দিয়ে (a) ও (b) লিখুন, তারপর পরিষ্কার Node struct, pointer diagram (prev → curr → next) এবং মন্তব্যসহ C কোড লিখলে পুরো নম্বর পাওয়া যায়।",
    video: { title: "Linked List Bangla — Bedar Sir", lang: "বাংলা", url: "https://www.youtube.com/watch?v=4bp9xAqddao" },
    playlist: { title: "Data Structures Full — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezugf1uH-OmJF43TEHdi5dg8w" },
    sections: [
      {
        type: "table",
        heading: "(a) Comparison of 4 Types of Linked Lists",
        headers: ["Feature", "Singly LL", "Doubly LL", "Circular Singly", "Circular Doubly"],
        rows: [
          ["Number of pointers", "1 (next)", "2 (prev, next)", "1 (next)", "2 (prev, next)"],
          ["Last node's next", "NULL", "NULL", "Points to head", "Points to head"],
          ["head's prev", "None", "NULL", "None", "Points to tail"],
          ["Traversal direction", "Forward only", "Forward and backward", "Circular (forward)", "Circular (both ways)"],
          ["Memory & Use", "Lowest; Stack/Queue", "Higher; Undo/Redo, Browser", "Low; Round-Robin", "Highest; Deque"]
        ]
      },
      {
        type: "table",
        heading: "(b) Array vs Linked List",
        headers: ["Point", "Array", "Linked List"],
        rows: [
          ["Memory allocation", "Contiguous (static / fixed size)", "Non-contiguous (dynamic malloc)"],
          ["Random access", "O(1) — direct by index", "O(n) — must search from head"],
          ["Insert / Delete (at front)", "O(n) — elements must shift", "O(1) — only pointers change"],
          ["Extra memory", "None", "Pointer overhead in every node"]
        ]
      },
      {
        type: "code",
        heading: "(c) Reverse a Singly Linked List and Delete at Position (C Program)",
        lang: "c",
        content: `struct Node { int data; struct Node *next; };

// 1) Reverse: 10->20->30->40->NULL  ==>  40->30->20->10->NULL
struct Node* reverseList(struct Node *head) {
    struct Node *prev = NULL, *curr = head, *nextNode = NULL;
    while (curr != NULL) {
        nextNode = curr->next;   // Step 1: save the next node
        curr->next = prev;       // Step 2: reverse the link
        prev = curr;             // Step 3: move prev one step forward
        curr = nextNode;         // Step 4: move curr one step forward
    }
    return prev;                 // new head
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
        heading: "Dry Run (Reverse — Include for Full Marks)",
        content: "Initially: prev = NULL, curr = 10. Step 1: next = 20, 10→NULL, prev = 10, curr = 20. Step 2: next = 30, 20→10, prev = 20, curr = 30. Step 3: next = 40, 30→20, prev = 30, curr = 40. Step 4: next = NULL, 40→30, prev = 40, curr = NULL. After the loop, **new head = 40** (Time: O(n), Space: O(1))."
      }
    ]
  },

  ds_p2: {
    stars: 5,
    marksSplit: "(a) 3 + (b) 3 + (c) 2.75 = 8.75 marks",
    examTip: "Sparse graph মেমোরি হিসাবে বাইট ও মেগাবাইট (MB বনাম KB) স্পষ্টভাবে লিখবেন এবং Weighted Undirected Matrix অবশ্যই সিমেট্রিক করবেন।",
    video: { title: "Adjacency List — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/watch?v=0L6WPq3bT9w" },
    playlist: { title: "Data Structures Full — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezugf1uH-OmJF43TEHdi5dg8w" },
    sections: [
      {
        type: "table",
        heading: "(a) Adjacency List vs Adjacency Matrix",
        headers: ["Criterion", "Adjacency Matrix", "Adjacency List"],
        rows: [
          ["Space complexity", "O(V²)", "O(V + E)"],
          ["Check edge (u, v)", "O(1) — direct M[u][v]", "O(deg(u)) — scan the list"],
          ["List all neighbors", "O(V)", "O(deg(u))"],
          ["Best suited for", "Dense graph (E ≈ V²)", "Sparse graph (E ≪ V²)"]
        ]
      },
      {
        type: "steps",
        heading: "(b) Sparse Graph (V = 10,000, E = 15,000) Memory Analysis",
        items: [
          "Assume 1 integer = 4 bytes and 1 pointer = 4 bytes (on a 64-bit system, 1 pointer = 8 bytes).",
          "Adjacency Matrix: V² = 10,000 × 10,000 = 10⁸ cells = 400,000,000 bytes ≈ 381.5 MB (~400 MB). About 99.97% of the cells store 0 (huge waste).",
          "Adjacency List (Undirected): V head pointers + 2E edge nodes = (10,000 × 4 B) + (30,000 × 8 B) = 40 KB + 240 KB = 280 KB (~0.28 MB; on 64-bit ≈ 560 KB).",
          "Conclusion: Because E = 15,000 ≪ V² = 10⁸, **Adjacency List is best** — it uses about 700 to 1,400 times less memory."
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
        heading: "Note",
        content: "In an undirected graph, M[i][j] = M[j][i] (symmetric matrix). When no edge exists, write 0 in a standard adjacency matrix, or ∞ for shortest-path algorithms."
      }
    ]
  },

  ds_p3: {
    stars: 5,
    marksSplit: "(a) 2 + (b) 4.5 + (c) 2.25 = 8.75 marks",
    examTip: "Build Max-Heap ধাপের পর প্রতিটি Swap ও Heapify শেষে অ্যারেটি আলাদা লাইনে দেখান—খাতায় পরীক্ষক ধাপ গুনে নম্বর দেন।",
    video: { title: "Heap Sort & Heapify — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/watch?v=9Qsgv--78L0" },
    playlist: { title: "Data Structures Full — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezugf1uH-OmJF43TEHdi5dg8w" },
    sections: [
      {
        type: "text",
        heading: "(a) Real-World Applications of Heap / Priority Queue",
        content: "1) Operating System CPU Scheduling: runs the highest-priority process first. 2) Dijkstra's Shortest Path and Prim's MST algorithms: extracts the minimum-weight node in O(log V) time. 3) Huffman Coding and event-driven simulation."
      },
      {
        type: "steps",
        heading: "(b) Heap Sort Trace: A = [25, 17, 31, 13, 2, 8, 19] (n = 7)",
        items: [
          "Step 1 (Build Max-Heap, i = ⌊n/2⌋ − 1 = 2 down to 0): i = 2 → subtree [31, 8, 19] is valid. i = 1 → [17, 13, 2] is valid. i = 0 → root = 25, max child = 31 → swap(25, 31) ⇒ [31, 17, 25, 13, 2, 8, 19].",
          "Pass 1: swap(A[0]=31, A[6]=19) → heap size 6, heapify(0) ⇒ [25, 17, 19, 13, 2, 8 | 31].",
          "Pass 2: swap(25, 8) → heap size 5, heapify(0) ⇒ [19, 17, 8, 13, 2 | 25, 31].",
          "Pass 3: swap(19, 2) → heap size 4, heapify(0) ⇒ [17, 13, 8, 2 | 19, 25, 31].",
          "Pass 4: swap(17, 2) → heap size 3, heapify(0) ⇒ [13, 2, 8 | 17, 19, 25, 31].",
          "Pass 5: swap(13, 8) → heap size 2, heapify(0) ⇒ [8, 2 | 13, 17, 19, 25, 31].",
          "Pass 6: swap(8, 2) ⇒ Final sorted array: **[2, 8, 13, 17, 19, 25, 31]**."
        ]
      },
      {
        type: "code",
        heading: "(c) Heapify Operation — O(log n)",
        lang: "c",
        content: `void heapify(int A[], int n, int i) {
    int largest = i;
    int left  = 2 * i + 1;
    int right = 2 * i + 2;
    if (left < n && A[left] > A[largest])   largest = left;
    if (right < n && A[right] > A[largest]) largest = right;
    if (largest != i) {
        int tmp = A[i]; A[i] = A[largest]; A[largest] = tmp;
        heapify(A, n, largest);  // recursively heapify the affected subtree
    }
}
// Time Complexity: Build = O(n), Sorting = O(n log n), Space = O(1)`
      }
    ]
  },

  ds_p4: {
    stars: 5,
    marksSplit: "(a) 4 + (b) 4.75 = 8.75 marks",
    examTip: "BFS বনাম DFS পার্থক্যে অবশ্যই Queue vs Stack, STATUS (1/2/3) এবং Time Complexity O(V+E) উল্লেখ করবেন।",
    video: { title: "BFS & DFS Traversal — Coding With Dada", lang: "বাংলা", url: "https://www.youtube.com/watch?v=shd5A35nAlQ" },
    playlist: { title: "Data Structures Full — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiEwaANNt3OqJPVIxwp2ebiT" },
    sections: [
      {
        type: "table",
        heading: "(a) BFS vs DFS Comparison",
        headers: ["Feature", "BFS (Breadth-First Search)", "DFS (Depth-First Search)"],
        rows: [
          ["Data structure used", "Queue (FIFO)", "Stack (LIFO) / Recursion"],
          ["Traversal style", "Level-by-level (breadth first)", "Branch-by-branch (go deep first)"],
          ["Shortest path (unweighted)", "Yes, always guaranteed", "No, not guaranteed"],
          ["Time complexity", "O(V + E) (Adj. List)", "O(V + E) (Adj. List)"],
          ["Memory usage", "Higher (for wide graphs)", "Lower (for deep graphs)"],
          ["Main uses", "Shortest hop, peer-to-peer", "Cycle detection, topological sort, maze"]
        ]
      },
      {
        type: "text",
        heading: "3 STATUS Values (Schaum's Outline Rule)",
        content: "STATUS = 1 (Ready): node has not been visited yet. STATUS = 2 (Waiting): node is placed in the Queue/Stack. STATUS = 3 (Processed): node has been removed and fully processed."
      },
      {
        type: "steps",
        heading: "(b) Worked Trace (Adj. List: A→B,C | B→D,E | C→F | D→∅ | E→F | F→∅, Start: A)",
        items: [
          "BFS (Queue): push A → pop A (push B, C) → pop B (push D, E) → pop C (push F) → pop D → pop E → pop F. **BFS Order: A, B, C, D, E, F**.",
          "DFS (Stack — push in reverse order): push A → pop A (push C, B) → pop B (push E, D) → pop D → pop E (push F) → pop F → pop C. **DFS Order: A, B, D, E, F, C**.",
          "Reachability: Nodes reachable from A = {A, B, C, D, E, F}. Shortest hop path from A to E via BFS = **A → B → E** (2 edges)."
        ]
      }
    ]
  },

  ds_p5: {
    stars: 5,
    marksSplit: "(a) 3 + (b) 2.75 + (c) 3 = 8.75 marks",
    examTip: "২০২৫-এর নতুন Q1 ও Q6! ADT-র সংজ্ঞা 'WHAT vs HOW' এবং Recursion-এর ২টি শর্ত স্পষ্ট বুলেট করে লিখবেন।",
    video: { title: "Recursion & Factorial in C — codeitup", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=WVhyvblORNE" },
    playlist: { title: "Data Structures Full — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezugf1uH-OmJF43TEHdi5dg8w" },
    sections: [
      {
        type: "table",
        heading: "(a) Data Structure vs Abstract Data Type (ADT) and Static vs Dynamic",
        headers: ["Criterion", "ADT (Abstract Data Type)", "Data Structure (DS)"],
        rows: [
          ["Core idea", "What operations are done (WHAT)", "How data is stored in memory (HOW)"],
          ["Implementation", "Implementation-independent", "Language- and memory-dependent"],
          ["Example", "Stack (push, pop, peek)", "Array-based Stack or LL-based Stack"],
          ["Static vs Dynamic", "Static DS: Array (fixed compile-time size)", "Dynamic DS: Linked List, Tree (size changes at runtime)"]
        ]
      },
      {
        type: "text",
        heading: "(b) Why Is a Queue Used to Manage Printer Jobs?",
        content: "A Queue follows the FIFO (First-In, First-Out) rule. The document sent first is printed first, so fairness is maintained. enqueue() adds a new job at the rear, and dequeue() sends the front job to the printer."
      },
      {
        type: "steps",
        heading: "(c) Two Essential Components of Recursion",
        items: [
          "Base Case (Termination Condition): the stopping condition where the function does not call itself (e.g., if n <= 1 return 1). Without it, Stack Overflow occurs.",
          "Recursive Case: breaks the problem into a smaller instance of the same problem and calls itself (e.g., n * factorial(n - 1))."
        ]
      },
      {
        type: "code",
        heading: "Recursive Factorial C Function and Call-Stack Trace",
        lang: "c",
        content: `long long factorial(int n) {
    if (n <= 1) return 1;                   // Base Case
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
    marksSplit: "(a) 3 + (b) 2.75 + (c) 3 = 8.75 marks",
    examTip: "ট্রি ট্রাভার্সালে অবশ্যই একটি পরিষ্কার ASCII/পেন্সিল ডায়াগ্রাম আঁকবেন এবং Pre/In/Post অর্ডার এক লাইনে না লিখে সূত্র (N-L-R, L-N-R, L-R-N) সহ লিখবেন।",
    video: { title: "Pre/In/Postorder Trick — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=XRcC7bAtL3c" },
    playlist: { title: "Data Structures Full — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiEwaANNt3OqJPVIxwp2ebiT" },
    sections: [
      {
        type: "table",
        heading: "(a) Basic Definitions of a Binary Tree",
        headers: ["Term", "Definition"],
        rows: [
          ["Root", "The topmost node of the tree (has no parent)."],
          ["Leaf (External Node)", "A node with no children (degree = 0)."],
          ["Parent & Child", "The directly connected upper node is the parent; the lower node is the child."],
          ["Degree of a Node", "Number of direct children of a node (at most 2 in a binary tree)."],
          ["Depth / Height", "For an n-node complete binary tree: depth = ⌊log₂ n⌋ + 1 (e.g., n = 1137 ⇒ ⌊10.15⌋ + 1 = 11)."]
        ]
      },
      {
        type: "code",
        heading: "(b) Array Representation and Worked Traversal Tree",
        lang: "text",
        content: `        A(1)            1-indexed Array Rep: [ _, A, B, C, D, E, _, F ]
       /    \\           Formulas: Parent(i) = floor(i / 2)
    B(2)    C(3)                  Left Child(i) = 2 * i
   /   \\       \\                  Right Child(i) = 2 * i + 1
 D(4)  E(5)    F(7)

Linked Rep: struct Node { int data; struct Node *left, *right; };`
      },
      {
        type: "steps",
        heading: "(c) Three Traversal Orders for the Above Tree",
        items: [
          "Preorder (Root → Left → Right): **A, B, D, E, C, F**",
          "Inorder (Left → Root → Right): **D, B, E, A, C, F**",
          "Postorder (Left → Right → Root): **D, E, B, F, C, A**"
        ]
      }
    ]
  },

  ds_p7: {
    stars: 4,
    marksSplit: "(a) 5.75 + (b) 3 = 8.75 marks",
    examTip: "^ (Exponent) অপারেটরটি Right-Associative! Stack table-এর প্রতিটি রো পরিষ্কারভাবে আঁকলে ভুল হবে না।",
    video: { title: "Infix to Postfix — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/watch?v=92TmPsNRjwk" },
    playlist: { title: "Data Structures Full — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezugf1uH-OmJF43TEHdi5dg8w" },
    sections: [
      {
        type: "text",
        heading: "Operator Precedence and Associativity",
        content: "1) ^ or ↑ (highest, Right-to-Left) > 2) *, /, % (Left-to-Right) > 3) +, - (lowest, Left-to-Right). Rules: push '(' directly; on ')', pop until '(' is removed; on a new operator, pop operators with higher or equal precedence (except when both are right-associative ^)."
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
          ["^", "+(-(/^", "A B C * D E"],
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
          "Push 18, 6 → '/' ⇒ 18 / 6 = 3 (Stack: [3])",
          "Push 6, 2 → '+' ⇒ 6 + 2 = 8 (Stack: [3, 8])",
          "'*' ⇒ 3 × 8 = 24 (Stack: [24])",
          "Push 12, 4 → '/' ⇒ 12 / 4 = 3 (Stack: [24, 3])",
          "'-' ⇒ 24 − 3 = **21**"
        ]
      }
    ]
  },

  ds_p8: {
    stars: 4,
    marksSplit: "(a) 2.75 + (b) 3 + (c) 3 = 8.75 marks",
    examTip: "রাবির পুরনো প্রশ্নের একই সংখ্যা (5,29,20,0,27,26,17,18 এবং 12,18,13,2,3,23,5,15) বারবার রিপিট হয়েছে — টেবিল দুটো মুখস্থ না করে হাতে দুবার করে রাখুন।",
    video: { title: "Hashing & Collision — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/watch?v=kWAkC198Mus" },
    playlist: { title: "Data Structures Full — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiEwaANNt3OqJPVIxwp2ebiT" },
    sections: [
      {
        type: "text",
        heading: "(a) Collision Resolution Techniques",
        content: "A collision occurs when two different keys map to the same hash index. Two main solutions: (1) Open Hashing / Separate Chaining (a linked list at each bucket). (2) Closed Hashing / Open Addressing: Linear Probing (h + i) % m, Quadratic Probing (h + i²) % m, Double Hashing, and Plus-3 Probing (h + 3i) % m."
      },
      {
        type: "table",
        heading: "(b) Chaining (m = 9, h(k) = k mod 9) — Keys: 5, 29, 20, 0, 27, 26, 17, 18",
        headers: ["Bucket Index", "Keys Inserted (h = k % 9)", "Linked List"],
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
        headers: ["Key", "h(k) = k % 10", "Final Slot", "Note"],
        rows: [
          ["12", "2", "2", "Empty"],
          ["18", "8", "8", "Empty"],
          ["13", "3", "3", "Empty"],
          ["2", "2", "4", "Slots 2, 3 full → 4"],
          ["3", "3", "5", "Slots 3, 4 full → 5"],
          ["23", "3", "6", "Slots 3, 4, 5 full → 6"],
          ["5", "5", "7", "Slots 5, 6 full → 7"],
          ["15", "5", "9", "Slots 5, 6, 7, 8 full → 9"]
        ]
      }
    ]
  },

  ds_p9: {
    stars: 4,
    marksSplit: "(a) 4 + (b) 4.75 = 8.75 marks",
    examTip: "BST-এর ৩টি Delete Case (Leaf, 1-child, 2-child Inorder Successor) অবশ্যই আলাদা হেডিংয়ে লিখবেন।",
    video: { title: "Binary Search Tree — Coding With Dada", lang: "বাংলা", url: "https://www.youtube.com/watch?v=hEa-TnV-tg0" },
    playlist: { title: "Data Structures Full — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezugf1uH-OmJF43TEHdi5dg8w" },
    sections: [
      {
        type: "code",
        heading: "(a) BST Insertion: 55, 77, 50, 83, 45, 20 (Rule: Left < Root < Right)",
        lang: "text",
        content: `Steps: 55(root) -> 77(>55 right) -> 50(<55 left) -> 83(>55,>77 right) -> 45(<55,<50 left) -> 20(<55,<50,<45 left)

        55
       /  \\
     50    77
    /        \\
   45         83
  /
 20

Inorder Traversal (always sorted): 20, 45, 50, 55, 77, 83`
      },
      {
        type: "steps",
        heading: "(b) BST Search and 3 Deletion Cases",
        items: [
          "Search — Time O(h), Avg O(log n): if key == node, found; if key < node, move to left subtree; if key > node, move to right subtree.",
          "Delete Case 1 (Leaf Node — 0 children): remove the node directly and set the parent's pointer to NULL (e.g., deleting 20 or 83).",
          "Delete Case 2 (1 Child): bypass the node by linking its only child directly to its parent (e.g., deleting 50 makes 55's left child = 45).",
          "Delete Case 3 (2 Children): replace the node's value with its Inorder Successor (minimum value in its right subtree) or Inorder Predecessor, then delete that successor node."
        ]
      }
    ]
  },

  ds_p10: {
    stars: 3,
    marksSplit: "Warshall or Huffman — any 1: 8.75 marks",
    examTip: "Warshall ম্যাট্রিক্সে ডায়াগনাল-সহ সব ঘর Q₀→Q₁→Q₂→Q₃→Q₄ পর্যন্ত ধাপে ধাপে আপডেট দেখান; Huffman-এ প্রতিবার সবচেয়ে ছোট ২টি ফ্রিকোয়েন্সি যোগ করুন।",
    video: { title: "Floyd-Warshall Algo — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=pgNE06YbDZ8" },
    playlist: { title: "Data Structures Full — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiEwaANNt3OqJPVIxwp2ebiT" },
    sections: [
      {
        type: "steps",
        heading: "Warshall's Shortest Path Algorithm (Weighted Matrix)",
        items: [
          "Step 1: Build Q₀ from weight matrix W — if W[i][j] = 0, set Q₀[i][j] = ∞; otherwise set Q₀[i][j] = W[i][j].",
          "Step 2: For each intermediate vertex k = 1..n, apply: Q_k[i][j] = min(Q_{k−1}[i][j], Q_{k−1}[i][k] + Q_{k−1}[k][j]).",
          "Example: if Q₀[A][C] = ∞, Q₀[A][B] = 4, and Q₀[B][C] = 2, then at step k = B: Q₂[A][C] = min(∞, 4 + 2) = 6.",
          "Complexity: Time = O(n³), Space = O(n²). It finds all-pairs shortest paths."
        ]
      },
      {
        type: "table",
        heading: "Huffman Coding Example (Freq: A:5, B:9, C:12, D:13, E:16, F:45)",
        headers: ["Character", "Freq", "Huffman Code (left=0, right=1)", "Total Bits (Freq × Len)"],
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
        heading: "Conclusion",
        content: "Total variable-length bits = **224 bits** (fixed 3-bit code would need 100 × 3 = 300 bits → about 25% compression). No code is a prefix of another (prefix-free property)."
      }
    ]
  },

  // ============================================================================
  // CSE2111: DIGITAL SYSTEM DESIGN (dsd_p1 .. dsd_p10)
  // ============================================================================
  dsd_p1: {
    stars: 5,
    marksSplit: "(a) 2 + (b) 2 + (c) 2.5 + (d) 2.25 = 8.75 marks",
    examTip: "২০২৫-এ Verilog থেকে একাই ১৩ মার্কস এসেছে! তিনটি মডেলিং স্টাইলের কোডে module/endmodule সেমিকোলন ও `reg`/`wire` পার্থক্য ঠিক রাখুন।",
    video: { title: "Verilog Full Course — VLSI POINT", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=SlAL_iGgG08" },
    playlist: { title: "Verilog Complete Hindi — VLSI POINT", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PL_3xKnVkfI2hB9gBEsv5QGB4LRscGAQl9" },
    sections: [
      {
        type: "table",
        heading: "(a)–(b) Synthesis vs Simulation and 3 Modeling Styles",
        headers: ["Topic", "Description"],
        rows: [
          ["HDL features", "Concurrency (parallel execution), timing/delay modeling, hierarchy, portability, and testability."],
          ["Synthesis", "Converts HDL code into a real gate-level netlist / FPGA hardware."],
          ["Simulation", "Verifies logic and waveforms using a testbench before building hardware."],
          ["Structural / Gate-level", "Describes a circuit by connecting gates or sub-modules (e.g., xor g1(s, a, b);)."],
          ["Dataflow modeling", "Describes data flow using Boolean equations and the assign keyword."],
          ["Behavioral modeling", "Describes algorithmic behavior using always blocks, if-else, and case (outputs are reg type)."]
        ]
      },
      {
        type: "code",
        heading: "(c)–(d) Verilog HDL: Half Adder (Dataflow), 4:1 MUX, and JK Flip-Flop",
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
    marksSplit: "(a) 3 + (b) 2.75 + (c) 3 = 8.75 marks",
    examTip: "BCD Adder-এ অবশ্যই দুটি 4-bit binary adder, AND/OR detection গেট (C = K + Z₈Z₄ + Z₈Z₂) এবং '16 − 10 = 6' কারণটি লিখবেন।",
    video: { title: "CLA Adder Bangla — Sayef Reyadh", lang: "বাংলা", url: "https://www.youtube.com/watch?v=fauYE4riy0s" },
    playlist: { title: "DLD Complete — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezujzfQ6DZQkq9jOhCF3RPUgH" },
    sections: [
      {
        type: "table",
        heading: "(a) Ripple Carry Adder vs Carry Look-Ahead (CLA) Adder",
        headers: ["Criterion", "Ripple Carry Adder", "Carry Look-Ahead (CLA)"],
        rows: [
          ["Carry generation", "Waits for previous stage carry", "Generated in parallel using Gᵢ and Pᵢ"],
          ["Delay", "O(n) — gets slower with more bits", "O(1) — nearly constant gate delay"],
          ["Hardware complexity", "Simple, fewer gates", "More gates, higher fan-in needed"]
        ]
      },
      {
        type: "text",
        heading: "CLA Carry Equations (Must Write)",
        content: "Carry Generate: Gᵢ = Aᵢ·Bᵢ | Carry Propagate: Pᵢ = Aᵢ ⊕ Bᵢ | Sum: Sᵢ = Pᵢ ⊕ Cᵢ.\nC₁ = G₀ + P₀C₀\nC₂ = G₁ + P₁G₀ + P₁P₀C₀\nC₃ = G₂ + P₂G₁ + P₂P₁G₀ + P₂P₁P₀C₀."
      },
      {
        type: "code",
        heading: "(b) Full Adder from 2 Half Adders & (c) BCD Adder Block Diagram",
        lang: "text",
        content: `Full Adder from 2 Half Adders + 1 OR gate:
  HA1: S1 = A ^ B,  C1 = A * B
  HA2: Sum = S1 ^ Cin = A ^ B ^ Cin,  C2 = S1 * Cin
  Cout = C1 + C2

BCD Adder (+6 correction):
  4-bit Adder #1: A(4-bit) + B(4-bit) + Cin ==> [K, Z8, Z4, Z2, Z1]
  Detection Logic: C = K + (Z8 * Z4) + (Z8 * Z2)
  4-bit Adder #2: [Z8 Z4 Z2 Z1] + [0, C, C, 0]  (when C=1, adds 0110 = +6)`
      },
      {
        type: "text",
        heading: "Why Does BCD Addition Need +6 (0110) Correction?",
        content: "4 binary bits give 16 codes (0–15), but only 10 are valid BCD digits (0–9). When the sum exceeds 9 (1010–1111 or carry K = 1), we add 16 − 10 = **6 (0110)** to skip the 6 invalid codes and produce the right BCD digit plus carry."
      }
    ]
  },

  dsd_p3: {
    stars: 5,
    marksSplit: "(a) 3.5 + (b) 2.5 + (c) 2.75 = 8.75 marks",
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
        heading: "4:1 MUX Equation and Building an 8:1 MUX",
        content: "Y = S₁'S₀'I₀ + S₁'S₀I₁ + S₁S₀'I₂ + S₁S₀I₃. To build an 8:1 MUX using two 4:1 MUXes: connect I₀–I₃ to MUX 1 and I₄–I₇ to MUX 2, share S₁ and S₀, and use MSB S₂ to select between the two outputs via a 2:1 MUX or enable lines."
      },
      {
        type: "table",
        heading: "(b) 4-to-2 Priority Encoder (D₃ Highest Priority) vs Conventional Encoder",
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
        heading: "Difference and 74138 Decoder Application",
        content: "A conventional encoder gives an invalid output if two inputs are 1 at the same time. A priority encoder outputs the code of the highest-priority active input. Equations: **X = D₂ + D₃, Y = D₃ + D₁D₂', V = D₀ + D₁ + D₂ + D₃**. An active-low 74138 (3-to-8) decoder can implement any SOP function by feeding its active-low minterm pins into a NAND gate."
      }
    ]
  },

  dsd_p4: {
    stars: 5,
    marksSplit: "(a) 2.25 + (b) 4.5 + (c) 2 = 8.75 marks",
    examTip: "২০২৪ ও ২০২৫ টানা ২ বছর হুবহু এসেছে! 4 D-FF + 4 (2:1) MUX ডায়াগ্রাম এবং Mode=1 (Right) / Mode=0 (Left) দেখিয়ে Timing Diagram আঁকুন।",
    video: { title: "Shift Registers — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=NjMX4hohyRI" },
    playlist: { title: "DLD Complete — Sayef Reyadh", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLKiZXxQe7OiCpRWjor5buLxwVAUfu6oEY" },
    sections: [
      {
        type: "text",
        heading: "(a) Shift Register Definition and 4 Main Types",
        content: "A shift register stores binary data and shifts it from one flip-flop to the next on each clock pulse. Four types: SISO, SIPO, PISO, and PIPO. Uses: serial-to-parallel conversion (UART), time delay, Ring/Johnson counters, and arithmetic multiply/divide by 2."
      },
      {
        type: "table",
        heading: "(b) 4-bit Bidirectional Shift Register (Control Line M)",
        headers: ["Mode (M)", "Operation", "D Input Connection of Each Flip-Flop"],
        rows: [
          ["M = 1", "Shift Right (SRI → Q₃ → Q₂ → Q₁ → Q₀)", "D₃ = SRI,  D₂ = Q₃,  D₁ = Q₂,  D₀ = Q₁"],
          ["M = 0", "Shift Left  (Q₃ ← Q₂ ← Q₁ ← Q₀ ← SLI)", "D₃ = Q₂,   D₂ = Q₁,  D₁ = Q₀,  D₀ = SLI"]
        ]
      },
      {
        type: "code",
        heading: "(c) Logic Equation and Timing Diagram (Q₃Q₂Q₁Q₀ = 1000, M = 1 Shift Right)",
        lang: "text",
        content: `Common logic for each bit i: Di = M * Q_{i+1} + M' * Q_{i-1}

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
    marksSplit: "(a) 3 + (b) 2 + (c) 3.75 = 8.75 marks",
    examTip: "Frequency Divider অংক ও JK Counter ডিজাইনের ৪টি ধাপ (State Table → Excitation Table → K-Map → Circuit) পরিষ্কারভাবে দেখালে পুরো নম্বর পাবেন।",
    video: { title: "Synchronous Counters — ALL ABOUT ELECTRONICS", lang: "ইংরেজি", url: "https://www.youtube.com/watch?v=dIianWwz-Fw" },
    playlist: { title: "DLD Complete — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezujzfQ6DZQkq9jOhCF3RPUgH" },
    sections: [
      {
        type: "table",
        heading: "(a) Asynchronous (Ripple) vs Synchronous Counter",
        headers: ["Criterion", "Asynchronous Counter", "Synchronous Counter"],
        rows: [
          ["Clock connection", "Only the first FF gets clock; others use previous Q", "All FFs share the same common clock"],
          ["Propagation delay", "High (n × t_pd — cumulative ripple)", "Low (1 FF + gate delay)"],
          ["Maximum speed", "Low", "Much higher"],
          ["Circuit complexity", "Simple", "Needs extra logic gates"]
        ]
      },
      {
        type: "text",
        heading: "(b) MOD-16 FF Count and Frequency Divider Calculation",
        content: "• Number of FFs for a MOD-16 counter: N = ⌈log₂ 16⌉ = **4 flip-flops**.\n• Frequency divider formula: f_out = f_in / 2ⁿ.\n• Example (RU 2023): for a 512 kHz clock input, the 8th FF output frequency = 512 / 2⁸ = 512 / 256 = **2 kHz**."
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
        heading: "Final Simplified Flip-Flop Input Equations (from K-Map)",
        content: "Unused odd states (001, 011, 101, 111) are don't cares (×). Simplifying gives: **J₀ = 0, K₀ = ×** (use K₀ = 1 to keep Q₀ = 0), **J₁ = 1, K₁ = 1** (toggle every clock), and **J₂ = Q₁, K₂ = Q₁**."
      }
    ]
  },

  dsd_p6: {
    stars: 5,
    marksSplit: "(a) 3 + (b) 2.75 + (c) 3 = 8.75 marks",
    examTip: "৪টি NAND দিয়ে XOR বানানোর প্রমাণ De Morgan দিয়ে লিখুন এবং K-Map-এ don't-care ব্যবহার করে শুধু 1-গুলোর গ্রুপ বড় করুন (সব × কভার করা বাধ্যতামূলক নয়)।",
    video: { title: "4-Variable K-Map — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=0vEvpcY8O3o" },
    playlist: { title: "DLD Complete — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezujzfQ6DZQkq9jOhCF3RPUgH" },
    sections: [
      {
        type: "code",
        heading: "(a) XOR Gate Using Only 4 NAND Gates (with Proof)",
        lang: "text",
        content: `  g1 = (A * B)'
  g2 = (A * g1)' = (A * (A*B)')' = A' + AB = A' + B
  g3 = (B * g1)' = (B * (A*B)')' = B' + AB = A + B'
  Y  = (g2 * g3)' = (A' + B)' + (A + B')' = AB' + A'B = A ^ B  (Proved)`
      },
      {
        type: "steps",
        heading: "(b) 2025 Q1(b) Boolean Identities Proof",
        items: [
          "(i) y + xy'z + xz = y + x(y'z + z) = y + xz (using Absorption: y'z + z = z). Note: checking x=1, y=0, z=0 gives LHS = 0 and RHS = 1, so the exam paper likely had a typo (xy'z instead of x). If the term is x, then y + x + xz = x + y. Show both clearly.",
          "(ii) (x + y)'z + xy' = x'y'z + xy' [De Morgan] = y'(x'z + x) = **y'(x + z)** [Absorption: x + x'z = x + z] (Proved)."
        ]
      },
      {
        type: "table",
        heading: "(c) K-Map: F(A,B,C,D) = Σ(1,3,7,8,11,15) + d(0,2,5,9)  (Rows: AB, Cols: CD)",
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
        heading: "Grouping and Final Simplified Equation",
        content: "• Quad 1 (column CD = 11: m₃, m₇, m₁₁, m₁₅) ⇒ CD.\n• Quad 2 (top row AB = 00: m₀×, m₁, m₃, m₂×) ⇒ A'B' (alternatively m₁, m₃, m₅×, m₇ gives A'D).\n• Pair (m₈, m₉×) ⇒ AB'C'.\nFinal answer: **F = CD + A'B' + AB'C'** (minimal 3 terms; covers all 1s: m₁, m₃, m₇, m₈, m₁₁, m₁₅)."
      }
    ]
  },

  dsd_p7: {
    stars: 4,
    marksSplit: "(a) 2.75 + (b) 3 + (c) 3 = 8.75 marks",
    examTip: "Excitation Table হলো Flip-Flop রূপান্তর ও Sync Counter ডিজাইনের প্রাণ। Q → Q⁺ ৪টি সারি কখনো উল্টাবেন না।",
    video: { title: "Master-Slave JK FF — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=IrbF3ew0Qxs" },
    playlist: { title: "DLD Complete — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezujzfQ6DZQkq9jOhCF3RPUgH" },
    sections: [
      {
        type: "table",
        heading: "(a) Excitation Table of All Flip-Flops",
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
        heading: "Characteristic Equations (Memorize)",
        content: "SR: Q⁺ = S + R'Q (with SR = 0)  |  JK: Q⁺ = JQ' + K'Q  |  D: Q⁺ = D  |  T: Q⁺ = T ⊕ Q = TQ' + T'Q."
      },
      {
        type: "steps",
        heading: "(b) Why Is a Master-Slave SR/JK Flip-Flop Used?",
        items: [
          "Problem (Race-Around Condition): in a level-triggered JK FF, when J = K = 1 and clock pulse width t_p > t_pd, the output toggles repeatedly between 0 and 1.",
          "Solution: two FFs are connected in series — Master gets CLK and Slave gets CLK' (inverted). When CLK = 1, Master samples input while Slave stays locked. When CLK = 0, Master locks and passes its state to Slave. Thus the output changes exactly once per clock cycle."
        ]
      },
      {
        type: "text",
        heading: "(c) Flip-Flop Conversion: JK → T and D → T",
        content: "• JK to T-FF: tie J and K together as T (J = K = T). T = 0 holds; T = 1 toggles.\n• D to T-FF: T-FF needs Q⁺ = T ⊕ Q, and D-FF has Q⁺ = D. Connect **D = T ⊕ Q** using one XOR gate."
      }
    ]
  },

  dsd_p8: {
    stars: 4,
    marksSplit: "(a) 4 + (b) 4.75 = 8.75 marks",
    examTip: "২০২৫-এ আসেনি বলে ২০২৬-এ PLA/PAL ও SRAM vs DRAM কামব্যাক করার সম্ভাবনা খুব বেশি! ফিউজেable (×) বনাম fixed কানেকশন স্পষ্ট করুন।",
    video: { title: "SRAM vs DRAM — ASTHA", lang: "হিন্দি/ইং", url: "https://www.youtube.com/watch?v=-0gGLbXN9AY" },
    playlist: { title: "DLD Complete — Sayef Reyadh", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLKiZXxQe7OiCpRWjor5buLxwVAUfu6oEY" },
    sections: [
      {
        type: "table",
        heading: "(a) SRAM vs DRAM Comparison (with 8156 256×8 Address Lines)",
        headers: ["Feature", "SRAM (Static RAM)", "DRAM (Dynamic RAM)"],
        rows: [
          ["Cell structure", "6 transistors (6T latch)", "1 transistor + 1 capacitor (1T + 1C)"],
          ["Refresh needed?", "No (holds data while powered)", "Yes, every few milliseconds"],
          ["Speed and cost", "Very fast but expensive", "Slower but cheaper and denser"],
          ["Use", "CPU Cache (L1/L2/L3)", "Main Memory (RAM)"]
        ]
      },
      {
        type: "text",
        heading: "Memory Address Line Calculation",
        content: "256 × 8 (2048-bit 8156 RAM): Address lines = log₂(256) = **8 (A₀–A₇)**, Data lines = **8 (D₀–D₇)**. For 64 × 4 RAM: Address = **6**, Data = **4**."
      },
      {
        type: "table",
        heading: "(b) PLA vs PAL and Worked PAL Implementation: Y₁=Σm(1,2,4,7), Y₂=Σm(3,6)",
        headers: ["PLD Type", "AND Array", "OR Array", "Flexibility and Speed"],
        rows: [
          ["PROM", "Fixed", "Programmable", "All minterms built in; simple but large"],
          ["PAL", "Programmable", "Fixed", "Fast and cheap; limited product terms"],
          ["PLA", "Programmable", "Programmable", "Most flexible; shares common terms"]
        ]
      },
      {
        type: "text",
        heading: "PAL Fuse Map (Y₁ = A'B'C + A'BC' + AB'C' + ABC,  Y₂ = A'BC + ABC')",
        content: "Program 6 product-term lines (P₁–P₆) in the programmable AND array. Connect P₁ + P₂ + P₃ + P₄ to Fixed OR₁ (= Y₁) and P₅ + P₆ to Fixed OR₂ (= Y₂)."
      }
    ]
  },

  dsd_p9: {
    stars: 4,
    marksSplit: "(a) 3 + (b) 2 + (c) 3.75 = 8.75 marks",
    examTip: "Hamming Code-এ প্যারিটি বিটের অবস্থান সর্বদা 2ⁱ (1, 2, 4, 8, 16...) — ডানদিক বা বামদিক কোনটা ধরেছেন তা খাতায় স্পষ্ট লিখে দেবেন।",
    video: { title: "Hamming Code — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=V5Iu52tbZEQ" },
    playlist: { title: "DLD Complete — Farhan Hossan", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLgrAmbRAezujzfQ6DZQkq9jOhCF3RPUgH" },
    sections: [
      {
        type: "text",
        heading: "(a) 4-bit Binary-to-Gray Code Converter & (b) BCD-to-Excess-3",
        content: "• Binary (B₃B₂B₁B₀) → Gray (G₃G₂G₁G₀): **G₃ = B₃ | G₂ = B₃ ⊕ B₂ | G₁ = B₂ ⊕ B₁ | G₀ = B₁ ⊕ B₀** (uses 3 XOR gates). Adjacent Gray codes differ by only 1 bit (unit-distance code).\n• BCD-to-Excess-3: add 3 (0011) to each BCD digit (easily built with IC 7483). It is a self-complementing code."
      },
      {
        type: "table",
        heading: "4-bit Binary → Gray Sample Table",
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
          "Number of parity bits r: 2ʳ ≥ k + r + 1. For r = 4: 16 ≥ 17 (No). For r = 5: 32 ≥ 18 (Yes). So **r = 5** parity bits (P₁, P₂, P₄, P₈, P₁₆); total length = 17 bits.",
          "Place data bits (position 1 = LSB on the right): d₁₇=1, d₁₅=0, d₁₄=1, d₁₃=1, d₁₂=0, d₁₁=0, d₁₀=0, d₉=1, d₇=1, d₆=0, d₅=0, d₃=1.",
          "Even parity check: P₁ (1,3,5,7,9,11,13,15,17) ⇒ data bits have five 1s (d₃,d₇,d₉,d₁₃,d₁₇, odd) → P₁ = 1.",
          "P₂ (2,3,6,7,10,11,14,15) ⇒ three 1s (odd) → P₂ = 1. P₄ (4–7, 12–15) ⇒ three 1s (odd) → P₄ = 1. P₈ (8–15) ⇒ three 1s (odd) → P₈ = 1. P₁₆ (16–17) ⇒ one 1 (odd) → P₁₆ = 1.",
          "Final codeword (positions 17→1): **1 1 0 1 1 0 0 0 1 1 1 0 0 1 1 1 1**"
        ]
      }
    ]
  },

  dsd_p10: {
    stars: 3,
    marksSplit: "Short question: 3–4 marks (Q2d / Q3c)",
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

Circuit: 4 AND gates + 2 Half Adders:
  P0 = A0 * B0
  HA1: inputs (A1*B0, A0*B1)  ==> Sum = P1,  Carry = C1
  HA2: inputs (A1*B1, C1)     ==> Sum = P2,  Carry = P3`
      }
    ]
  }
};
