"use strict";

// Real RU CSE 2-1 Lab Final Exam Guides (CSE2122, CSE2112, CSE2142)
// Based directly on actual RU 2022 & 2024 Lab Final Question Papers (PDF pp. 185–193)
// and Curriculum 2024–2025 (pp. 54–60).

const LABS_DATA = [
  {
    code: "CSE2122",
    banCode: "সিএসই ২১২২",
    title: "Data Structure Lab (ডাটা স্ট্রাকচার ল্যাব)",
    marks: "২৫ নম্বর (ফাইনাল ১৭.৫ • ৩ ঘণ্টা)",
    summary: "২০২৪ (Set A) ও ২০২২-এর আসল ল্যাব ফাইনাল প্রশ্নে দেখা গেছে: (১) অ্যারে লজিক প্রবলেম, (২) লিংকড লিস্ট / পোস্টফিক্স স্ট্যাক, এবং (৩) ইনফিক্স→পোস্টফিক্স / Warshall শর্টেস্ট পাথ। নিচে আসল পরীক্ষার সমাধানসহ মূল সিলেবাসের গুরুত্বপূর্ণ C কোড দেওয়া হলো।",
    items: [
      {
        id: "lab2122_2024_1",
        tag: "রাবি ২০২৪ ফাইনাল • Q1",
        title: "Replace every array element with least greater element on its right",
        meta: "Array + Logic (C) • Input: {10,100,93,32,35,65,80,90,94,6} → Output: {32,-1,94,35,65,80,90,94,-1,-1}",
        lang: "c",
        code: `#include <stdio.h>
#include <limits.h>

int main(void) {
    int a[] = {10, 100, 93, 32, 35, 65, 80, 90, 94, 6};
    int n = sizeof(a) / sizeof(a[0]);

    for (int i = 0; i < n; i++) {
        int best = INT_MAX;
        for (int j = i + 1; j < n; j++) {
            if (a[j] > a[i] && a[j] < best) {
                best = a[j];
            }
        }
        a[i] = (best == INT_MAX) ? -1 : best;
    }

    for (int i = 0; i < n; i++) {
        printf("%d ", a[i]);
    }
    printf("\\n");
    return 0;
}`
      },
      {
        id: "lab2122_2024_2",
        tag: "রাবি ২০২৪ ফাইনাল • Q2",
        title: "Delete duplicate nodes from an unordered singly linked list",
        meta: "Singly Linked List (C) • Input: 10 2 30 10 30 6 → Output: 10 2 30 6",
        lang: "c",
        code: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
};

void pushEnd(struct Node **head, int val) {
    struct Node *n = (struct Node *)malloc(sizeof(struct Node));
    if (!n) return;
    n->data = val;
    n->next = NULL;
    if (*head == NULL) {
        *head = n;
        return;
    }
    struct Node *t = *head;
    while (t->next != NULL) t = t->next;
    t->next = n;
}

void removeDuplicates(struct Node *head) {
    for (struct Node *curr = head; curr != NULL; curr = curr->next) {
        struct Node *runner = curr;
        while (runner->next != NULL) {
            if (runner->next->data == curr->data) {
                struct Node *dup = runner->next;
                runner->next = dup->next;
                free(dup);
            } else {
                runner = runner->next;
            }
        }
    }
}

int main(void) {
    int vals[] = {10, 2, 30, 10, 30, 6};
    struct Node *head = NULL;
    for (int i = 0; i < 6; i++) pushEnd(&head, vals[i]);
    removeDuplicates(head);
    for (struct Node *t = head; t != NULL; t = t->next) printf("%d ", t->data);
    printf("\\n");
    return 0;
}`
      },
      {
        id: "lab2122_2024_3",
        tag: "রাবি ২০২৪ ফাইনাল • Q3",
        title: "Infix to Postfix Converter (multi-digit & ↑ power support)",
        meta: "Stack (C) • Input: A + (10 * C - (D / 5 ^ F) * G) * H → A 10 C * D 5 F ^ / G * - H * +",
        lang: "c",
        code: `#include <stdio.h>
#include <ctype.h>
#include <string.h>

char st[100];
int top = -1;

int prec(char op) {
    if (op == '^') return 3;
    if (op == '*' || op == '/' || op == '%') return 2;
    if (op == '+' || op == '-') return 1;
    return 0;
}

int main(void) {
    char infix[] = "A + (10 * C - (D / 5 ^ F) * G) * H";
    for (int i = 0; infix[i] != '\\0'; i++) {
        char c = infix[i];
        if (c == ' ') continue;
        if (isalnum((unsigned char)c)) {
            while (isalnum((unsigned char)infix[i])) {
                putchar(infix[i]);
                i++;
            }
            putchar(' ');
            i--;
        } else if (c == '(') {
            st[++top] = c;
        } else if (c == ')') {
            while (top >= 0 && st[top] != '(') {
                printf("%c ", st[top--]);
            }
            if (top >= 0) top--;
        } else {
            while (top >= 0 && st[top] != '(' &&
                   (prec(st[top]) > prec(c) || (prec(st[top]) == prec(c) && c != '^'))) {
                printf("%c ", st[top--]);
            }
            st[++top] = c;
        }
    }
    while (top >= 0) printf("%c ", st[top--]);
    printf("\\n");
    return 0;
}`
      },
      {
        id: "lab2122_2022_1",
        tag: "রাবি ২০২২ ফাইনাল • Q1",
        title: "Maximum product of two integers in an array",
        meta: "Array (C) • Input: {-10, -3, 5, 6, -2} → (-10, -3) = 30 or (5, 6) = 30",
        lang: "c",
        code: `#include <stdio.h>
#include <limits.h>

int main(void) {
    int a[] = {-10, -3, 5, 6, -2};
    int n = sizeof(a) / sizeof(a[0]);
    int max1 = INT_MIN, max2 = INT_MIN;
    int min1 = INT_MAX, min2 = INT_MAX;

    for (int i = 0; i < n; i++) {
        if (a[i] > max1) { max2 = max1; max1 = a[i]; }
        else if (a[i] > max2) { max2 = a[i]; }

        if (a[i] < min1) { min2 = min1; min1 = a[i]; }
        else if (a[i] < min2) { min2 = a[i]; }
    }

    int pPos = max1 * max2;
    int pNeg = min1 * min2;
    if (pNeg >= pPos) {
        printf("Max product = %d from pair (%d, %d)\\n", pNeg, min1, min2);
    } else {
        printf("Max product = %d from pair (%d, %d)\\n", pPos, max1, max2);
    }
    return 0;
}`
      },
      {
        id: "lab2122_2022_2",
        tag: "রাবি ২০২২ ফাইনাল • Q2",
        title: "Evaluate Postfix expression with letters (variable values) & digits",
        meta: "Stack (C) • Input: ab2*c3^/- (a=3, b=2, c=1) → Output: -1",
        lang: "c",
        code: `#include <stdio.h>
#include <ctype.h>
#include <math.h>

double st[100];
int top = -1;

int main(void) {
    char exp[100];
    printf("Enter postfix expression: ");
    if (scanf("%99s", exp) != 1) return 1;

    for (int i = 0; exp[i] != '\\0'; i++) {
        char c = exp[i];
        if (isdigit((unsigned char)c)) {
            st[++top] = (double)(c - '0');
        } else if (isalpha((unsigned char)c)) {
            double v;
            printf("Enter value of %c: ", c);
            if (scanf("%lf", &v) != 1) return 1;
            st[++top] = v;
        } else {
            double b = st[top--];
            double a = st[top--];
            if (c == '+') st[++top] = a + b;
            else if (c == '-') st[++top] = a - b;
            else if (c == '*') st[++top] = a * b;
            else if (c == '/') st[++top] = a / b;
            else if (c == '^') st[++top] = pow(a, b);
        }
    }
    printf("Output: %.2f\\n", st[top]);
    return 0;
}`
      },
      {
        id: "lab2122_2022_3",
        tag: "রাবি ২০২২ ফাইনাল • Q3",
        title: "Shortest Path Matrix of Weighted Graph (Warshall / Floyd-Warshall)",
        meta: "Graph Matrix (C) • 0 in input means no edge (treated as INF = 99999)",
        lang: "c",
        code: `#include <stdio.h>
#define INF 99999
#define V 4

int main(void) {
    int w[V][V] = {
        {3, 5, 0, 0},
        {3, 0, 0, 7},
        {2, 5, 3, 4},
        {3, 2, 4, 0}
    };
    int Q[V][V];

    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            Q[i][j] = (w[i][j] == 0) ? INF : w[i][j];
        }
    }

    for (int k = 0; k < V; k++) {
        for (int i = 0; i < V; i++) {
            for (int j = 0; j < V; j++) {
                if (Q[i][k] + Q[k][j] < Q[i][j]) {
                    Q[i][j] = Q[i][k] + Q[k][j];
                }
            }
        }
    }

    printf("Shortest Path Matrix:\\n");
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            printf("%4d ", Q[i][j]);
        }
        printf("\\n");
    }
    return 0;
}`
      },
      {
        id: "lab2122_core_heap",
        tag: "২০২৫ থিওরি + কোর ল্যাব",
        title: "Reverse Singly Linked List + Heap Sort (Complete C)",
        meta: "Linked List & Max-Heap Sort (C) • ২০২৫ পরীক্ষায় সরাসরি এসেছে",
        lang: "c",
        code: `#include <stdio.h>

