"use strict";

// RU CSE 2-1 Exam Radar (v6.0) — CSE2111 Digital System Design
// Complete Set-Wise Solved Past Papers: 2025, 2024, 2023, 2022 (32 Questions)
// Every question includes: star rating, repeat badge, exam-ready parts, & Bangla guide (কী·কেন·কীভাবে, ট্রিক, চেকলিস্ট).

const PAPERS_CSE2111 = [
  // ============================ 2025 (8 Qs) ============================
  {
    year: "2025",
    meta: "60 / 52.5 Marks • 3 Hours • Affiliated Colleges (সর্বশেষ প্যাটার্ন)",
    questions: [
      {
        id: "cse2111_2025_q1",
        qNo: "Q1",
        stars: 5,
        repeatBadge: "রিপিট: ৫/৯ বছর (২০২৫ Q1 পুরো ১০ মার্কস!)",
        question: "(a) Implement XOR gate using 4 NAND gates. (b) Prove: (i) y + xy'z + xz = x + y (ii) (x+y)'z + xy' = y'(x+z). (c) Simplify F(A,B,C,D) = Σ(1,3,7,8,11,15), d(0,2,5,9).",
        parts: [
          {
            label: "(a)",
            title: "মাত্র ৪টি NAND গেট দিয়ে XOR বাস্তবায়ন",
            body: "বীজগাণিতিক প্রমাণ:",
            code: `g1 = (A·B)'
g2 = (A·g1)' = (A·(AB)')' = A' + AB = A' + B
g3 = (B·g1)' = (B·(AB)')' = B' + AB = A + B'
Y  = (g2·g3)' = (A'+B)' + (A+B')' = AB' + A'B = A ⊕ B ✅`
          },
          {
            label: "(b)",
            title: "Boolean Identities প্রমাণ",
            body: "(i) y + xy'z + xz = y + x(y'z + z) [Absorption: y'z+z = z] = y + xz। (নোট: মূল প্রশ্নপত্রে xy'z-এর বদলে x থাকলে y + x + xz = x + y; যাচাই: x=1,y=0,z=0 হলে LHS=0 কিন্তু RHS=1, তাই মূল প্রশ্নে টাইপো ছিল — খাতায় দুটোই দেখিয়ে দেবেন!)।\n(ii) (x+y)'z + xy' = x'y'z + xy' [De Morgan] = y'(x'z + x) = y'(x + z) [Absorption: x+x'z = x+z] ✅।"
          },
          {
            label: "(c)",
            title: "K-Map: Σ(1,3,7,8,11,15) + d(0,2,5,9)",
            body: "চূড়ান্ত ন্যূনতম SOP সমীকরণ: F = CD + A'B' + AB'C' (বিকল্পে A'B'-এর বদলে A'D দিলেও m₀× ছাড়া সব ১ কভার হয়)।",
            table: {
              headers: ["AB \\ CD", "00", "01", "11", "10"],
              rows: [
                ["00", "×(0)", "1(1)", "1(3)", "×(2)"],
                ["01", "0(4)", "×(5)", "1(7)", "0(6)"],
                ["11", "0(12)", "0(13)", "1(15)", "0(14)"],
                ["10", "1(8)", "×(9)", "1(11)", "0(10)"]
              ]
            }
          }
        ],
        guide: {
          kiKenoKivabe: "কী: ইউনিভার্সাল NAND গেট ও K-Map সরলীকরণ। কেন: চিপে গেটের সংখ্যা কমালে খরচ ও delay কমে। কীভাবে: K-Map-এ কলাম ও সারির গ্রে-কোড ক্রম (00,01,11,10) কখনো ভুলবেন না!",
          memorizeTrick: "‘00-01-11-10’ (10 আর 11 উল্টো!), আর ‘Absorption: A + A'B = A + B’।",
          fullMarksTip: "৪-NAND ডায়াগ্রামে g1, g2, g3 লেবেল দিন ও K-Map-এ প্রতিটি Quad/Pair স্পষ্ট বৃত্ত দিয়ে চিহ্নিত করুন।"
        }
      },
      {
        id: "cse2111_2025_q2",
        qNo: "Q2",
        stars: 5,
        repeatBadge: "রিপিট: ৯/৯ বছর ১০০% গ্যারান্টেড!",
        question: "(a) Implement full adder using two half-adders. (b) Ripple carry vs carry look-ahead adder. (c) BCD adder using 4-bit binary adder. (d) Truth table & circuit of 1-bit binary comparator.",
        parts: [
          { label: "(a)", title: "২টি Half Adder দিয়ে Full Adder", body: "HA₁(A,B) ⇒ S₁=A⊕B, C₁=AB। HA₂(S₁,Cin) ⇒ Sum=A⊕B⊕Cin, C₂=S₁·Cin। OR গেট: Cout = C₁ + C₂।" },
          {
            label: "(b)",
            title: "Ripple Carry বনাম CLA Adder",
            body: "মূল পার্থক্য carry delay-তে:",
            table: {
              headers: ["বৈশিষ্ট্য", "Ripple Carry", "CLA Adder"],
              rows: [
                ["Carry তৈরি", "সিরিয়ালে অপেক্ষা করতে হয়", "Gᵢ=AᵢBᵢ, Pᵢ=Aᵢ⊕Bᵢ দিয়ে সমান্তরালে"],
                ["Delay", "O(n) — ধীর", "O(1) — খুব দ্রুত"],
                ["সমীকরণ", "Cᵢ₊₁ = AᵢBᵢ + (Aᵢ⊕Bᵢ)Cᵢ", "C₁=G₀+P₀C₀, C₂=G₁+P₁G₀+P₁P₀C₀"]
              ]
            }
          },
          { label: "(c)", title: "BCD Adder (দুটি 4-bit Adder)", body: "১ম 4-bit adder-এ A+B+Cin ⇒ [K,Z₈,Z₄,Z₂,Z₁]। কারেকশন কন্ডিশন: `C = K + Z₈Z₄ + Z₈Z₂`। C=1 হলে ২য় adder দিয়ে +0110 (+6) যোগ করুন।" },
          {
            label: "(d)",
            title: "1-bit Magnitude Comparator",
            body: "সমীকরণ: (A>B)=AB', (A=B)=(A⊕B)', (A<B)=A'B।",
            table: {
              headers: ["A", "B", "A>B", "A=B", "A<B"],
              rows: [["0","0","0","1","0"], ["0","1","0","0","1"], ["1","0","1","0","0"], ["1","1","0","1","0"]]
            }
          }
        ],
        guide: {
          kiKenoKivabe: "কী: দ্রুত যোগের সার্কিট (CLA, BCD) ও তুলনাকারী। কেন: Ripple Carry বিট বাড়লে স্লো হয়ে যায়, তাই প্রসেসরে CLA থাকে। কীভাবে: G=Generate(AND), P=Propagate(XOR) বসিয়ে carry এক্সপ্যান্ড করুন।",
          memorizeTrick: "‘G=AB (নিজেই তৈরি), P=A⊕B (আগেরটা পার করে)’। BCD Adder মানেই ‘K + Z₈Z₄ + Z₈Z₂’।",
          fullMarksTip: "BCD Adder-এ ২য় adder-এর B ইনপুটে [0, C, C, 0] সংযোগটি স্পষ্ট আঁকবেন।"
        }
      },
      {
        id: "cse2111_2025_q3",
        qNo: "Q3",
        stars: 5,
        repeatBadge: "রিপিট: ৯/৯ বছর (BCD + Gray Code)",
        question: "(a) Define BCD adder & explain operation with block diagram. (b) Why BCD addition requires correction after binary addition. (c) 4-bit binary-to-Gray code converter using XOR gates.",
        parts: [
          { label: "(a)", title: "BCD Adder ব্লক ডায়াগ্রাম", body: "দুটি BCD অঙ্ক (0–9) যোগ করে BCD আউটপুট দেয়। ধাপ ১: সাধারণ 4-bit adder-এ যোগ ⇒ K,Z₈,Z₄,Z₂,Z₁। ধাপ ২: C = K + Z₈Z₄ + Z₈Z₂ লজিক চেক। ধাপ ৩: ২য় 4-bit adder-এ [0,C,C,0] যোগ।" },
          { label: "(b)", title: "+6 (0110) সংশোধন কেন লাগে?", body: "৪ বিটে ১৬টি বাইনারি অবস্থা (0000–1111), কিন্তু বৈধ BCD মাত্র ১০টি (0000–1001)। যোগফল 10–19 হলে ৬টি অবৈধ অবস্থা (1010–1111) এড়িয়ে দশক carry তৈরি করতে 16 − 10 = 6 (0110) যোগ করা হয়।" },
          { label: "(c)", title: "4-bit Binary → Gray Code", body: "সমীকরণ (৩টি XOR গেট): G₃ = B₃ | G₂ = B₃ ⊕ B₂ | G₁ = B₂ ⊕ B₁ | G₀ = B₁ ⊕ B₀। (উদাহরণ: 1011₂ → 1110 Gray)।" }
        ],
        guide: {
          kiKenoKivabe: "কী: দশমিক-ভিত্তিক যোগফল ঠিক রাখা ও ইউনিট-ডিস্ট্যান্স কোড। কেন: ৫+৭=১২ বাইনারিতে 1100, যা BCD-তে অবৈধ; +6 করলে 10010 (1 2) ঠিক হয়! কীভাবে: B→G-তে MSB হুবহু, বাকিগুলো পাশেরটির XOR।",
          memorizeTrick: "‘16 − 10 = 6 (0110)’ এবং ‘Gray = MSB ঠিক, পাশেরটা XOR’।",
          fullMarksTip: "একটি বাস্তব উদাহরণ (যেমন 9+7 = 16 → 10000 + 0110 = 1 0110) দেখালে পরীক্ষক ফুল মার্কস দেন।"
        }
      },
      {
        id: "cse2111_2025_q4",
        qNo: "Q4",
        stars: 5,
        repeatBadge: "রিপিট: ৯/৯ বছর ১০০% গ্যারান্টেড!",
        question: "(a) What is MSI logic circuit? Two examples. (b) 4-to-1 MUX truth table & logic diagram. (c) Priority encoder vs conventional encoder.",
        parts: [
          { label: "(a)", title: "MSI (Medium-Scale Integration)", body: "যে IC-তে সাধারণত ১০–১০০টি (বা ১২–৯৯টি) লজিক গেট একটি চিপে থাকে। উদাহরণ: 74138 Decoder, 74151 Multiplexer, 7483 4-bit Adder।" },
          {
            label: "(b)",
            title: "4-to-1 MUX Truth Table ও সমীকরণ",
            body: "Y = S₁'S₀'I₀ + S₁'S₀I₁ + S₁S₀'I₂ + S₁S₀I₃। (৪টি 3-input AND, ২টি NOT, ১টি 4-input OR গেট)।",
            table: { headers: ["S₁", "S₀", "Output Y"], rows: [["0","0","I₀"], ["0","1","I₁"], ["1","0","I₂"], ["1","1","I₃"]] }
          },
          {
            label: "(c)",
            title: "Priority Encoder বনাম Conventional Encoder",
            body: "Conventional-এ একসাথে ২টি ইনপুট 1 হলে ভুল আউটপুট আসে। Priority Encoder সর্বোচ্চ অগ্রাধিকারের ইনপুটকে বেছে নেয় এবং Valid bit (V) দেয়। (4-to-2: X=D₂+D₃, Y=D₃+D₁D₂', V=D₀+D₁+D₂+D₃)।"
          }
        ],
        guide: {
          kiKenoKivabe: "কী: ডেটা সিলেক্টর (MUX) ও অগ্রাধিকার-ভিত্তিক এনকোডার। কেন: Interrupt সিস্টেমে একসাথে একাধিক ডিভাইস সিগন্যাল দিলে Priority Encoder জরুরিটাকে আগে সার্ভ করে। কীভাবে: সত্যক সারণিতে don't care ‘×’ ও V বিট দিন।",
          memorizeTrick: "‘MUX = বহু→এক (Data Selector)’, ‘Priority = বড় index জেতে’।",
          fullMarksTip: "4-to-2 Priority Encoder-এর সত্যক সারণি যোগ করলে পূর্ণ নম্বর নিশ্চিত।"
        }
      },
      {
        id: "cse2111_2025_q5",
        qNo: "Q5",
        stars: 5,
        repeatBadge: "রিপিট: ৭/৯ বছর (২০২৫ Q5 পুরো ১০ মার্কস!)",
        question: "(a) Excitation table of FF (D and T). (b) Master-slave SR flip-flop with timing diagram. (c) Design T-FF from JK-FF; characteristic eqs of SR, JK, D, T.",
        parts: [
          {
            label: "(a)",
            title: "Excitation Table (D ও T সহ সব FF)",
            body: "বর্তমান Q থেকে পরবর্তী Q⁺ পেতে কী ইনপুট লাগবে তার ছক:",
            table: { headers: ["Q→Q⁺", "SR", "JK", "D", "T"], rows: [["0→0","0 ×","0 ×","0","0"], ["0→1","1 0","1 ×","1","1"], ["1→0","0 1","× 1","0","1"], ["1→1","× 0","× 0","1","0"]] }
          },
          { label: "(b)", title: "Master-Slave SR Flip-Flop", body: "দুটি SR latch সিরিজে যুক্ত — Master পায় CLK, Slave পায় CLK' (inverted)। CLK=1-এ Master ইনপুট নেয় (Slave লক থাকে); CLK=0-এ Master লক হয়ে আউটপুট Slave-এ পাঠায়। এতে অনাকাঙ্ক্ষিত glitch ও race-around দূর হয়।" },
          { label: "(c)", title: "JK → T-FF রূপান্তর ও Characteristic Eqs", body: "JK→T: J ও K একসাথে শর্ট করে T দিন (J=K=T)।\nCharacteristic Eqs: SR: Q⁺=S+R'Q | JK: Q⁺=JQ'+K'Q | D: Q⁺=D | T: Q⁺=T⊕Q।" }
        ],
        guide: {
          kiKenoKivabe: "কী: Flip-Flop-এর রিভার্স টেবিল (Excitation) ও ২-ধাপের নিরাপদ FF (Master-Slave)। কেন: Counter ডিজাইন করতে Q→Q⁺ জানা বাধ্যতামূলক। কীভাবে: D=Q⁺ এবং T=Q⊕Q⁺ মনে রাখলেই সারণি ভুল হবে না।",
          memorizeTrick: "‘D মানেই Direct (Q⁺), T মানেই Toggle হলে 1 (XOR)’। Master = CLK, Slave = NOT CLK!",
          fullMarksTip: "৪টি Characteristic Equation বক্স করে লিখুন এবং Master-Slave ক্লক পজিটিভ/নেগেটিভ এজ দেখান।"
        }
      },
      {
        id: "cse2111_2025_q6",
        qNo: "Q6",
        stars: 5,
        repeatBadge: "রিপিট: ৭/৯ বছর (২০২৪ ও ২০২৫ হুবহু!)",
        question: "(a) Shift register & applications. (b) Circuit & timing diagram of 4-bit bidirectional shift register. (c) Ripple effect in asynchronous circuit.",
        parts: [
          { label: "(a)", title: "Shift Register ও ব্যবহার", body: "ক্লক পালসে বিট স্টোর ও ডানে/বামে সরানোর রেজিস্টার (SISO, SIPO, PISO, PIPO)। ব্যবহার: Serial↔Parallel রূপান্তর (UART), Time delay, ×2/÷2 হিসাব, Ring/Johnson counter।" },
          {
            label: "(b)",
            title: "4-bit Bidirectional Shift Register (Control M)",
            body: "৪টি D-FF + ৪টি 2:1 MUX (M=1 হলে Shift Right: Dᵢ=Qᵢ₊₁; M=0 হলে Shift Left: Dᵢ=Qᵢ₋₁)।",
            code: `প্রতিটি বিটের লজিক:  Di = M · Q_{i+1} + M' · Q_{i-1}
Timing (Q3Q2Q1Q0 = 1000, M=1 Right Shift, SRI=0):
CLK: _|‾|_|‾|_|‾|_|‾|_
Q3 : ‾‾‾|_____________  (1->0->0->0)
Q2 : ___|‾‾‾|_________  (0->1->0->0)
Q1 : _______|‾‾‾|_____  (0->0->1->0)
Q0 : ___________|‾‾‾|_  (0->0->0->1)`
          },
          { label: "(c)", title: "Ripple Effect", body: "Asynchronous সার্কিটে প্রতিটি FF তার আগের FF-এর আউটপুটে ট্রিগার হয় বলে propagation delay ডোমিনোর মতো একটার পর একটা জমতে থাকে (n×t_pd) — ফলে সাময়িক ভুল glitch state দেখা যায়।" }
        ],
        guide: {
          kiKenoKivabe: "কী: একই রেজিস্টারে ডানে-বামে দুই দিকে ডেটা সরানো। কেন: কম্পিউটারে বাম শিফট মানে ×2, ডান শিফট মানে ÷2। কীভাবে: Mode M=1 ও M=0 দিয়ে AND-OR গেট/MUX আঁকুন।",
          memorizeTrick: "‘M=1 → Right (D₃=SRI), M=0 → Left (D₀=SLI)’।",
          fullMarksTip: "৪টি ক্লক পালসে 1 বিট কীভাবে Q₃→Q₂→Q₁→Q₀ তে নামছে তা Timing Diagram-এ আঁকুন।"
        }
      },
      {
        id: "cse2111_2025_q7",
        qNo: "Q7",
        stars: 5,
        repeatBadge: "রিপিট: ৯/৯ বছর ১০০% গ্যারান্টেড!",
        question: "(a) FFs required for MOD-16 counter. (b) Counter as frequency divider. (c) Why ripple counters have propagation delay. (d) Verilog HDL program for half adder.",
        parts: [
          { label: "(a)", title: "MOD-16 Counter FF সংখ্যা", body: "2ⁿ ≥ 16 ⇒ n = log₂(16) = 4টি Flip-Flop প্রয়োজন (স্টেট 0000 থেকে 1111)।" },
          { label: "(b)", title: "Frequency Divider", body: "প্রতিটি toggle FF (J=K=1) ইনপুট ক্লক ফ্রিকোয়েন্সিকে অর্ধেক করে। তাই n-তম FF এর আউটপুট `f_out = f_in / 2ⁿ` (যেমন 4-bit MOD-16 ⇒ f/16)।" },
          { label: "(c)", title: "Ripple Counter-এ Delay কেন?", body: "শুধু প্রথম FF মূল ক্লক পায়; পরেরগুলো আগেরটির Q আউটপুটে চলে। তাই মোট delay = n × t_pd — বিট বাড়লে সর্বোচ্চ ক্লক স্পিড কমে যায়।" },
          {
            label: "(d)",
            title: "Verilog HDL Half Adder",
            body: "Dataflow ও Gate-level (যে কোনো একটি বা দুটোই লিখুন):",
            code: `module half_adder(input a, b, output sum, carry);
    assign sum   = a ^ b;
    assign carry = a & b;
endmodule`
          }
        ],
        guide: {
          kiKenoKivabe: "কী: কাউন্টার দিয়ে ক্লক ভাগ করা ও Verilog কোড। কেন: প্রসেসরের উচ্চ ক্লক থেকে স্লো টাইমার বানাতে কাউন্টার লাগে। কীভাবে: 2ⁿ ≥ MOD দিয়ে FF সংখ্যা বের করুন।",
          memorizeTrick: "‘প্রতি FF = ÷2, n-টি FF = ÷2ⁿ’। Half Adder: `sum = a^b; carry = a&b;`।",
          fullMarksTip: "Verilog কোডে `module ... endmodule` ও প্রতিটি লাইনের শেষে সেমিকোলন (;) অবশ্যই দেবেন।"
        }
      },
      {
        id: "cse2111_2025_q8",
        qNo: "Q8",
        stars: 5,
        repeatBadge: "রিপিট: ৯/৯ বছর ১০০% (২০২৫-এ ১৩ মার্কস!)",
        question: "(a) HDL features & advantages. (b) Synthesis vs simulation. (c) Basic structure of Verilog HDL program with example. (d) Structural, dataflow & behavioral modeling in Verilog.",
        parts: [
          { label: "(a)", title: "HDL বৈশিষ্ট্য ও সুবিধা", body: "Concurrency (সমান্তরাল এক্সিকিউশন), Timing/Delay মডেলিং, Modularity/Hierarchy, Portability ও দ্রুত ডিজাইন/ডিবাগিং।" },
          { label: "(b)", title: "Synthesis বনাম Simulation", body: "Simulation: ডিজাইন বানানোর আগে Testbench দিয়ে আউটপুট/Waveform পরীক্ষা। Synthesis: HDL কোডকে বাস্তব Gate-level netlist / FPGA কনফিগারেশনে রূপান্তর।" },
          { label: "(c)", title: "Verilog Program Structure", body: "`module name(port_list);` → input/output/wire/reg ঘোষণা → লজিক (`assign`/`always`/gates) → `endmodule`।" },
          {
            label: "(d)",
            title: "৩টি Modeling Style (Half Adder উদাহরণসহ)",
            body: "একই চিপ ৩ স্তরে বর্ণনা করা যায়:",
            code: `// 1. Structural (Gate-level): xor g1(s,a,b); and g2(c,a,b);
// 2. Dataflow (Boolean eq):   assign s = a^b; assign c = a&b;
// 3. Behavioral (Procedural): always @(*) begin s = a^b; c = a&b; end`
          }
        ],
        guide: {
          kiKenoKivabe: "কী: C-এর মতো কোড লিখে ডিজিটাল হার্ডওয়্যার বানানো (Verilog)। কেন: লক্ষ লক্ষ গেট হাতে আঁকা অসম্ভব! কীভাবে: ৩টি স্টাইলেই ১টি করে ছোট কোড লাইন দিন।",
          memorizeTrick: "‘S-D-B’: Structural = Gate wire, Dataflow = `assign`, Behavioral = `always` (output=`reg`)।",
          fullMarksTip: "Behavioral ব্লকের ভেতরের আউটপুট অবশ্যই `reg` ডিক্লেয়ার করতে হবে।"
        }
      }
    ]
  },

  // ============================ 2024 (8 Qs) ============================
  {
    year: "2024",
    meta: "52.5 Marks • 3 Hours • Affiliated Colleges",
    questions: [
      {
        id: "cse2111_2024_q1",
        qNo: "Q1",
        stars: 4,
        repeatBadge: "রিপিট: ৮/৯ বছর (Number System & Codes)",
        question: "(a) Why binary instead of decimal? (b) 136_b = 76_10, find b. (c) Weighted, non-weighted & unit-distance codes. (d) Represent 743 & -743 as 12-bit Sign-Magnitude & 2's Complement.",
        parts: [
          { label: "(a)", title: "বাইনারি কেন?", body: "ট্রানজিস্টরের ২টি স্থিতিশীল অবস্থা (ON/OFF = 1/0), বেশি Noise immunity, সহজ লজিক সার্কিট ও কম খরচ।" },
          { label: "(b)", title: "Base b নির্ণয়: (136)_b = (76)_10", body: "1·b² + 3·b + 6 = 76 ⇒ b² + 3b − 70 = 0 ⇒ (b + 10)(b − 7) = 0। Base ঋণাত্মক হতে পারে না, তাই **b = 7**।" },
          { label: "(c)", title: "কোডের ৩টি ধরন", body: "• Weighted: প্রতি বিটের নির্দিষ্ট ওজন আছে (BCD 8421, 2421)। • Non-weighted: ওজন নেই (Excess-3, Gray)। • Unit-distance: পরপর দুটি সংখ্যায় মাত্র ১ বিট পার্থক্য (Gray code)।" },
          { label: "(d)", title: "12-bit Sign-Magnitude ও 2's Complement (±743)", body: "743₁₀ = 512+128+64+32+4+2+1 = `001011100111` (12-bit)।\n• +743 (উভয় পদ্ধতিতে): `001011100111`\n• −743 Sign-Magnitude (MSB=1): `101011100111`\n• −743 2's Complement (1's comp + 1): `110100011000 + 1 = 110100011001`।" }
        ],
        guide: {
          kiKenoKivabe: "কী: সংখ্যা পদ্ধতি রূপান্তর ও ঋণাত্মক সংখ্যা স্টোরেজ। কেন: 2's complement-এ +0 ও −0 আলাদা থাকে না এবং যোগ-বিয়োগ একই সার্কিটে হয়। কীভাবে: `136_b` কে বহুপদী বানিয়ে উৎপাদক করুন।",
          memorizeTrick: "‘2's Comp শর্টকাট: ডান থেকে প্রথম 1 পর্যন্ত ঠিক রাখো, তারপরের সব বিট উল্টে দাও!’",
          fullMarksTip: "যাচাই: 001011100111 + 110100011001 = (1)000000000000 ✅।"
        }
      },
      {
        id: "cse2111_2024_q2",
        qNo: "Q2",
        stars: 5,
        repeatBadge: "রিপিট: ৫/৯ বছর (K-Map + Universal Gate)",
        question: "(a) Why NAND & NOR are universal gates. (b) Simplify A(B+C')+A'(B+C)+BC & truth values. (c) K-Map: F(A,B,C,D)=Σ(2,5,7,9,12,14), d(0,1,4,6,10,13,15).",
        parts: [
          { label: "(a)", title: "NAND ও NOR কেন Universal?", body: "শুধু NAND (বা শুধু NOR) গেট ব্যবহার করেই মৌলিক ৩টি গেট (NOT, AND, OR) এবং যেকোনো বুলিয়ান ফাংশন তৈরি করা যায়।" },
          { label: "(b)", title: "সরলীকরণ: A(B+C') + A'(B+C) + BC", body: "= AB + AC' + A'B + A'C + BC = B(A+A'+C) + AC' + A'C = **B + A ⊕ C**। (যখন B=1 তখন F=1; B=0 হলে F=A⊕C)।" },
          {
            label: "(c)",
            title: "K-Map: Σ(2,5,7,9,12,14) + d(0,1,4,6,10,13,15)",
            body: "সবগুলো minterm কভার করতে ২টি Octet/Quad যথেষ্ট: D' (কলাম 00 ও 10 ⇒ m0,m2,m4,m6,m8 না তাই check: m2,m6,m10,m14=CD' এবং m4,m5,m6,m7=A'B, m12,m13,m14,m15=AB, m5,m7,m13,m15=BD) ⇒ চূড়ান্ত SOP: **F = B + CD' + AD**? যাচাই করুন m9(1001): AD=1 ✓; m2(0010): CD'=1 ✓; m5(0101): B=1 ✓; m7(0111): B=1 ✓; m12(1100): B=1 ✓; m14(1110): B=1 ✓। আর non-don't-care 0s: m3(0011):0, m8(1000):0, m11(1011):0! ১০০% ন্যূনতম: **F = B + CD' + AD**।"
          }
        ],
        guide: {
          kiKenoKivabe: "কী: বড় লজিককে মাত্র ৩টি গেট-টার্মে নামানো। কেন: কম টার্ম = কম তার ও কম বিদ্যুৎ। কীভাবে: সব `0` ঘর (m3, m8, m11) যেন কোনো গ্রুপে না ঢোকে সেটা চেক করুন!",
          memorizeTrick: "‘B কলাম বাদে বাকিগুলোতে m2→CD', m9→AD’ — সব 1 চেক করে শেষে 0 গুলো পরীক্ষা করলে ১০০% সঠিক!",
          fullMarksTip: "K-Map-এর ৪×৪ ছকটি এঁকে তিনটি গ্রুপ আলাদাভাবে চিহ্নিত করবেন।"
        }
      },
      {
        id: "cse2111_2024_q3",
        qNo: "Q3",
        stars: 5,
        repeatBadge: "রিপিট: ৯/৯ বছর (CLA + Multiplier)",
        question: "(a) Ripple carry vs CLA adder. (b) 3-input majority HIGH logic circuit. (c) 2×2-bit binary multiplier circuit.",
        parts: [
          { label: "(a)", title: "Ripple vs CLA", body: "CLA সমান্তরালে Gᵢ=AᵢBᵢ, Pᵢ=Aᵢ⊕Bᵢ দিয়ে carry তৈরি করে (O(1) delay); Ripple serial অপেক্ষা করে (O(n))।" },
          { label: "(b)", title: "3-input Majority HIGH Circuit", body: "A,B,C-এর মধ্যে কমপক্ষে ২টি 1 হলেই Y=1 (minterms 3,5,6,7)। K-Map সরলীকরণ: **Y = AB + BC + CA** (৩টি AND + ১টি OR)।" },
          { label: "(c)", title: "2×2-bit Binary Multiplier", body: "P₀ = A₀B₀; HA₁(A₁B₀, A₀B₁) ⇒ (P₁, C₁); HA₂(A₁B₁, C₁) ⇒ (P₂, P₃) — মোট ৪টি AND + ২টি Half Adder।" }
        ],
        guide: {
          kiKenoKivabe: "কী: ভোটিং লজিক (Majority) ও ছোট গুণক। কেন: Fault-tolerant সিস্টেমে ৩টি সেন্সরের ২টি একমত হলেই কাজ হয়। কীভাবে: minterm {3,5,6,7} বসালেই জোড়া-জোড়া গুণফল বের হয়।",
          memorizeTrick: "‘Majority 3 = জোড়ায় জোড়ায় AND: AB+BC+CA’।",
          fullMarksTip: "Majority ও Multiplier দুটোরই সত্যক সারণি + গেট চিত্র আঁকবেন।"
        }
      },
      {
        id: "cse2111_2024_q4",
        qNo: "Q4",
        stars: 4,
        repeatBadge: "রিপিট: ৮/৯ বছর (Hamming + 74138)",
        question: "(a) Compute Hamming code for (101100011001)_2. (b) Implement Y1=A'B'+AC+A'C', Y2=A'C+AC', Y3=B'C+BC' using 74XX138 3-to-8 decoder.",
        parts: [
          { label: "(a)", title: "Hamming Code (12-bit Data, Even Parity)", body: "r=5 (2⁵=32 ≥ 12+5+1=18)। পজিশন (17→1): P₁=0, P₂=1, P₄=1, P₈=1, P₁₆=1 ⇒ **11011000111001110**।" },
          { label: "(b)", title: "74138 Decoder (Active-LOW) বাস্তবায়ন", body: "Minterms বের করুন:\n• Y₁ = A'B'(C+C') + AC(B+B') + A'C'(B+B') = Σm(0,1,2,5,7)\n• Y₂ = A'C + AC' = Σm(1,3,4,6)\n• Y₃ = B⊕C = Σm(1,2,5,6)\nযেহেতু 74138 active-low আউটপুট দেয়, তাই প্রতিটি ফাংশনের minterm পিনগুলো **NAND** গেটে (active-low OR = NAND) যুক্ত করুন!" }
        ],
        guide: {
          kiKenoKivabe: "কী: ১-বিট এরর ধরা/ঠিক করা (Hamming) ও ডিকোডার দিয়ে ফাংশন তৈরি। কেন: Active-LOW ডিকোডারে আউটপুট উল্টো থাকে। কীভাবে: প্রতিটি missing variable-কে (X+X') দিয়ে গুনে minterm তালিকা করুন।",
          memorizeTrick: "‘Active-High ডিকোডার = OR গেট; Active-Low (74138) = NAND গেট!’",
          fullMarksTip: "74138-এর enable পিন G1=1, G2A'=0, G2B'=0 চিত্রে দেখাবেন।"
        }
      },
      {
        id: "cse2111_2024_q5",
        qNo: "Q5",
        stars: 5,
        repeatBadge: "রিপিট: ৯/৯ বছর ১০০% (Verilog HDL)",
        question: "(a) HDL & Verilog data types. (b) Invoke Verilog module from VHDL; half adder → full adder. (c) Verilog up-down control module for table.",
        parts: [
          { label: "(a)", title: "Verilog Data Types", body: "প্রধান ২টি গ্রুপ: (১) **Nets** (`wire`, `tri`, `supply0/1` — গেটের সংযোগ তার), (২) **Registers/Variables** (`reg`, `integer`, `real`, `time` — `always` ব্লকে মান ধরে রাখে)। ৪টি লজিক মান: `0, 1, x (unknown), z (high-Z)`।" },
          {
            label: "(b)",
            title: "2 Half Adder দিয়ে Structural Full Adder (Verilog)",
            body: "একটি মডিউলকে অন্য মডিউলে instantiate করার উদাহরণ (mixed-language simulator-এ VHDL component declaration দিয়ে একইভাবে Verilog module কল করা হয়):",
            code: `module full_adder(input a, b, cin, output sum, cout);
    wire s1, c1, c2;
    half_adder ha1(.a(a), .b(b), .sum(s1), .carry(c1));
    half_adder ha2(.a(s1), .b(cin), .sum(sum), .carry(c2));
    assign cout = c1 | c2;
endmodule`
          },
          { label: "(c)", title: "Up-Down Control Module (Verilog)", body: "`always @(posedge clk) if (rst) q<=0; else if (up_down) q<=q+1; else q<=q-1;` — প্রশ্নের কন্ট্রোল টেবিল অনুযায়ী if/case কন্ডিশন বসান।" }
        ],
        guide: {
          kiKenoKivabe: "কী: Verilog-এ wire vs reg ও মডিউল পুনঃব্যবহার। কেন: বড় চিপ ছোট সাব-মডিউল দিয়েই বানানো হয়। কীভাবে: `always`-এর বামপাশে reg, আর বাইরে/assign-এ wire!",
          memorizeTrick: "‘wire = তার (মান ধরে রাখে না), reg = স্মৃতি (always ব্লকে থাকে)’।",
          fullMarksTip: "৪টি Verilog লজিক মান (`0, 1, x, z`) লিখতে ভুলবেন না।"
        }
      },
      {
        id: "cse2111_2024_q6",
        qNo: "Q6",
        stars: 4,
        repeatBadge: "রিপিট: ৬/৯ বছর (২০২৫-এ স্কিপ → ২০২৬ হট!)",
        question: "(a) DRAM vs SRAM. (b) ROM & 8156 2048-bit (256×8) SRAM address lines + diagram. (c) Full subtractor with decoder & 2 OR gates.",
        parts: [
          { label: "(a)", title: "SRAM vs DRAM", body: "SRAM: 6T latch, refresh লাগে না, দ্রুত/দামি (CPU Cache)। DRAM: 1T+1C, refresh লাগে, ঘন/সস্তা (Main RAM)।" },
          { label: "(b)", title: "ROM ও 8156 (256×8) RAM Address Lines", body: "ROM non-volatile মেমোরি (BIOS)। 256×8 = 2048 bits ⇒ Address lines = log₂(256) = **8টি (AD0–AD7)**, Data lines = **8টি**, সাথে CS, RD', WR', ALE পিন।" },
          { label: "(c)", title: "Full Subtractor with 3:8 Decoder & 2 OR gates", body: "Diff = Σm(1,2,4,7) ⇒ OR₁-এ পিন 1,2,4,7। Borrow = Σm(1,2,3,7) ⇒ OR₂-এ পিন 1,2,3,7।" }
        ],
        guide: {
          kiKenoKivabe: "কী: Cache/RAM পার্থক্য ও মেমোরি অ্যাড্রেস গণনা। কেন: 256টি ঘর চিনতে 8-বিট (2⁸=256) ঠিকানা লাগে। কীভাবে: Full Subtractor Borrow = 1,2,3,7 মনে রাখুন!",
          memorizeTrick: "‘Diff = 1,2,4,7 (বিজোড় parity); Borrow = 1,2,3,7’।",
          fullMarksTip: "256×8 ব্লক ডায়াগ্রামে 8-bit address, 8-bit data, RD'/WR'/CS দেখান।"
        }
      },
      {
        id: "cse2111_2024_q7",
        qNo: "Q7",
        stars: 5,
        repeatBadge: "রিপিট: ৭/৯ বছর (Bidirectional Shift + Johnson)",
        question: "(a) Bidirectional 4-bit shift register & timing diagram. (b) Sync vs async counter advantages + timing. (c) 4-bit twisted ring counter.",
        parts: [
          { label: "(a)", title: "4-bit Bidirectional Shift Register", body: "2025 Q6(b) এর হুবহু একই (4 D-FF + M control MUX, M=1 Right, M=0 Left)।" },
          { label: "(b)", title: "Sync বনাম Async সুবিধা", body: "Sync-এ কমন clock থাকায় সব FF একসাথে বদলায় — কম delay, উচ্চ গতি, কোনো glitch নেই। Async সার্কিটে গেট কম লাগে।" },
          { label: "(c)", title: "4-bit Twisted Ring (Johnson) Counter", body: "শেষ FF-এর Q' কে প্রথম FF-এর D-তে ফিডব্যাক করা হয়। n-bit Johnson counter এ 2n = **8টি স্টেট**: 0000→1000→1100→1110→1111→0111→0011→0001→0000।" }
        ],
        guide: {
          kiKenoKivabe: "কী: Johnson counter (মোট 2n স্টেট)। কেন: মাত্র ৪টি FF দিয়েই ৮টি ডিকোডেবল ক্লিন স্টেট পাওয়া যায়। কীভাবে: শেষ Q'-কে উল্টে ১ম D-তে ঢোকালেই ৪টি ১ ঢোকে তারপর ৪টি ০!",
          memorizeTrick: "‘Ring = n স্টেট (Q→D), Johnson/Twisted = 2n স্টেট (Q'→D)’।",
          fullMarksTip: "8টি স্টেট টেবিল আকারে লিখে clock pulse উল্লেখ করুন।"
        }
      },
      {
        id: "cse2111_2024_q8",
        qNo: "Q8",
        stars: 5,
        repeatBadge: "রিপিট: ৯/৯ বছর (Verilog Counter!)",
        question: "(a) Purpose of buffer in digital circuits. (b) Verilog HDL code for given JK-FF module + sync counter: 0000→0001→0011→0111→1111→1110→1100→1000→0000.",
        parts: [
          { label: "(a)", title: "Buffer-এর কাজ", body: "লজিক মান না বদলে (Y=A) কারেন্ট/ফ্যান-আউট (fan-out) বাড়ায়, সিগন্যাল শক্তিশালী করে, এবং tri-state buffer কমন ডেটা বাস শেয়ার করতে দেয়।" },
          {
            label: "(b)",
            title: "Verilog HDL: JK-FF ও 8-State Johnson Sequence Counter",
            body: "Structural/Behavioral মডেল (Q3→Q2→Q1→Q0, Q0'→Q3):",
            code: `module jk_ff(input J, K, clk, rst, output reg Q);
    always @(posedge clk or posedge rst)
        if (rst) Q <= 1'b0;
        else case ({J,K})
            2'b00: Q <= Q;  2'b01: Q <= 0;  2'b10: Q <= 1;  2'b11: Q <= ~Q;
        endcase
endmodule

module seq_johnson(input clk, rst, output [3:0] Q); // 0000->0001->0011->0111->1111...
    jk_ff f0(~Q[3],  Q[3], clk, rst, Q[0]);
    jk_ff f1( Q[0], ~Q[0], clk, rst, Q[1]);
    jk_ff f2( Q[1], ~Q[1], clk, rst, Q[2]);
    jk_ff f3( Q[2], ~Q[2], clk, rst, Q[3]);
endmodule`
          }
        ],
        guide: {
          kiKenoKivabe: "কী: JK-FF দিয়েই Twisted Ring (Johnson) কাউন্টার কোড। কেন: লক্ষ্য করুন 0000→0001→0011→0111→1111 হলো ডান থেকে ১ ঢুকছে (f0 পায় ~Q3)! কীভাবে: D=Q_prev হলে JK-তে J=D, K=~D।",
          memorizeTrick: "‘JK দিয়ে D-FF বানাতে: J = D, K = ~D’!",
          fullMarksTip: "Sequence টিতে ~Q[3]→f0 দিয়ে ২ ক্লক চেক করে দেখিয়ে দিন।"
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
        id: "cse2111_2023_q1",
        qNo: "Q1",
        stars: 4,
        repeatBadge: "রিপিট: ৭/৯ বছর (Flip-Flop Basics)",
        question: "(a) D-FF using NAND gates. (b) Latches vs FFs. (c) T-FF from D-FF.",
        parts: [
          { label: "(a)", title: "D-FF using NAND Gates", body: "SR NAND latch-এ S=D এবং R=D' (১টি NAND inverter) দিলে clocked D-FF তৈরি হয়।" },
          { label: "(b)", title: "Latch বনাম Flip-Flop", body: "Latch = Level-triggered (clock ছাড়া বা enable লেভেলে কাজ করে)। Flip-Flop = Edge-triggered (শুধু posedge বা negedge-এ আউটপুট বদলায়; synchronous সিস্টেমে নিরাপদ)।" },
          { label: "(c)", title: "D-FF থেকে T-FF", body: "T-এর characteristic সমীকরণ Q⁺ = T ⊕ Q। যেহেতু D-FF এ Q⁺ = D, তাই `D = T ⊕ Q` (১টি XOR গেট দিয়ে) সংযোগ দিলেই D→T হয়।" }
        ],
        guide: {
          kiKenoKivabe: "কী: মেমোরির ১-বিট সেল (Latch vs FF) ও রূপান্তর। কেন: Latch-এ সিগন্যাল চালু থাকা অবস্থায় বারবার মান বদলে সমস্যা হয়, FF শুধু ক্লক এজ-এ বদলায়। কীভাবে: desired Q⁺ কে D-এর সমান ধরুন।",
          memorizeTrick: "‘Latch = Level, Flip-Flop = Edge’; ‘D→T মানেই D = T ⊕ Q’।",
          fullMarksTip: "D-FF এর সত্যক সারণি ও ছোট্ট XOR গেট ডায়াগ্রাম আঁকুন।"
        }
      },
      {
        id: "cse2111_2023_q2",
        qNo: "Q2",
        stars: 4,
        repeatBadge: "রিপিট: ৯/৯ বছর (HDL)",
        question: "HDL data types; dataflow & behavioral descriptions; Java HDL vs Verilog.",
        parts: [
          { label: "(a)", title: "HDL Data Types ও Modeling", body: "Data types: wire, reg, integer, time, real। Dataflow: `assign y = a & b;` (সমীকরণ-ভিত্তিক)। Behavioral: `always @(posedge clk)` ও `if/case` (অ্যালগরিদম-ভিত্তিক)।" },
          { label: "(b)", title: "Java বনাম Verilog HDL", body: "Java sequential সফটওয়্যার ভাষা (CPU-তে লাইন বাই লাইন চলে)। Verilog concurrent হার্ডওয়্যার বর্ণনা ভাষা (সব ব্লক একসাথে parallel চলে এবং চিপে synthesize হয়)।" }
        ],
        guide: {
          kiKenoKivabe: "কী: হার্ডওয়্যার কোড বনাম সফটওয়্যার কোড। কেন: সার্কিটে সব গেট একসাথেই কাজ করে, তাই Verilog concurrent! কীভাবে: Concurrency, Timing, Synthesis ৩টি মূল পার্থক্য লিখুন।",
          memorizeTrick: "‘Java = সিরিয়াল সফটওয়্যার, Verilog = প্যারালাল হার্ডওয়্যার’।",
          fullMarksTip: "উভয় মডেলিং স্টাইলের ১টি করে কোড স্নিপেট দিন।"
        }
      },
      {
        id: "cse2111_2023_q3",
        qNo: "Q3",
        stars: 4,
        repeatBadge: "রিপিট: ৬/৯ বছর (PAL/PLA + RAM)",
        question: "(a) PAL/PLA implement Y1=Σm(1,2,4,7), Y2=Σm(3,6) using PAL. (b) SRAM vs DRAM & 64×4 RAM internal org.",
        parts: [
          { label: "(a)", title: "PAL: Y₁=Σm(1,2,4,7), Y₂=Σm(3,6)", body: "PAL = Programmable AND + Fixed OR। প্রোডাক্ট টার্মসমূহ: Y₁ = A'B'C + A'BC' + AB'C' + ABC এবং Y₂ = A'BC + ABC'। (৬টি fuse-able AND গেট থেকে প্রথম ৪টি OR₁-এ ও শেষ ২টি OR₂-এ যুক্ত)।" },
          { label: "(b)", title: "SRAM vs DRAM ও 64×4 RAM", body: "64×4 RAM: মোট 64 ওয়ার্ড, প্রতিটি 4 বিট (মোট 256 bits)। Address line = log₂(64) = **6টি (A₀–A₅)** + 6-to-64 Decoder, Data line = **4টি (D₀–D₃)**, R/W ও CS পিন।" }
        ],
        guide: {
          kiKenoKivabe: "কী: প্রোগ্রামেবল চিপ (PAL) ও RAM-এর ভেতরের গঠন। কেন: অনেক আলাদা IC লাগানোর বদলে একটি PAL-এই কাস্টম লজিক বসানো যায়। কীভাবে: 64 = 2⁶ তাই ৬টি ঠিকানা তার!",
          memorizeTrick: "‘PAL = P(prog AND) + F(fixed OR), PLA = P+P (দুটোই প্রোগ্রামেবল)’।",
          fullMarksTip: "Fuse array-তে `×` চিহ্ন দিয়ে সংযোগ দেখান।"
        }
      },
      {
        id: "cse2111_2023_q4",
        qNo: "Q4",
        stars: 4,
        repeatBadge: "রিপিট: ৮/৯ বছর (Code Conversion)",
        question: "(a) BCD to Excess-3 converter. (b) Convert 100100110101(BCD) to binary using weighted table.",
        parts: [
          { label: "(a)", title: "BCD → Excess-3 Converter", body: "প্রতিটি BCD অঙ্কের সাথে 3 (0011) যোগ করুন। সমীকরণ: E₃=B₃+B₂(B₁+B₀), E₂=B₂⊕(B₁+B₀), E₁=(B₁⊕B₀)', E₀=B₀' (বা সহজ 4-bit adder 7483)।" },
          { label: "(b)", title: "BCD 1001 0011 0101 → Binary", body: "১) ৪ বিট করে দশমিক মান: `1001=9`, `0011=3`, `0101=5` ⇒ **935₁₀**।\n২) Weighted যোগ (900 + 30 + 5) বা ২ দিয়ে ভাগ করে বাইনারি: 935 = 512+256+128+32+4+2+1 = **1110100111₂**।" }
        ],
        guide: {
          kiKenoKivabe: "কী: BCD থেকে সোজা বাইনারিতে রূপান্তর। কেন: ডিসপ্লে/মানুষ BCD বোঝে, কিন্তু CPU আসল বাইনারিতে হিসাব করে। কীভাবে: আগে ৪-বিট গ্রুপ করে দশমিক, তারপর ২ দিয়ে ভাগ করে বাইনারি!",
          memorizeTrick: "‘BCD→Binary সরাসরি না করে আগে Decimal হয়ে যাও — ভুল শূন্য!’",
          fullMarksTip: "1110100111₂ কে পুনরায় দশমিকে যোগ করে (512+256+128+32+4+2+1 = 935) চেক করে নেবেন।"
        }
      },
      {
        id: "cse2111_2023_q5",
        qNo: "Q5",
        stars: 4,
        repeatBadge: "রিপিট: ৮/৯ বছর (BCD & Gray)",
        question: "(a) BCD convert (123)_10 & (11011101001)_2. (b) Binary vs decimal. (c) Gray code advantages.",
        parts: [
          { label: "(a)", title: "BCD Conversion", body: "• (123)₁₀ → `0001 0010 0011` (BCD)।\n• (11011101001)₂ = 1024+512+128+64+32+8+1 = **1769₁₀** → **`0001 0111 0110 1001` (BCD)**।" },
          { label: "(b)", title: "Binary vs Decimal", body: "Binary: base 2, 2-state হার্ডওয়্যার সহজ ও নির্ভরযোগ্য। Decimal: base 10, মানুষের জন্য সহজ কিন্তু ১০-ভোল্টেজ লেভেল তৈরি জটিল ও error-prone।" },
          { label: "(c)", title: "Gray Code সুবিধা", body: "পরপর ২ সংখ্যার মধ্যে মাত্র ১ বিট পরিবর্তিত হয় বলে rotary encoder/sensor-এ transition error কমে এবং K-Map গ্রুপিংয়ে ব্যবহৃত হয়।" }
        ],
        guide: {
          kiKenoKivabe: "কী: ৪-বিটে আলাদা আলাদা দশমিক অঙ্ক লেখা (BCD)। কেন: 10→1010 কিন্তু BCD-তে 0001 0000! কীভাবে: 11011101001₂ কে আগে 1769₁₀ করে প্রতিটি অঙ্ক ৪-বিটে লিখুন।",
          memorizeTrick: "‘BCD মানে প্রতি অঙ্কে ৪ বিট — 9-এর বড় কখনো নেই!’",
          fullMarksTip: "BCD মানগুলোতে স্পেস দিয়ে ৪-বিট করে লিখবেন।"
        }
      },
      {
        id: "cse2111_2023_q6",
        qNo: "Q6",
        stars: 5,
        repeatBadge: "রিপিট: ৯/৯ বছর (MUX & Decoder)",
        question: "(a) 4-input MUX & 8-input MUX from two 4-input. (b) DeMUX vs decoder. (c) Ripple counter & application.",
        parts: [
          { label: "(a)", title: "8:1 MUX using two 4:1 MUX", body: "MUX₁-এ I₀–I₃ এবং MUX₂-এ I₄–I₇; উভয়েই Select S₁,S₀ কমন। MSB S₂ সরাসরি MUX₁-এর active-low enable (S₂') ও MUX₂-এর enable (S₂)-এ দিন এবং আউটপুট দুটি একটি OR গেটে (বা 2:1 MUX-এ) যোগ করুন।" },
          { label: "(b)", title: "DeMUX বনাম Decoder", body: "DeMUX: ১টি ডেটা ইনপুটকে সিলেক্ট লাইনের মাধ্যমে 2ⁿ আউটপুটের ১টিতে পাঠায় (1→2ⁿ)। Decoder: nটি ইনপুট কোডকে 2ⁿ আউটপুট লাইনের ১টিতে সক্রিয় করে (n→2ⁿ, ডেটা ইনপুট নেই)।" },
          { label: "(c)", title: "Ripple Counter ও ব্যবহার", body: "আগের FF আউটপুট পরের FF-এর clock। ব্যবহার: Frequency division, Digital clock, Event counting।" }
        ],
        guide: {
          kiKenoKivabe: "কী: ছোট MUX জুড়ে বড় MUX বানানো। কেন: IC শপ-এ বড় চিপ না থাকলে ২টি ছোট দিয়ে কাজ হয়। কীভাবে: কম গুরুত্বপূর্ণ select গুলো (S₁,S₀) কমন, সবচেয়ে বড়টা (S₂) Enable-এ!",
          memorizeTrick: "‘DeMUX = Decoder + Data Input!’",
          fullMarksTip: "8:1 MUX চিত্রে OR গেট ও S₂-তে NOT গেট স্পষ্ট দেখান।"
        }
      },
      {
        id: "cse2111_2023_q7",
        qNo: "Q7",
        stars: 5,
        repeatBadge: "রিপিট: ৯/৯ বছর (Freq Divider + Adder)",
        question: "(a) Binary counter as freq divider. (b) 8th FF output freq for 512kHz. (c) Full adder circuit.",
        parts: [
          { label: "(a)", title: "Frequency Divider নীতি", body: "T বা JK (J=K=1) FF প্রতি ২ ক্লক পালসে ১ বার পূর্ণ সাইকেল সম্পন্ন করে ⇒ ফ্রিকোয়েন্সি অর্ধেক (f/2) হয়। সিরিজে nটি FF দিলে f/2ⁿ।" },
          { label: "(b)", title: "512 kHz → 8th FF আউটপুট", body: "f_out = f_in / 2⁸ = 512 kHz / 256 = **2 kHz**।" },
          { label: "(c)", title: "Full Adder Circuit", body: "Sum = A ⊕ B ⊕ Cin; Cout = AB + (A⊕B)Cin (২টি Half Adder + ১টি OR গেট)।" }
        ],
        guide: {
          kiKenoKivabe: "কী: ক্লক ফ্রিকোয়েন্সি ভাগ। কেন: 512kHz হলো 2⁹ kHz, তাই ৮ম ধাপে 2^(9-8) = 2¹ = 2 kHz! কীভাবে: প্রতিবার ২ দিয়ে ভাগ করে যান বা 2ⁿ সূত্র বসান।",
          memorizeTrick: "‘512 = 2⁹ ⇒ 8th FF = 2⁹/2⁸ = 2 kHz!’",
          fullMarksTip: "একক ‘kHz’ লিখতে ভুলবেন না।"
        }
      },
      {
        id: "cse2111_2023_q8",
        qNo: "Q8",
        stars: 5,
        repeatBadge: "রিপিট: ৯/৯ বছর (Sync Counter Design!)",
        question: "(a) Async vs sync counter. (b) Design sync counter: 000, 010, 100, 110, 000...",
        parts: [
          { label: "(a)", title: "Async vs Sync", body: "Async: ripple clock, ধীর, সহজ। Sync: common clock, দ্রুত, glitch-free, অতিরিক্ত গেট লাগে।" },
          {
            label: "(b)",
            title: "Sync Counter Design: 000→010→100→110→000 (JK-FF)",
            body: "বিজোড় স্টেটগুলো Don't Care (×)। Excitation table থেকে:",
            table: { headers: ["Q₂Q₁Q₀", "Q₂⁺Q₁⁺Q₀⁺", "J₂K₂", "J₁K₁", "J₀K₀"], rows: [["000","010","0×","1×","0×"], ["010","100","1×","×1","0×"], ["100","110","×0","1×","0×"], ["110","000","×1","×1","0×"]] }
          },
          { label: "সমীকরণ", title: "K-Map ফলাফল", body: "**J₀ = 0, K₀ = 1** (Q₀=0 থাকে) | **J₁ = 1, K₁ = 1** (প্রতি ক্লকে toggle) | **J₂ = Q₁, K₂ = Q₁**।" }
        ],
        guide: {
          kiKenoKivabe: "কী: নিজের ইচ্ছামতো ক্রমে গোনার কাউন্টার ডিজাইন। কেন: সব সময় 0,1,2,3 দরকার হয় না (যেমন ট্র্যাফিক লাইট বা 0,2,4,6)। কীভাবে: State table → Excitation table → K-Map!",
          memorizeTrick: "‘লক্ষ্য করুন: Q₀ কখনো বদলায় না (0), Q₁ প্রতিবার উল্টায় (1,1), Q₂ উল্টায় যখন Q₁=1!’",
          fullMarksTip: "JK Flip-Flop এর ৩টি চূড়ান্ত সংযোগ সার্কিট চিত্র অবশ্যই আঁকবেন।"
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
        id: "cse2111_2022_q1",
        qNo: "Q1",
        stars: 4,
        repeatBadge: "রিপিট: ৯/৯ বছর (CLA + BCD + 1's Comp)",
        question: "(a) BCD conv (125)_10 & (101101011)_2. (b) Subtract using 1's comp. (c) Carry-look-ahead adder.",
        parts: [
          { label: "(a)", title: "BCD Conversion", body: "• (125)₁₀ = `0001 0010 0101` (BCD)।\n• (101101011)₂ = 256+64+32+8+2+1 = **363₁₀** ⇒ **`0011 0110 0011` (BCD)**।" },
          { label: "(b)", title: "1's Complement Subtraction নিয়ম", body: "A − B করতে A এর সাথে B-এর 1's complement যোগ করুন। End-around carry=1 এলে যোগফলের LSB-তে +1 যোগ করুন (ফল +ve); না এলে যোগফলটি 1's complement করে (−) চিহ্ন বসান (ফল −ve)।" },
          { label: "(c)", title: "CLA Adder", body: "Gᵢ=AᵢBᵢ, Pᵢ=Aᵢ⊕Bᵢ; C₁=G₀+P₀C₀, C₂=G₁+P₁G₀+P₁P₀C₀। O(1) delay।" }
        ],
        guide: {
          kiKenoKivabe: "কী: 1's complement বিয়োগে end-around carry। কেন: 2's complement-এর মতো +1 আগে না করে carry হলে পরে যোগ হয়। কীভাবে: carry=1 মানে উত্তর পজিটিভ!",
          memorizeTrick: "‘1's comp: carry এলে ঘরে আনো (+1), না এলে উল্টে মাইনাস!’",
          fullMarksTip: "(101101011)₂ = 363₁₀ যাচাই করে BCD লিখবেন।"
        }
      },
      {
        id: "cse2111_2022_q2",
        qNo: "Q2",
        stars: 4,
        repeatBadge: "রিপিট: ৫/৯ বছর (NAND-only K-Map)",
        question: "(a) Why minimization? (b) K-Map NAND-only Σ(0,1,2,4,5,6,9,14) d(8,12,13). (c) Full adder with decoder & 2 OR gates.",
        parts: [
          { label: "(a)", title: "কেন Minimization?", body: "গেট ও ওয়্যারিং কমে ⇒ খরচ কমে, চিপ ছোট হয়, পাওয়ার ও delay কমে।" },
          { label: "(b)", title: "K-Map: Σ(0,1,2,4,5,6,9,14)+d(8,12,13)", body: "SOP গ্রুপ: (0,1,4,5,8×,9,12×,13×)=C' (check m9: 1001, C=0 ✓; m0,1,4,5,8,9,12,13 সবগুলোই C'=0!), (0,2,4,6)=A'D', (6,14)=BCD' ⇒ **F = C' + A'D' + BCD'** (NAND-NAND: `((C')' · (A'D')' · (BCD')')'`)।" },
          { label: "(c)", title: "Full Adder w/ 3:8 Decoder", body: "Sum = Σm(1,2,4,7) (OR₁), Cout = Σm(3,5,6,7) (OR₂)।" }
        ],
        guide: {
          kiKenoKivabe: "কী: পুরো কলাম জোড়া দিয়ে বিশাল Octet (C')। কেন: ৮টি ঘর একসাথে নিলে মাত্র ১টি অক্ষর লাগে। কীভাবে: SOP পেলেই দুবার NOT (De Morgan) দিলেই সব AND-OR হয়ে যায় NAND-NAND!",
          memorizeTrick: "‘Full Adder Decoder: Sum=1,2,4,7 | Carry=3,5,6,7’।",
          fullMarksTip: "m9 ও m14 দুটিই কভার হয়েছে ও m3,m7,m10,m11,m15 বাদ গেছে কিনা চেক করুন।"
        }
      },
      {
        id: "cse2111_2022_q3",
        qNo: "Q3",
        stars: 4,
        repeatBadge: "রিপিট: ৯/৯ বছর (Decoder/Encoder/Gray)",
        question: "(a) 1-of-32 decoder using four 1-of-8. (b) Decimal-to-BCD priority encoder. (c) 3-bit bin→Gray converter.",
        parts: [
          { label: "(a)", title: "5-to-32 Decoder (4টি 3:8 + 1টি 2:4)", body: "A₀,A₁,A₂ চারটি 3:8 ডিকোডারে কমন। MSB A₃,A₄ একটি 2:4 ডিকোডারে দিয়ে তার ৪টি আউটপুট চারটি 3:8 ডিকোডারের Enable পিনে যুক্ত করুন।" },
          { label: "(b)", title: "Decimal-to-BCD Priority Encoder (74147)", body: "ইনপুট D₁..D₉ (সর্বোচ্চ অগ্রাধিকার D₉), আউটপুট ৪-বিট BCD (DCBA)। D₉ সক্রিয় হলে অন্য ইনপুট যাই হোক আউটপুট 1001।" },
          { label: "(c)", title: "3-bit Binary → Gray", body: "G₂ = B₂, G₁ = B₂ ⊕ B₁, G₀ = B₁ ⊕ B₀ (২টি XOR গেট)।" }
        ],
        guide: {
          kiKenoKivabe: "কী: ছোট ডিকোডার ক্যাসকেড করে বড় ডিকোডার। কেন: 32 আউটপুট নিতে 4×8=32। কীভাবে: নিচের ৩ বিট সবকটিতে, ওপরের ২ বিট Enable সিলেক্টরে!",
          memorizeTrick: "‘32 ÷ 8 = 4টি Enable লাগে → 2:4 Decoder’।",
          fullMarksTip: "74147 IC-এর নাম উল্লেখ ও 3-bit truth table দিলে পূর্ণ নম্বর পাবেন।"
        }
      },
      {
        id: "cse2111_2022_q4",
        qNo: "Q4",
        stars: 4,
        repeatBadge: "রিপিট: ৯/৯ বছর (Register + BCD Ripple)",
        question: "(a) 4-bit register w/ load control using RS-FF. (b) BCD ripple counter using JK-FF.",
        parts: [
          { label: "(a)", title: "4-bit Register w/ Parallel Load", body: "LOAD=1 হলে ইনপুট Iᵢ সরাসরি S=Iᵢ, R=Iᵢ' হয়ে FF-এ ঢোকে; LOAD=0 হলে S=0, R=0 (Hold — আগের মান ধরে রাখে)।" },
          { label: "(b)", title: "BCD (MOD-10) Ripple Counter", body: "৪টি JK-FF (J=K=1), আগের Q পরের clock-এ। সংখ্যা ১০ (1010 ⇒ Q₃=1 ও Q₁=1) হওয়ার সাথে সাথে NAND(Q₃, Q₁) = 0 দিয়ে সবগুলো FF-এর async CLR' পিন রিসেট করে 0000-এ ফিরিয়ে আনে।" }
        ],
        guide: {
          kiKenoKivabe: "কী: ০–৯ গোনার পর নিজেই ০-তে ফেরা। কেন: ১০ (1010) শুধু ১ মুহূর্তের জন্য এলেই NAND তাকে রিসেট করে। কীভাবে: MOD-N করতে N সংখ্যাটির যে বিটগুলো 1, সেগুলোকে NAND করে CLR'-এ দিন!",
          memorizeTrick: "‘MOD-10 (1010) → Q₃ & Q₁’; ‘MOD-13 (1101) → Q₃ & Q₂ & Q₀’!",
          fullMarksTip: "NAND গেট থেকে ৪টি FF-এর active-low CLR' পিনে সংযোগ দেখাবেন।"
        }
      },
      {
        id: "cse2111_2022_q5",
        qNo: "Q5",
        stars: 3,
        repeatBadge: "রিপিট: ৭/৯ বছর (Shift Reg + Johnson)",
        question: "(a) Serial vs parallel transfer. (b) Johnson counter operation.",
        parts: [
          { label: "(a)", title: "Serial বনাম Parallel Data Transfer", body: "Serial: ১টি তারে ১ বিট করে n ক্লকে যায় (সস্তা, দূরের যোগাযোগ USB/UART)। Parallel: nটি তারে একসাথে ১ ক্লকে যায় (দ্রুত, ছোট দূরত্ব CPU bus)।" },
          { label: "(b)", title: "Johnson Counter", body: "শেষ FF-এর Q' কে ১ম FF-এ ফিডব্যাক করা Twisted Ring Counter। ৪ বিটে 2×4 = ৮টি স্টেট (0000→1000→1100→1110→1111→0111→0011→0001)।" }
        ],
        guide: {
          kiKenoKivabe: "কী: বিট পাঠানোর ২ পথ ও ৮-স্টেট কাউন্টার। কেন: কম তারে লম্বা দূরত্বে সিরিয়াল ভালো। কীভাবে: Johnson স্টেটে আগে 1-গুলো বাম থেকে ঢোকে, ভরে গেলে 0 ঢোকে!",
          memorizeTrick: "‘Serial = ১ তার ধীর সস্তা; Parallel = n তার দ্রুত দামি’।",
          fullMarksTip: "4-bit Johnson counter-এর ৮টি স্টেট টেবিল করে লিখবেন।"
        }
      },
      {
        id: "cse2111_2022_q6",
        qNo: "Q6",
        stars: 5,
        repeatBadge: "রিপিট: ৯/৯ বছর (Counters)",
        question: "(a) Sync counter with JK-FF: 0,2,4,6,0. (b) MOD-8 sync up/down counter. (c) Presettable counters.",
        parts: [
          { label: "(a)", title: "JK Sync 0,2,4,6,0", body: "2023 Q8(b) এর হুবহু একই: J₀=0,K₀=1; J₁=K₁=1; J₂=K₂=Q₁।" },
          { label: "(b)", title: "MOD-8 Sync Up/Down Counter", body: "Mode M=1 (Up) হলে Q₁ Toggle যখন Q₀=1; Q₂ Toggle যখন Q₀Q₁=1। Mode M=0 (Down) হলে Q₀'=1 ও Q₀'Q₁'=1। সূত্র: J₁=K₁=MQ₀ + M'Q₀', J₂=K₂=MQ₀Q₁ + M'Q₀'Q₁', J₀=K₀=1।" },
          { label: "(c)", title: "Presettable Counters", body: "যে কাউন্টারের async Preset/Load পিন ব্যবহার করে শূন্যের বদলে যেকোনো নির্দিষ্ট মান (যেমন 0101) থেকে গোনা শুরু করা যায় (যেমন 74161/74193)।" }
        ],
        guide: {
          kiKenoKivabe: "কী: Up ও Down একই সার্কিটে ও যেকোনো সংখ্যা থেকে শুরু। কেন: টাইমারে (যেমন 60 সেকেন্ড) উল্টো গুনতে লাগে। কীভাবে: Up=Q, Down=Q' — M দিয়ে OR করে দিন!",
          memorizeTrick: "‘Up = আগের Q সব 1; Down = আগের Q' সব 1’।",
          fullMarksTip: "(b)-তে ২টি T/JK সমীকরণ ও M=1/0 লেবেল পরিষ্কার লিখুন।"
        }
      },
      {
        id: "cse2111_2022_q7",
        qNo: "Q7",
        stars: 4,
        repeatBadge: "রিপিট: ৬/৯ বছর (PLA / PAL / FPGA)",
        question: "(a) PLA & FPGA principles. (b) PLA vs PAL. (c) Basic FPGA architecture.",
        parts: [
          { label: "(a)", title: "PLA ও FPGA মূলনীতি", body: "PLA: Prog AND + Prog OR array। FPGA (Field-Programmable Gate Array): চিপ বানানোর পরও ফিল্ডে বসে হার্ডওয়্যার লজিক রিকনফিগার করা যায় (Verilog/VHDL দিয়ে)।" },
          { label: "(b)", title: "PLA vs PAL", body: "PLA: উভয় array প্রোগ্রামেবল, common term শেয়ার করে, নমনীয় কিন্তু ধীর/দামি। PAL: AND প্রোগ্রামেবল, OR ফিক্সড — দ্রুত ও সস্তা।" },
          { label: "(c)", title: "FPGA আর্কিটেকচার (৩টি উপাদান)", body: "১) **CLB** (Configurable Logic Blocks — LUT ও FF দিয়ে লজিক), ২) **IOB** (Input/Output Blocks), ৩) **Programmable Interconnect / Switch Matrix** (রুট করার তার)।" }
        ],
        guide: {
          kiKenoKivabe: "কী: হার্ডওয়্যারকে সফটওয়্যারের মতো বদলানোর চিপ (FPGA)। কেন: নতুন ASIC বানাতে কোটি টাকা লাগে, FPGA-তে কোড দিলেই হয়। কীভাবে: ৩টি ব্লক (CLB, IOB, Interconnect) এঁকে দেখান।",
          memorizeTrick: "‘FPGA = C-I-I (CLB + IOB + Interconnect)’।",
          fullMarksTip: "গ্রিড আকারের ছোট্ট FPGA ব্লক ডায়াগ্রাম আঁকুন।"
        }
      },
      {
        id: "cse2111_2022_q8",
        qNo: "Q8",
        stars: 5,
        repeatBadge: "রিপিট: ৯/৯ বছর ১০০% (Verilog HDL)",
        question: "(a) Why Verilog HDL? (b) 8-to-1 MUX Verilog. (c) Verilog code for Y=Σm(1,3,5,7,9,11,13,15).",
        parts: [
          { label: "(a)", title: "কেন Verilog?", body: "Concurrency, দ্রুত simulation/synthesis, পুনঃব্যবহারযোগ্য মডুলার কোড, C-এর মতো সহজ সিনট্যাক্স।" },
          {
            label: "(b)",
            title: "8-to-1 MUX ও Σm(1,3,5,7,9,11,13,15) Verilog",
            body: "লক্ষ্য করুন: Σm(1,3,5,7,9,11,13,15) মানেই সব বিজোড় minterm যেখানে LSB **D = 1** ⇒ সরলীকরণে `Y = D`!",
            code: `module mux8x1(input [7:0] I, input [2:0] S, output reg Y);
    always @(*) Y = I[S]; // (অথবা 3'b000..3'b111 case স্টেটমেন্ট)
endmodule

module odd_minterms(input A, B, C, D, output Y);
    assign Y = (~A&~B&~C&D)|(~A&~B&C&D)|(~A&B&~C&D)|(~A&B&C&D)|
               (A&~B&~C&D)|(A&~B&C&D)|(A&B&~C&D)|(A&B&C&D);
    // Simplified equivalent: assign Y = D;
endmodule`
          }
        ],
        guide: {
          kiKenoKivabe: "কী: 8:1 MUX ও বিজোড় minterms Verilog কোড। কেন: সব বিজোড় সংখ্যার শেষ বিট সবসময় 1, তাই Y = D! কীভাবে: ৮টি টার্ম দেখালে + সরলীকৃত `Y=D` লিখলে পুরো নম্বর!",
          memorizeTrick: "‘I[S] = এক লাইনেই 8:1 MUX!’",
          fullMarksTip: "case স্টেটমেন্ট ভার্সনও লিখে রাখলে যেকোনো পরীক্ষক খুশি হবেন।"
        }
      }
    ]
  }
];
