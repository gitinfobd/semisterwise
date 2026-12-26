# প্রশ্ন-প্যাটার্ন বিশ্লেষণ — ২য় বর্ষ ১ম সেমিস্টার (৩য় সেমিস্টার)

আপডেট: ২০২৬-১২-২৬

## উৎস ও পদ্ধতি

- **উৎস ১:** ২১৭ পৃষ্ঠার merged প্রশ্নপত্র PDF। ফাইলের নাম `Math-2131_merged_compressed.pdf` হলেও ভেতরে আছে ৬টি থিওরি কোর্স (CSE2121, CSE2111, CSE2131, MATH2131, STAT2111, ACCO2111), ৩টি ল্যাব (CSE2112, CSE2122, CSE2142) এবং পুরনো MATH-2111-এর প্রশ্নপত্র। কোনো সমাধান/নোট পৃষ্ঠা নেই — সবই আসল প্রশ্নপত্র (রাজশাহী বিশ্ববিদ্যালয়, অধিভুক্ত কলেজ)।
- **উৎস ২:** `CSE_Curriculum_2024-2025.pdf` — ২য় বর্ষ ১ম সেমিস্টারের ৯টি কোর্স, ১৯ ক্রেডিট।
- **ডুপ্লিকেট বাদ:** একই বছরে দুই সংস্করণে (60 বনাম 52.5 মার্কস, 40 বনাম 35 মার্কস) হুবহু একই প্রশ্ন এসেছে — এগুলো একবার গোনা হয়েছে। PDF-এর p92–108 অংশ p67–84-এর হুবহু দ্বিতীয় কপি — বাদ। Math ও ACCO-র একই সেট PDF-এ দুই জায়গায় আছে — একবার গোনা।
- **ওজন:** সাম্প্রতিক বছর (2024–2025) সবচেয়ে বেশি, তারপর 2022–2023, তারপর পুরনো বছর। 2025-এর প্যাটার্ন বদলে গেলে (যেমন Data Structure) সেটাই সর্বোচ্চ অগ্রাধিকার।
- **সতর্কতা:** এটি সম্ভাবনার হিসাব, গ্যারান্টি নয়। টিয়ার-১ আগে, তারপর টিয়ার-২, টিয়ার-৩ সময় থাকলে। সিলেবাস পুরোপুরি বাদ দেওয়া যাবে না।

## সবচেয়ে গুরুত্বপূর্ণ আবিষ্কার

1. **Data Structure (CSE2121) 2025-এ প্যাটার্ন বদলেছে:** পুরনো array-address, binary search, hashing, infix→postfix বাদ; এসেছে ADT, static/dynamic, adjacency list বনাম matrix memory analysis, linked-list প্রোগ্রাম লেখা, recursion/C factorial, heap sort/heapify, BFS বনাম DFS।
2. **আগের হাবের কিছু টপিক প্রশ্নে আসে না:** Discrete-এর Counting/Recurrence (কারিকুলামেও নেই), Statistics-এর OLS/ANOVA/Gauss-Markov (কারিকুলামেও নেই), Math-এর PDE/KKT, ACCO-র EOQ/ratio — এগুলো এখন টিয়ার-৩।
3. **আগের হাবে ছিল না কিন্তু টিয়ার-১:** Statistics-এর non-parametric test (sign/run test, 8/10), Math-এর partial derivatives (2025-এ নতুন), ACCO-র journal/trial balance (প্রায় নিশ্চিত), Discrete-এর Warshall/Hasse (প্রায় প্রতি বছর)।
4. **একই অংক হুবহু পুনরাবৃত্তি:** Math-এর farm profit ও steepest descent (2025, 2024, 2022), exact IVP, DS-এর chaining hash keys ও infix রাশি, CSE2142-এর StudentList refactoring (2022 ও 2024)।

## কোর্সভিত্তিক সারাংশ

ওয়েবসাইটের **"🎯 প্রশ্ন-প্যাটার্ন ও টপিক অগ্রাধিকার"** ট্যাবে প্রতিটি কোর্সের টিয়ার-১/২/৩ টপিক তালিকা, ফ্রিকোয়েন্সি ও সবচেয়ে সম্ভাব্য প্রশ্ন দেওয়া আছে। বিষয়ভিত্তিক নোট ট্যাবে প্রতিটি মডিউলের গায়ে অগ্রাধিকার (টিয়ার) ও কারণ লেখা আছে। প্রশ্নব্যাংকে পুরনো মডেল প্রশ্নের ফ্রিকোয়েন্সি আসল হিসাব দিয়ে বদলানো হয়েছে এবং প্যাটার্ন থেকে ১৬টি নতুন সম্ভাব্য প্রশ্ন যোগ করা হয়েছে।

| কোর্স | বিশ্লেষণ করা স্বতন্ত্র পেপার | টিয়ার-১ মূল টপিক |
|---|---|---|
| CSE2121 Data Structure | 14 সেট (2012, 2014–2025) | Linked list প্রোগ্রাম, tree/BST, graph/BFS/DFS, heap/heapify, ADT, recursion |
| CSE2111 Digital System Design | ~11 (2017–2025) | Counter, Verilog, adder, MUX/decoder, flip-flop |
| CSE2131 Discrete Mathematics | 8 (2017–2024) | Proposition/quantifier, relation, Warshall, Hasse, graph, spanning tree |
| MATH2131 ODE & Optimization | 5 সেট (2021–2025) | Order/degree, homogeneous, exact, Bernoulli, singular point, series, farm profit, steepest descent |
| STAT2111 Theory of Statistics | 10 (2018–2025) | χ², estimation/MLE, contingency test, hypothesis testing, non-parametric test |
| ACCO2111 Management & Accountancy | ~11 (2016–2025) | Journal, trial balance, business/management সংজ্ঞা, Maslow, break-even |
| ল্যাব (2112/2122/2142) | 2022, 2024 | StudentList refactoring, adder-subtractor/BCD↔Excess-3/counter, linked list/postfix |

## পড়ার ক্রম (সাজানো)

1. প্রতি কোর্সের টিয়ার-১ টপিক শেষ করুন — এগুলো দিয়েই বেশিরভাগ প্রশ্নের উত্তর দেওয়া যাবে।
2. তারপর টিয়ার-২ — Section থেকে নির্দিষ্ট সংখ্যক প্রশ্ন বাছতে হয় বলে বিকল্প তৈরি রাখুন।
3. টিয়ার-৩ শুধু সময় থাকলে; পরীক্ষার আগের রাতে নয়।
4. সবশেষে 2025 (Discrete-এর ক্ষেত্রে 2024) সালের পেপার পুরোটা সময় ধরে লিখে প্র্যাকটিস করুন।