void heapify(int a[], int n, int i) {
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;
    if (largest != i) {
        int tmp = a[i]; a[i] = a[largest]; a[largest] = tmp;
        heapify(a, n, largest);
    }
}

void heapSort(int a[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) heapify(a, n, i);
    for (int i = n - 1; i > 0; i--) {
        int tmp = a[0]; a[0] = a[i]; a[i] = tmp;
        heapify(a, i, 0);
    }
}

int main(void) {
    int a[] = {25, 17, 31, 13, 2, 8, 19};
    int n = sizeof(a) / sizeof(a[0]);
    heapSort(a, n);
    printf("Heap Sorted: ");
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`
      }
    ]
  },

  {
    code: "CSE2112",
    banCode: "সিএসই ২১১২",
    title: "Digital System Design Lab (ডিজিটাল সিস্টেম ডিজাইন ল্যাব)",
    marks: "২৫ নম্বর (ফাইনাল ১৭.৫ • ৩ ঘণ্টা)",
    summary: "২০২৪ (Set B) ও ২০২২-এর ল্যাব ফাইনাল হুবহু একই ৬টি প্রশ্ন! IC Trainer-এ ওয়্যারিং + Verilog HDL সিমুলেশন — দুটোই এখানে সাজানো আছে।",
    items: [
      {
        id: "lab2112_1",
        tag: "২০২২ ও ২০২৪ • Q1 (১০০% রিপিট)",
        title: "4-bit Adder-Subtractor Circuit + Verilog HDL",
        meta: "IC 7483 (4-bit Adder) + IC 7486 (XOR) • Mode M=0 (Add), M=1 (Sub using 2's comp)",
        lang: "verilog",
        code: `module adder_subtractor_4bit(
    input  [3:0] A,
    input  [3:0] B,
    input        M,      // M=0: A+B, M=1: A-B
    output [3:0] S,
    output       Cout
);
    wire [3:0] Bx = B ^ {4{M}};
    assign {Cout, S} = A + Bx + M;
endmodule`
      },
      {
        id: "lab2112_2",
        tag: "২০২২ ও ২০২৪ • Q2 (১০০% রিপিট)",
        title: "BCD to Excess-3 Code Converter + Verilog HDL",
        meta: "IC 7483 (Add 0011) or Basic Gates (E3=B3+B2(B1+B0), E2=B2⊕(B1+B0), E1=(B1⊕B0)', E0=B0')",
        lang: "verilog",
        code: `module bcd_to_excess3(
    input  [3:0] bcd,
    output [3:0] ex3
);
    assign ex3 = bcd + 4'b0011;
endmodule`
      },
      {
        id: "lab2112_3",
        tag: "২০২২ ও ২০২৪ • Q3 (১০০% রিপিট)",
        title: "Excess-3 to BCD Code Converter + Verilog HDL",
        meta: "IC 7483 (Subtract 0011 = Add 1101 with Cin=0)",
        lang: "verilog",
        code: `module excess3_to_bcd(
    input  [3:0] ex3,
    output [3:0] bcd
);
    assign bcd = ex3 - 4'b0011;
endmodule`
      },
      {
        id: "lab2112_4",
        tag: "২০২২ ও ২০২৪ • Q4 (১০০% রিপিট)",
        title: "4-bit Asynchronous Mod-13 (2024) / Mod-10 (2022) Ripple Counter",
        meta: "2× IC 7476 (JK-FF, J=K=1) + IC 7400 (NAND reset) • Mod-13: reset on 1101 (Q3&Q2&Q0)",
        lang: "verilog",
        code: `module async_mod_counter #(parameter MOD = 13)(
    input            clk,
    input            rst,
    output reg [3:0] Q
);
    always @(posedge clk or posedge rst) begin
        if (rst || Q == MOD - 1)
            Q <= 4'b0000;
        else
            Q <= Q + 1'b1;
    end
