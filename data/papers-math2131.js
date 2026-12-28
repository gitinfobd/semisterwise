"use strict";

// RU CSE 2-1 Exam Radar (v6.0) — MATH2131 Differential Equations & Optimization
// Complete Set-Wise Solved Past Papers: 2025, 2024, 2023 (24 Questions)
// Every ODE, partial derivative, series & optimization step mathematically verified!

const PAPERS_MATH2131 = [
  // ============================ 2025 (8 Qs) ============================
  {
    year: "2025",
    meta: "60 / 52.5 Marks • 3 Hours • Affiliated Colleges (সর্বশেষ প্যাটার্ন)",
    questions: [
      {
        id: "math2131_2025_q1",
        qNo: "Q1",
        stars: 5,
        repeatBadge: "রিপিট: ৫/৫ বছর ১০০% (সহজ প্রথম প্রশ্ন!)",
        question: "(a) Define ODE w/ example; form ODE from y=cx². (b) Order & degree of: (i) y''+5y²=0 (ii) (y')²+5y=x (iii) y'''+yy'=eˣ (iv) y''+2y=sin y. (c) Solve x²y dx = xy³ dy.",
        parts: [
          {
            label: "(a)",
            title: "ODE and Forming ODE from y = cx²",
            body: "ODE: An equation involving derivatives of a dependent variable with respect to one independent variable (e.g., dy/dx + y = 0).\nForming ODE: From y = cx², differentiate to get y' = 2cx ⇒ c = y'/(2x). Substitute into y = cx²: y = (y'/2x)x² ⇒ **xy' − 2y = 0**."
          },
          {
            label: "(b)",
            title: "Order and Degree",
            body: "Order = highest derivative present. Degree = power of the highest derivative (when polynomial in derivatives):",
            table: {
              headers: ["Equation", "Order", "Degree"],
              rows: [
                ["y'' + 5y² = 0", "2", "1"],
                ["(y')² + 5y = x", "1", "2"],
                ["y''' + yy' = eˣ", "3", "1"],
                ["y'' + 2y = sin y", "2", "1"]
              ]
            }
          },
          {
            label: "(c)",
            title: "Separable ODE: x²y dx = xy³ dy",
            body: "Divide both sides by xy: x dx = y² dy. Integrate: x²/2 = y³/3 + C ⇒ **3x² − 2y³ = K** (along with trivial solutions x = 0, y = 0)."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: ODE-র ক্রম/ঘাত ও অজানা ধ্রুবক (c) দূর করা। কেন: ১টি ধ্রুবক = ১ বার অন্তরন। কীভাবে: y'=2cx থেকে c বের করে মূল সমীকরণে বসিয়ে দিন।",
          memorizeTrick: "‘sin(y) থাকলে সমস্যা নেই (degree 1), কিন্তু sin(y') থাকলে degree সংজ্ঞায়িত নয়!’",
          fullMarksTip: "৪টি সমীকরণের প্রতিটিই টেবিলে লিখুন এবং (c)-তে constant K/C লিখতে ভুলবেন না।"
        }
      },
      {
        id: "math2131_2025_q2",
        qNo: "Q2",
        stars: 5,
        repeatBadge: "রিপিট: ৫/৫ বছর ১০০% (২০২৫ ও ২০২৪ হুবহু!)",
        question: "(a) Homogeneous ODE & solve (x³+y³)dx − 3xy²dy = 0. (b) Exact ODE & IVP; solve (2x cos y + 3x²y)dx + (x³ − x² sin y − y)dy = 0; y(0)=2.",
        parts: [
          {
            label: "(a)",
            title: "Homogeneous ODE Solution",
            body: "All terms have degree 3. Put y = vx, dy = v dx + x dv:\n(1 + v³)dx − 3v²(v dx + x dv) = 0 ⇒ (1 − 2v³)dx = 3v²x dv ⇒ dx/x = [3v²/(1 − 2v³)]dv.\nIntegrate: ln|x| = −½ ln|1 − 2v³| + C₁ ⇒ x²(1 − 2v³) = C ⇒ **x³ − 2y³ = Cx**."
          },
          {
            label: "(b)",
            title: "Exact IVP Solution (y(0) = 2)",
            body: "Check exactness: M_y = −2x sin y + 3x² = N_x (Exact).\n∫M dx (y constant) = x² cos y + x³y; ∫(y-only terms in N)dy = ∫(−y)dy = −y²/2.\nGeneral solution: x² cos y + x³y − y²/2 = C.\nApply y(0) = 2: 0 + 0 − 2 = C ⇒ C = −2 ⇒ **x² cos y + x³y − y²/2 = −2**."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: একই ঘাতের ODE (y=vx) ও পূর্ণ অন্তরক (M_y=N_x)। কেন: টানা ৩ বছর (২৩,২৪,২৫) একই অংক হুবহু এসেছে! কীভাবে: Exact-এ M-কে x সাপেক্ষে ইন্টিগ্রেট করে N-এর x-মুক্ত পদ যোগ করুন।",
          memorizeTrick: "‘Exact মানেই N-এর যে টার্মে x আছে সেটা বাদ! এখানে শুধু −y বাকি থাকে!’",
          fullMarksTip: "শেষে C=−2 বসিয়ে প্রাপ্ত উত্তরটি আবার বক্স করে লিখুন।"
        }
      },
      {
        id: "math2131_2025_q3",
        qNo: "Q3",
        stars: 5,
        repeatBadge: "রিপিট: ৫/৫ বছর (IF IVP + Undet Coeff)",
        question: "(a) Integrating factor & solve IVP (x²+1)y' + 4xy = x; y(2)=1. (b) Undetermined coefficients: y'' + 4y' + 9y = x² + 3x.",
        parts: [
          {
            label: "(a)",
            title: "Integrating Factor IVP",
            body: "Standard form: y' + [4x/(x² + 1)]y = x/(x² + 1).\nIF = e^(∫4x/(x² + 1)dx) = e^(2 ln(x² + 1)) = (x² + 1)².\nd/dx[(x² + 1)² y] = x(x² + 1) ⇒ (x² + 1)² y = (x² + 1)²/4 + C ⇒ y = 1/4 + C/(x² + 1)².\nApply y(2) = 1: 1 = 1/4 + C/25 ⇒ C = 75/4 ⇒ **y = 1/4 + 75/[4(x² + 1)²]**."
          },
          {
            label: "(b)",
            title: "Undetermined Coefficients: y'' + 4y' + 9y = x² + 3x",
            body: "Auxiliary equation: m² + 4m + 9 = 0 ⇒ m = −2 ± i√5 ⇒ y_c = e^(−2x)(c₁ cos √5x + c₂ sin √5x).\nTrial solution: y_p = Ax² + Bx + C ⇒ 9Ax² + (8A + 9B)x + (2A + 4B + 9C) = x² + 3x.\nEquating coefficients: A = 1/9, B = 19/81, C = −94/729.\n**y = e^(−2x)(c₁ cos √5x + c₂ sin √5x) + (1/9)x² + (19/81)x − 94/729**."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: রৈখিক ODE-কে IF দিয়ে গুণ করে exact বানানো এবং polynomial RHS এর জন্য y_p ধরা। কেন: x²+3x থাকলে y_p সর্বদা পূর্ণ দ্বিঘাত Ax²+Bx+C ধরতে হয়। কীভাবে: সমাকলনে ∫x(x²+1)dx = (x²+1)²/4 সাবস্টিটিউশন করুন (u=x²+1)।",
          memorizeTrick: "‘IF যাচাই: x=2 বসালে 1/4 + 75/100 = 1/4 + 3/4 = 1!’",
          fullMarksTip: "A=1/9, B=19/81, C=−94/729 ভগ্নাংশগুলো পরিষ্কারভাবে দেখাবেন।"
        }
      },
      {
        id: "math2131_2025_q4",
        qNo: "Q4",
        stars: 5,
        repeatBadge: "রিপিট: ৫/৫ বছর (Exact Proof + Bernoulli)",
        question: "(a) State & prove necessary condition for exactness. (b) Convert (1+xy)y dx + (1−xy)x dy = 0 into exact & solve. (c) Bernoulli DE: dy/dx + xy = xy².",
        parts: [
          {
            label: "(a)",
            title: "Proof of Necessary Condition for Exactness",
            body: "If M dx + N dy = 0 is exact, there exists F(x, y) such that dF = M dx + N dy, so F_x = M and F_y = N. Assuming F has continuous second partial derivatives, F_xy = F_yx gives **∂M/∂y = ∂N/∂x**."
          },
          {
            label: "(b)",
            title: "Non-Exact to Exact: (1+xy)y dx + (1−xy)x dy = 0",
            body: "Since the equation has the form y·f(xy)dx + x·g(xy)dy = 0:\nIF = 1 / (Mx − Ny) = 1 / [(xy + x²y²) − (xy − x²y²)] = **1 / (2x²y²)**.\nMultiply through: [1/(2x²y) + 1/(2x)]dx + [1/(2xy²) − 1/(2y)]dy = 0 (now Exact).\n∫M dx = −1/(2xy) + ½ ln|x|; ∫(y-only in N)dy = ∫[−1/(2y)]dy = −½ ln|y|.\nSolution: **ln|x/y| − 1/(xy) = K**."
          },
          {
            label: "(c)",
            title: "Bernoulli DE: y' + xy = xy²",
            body: "Divide by y² and set z = y⁻¹ ⇒ z' − xz = −x. IF = e^(−x²/2) ⇒ z·e^(−x²/2) = e^(−x²/2) + C ⇒ **y = 1 / (1 + Ce^(x²/2))**."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: Non-exact সমীকরণে সঠিক IF বের করে Exact বানানো ও Bernoulli DE। কেন: (1+xy)y দেখে সহজেই বোঝা যায় IF = 1/(Mx−Ny)। কীভাবে: Bernoulli-তে সবসময় `z = y^(1−n)` ধরুন!",
          memorizeTrick: "‘y·f(xy)dx + x·g(xy)dy ⇒ IF = 1/(Mx−Ny)’; ‘Bernoulli ⇒ z = y^(1−n)’।",
          fullMarksTip: "(b)-তে Mx − Ny = 2x²y² ধাপটি স্পষ্টভাবে লিখুন।"
        }
      },
      {
        id: "math2131_2025_q5",
        qNo: "Q5",
        stars: 5,
        repeatBadge: "রিপিট: ৫/৫ বছর ১০০% (Q5 ফিক্সড!)",
        question: "(a) Regular singular point & examine x²y'' − xy' + 8(x²−1)y = 0. (b) Power series solution of y'' + xy' + (x²+2)y = 0 in power of x.",
        parts: [
          {
            label: "(a)",
            title: "Regular Singular Point Check",
            body: "P(x) = −1/x and Q(x) = 8(x² − 1)/x², so x₀ = 0 is a singular point.\nlim_{x→0} xP(x) = −1 (finite) and lim_{x→0} x²Q(x) = −8 (finite).\nTherefore, **x₀ = 0 is a Regular Singular Point**."
          },
          {
            label: "(b)",
            title: "Power Series: y'' + xy' + (x²+2)y = 0",
            body: "Substitute y = ∑ aₙxⁿ to get the recurrence: (k + 2)(k + 1)a_{k+2} + (k + 2)aₖ + a_{k−2} = 0.\nThus a₂ = −a₀, a₃ = −a₁/2, a₄ = a₀/4, a₅ = (3/40)a₁.\nSolution: **y = a₀(1 − x² + x⁴/4 − ...) + a₁(x − x³/2 + 3x⁵/40 − ...)**."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: ফাংশন ধারা (Series) আকারে ODE সমাধান। কেন: variable-coefficient ODE সাধারণ সূত্রে সমাধান হয় না। কীভাবে: xᵏ এর সহগ একসাথে জড়ো করে recurrence বের করুন, তারপর k=0,1,2,3 বসান।",
          memorizeTrick: "‘xP(x) আর x²Q(x) যদি x₀-তে finite হয় তবেই Regular!’",
          fullMarksTip: "a₀ ও a₁ কমন নিয়ে দুটি আলাদা ধারা সাজিয়ে লিখলে পুরো নম্বর পাবেন।"
        }
      },
      {
        id: "math2131_2025_q6",
        qNo: "Q6",
        stars: 4,
        repeatBadge: "২০২৫ নতুন সংযোজন (পুরো ১০ মার্কস!)",
        question: "(a) f(x,y)=xy/(x²+y²): prove f_x(0,0), f_y(0,0) exist but discontinuous at (0,0). (b) f(x,y)=xy(x²−y²)/(x²+y²): prove f_xy(0,0)≠f_yx(0,0). (c) Directional derivative + counterexample.",
        parts: [
          {
            label: "(a)",
            title: "f_x(0,0) and f_y(0,0) Exist, Yet f Is Discontinuous",
            body: "f_x(0,0) = lim_{h→0} f(h,0)/h = 0, and similarly f_y(0,0) = 0.\nAlong the path y = mx, lim_{(x,y)→(0,0)} f(x,y) = m/(1 + m²), which depends on m. Therefore the limit does not exist, so **f is discontinuous at (0,0)**."
          },
          {
            label: "(b)",
            title: "Prove f_xy(0,0) ≠ f_yx(0,0)",
            body: "f_x(0, y) = lim_{h→0} [hy(h² − y²)/(h² + y²)]/h = −y ⇒ f_xy(0,0) = −1.\nf_y(x, 0) = lim_{k→0} [xk(x² − k²)/(x² + k²)]/k = +x ⇒ f_yx(0,0) = +1.\nThus **f_xy(0,0) = −1 ≠ +1 = f_yx(0,0)**. (Proved)."
          },
          {
            label: "(c)",
            title: "Directional Derivative",
            body: "For a unit vector u, D_u f = ∇f · u. Counterexample: In part (a), partial derivatives exist along both axes at (0,0), yet f is not continuous and hence not differentiable there."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: 2-চলকের ফাংশনে (0,0) বিন্দুতে সূক্ষ্ম সীমা-পরীক্ষা। কেন: সাধারণ সূত্র 0/0 দেয়, তাই limit সংজ্ঞা লাগাতে হয়। কীভাবে: `y = mx` বসালেই limit ঢাল m-এ নির্ভর করে প্রমাণ হয়।",
          memorizeTrick: "‘(0,0)-এ f_xy = −1, f_yx = +1’ (Clairaut ভেঙে যায় কারণ f_xy অবিচ্ছিন্ন নয়!)।",
          fullMarksTip: "(a) ও (b) দুটোতেই limit সংজ্ঞা `[f(h,0)−f(0,0)]/h` লিখে শুরু করুন।"
        }
      },
      {
        id: "math2131_2025_q7",
        qNo: "Q7",
        stars: 4,
        repeatBadge: "রিপিট: ৫/৫ বছর (Optimization Formulation)",
        question: "(a) Statement of unconstrained optimization problem. (b) 2-week production cost (4xᵢ² + $10 inventory, ≥200 & ≥400) — formulate & solve graphically.",
        parts: [
          {
            label: "(a)",
            title: "Statement of Unconstrained Optimization Problem",
            body: "Find X* = (x₁, x₂, ..., xₙ)ᵀ ∈ ℝⁿ that minimizes (or maximizes) an objective function f(X), subject to no constraints on X."
          },
          {
            label: "(b)",
            title: "2-Week Production and Inventory Cost",
            body: "Let x₁ = week 1 production and x₂ = week 2 production. Carried-over inventory = (x₁ − 200).\nMinimize C(x₁, x₂) = 4x₁² + 4x₂² + 10(x₁ − 200)\nSubject to: x₁ ≥ 200, x₁ + x₂ ≥ 400, x₁, x₂ ≥ 0.\nSolution: The unconstrained gradient (∂C/∂x₁ = 8x₁ + 10, ∂C/∂x₂ = 8x₂) is strictly positive in the feasible region, so the minimum lies on the boundary. Along x₁ + x₂ = 400 with x₁ = 200 + t and x₂ = 200 − t (t ≥ 0): C = 4(200 + t)² + 4(200 − t)² + 10t = 320,000 + 8t² + 10t, minimized at t = 0.\nOptimal answer: **x₁ = 200, x₂ = 200, minimum cost = $320,000**."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: উৎপাদন + মজুত খরচ একসাথে সর্বনিম্ন করা। কেন: ১ম সপ্তাহে বেশি বানালে প্রতি ইউনিটে $10 স্টোরেজ খরচ যোগ হয়। কীভাবে: x₁=200+t বসিয়ে দেখা যায় t=0 তেই খরচ সবচেয়ে কম!",
          memorizeTrick: "‘x₁=200, x₂=200 ⇒ উদ্বৃত্ত ০, খরচ 4×40k + 4×40k = $3,20,000!’",
          fullMarksTip: "Objective function ও ২টি inequality constraint স্পষ্ট বক্সে লিখবেন।"
        }
      },
      {
        id: "math2131_2025_q8",
        qNo: "Q8",
        stars: 5,
        repeatBadge: "রিপিট: ২০২৫, ২০২৪ ও ২০২২ — হুবহু এক সংখ্যা!",
        question: "(a) Farm profit 20x₁ + 26x₂ + 4x₁x₂ − 4x₁² − 3x₂² — maximize. (b) Steepest descent minimize f=x₁−x₂+2x₁²+2x₁x₂+x₂² from X₁=(0,0)ᵀ.",
        parts: [
          {
            label: "(a)",
            title: "Farm Profit Maximization",
            body: "Set 20 + 4x₂ − 8x₁ = 0 and 26 + 4x₁ − 6x₂ = 0 ⇒ **x₁ = 7, x₂ = 9**.\nHessian H = [[−8, 4], [4, −6]]: H₁₁ = −8 < 0 and det(H) = 32 > 0 ⇒ Maximum. **P_max = 187**."
          },
          {
            label: "(b)",
            title: "Steepest Descent (X₁ = (0,0)ᵀ)",
            body: "∇f = [1 + 4x₁ + 2x₂, −1 + 2x₁ + 2x₂]ᵀ.\n• Iter 1: g₁ = [1, −1]ᵀ, S₁ = [−1, 1]ᵀ, f(−λ, λ) = λ² − 2λ ⇒ λ₁ = 1 ⇒ **X₂ = (−1, 1)ᵀ**, f = −1.\n• Iter 2: g₂ = [−1, −1]ᵀ, S₂ = [1, 1]ᵀ, f = 5λ² − 2λ − 1 ⇒ λ₂ = 0.2 ⇒ **X₃ = (−0.8, 1.2)ᵀ**, f = −1.20. (Exact min: (−1, 1.5)ᵀ, f* = −1.25)."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: পুরো কোর্সের সবচেয়ে হট ১০ মার্কসের জোড়া অংক! কেন: ৩ বছরে একটি সংখ্যাও পাল্টায়নি। কীভাবে: সবসময় S = −∇f নিন ও df/dλ = 0 করে λ বের করুন।",
          memorizeTrick: "‘Farm Profit = (7, 9) → 187’ আর ‘Steepest: λ₁=1 → (−1,1), λ₂=0.2 → (−0.8, 1.2)’!",
          fullMarksTip: "Hessian det(H)=32>0 ও H₁₁=−8<0 পরীক্ষা না লিখলে ১ মার্কস কাটা যায়।"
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
        id: "math2131_2024_q1",
        qNo: "Q1",
        stars: 5,
        repeatBadge: "রিপিট: ৫/৫ বছর (ODE Basics + Homog)",
        question: "(a) DE & verify 2sin x+3cos x. (b) Order/degree + circles through origin centers on x-axis. (c) Homogeneous y²+x²y'=xyy'.",
        parts: [
          {
            label: "(a)",
            title: "Verify y = 2 sin x + 3 cos x (for y'' + y = 0)",
            body: "y' = 2 cos x − 3 sin x; y'' = −2 sin x − 3 cos x = −y ⇒ **y'' + y = 0**. (Verified)."
          },
          {
            label: "(b)",
            title: "Circles through Origin with Centers on x-Axis",
            body: "(x − a)² + y² = a² ⇒ x² + y² = 2ax ⇒ 2a = (x² + y²)/x.\nDifferentiate: 2x + 2yy' = 2a = (x² + y²)/x ⇒ **2xyy' = y² − x²** (or x² − y² + 2xyy' = 0)."
          },
          {
            label: "(c)",
            title: "Homogeneous ODE: y² + x²y' = xyy'",
            body: "(x² − xy)dy + y²dx = 0. Put y = vx ⇒ v dx + (1 − v)x dv = 0 ⇒ dx/x + (1/v − 1)dv = 0.\nIntegrate: ln|xv| − v = C ⇒ **ln|y| − y/x = C**."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: বৃত্তের সমীকরণ থেকে ODE বানানো ও Homogeneous সমাধান। কেন: x-অক্ষে কেন্দ্র হলে (a,0) ও মূলবিন্দু দিয়ে গেলে ব্যাসার্ধ = a। কীভাবে: x²+y²=2ax করে a একপাশে রেখে ভাগ করে অন্তরন করুন।",
          memorizeTrick: "‘Verify করতে শুধু দুবার derivative করো’; ‘(c) উত্তর যাচাই: ln|y|−y/x এর derivative ঠিক প্রশ্নেই মেলে!’",
          fullMarksTip: "(b)-তে a বাদ দেওয়ার পর আর কোনো arbitrary constant থাকবে না।"
        }
      },
      {
        id: "math2131_2024_q2",
        qNo: "Q2",
        stars: 5,
        repeatBadge: "রিপিট: ৫/৫ বছর ১০০% (২০২৫-এ হুবহু!)",
        question: "(a) Homogeneous (x³+y³)dx−3xy²dy=0. (b) Exact IVP (2x cos y+3x²y)dx+(x³−x² sin y−y)dy=0; y(0)=2. (c) Bernoulli y'+xy=xy².",
        parts: [
          {
            label: "(a)",
            title: "Homogeneous ODE",
            body: "Set y = vx ⇒ **x³ − 2y³ = Cx**. (Same as 2025 Q2a)."
          },
          {
            label: "(b)",
            title: "Exact IVP",
            body: "**x² cos y + x³y − y²/2 = −2**. (Same as 2025 Q2b)."
          },
          {
            label: "(c)",
            title: "Bernoulli DE",
            body: "Set z = y⁻¹ ⇒ **y = 1 / (1 + Ce^(x²/2))**. (Same as 2025 Q4c)."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: ২০২৪ Q2 এর তিনটি অংকই ২০২৫ সালে হুবহু এসেছে! কীভাবে: প্রতিটিতে substitution (y=vx, Exact M_y=N_x, z=y⁻¹) বক্স করে লিখুন।",
          memorizeTrick: "‘এক সেট মুখস্থ = পরের বছরের ২০+ মার্কস ফ্রি!’",
          fullMarksTip: "পরীক্ষার হলে প্রতিটি ধাপের চিহ্ন (+/−) দুবার মিলিয়ে নেবেন।"
        }
      },
      {
        id: "math2131_2024_q3",
        qNo: "Q3",
        stars: 4,
        repeatBadge: "রিপিট: ৫/৫ বছর (Higher-Order ODE)",
        question: "(a) Operator method (D²+4D+4)y = x³e^(−2x). (b) Variation of parameters y''+y=tan x.",
        parts: [
          {
            label: "(a)",
            title: "Operator Method: (D + 2)² y = x³ e^(−2x)",
            body: "Auxiliary roots: m = −2, −2 ⇒ y_c = (c₁ + c₂x)e^(−2x).\nBy the Exponential Shift Rule: y_p = [1/(D + 2)²](x³ e^(−2x)) = e^(−2x) · (1/D²)(x³) = e^(−2x) · (x⁵/20).\nGeneral solution: **y = (c₁ + c₂x + x⁵/20)e^(−2x)**."
          },
          {
            label: "(b)",
            title: "Variation of Parameters: y'' + y = tan x",
            body: "y_c = c₁ cos x + c₂ sin x, W = 1, u₁ = −ln|sec x + tan x| + sin x, u₂ = −cos x.\nGeneral solution: **y = c₁ cos x + c₂ sin x − cos x ln|sec x + tan x|**."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: Exponential Shift নিয়মে মাত্র ২ লাইনে PI বের করা! কেন: (D+2) তে e^(−2x) বাইরে আনলে D হয়ে যায় (D−2+2)=D! কীভাবে: 1/D² মানেই দুবার integration: x³ → x⁴/4 → x⁵/20।",
          memorizeTrick: "‘e^(ax) বাইরে আনো, D-কে (D+a) বানাও!’",
          fullMarksTip: "VoP-এ W=cos²x+sin²x=1 ধাপটি দেখাবেন।"
        }
      },
      {
        id: "math2131_2024_q4",
        qNo: "Q4",
        stars: 5,
        repeatBadge: "রিপিট: ৫/৫ বছর ১০০% (Series ODE)",
        question: "(a) Regular singular points 2x(1−x)y''+3(x−1)y'−y=0. (b) Series solution y''+2xy'−y=0.",
        parts: [
          {
            label: "(a)",
            title: "Regular Singular Points: x₀ = 0 and x₀ = 1",
            body: "P(x) = −3/(2x), Q(x) = −1/[2x(1 − x)].\n• At x₀ = 0: lim xP = −3/2 (finite), lim x²Q = 0 (finite) ⇒ **Regular Singular**.\n• At x₀ = 1: lim (x − 1)P = 0 (finite), lim (x − 1)²Q = 0 (finite) ⇒ **Regular Singular**."
          },
          {
            label: "(b)",
            title: "Power Series: y'' + 2xy' − y = 0",
            body: "Recurrence: (k + 2)(k + 1)a_{k+2} + (2k − 1)aₖ = 0 ⇒ a_{k+2} = (1 − 2k)/[(k + 2)(k + 1)] aₖ.\na₂ = a₀/2, a₃ = −a₁/6, a₄ = −a₀/8, a₅ = a₁/24.\n**y = a₀(1 + x²/2 − x⁴/8 + ...) + a₁(x − x³/6 + x⁵/24 − ...)**."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: Singular পয়েন্ট যাচাই ও সিরিজ সমাধান। কেন: x(1−x)=0 ⇒ দুটি singular পয়েন্ট 0 এবং 1। কীভাবে: (a)-তে দুটোই আলাদা করে পরীক্ষা করুন।",
          memorizeTrick: "‘উপরের (x−1) নিচের (1−x) কেটে গেলে P-তে আর 1 থাকেই না — তাই 0 ও 1 দুটোই Regular!’",
          fullMarksTip: "a₂..a₅ মান স্পষ্ট বের করে সাজান।"
        }
      },
      {
        id: "math2131_2024_q5",
        qNo: "Q5",
        stars: 3,
        repeatBadge: "রিপিট: ৪/৫ বছর (Optimization Defs)",
        question: "(a) Optimization, constrained/unconstrained. (b) Local & global minimizer. (c) arg min (x+1)²+3.",
        parts: [
          {
            label: "(a)",
            title: "Types of Optimization",
            body: "Optimization finds the minimum or maximum of an objective function f(X). Without constraints (gᵢ ≤ 0, hⱼ = 0), it is Unconstrained; with constraints, it is Constrained."
          },
          {
            label: "(b)",
            title: "Local vs. Global Minimizer",
            body: "Local minimizer: smallest value in a small neighborhood around x*. Global minimizer: smallest value over the entire domain."
          },
          {
            label: "(c)",
            title: "arg min [(x + 1)² + 3]",
            body: "Since (x + 1)² ≥ 0 and equals 0 at x = −1 (giving minimum value 3), **arg min = −1**."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: ‘min’ মানে সর্বনিম্ন মান (3), কিন্তু ‘arg min’ মানে যে x-এর জন্য মানটা সর্বনিম্ন (−1)! কীভাবে: f'(x)=2(x+1)=0 ⇒ x=−1।",
          memorizeTrick: "‘min = y-এর মান (3); arg min = x-এর মান (−1)’।",
          fullMarksTip: "ভুলে উত্তর 3 লিখবেন না, লিখবেন **x* = −1**।"
        }
      },
      {
        id: "math2131_2024_q6",
        qNo: "Q6",
        stars: 4,
        repeatBadge: "রিপিট: ৫/৫ বছর (Graphical LPP + FONC)",
        question: "(a) Graphical LPP max 2x+3y s.t. x+y≤30, x−y≥0, x≤20, y≤12. (b) FONC check [1,3]ᵀ, [0,3]ᵀ. (c) Steepest descent method.",
        parts: [
          {
            label: "(a)",
            title: "Graphical LPP Solution",
            body: "Corner points (x, y ≥ 0): (0, 0) → 0, (20, 0) → 40, (20, 10) → 70, (18, 12) → 72, (12, 12) → 60.\nOptimal answer: **x = 18, y = 12, z_max = 72**."
          },
          {
            label: "(b)",
            title: "FONC Check",
            body: "For a constrained minimizer x*, we must have ∇f(x*)ᵀ d ≥ 0 for every feasible direction d. Compute ∇f(x*) at [1, 3]ᵀ and [0, 3]ᵀ and test against feasible directions in the given region."
          },
          {
            label: "(c)",
            title: "Steepest Descent Algorithm",
            body: "1. Pick initial guess X₀.\n2. Compute gradient gₖ = ∇f(Xₖ) and direction Sₖ = −gₖ.\n3. Find step size λₖ that minimizes f(Xₖ + λSₖ).\n4. Update X_{k+1} = Xₖ + λₖSₖ.\n5. Stop when ||gₖ|| < ε."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: গ্রাফের কোণাগুলোর মধ্যে সেরা সমাধান খোঁজা। কেন: Linear Programming-এ সর্বোত্তম মান সর্বদা কোণায় (corner point) থাকে। কীভাবে: ৫টি কোণাই টেবিলে দেখান।",
          memorizeTrick: "‘x−y ≥ 0 মানেই y ≤ x (অর্থাৎ ৪৫° রেখার নিচের অংশ!)’।",
          fullMarksTip: "গ্রাফ এঁকে feasible region শেড করে দেখান।"
        }
      },
      {
        id: "math2131_2024_q7",
        qNo: "Q7",
        stars: 4,
        repeatBadge: "রিপিট: ৪/৫ বছর (Extrema + Box in Sphere)",
        question: "(a) Single-var opt f'(x*)=0. (b) Extreme points x₁³+x₂³+2x₁²+4x₂²+6. (c) Largest box in unit sphere.",
        parts: [
          {
            label: "(a)",
            title: "Single-Variable Optimality",
            body: "FONC: f'(x*) = 0 (stationary point). SOSC: f''(x*) > 0 ⇒ local minimum; f''(x*) < 0 ⇒ local maximum."
          },
          {
            label: "(b)",
            title: "Extreme Points: f = x₁³ + x₂³ + 2x₁² + 4x₂² + 6",
            body: "f₁ = 3x₁² + 4x₁ = 0 ⇒ x₁ ∈ {0, −4/3}; f₂ = 3x₂² + 8x₂ = 0 ⇒ x₂ ∈ {0, −8/3}.\nHessian = diag(6x₁ + 4, 6x₂ + 8):\n• **(0, 0):** diag(4, 8) ⇒ Local Minimum (**f = 6**).\n• **(−4/3, −8/3):** diag(−4, −8) ⇒ Local Maximum (**f = 50/3 ≈ 16.67**).\n• **(0, −8/3) and (−4/3, 0):** opposite signs ⇒ **Saddle Points**."
          },
          {
            label: "(c)",
            title: "Largest Rectangular Box in Unit Sphere (x² + y² + z² = 1)",
            body: "Volume V = 8xyz. Lagrangian L = 8xyz − λ(x² + y² + z² − 1) ⇒ x = y = z = 1/√3.\nDimensions: 2/√3 × 2/√3 × 2/√3. **V_max = 8/(3√3)**."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: ২ চলকের ৪টি ক্রিটিক্যাল পয়েন্ট ও গোলকের ভেতরে সবচেয়ে বড় বাক্স। কেন: প্রতিসাম্য থেকে সবচেয়ে বড় বাক্সটি একটি ঘনক (cube) হয়! কীভাবে: (b)-তে ৪টি জোড়া সবকটি টেস্ট করুন।",
          memorizeTrick: "‘Hessian diagonal একই চিহ্ন হলে (+,+ Min / −,− Max), বিপরীত হলে Saddle!’",
          fullMarksTip: "বাক্সের বাহু 2x, 2y, 2z তাই আয়তন 8xyz (শুধু xyz নয়!)।"
        }
      },
      {
        id: "math2131_2024_q8",
        qNo: "Q8",
        stars: 5,
        repeatBadge: "রিপিট: ২০২৫, ২০২৪ ও ২০২২ হুবহু!",
        question: "(a) Farm profit 20x₁+26x₂+4x₁x₂−4x₁²−3x₂². (b) Steepest descent x₁−x₂+2x₁²+2x₁x₂+x₂² from (0,0)ᵀ.",
        parts: [
          {
            label: "(a)",
            title: "Farm Profit",
            body: "x₁ = 7, x₂ = 9, H = [[−8, 4], [4, −6]] (det = 32 > 0, H₁₁ = −8 < 0 ⇒ Max). **P_max = 187**. (Same as 2025 Q8a)."
          },
          {
            label: "(b)",
            title: "Steepest Descent",
            body: "Iter 1: λ₁ = 1, **X₂ = (−1, 1)ᵀ**. Iter 2: λ₂ = 0.2, **X₃ = (−0.8, 1.2)ᵀ**. (Same as 2025 Q8b)."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: ২০২৪ ও ২০২৫ হুবহু একই Q8! কীভাবে: দুটো ধাপেই Hessian ও gradient পরিষ্কার লিখুন।",
          memorizeTrick: "‘7, 9 → 187 | λ=1, λ=0.2’।",
          fullMarksTip: "সব ধাপ পূর্ণাঙ্গ দেখান — সংক্ষিপ্ত করবেন না।"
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
        id: "math2131_2023_q1",
        qNo: "Q1",
        stars: 5,
        repeatBadge: "রিপিট: ৫/৫ বছর (ODE Basics + Homog)",
        question: "ODE verify x+3e^(−x); order/degree + parabolas focus at origin; homogeneous (y+√(x²+y²))dx−xdy=0.",
        parts: [
          {
            label: "(a)",
            title: "Verify y = x + 3e^(−x) (for y' + y = x + 1)",
            body: "y' = 1 − 3e^(−x) ⇒ y' + y = (1 − 3e^(−x)) + (x + 3e^(−x)) = **x + 1**. (Verified)."
          },
          {
            label: "(b)",
            title: "Parabolas with Focus at Origin and Axis along x-Axis",
            body: "y² = 4a(x + a) ⇒ 2yy' = 4a ⇒ a = yy'/2. Substitute back: **y² = 2xyy' + y²(y')²** (Order 1, Degree 2)."
          },
          {
            label: "(c)",
            title: "Homogeneous ODE: (y + √(x² + y²))dx − x dy = 0",
            body: "Put y = vx ⇒ √(1 + v²)dx = x dv ⇒ dx/x = dv/√(1 + v²).\nIntegrate: ln|x| = ln|v + √(1 + v²)| + C ⇒ **y + √(x² + y²) = Kx²**."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: ফোকাস মূলবিন্দুতে পরাবৃত্তের ODE ও রুটযুক্ত Homogeneous। কেন: `∫ dv/√(1+v²) = ln|v+√(1+v²)|` সরাসরি স্ট্যান্ডার্ড সূত্র! কীভাবে: ধ্রুবক ‘a’ বাদ দিলেই ODE।",
          memorizeTrick: "‘x(v+√(1+v²)) = y+√(x²+y²), আর ১টা x গুণ থাকায় ডানে Kx²’!",
          fullMarksTip: "(b)-তে a বাদ দেওয়ার পর Order 1, Degree 2 উল্লেখ করুন।"
        }
      },
      {
        id: "math2131_2023_q2",
        qNo: "Q2",
        stars: 5,
        repeatBadge: "রিপিট: ৫/৫ বছর (Exact + Bernoulli)",
        question: "Separable x(y²+1)dx+y(x²+1)dy=0; Exact (2x cos y+3x²y)dx+...; Bernoulli y'+y=xy³.",
        parts: [
          {
            label: "(a)",
            title: "Separable ODE",
            body: "[x/(x² + 1)]dx + [y/(y² + 1)]dy = 0 ⇒ ½ ln(x² + 1) + ½ ln(y² + 1) = C₁ ⇒ **(x² + 1)(y² + 1) = C**."
          },
          {
            label: "(b)",
            title: "Exact ODE",
            body: "**x² cos y + x³y − y²/2 = C**. (Same as 2025/2024)."
          },
          {
            label: "(c)",
            title: "Bernoulli DE: y' + y = xy³",
            body: "Divide by y³ and set z = y⁻² ⇒ z' − 2z = −2x. IF = e^(−2x) ⇒ z = x + ½ + Ce^(2x) ⇒ **y⁻² = x + ½ + Ce^(2x)**."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: Separable, Exact ও Bernoulli-র ক্লাসিক ত্রয়ী। কীভাবে: (c)-তে `z = y^(1−3) = y⁻²`, আর `∫ −2xe^(−2x)dx` তে by-parts করুন।",
          memorizeTrick: "‘y³ মানেই z=y⁻² এবং z' = −2y⁻³y'’!",
          fullMarksTip: "(a)-তে ln যোগ করে `(x²+1)(y²+1)=C` আকারে লিখবেন।"
        }
      },
      {
        id: "math2131_2023_q3",
        qNo: "Q3",
        stars: 4,
        repeatBadge: "রিপিট: ৫/৫ বছর (Higher-Order ODE)",
        question: "y''+3y'+2y=0; y''+y=cos 2x; Variation of parameters y''+y=tan x.",
        parts: [
          {
            label: "(a)",
            title: "y'' + 3y' + 2y = 0",
            body: "(m + 1)(m + 2) = 0 ⇒ m = −1, −2 ⇒ **y = c₁e^(−x) + c₂e^(−2x)**."
          },
          {
            label: "(b)",
            title: "y'' + y = cos 2x",
            body: "y_c = c₁ cos x + c₂ sin x; y_p = [1/(D² + 1)] cos 2x = [1/(−4 + 1)] cos 2x = −⅓ cos 2x.\nGeneral solution: **y = c₁ cos x + c₂ sin x − (1/3)cos 2x**."
          },
          {
            label: "(c)",
            title: "Variation of Parameters: y'' + y = tan x",
            body: "**y = c₁ cos x + c₂ sin x − cos x ln|sec x + tan x|**."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: ধ্রুবক সহগের ২য় ক্রম ODE। কেন: cos(ax)-এ D² এর জায়গায় সরাসরি −a² বসালেই পিআই বের হয়! কীভাবে: এখানে a=2 তাই D²=−4।",
          memorizeTrick: "‘cos(ax)/sin(ax) ⇒ D² = −a²’ (শর্ত: নিচে ০ যেন না হয়)।",
          fullMarksTip: "VoP-তে ৩টি ধাপ (y_c, W, u₁/u₂) পরিষ্কার লিখুন।"
        }
      },
      {
        id: "math2131_2023_q4",
        qNo: "Q4",
        stars: 5,
        repeatBadge: "রিপিট: ৫/৫ বছর ১০০% (Series ODE)",
        question: "Regular singular 2x²y''−xy'+(x−5)y=0; Series IVP y''−xy'−y=0, y(0)=1, y'(0)=1.",
        parts: [
          {
            label: "(a)",
            title: "Regular Singular Point: 2x²y'' − xy' + (x − 5)y = 0",
            body: "P = −1/(2x), Q = (x − 5)/(2x²). lim_{x→0} xP = −½ (finite) and lim_{x→0} x²Q = −5/2 (finite). Hence x₀ = 0 is a **Regular Singular Point**."
          },
          {
            label: "(b)",
            title: "Series IVP: y'' − xy' − y = 0; y(0) = 1, y'(0) = 1",
            body: "Initial conditions give a₀ = y(0) = 1 and a₁ = y'(0) = 1.\nRecurrence: (k + 2)(k + 1)a_{k+2} = (k + 1)aₖ ⇒ a_{k+2} = aₖ / (k + 2).\nThus a₂ = 1/2, a₃ = 1/3, a₄ = 1/8, a₅ = 1/15.\nSolution: **y = 1 + x + x²/2 + x³/3 + x⁴/8 + x⁵/15 + ...**."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: শর্তযুক্ত সিরিজ সমাধান (a₀=1, a₁=1)। কেন: (k+1) দুই পাশে কাটাকাটি গিয়ে recurrence অত্যন্ত সহজ হয়ে যায়! কীভাবে: k=0,1,2,3 বসিয়ে প্রথম ৬টি পদ লিখুন।",
          memorizeTrick: "‘y(0) = a₀, y'(0) = a₁’ — কখনো উল্টাবেন না!",
          fullMarksTip: "(k+1) কেটে যাওয়ার ধাপটি পরিষ্কার দেখান।"
        }
      },
      {
        id: "math2131_2023_q5",
        qNo: "Q5",
        stars: 4,
        repeatBadge: "রিপিট: ৪/৫ বছর (Gradient + FONC)",
        question: "Temperature T=eˣcos y+eʸcos x max rate at (0,0); FONC check [1,3]ᵀ, [0,3]ᵀ, [1,0]ᵀ.",
        parts: [
          {
            label: "(a)",
            title: "Maximum Rate of Change of T at (0, 0)",
            body: "T_x = eˣ cos y − eʸ sin x ⇒ T_x(0,0) = 1.\nT_y = −eˣ sin y + eʸ cos x ⇒ T_y(0,0) = 1.\nThus ∇T(0,0) = (1, 1). Maximum rate of change = ||∇T|| = **√(1² + 1²) = √2**, in direction **(1/√2, 1/√2)**."
          },
          {
            label: "(b)",
            title: "FONC Check",
            body: "At each given point x*, compute ∇f(x*) and verify whether ∇f(x*)ᵀ d ≥ 0 for every feasible direction d."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: তাপমাত্রা সবচেয়ে দ্রুত কোন দিকে বাড়বে। কেন: যেকোনো স্কেলার ফিল্ডের সর্বোচ্চ বৃদ্ধির হার ও দিক সর্বদা তার Gradient ∇T! কীভাবে: T_x, T_y তে (0,0) বসিয়ে দৈর্ঘ্য √(a²+b²) বের করুন।",
          memorizeTrick: "‘Max rate = ||∇T||, Direction = ∇T / ||∇T||’।",
          fullMarksTip: "মান (√2) ও একক দিক ভেক্টর (1/√2, 1/√2) দুটোই আলাদা করে লিখুন।"
        }
      },
      {
        id: "math2131_2023_q6",
        qNo: "Q6",
        stars: 3,
        repeatBadge: "রিপিট: ৫/৫ বছর (Optimization Theory)",
        question: "Optimization, unconstrained/constrained, LPP vs NLP.",
        parts: [
          {
            label: "(a)",
            title: "LPP vs. NLP",
            body: "• LPP (Linear Programming Problem): Both objective function and all constraints are linear (e.g., max 2x + 3y). Solved by Graphical or Simplex method; every local optimum is global.\n• NLP (Nonlinear Programming Problem): At least one function (objective or constraint) is nonlinear (e.g., contains x₁²). Solved by Gradient, Lagrange, or SQP methods; local optima may not be global."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: রৈখিক বনাম অরৈখিক অপটিমাইজেশন। কেন: NLP-তে একাধিক local min থাকতে পারে, LPP-তে সর্বদা corner point-এ global optimum! কীভাবে: টেবিল করে ৪টি পার্থক্য ও ১টি করে উদাহরণ দিন।",
          memorizeTrick: "‘LPP = সরলরেখা (Simplex), NLP = বক্ররেখা (Gradient)’।",
          fullMarksTip: "দুটি বাস্তব উদাহরণ সমীকরণসহ লিখুন।"
        }
      },
      {
        id: "math2131_2023_q7",
        qNo: "Q7",
        stars: 3,
        repeatBadge: "রিপিট: ৩/৫ বছর (Convexity Proof)",
        question: "Local/global maximizer; arg min (x+1)²+3; strictly convex ⇒ unique optimal.",
        parts: [
          {
            label: "(a)",
            title: "arg min [(x + 1)² + 3]",
            body: "**x* = −1** (minimum value = 3)."
          },
          {
            label: "(b)",
            title: "Proof: A Strictly Convex Function Has a Unique Global Minimum",
            body: "Suppose, for contradiction, that there exist two distinct global minimizers x₁ ≠ x₂ in a convex feasible set S with f(x₁) = f(x₂) = m*. By convexity of S, their midpoint x̄ = ½x₁ + ½x₂ ∈ S. By strict convexity of f:\nf(x̄) < ½f(x₁) + ½f(x₂) = ½m* + ½m* = m*.\nThis contradicts that m* is the global minimum. Hence **the global minimizer is unique**. (Proved)."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: বাটির মতো Strictly Convex ফাংশনের তলানি ঠিক একটিই। কেন: দুটো তলানি ধরলে মাঝের বিন্দু আরও নিচে নেমে যাবে! কীভাবে: ½(x₁+x₂) বসিয়ে contradiction দেখান।",
          memorizeTrick: "‘Strictly Convex = মাঝখানে নিচে (<)’!",
          fullMarksTip: "‘feasible set convex’ শর্তটি প্রমাণের ১ম লাইনেই উল্লেখ করুন।"
        }
      },
      {
        id: "math2131_2023_q8",
        qNo: "Q8",
        stars: 4,
        repeatBadge: "রিপিট: ৫/৫ বছর (LPP + Lagrange)",
        question: "LPP graphical max 2x+3y; Lagrange multiplier max 4x²−5xy+6y s.t. x+y=30.",
        parts: [
          {
            label: "(a)",
            title: "Graphical LPP",
            body: "Same as 2024 Q6(a): **x = 18, y = 12, z_max = 72**."
          },
          {
            label: "(b)",
            title: "Lagrange Multiplier: f = 4x² − 5xy + 6y  s.t. x + y = 30",
            body: "L = 4x² − 5xy + 6y − λ(x + y − 30).\n∂L/∂x = 8x − 5y = λ and ∂L/∂y = −5x + 6 = λ ⇒ 13x − 5y = 6.\nSubstitute y = 30 − x: 13x − 5(30 − x) = 6 ⇒ 18x = 156 ⇒ **x = 26/3, y = 64/3**.\nVerification along x + y = 30: g(x) = 9x² − 156x + 180 is an upward parabola (g''(x) = 18 > 0). Therefore, **(26/3, 64/3) is a minimum with f = −496** along x + y = 30. For x, y ≥ 0, the **maximum occurs at endpoint (30, 0) with f = 3600**."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: শর্তযুক্ত অপটিমাইজেশনে Lagrange Multiplier ব্যবহার। কেন: ∂L/∂x = ∂L/∂y = λ করে ২ সমীকরণ পাওয়া যায়। কীভাবে: x=26/3, y=64/3 বের করে রেখার প্রকৃতিও উল্লেখ করলে পরীক্ষক অবাক হবেন!",
          memorizeTrick: "‘L = f − λg → ∂L/∂x=0, ∂L/∂y=0, ∂L/∂λ=0’।",
          fullMarksTip: "f(26/3, 64/3) = −496 এবং g''(x)=18>0 নোটটি যোগ করুন।"
        }
      }
    ]
  }
];