endmodule`
      },
      {
        id: "lab2112_5",
        tag: "২০২২ ও ২০২৪ • Q5 (১০০% রিপিট)",
        title: "3-bit Synchronous Up/Down Counter + Verilog HDL",
        meta: "IC 7476 (JK-FF) + IC 7408/7432/7404 • Mode U=1 (Up), U=0 (Down)",
        lang: "verilog",
        code: `module sync_up_down_3bit(
    input            clk,
    input            rst,
    input            up,     // 1 = Up, 0 = Down
    output reg [2:0] Q
);
    always @(posedge clk or posedge rst) begin
        if (rst)     Q <= 3'b000;
        else if (up) Q <= Q + 1'b1;
        else         Q <= Q - 1'b1;
    end
endmodule`
      },
      {
        id: "lab2112_6",
        tag: "২০২২ ও ২০২৪ • Q6 (১০০% রিপিট)",
        title: "Structural JK-FF + Custom Sequence 4-bit Sync Counter",
        meta: "2024 seq: 0→3→7→12→15→9→1→8→14→0 • 2022 seq: 0→13→11→9→6→12→3→15→0",
        lang: "verilog",
        code: `// Structural Master-Slave JK-FF (matches exam figure!)
module jk_ff_struct(input J, K, clk, clear, output q, qbar);
    wire cbar = ~clk;
    wire a = ~(J & clk & qbar & clear);
    wire b = ~(K & clk & q);
    wire y = ~(a & ybar);
    wire ybar = ~(b & y & clear);
    wire c = ~(y & cbar);
    wire d = ~(ybar & cbar);
    assign q = ~(c & qbar);
    assign qbar = ~(d & q & clear);
endmodule

// Custom 2024 Sequence Counter (Behavioral simulation)
module seq_counter_2024(input clk, rst, output reg [3:0] Q);
    always @(posedge clk or posedge rst) begin
        if (rst) Q <= 4'b0000;
        else case (Q)
            4'b0000: Q <= 4'b0011; // 0 -> 3
            4'b0011: Q <= 4'b0111; // 3 -> 7
            4'b0111: Q <= 4'b1100; // 7 -> 12
            4'b1100: Q <= 4'b1111; // 12 -> 15
            4'b1111: Q <= 4'b1001; // 15 -> 9
            4'b1001: Q <= 4'b0001; // 9 -> 1
            4'b0001: Q <= 4'b1000; // 1 -> 8
            4'b1000: Q <= 4'b1110; // 8 -> 14
            default: Q <= 4'b0000; // 14 -> 0
        endcase
    end
endmodule`
      }
    ]
  },

  {
    code: "CSE2142",
    banCode: "সিএসই ২১৪২",
    title: "Writing Professional Code Lab (সঠিক কোড: CSE2142)",
    marks: "২৫ নম্বর (ফাইনাল ১৭.৫ • ৩ ঘণ্টা)",
    summary: "২০২২ ও ২০২৪ দুটো আসল ল্যাব ফাইনালেই একই ধাঁচের Java Refactoring + Git Branch-per-Task পরীক্ষা এসেছে! অফিসিয়াল স্টার্টার রিপো থেকে কোড নামিয়ে Task #1 থেকে #10 প্রতিটি আলাদা Git branch-এ করে merge করতে হয়।",
    items: [
      {
        id: "lab2142_git",
        tag: "বাধ্যতামূলক Git ওয়ার্কফ্লো • ২০২২ ও ২০২৪",
        title: "প্রতিটি Task-এর জন্য আলাদা Git Branch, Commit ও Merge নিয়ম",
        meta: "অফিসিয়াল ২০২৪ রিপো: github.com/m-r-kushal/CSE2142-2024-G1 (data: employees.txt)",
        lang: "bash",
        code: `# Step 0: Clone starter repo & verify initial output (l, s, +, ?, c, u)
git clone https://github.com/m-r-kushal/CSE2142-2024-G1.git
cd CSE2142-2024-G1
javac StudentList.java
java StudentList l

# For EACH Task (Task #1 .. Task #10):
git checkout -b task-1-code-style
# ... edit code, compile & verify outputs match Task #0 ...
javac StudentList.java && java StudentList l
git add .
git commit -m "Update Code Style for Better Consistency"
git checkout master   # (or main, check 'git branch')
git merge task-1-code-style

# Repeat for Task #2 .. Task #10!`
      },
      {
        id: "lab2142_tasks",
        tag: "রাবি ২০২৪ ফাইনাল • Task #0–#10 চেকলিস্ট",
        title: "হুবহু ১০টি রিফ্যাক্টরিং টাস্ক (পরীক্ষায় যেভাবে চায়)",
        meta: "একই সাথে Check: প্রতিবার কোড বদলে আগের আউটপুট যেন না ভাঙে!",
        lang: "text",
        code: `Task #0  : Run program with args (l, s, +, ?, c, u) & verify output.
Task #1  : Update Code Style (consistent indentation, braces, line breaks).
Task #2  : Terminate early if args.length != 1 (check arguments at start).
Task #3  : Meaningful variable names (replace single letters s, r, i, x, y, t, D).
Task #4  : Refactor duplicate file read & write logic into helper methods.
Task #5  : Move string literals / file paths / date formats to Constants.java.
Task #6  : Remove unnecessary temporary variables.
Task #7  : Eliminate 'done' control-flow flag in search operation (return early).
Task #8  : Simplify word-count logic (e.g., trim + split rather than manual char loop).
Task #9  : Handle invalid user arguments with clear usage message.
Task #10 : Add concise comments & final naming polish.`
      },
      {
        id: "lab2142_const",
        tag: "Task #5 • Constants.java",
        title: "Clean Constants.java (Zero Magic Strings)",
        meta: "রাবি ২০২৪ ফাইনাল — File paths, flags ও messages আলাদা ক্লাসে",
        lang: "java",
        code: `public final class Constants {
    private Constants() {} // prevent instantiation

    public static final String DATA_FILE = "employees.txt";
    public static final String DELIMITER = ",";
    public static final String DATE_FORMAT = "dd/MM/yyyy-hh:mm:ss a";

    public static final String ARG_LIST = "l";
    public static final String ARG_SHOW_RANDOM = "s";
    public static final String ARG_COUNT = "c";
    public static final String ARG_ADD_PREFIX = "+";
    public static final String ARG_SEARCH_PREFIX = "?";

    public static final String MSG_LOADING = "Loading data ...";
    public static final String MSG_LOADED = "Data Loaded.";
    public static final String MSG_FOUND = "We found it!";
    public static final String MSG_USAGE = "Usage: java StudentList <l|s|c|+name|?name>";
}`
      },
      {
        id: "lab2142_refactored",
        tag: "Task #1–#10 • চূড়ান্ত ক্লিন কোড",
        title: "Refactored Clean StudentList.java (Java 8+)",
        meta: "All smells removed: helper I/O, early return, clear names, try-with-resources",
        lang: "java",
        code: `import java.io.*;
import java.text.SimpleDateFormat;
import java.util.*;

public class StudentList {
    public static void main(String[] args) {
        if (args.length != 1) {
            System.out.println(Constants.MSG_USAGE);
            return;
        }

        String command = args[0];
        System.out.println(Constants.MSG_LOADING);

        try {
            if (command.equals(Constants.ARG_LIST)) {
                for (String name : readEntries()) {
                    System.out.println(name.trim());
                }
            } else if (command.equals(Constants.ARG_SHOW_RANDOM)) {
                String[] entries = readEntries();
                int index = new Random().nextInt(entries.length);
                System.out.println(entries[index].trim());
            } else if (command.startsWith(Constants.ARG_ADD_PREFIX)) {
                appendEntry(command.substring(1));
            } else if (command.startsWith(Constants.ARG_SEARCH_PREFIX)) {
                searchEntry(command.substring(1));
            } else if (command.equals(Constants.ARG_COUNT)) {
                System.out.println(readEntries().length + " word(s) found");
            } else {
                System.out.println(Constants.MSG_USAGE);
            }
        } catch (IOException ex) {
            System.err.println("File error: " + ex.getMessage());
        }

        System.out.println(Constants.MSG_LOADED);
    }

    private static String[] readEntries() throws IOException {
        try (BufferedReader reader = new BufferedReader(new FileReader(Constants.DATA_FILE))) {
            String line = reader.readLine();
            return (line == null || line.isBlank()) ? new String[0] : line.split(Constants.DELIMITER);
        }
    }

    private static void appendEntry(String newName) throws IOException {
        String timestamp = new SimpleDateFormat(Constants.DATE_FORMAT).format(new Date());
        try (BufferedWriter writer = new BufferedWriter(new FileWriter(Constants.DATA_FILE, true))) {
            writer.write(", " + newName + "\\nList last updated on " + timestamp);
        }
    }

    private static void searchEntry(String target) throws IOException {
        for (String name : readEntries()) {
            if (name.trim().equals(target)) {
                System.out.println(Constants.MSG_FOUND);
                return; // eliminates 'done' flag
            }
        }
    }
}`
      }
    ]
  }
];
