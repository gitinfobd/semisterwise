"use strict";

// Real Deduplicated Question-Pattern Analysis (Part 2: MATH2131, STAT2111, ACCO2111)
// Source: 217-page RU Affiliated Colleges Merged Past Papers PDF + Curriculum 2024–2025
// Legacy MATH2111 (Matrices & DE) excluded because matrices moved to 2nd Year 2nd Semester (MATH2241).

const RADAR_PART_2 = {
  MATH2131: {
    years: ["2025", "2024", "2023", "2022", "2021"],
    summary: {
      headline: "একই অংক হুবহু রিপিট! মাত্র ৬–৭টি নির্দিষ্ট অংক প্র্যাকটিস করলেই ৭০%+ নম্বর নিশ্চিত!",
      shiftAlert: "২০২৫-এ বড় নতুন সংযোজন ছিল Q6: Multivariable Partial Derivatives (continuity, f_xy≠f_yx, directional derivative)। আর Farm Profit (2025/24/22), Steepest Descent (2025/24/22) ও Exact IVP (2025/24/23) হুবহু একই সংখ্যা নিয়ে বারবার এসেছে!",
      skipNote: "পুরনো MATH2111-এর Matrix অংশ সিলেবাসে নেই (2-2 তে চলে গেছে)। PDE (Heat/Wave/Green's) ও KKT/SQP ২০২২–২০২৫ একবারও আসেনি।"
    },
    matrix: [
      {
        id: "m_ode_basic",
        topic: "ODE Def, Order/Degree, Forming ODE & Separable",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q1", "2024": "Q1a-b", "2023": "Q1a-b, Q2a", "2022": "Q1a-b, Q2a", "2021": "Q1, Q2a" },
        total: "5/5",
        note: "৫/৫ বছর ১০০%! সবচেয়ে সহজ প্রথম প্রশ্ন — order, degree ও family of curves/separable।"
      },
      {
        id: "m_homog_exact",
        topic: "Homogeneous, Exact ODE (+ Proof / I.F.) & Bernoulli DE",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q2, Q3a, Q4", "2024": "Q1c, Q2", "2023": "Q1c, Q2b-c", "2022": "Q1c, Q2b-c", "2021": "Q2b-c" },
        total: "5/5",
        note: "৫/৫ বছর ১০০%! ২০২৫-এ Q2+Q3a+Q4 মিলিয়ে প্রায় ২৫ মার্কস! `(2x cos y+3x²y)dx+...` ৩ বার রিপিট!"
      },
      {
        id: "m_power_series",
        topic: "Regular Singular Point & Power Series Solution",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q5", "2024": "Q4", "2023": "Q4", "2022": "Q4", "2021": "Q4a" },
        total: "5/5",
        note: "৫/৫ বছর ১০০%! Q5 (বা Q4) প্রতি বছর ফিক্সড: regular singular point + series solution।"
      },
      {
        id: "m_farm_sd",
        topic: "Farm Profit Max & Steepest Descent Method (Exact Repeat!)",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q8", "2024": "Q8", "2023": "—", "2022": "Q7, Q8b", "2021": "Q6c" },
        total: "4/5",
        note: "২০২৫ Q8, ২০২৪ Q8 ও ২০২২ Q7-এ হুবহু একই সংখ্যা ও একই ফাংশন!"
      },
      {
        id: "m_higher_ode",
        topic: "Higher-Order Linear ODE (Undetermined Coeff / Operator / VoP)",
        tier: "A",
        recentHot: true,
        hits: { "2025": "Q3b", "2024": "Q3", "2023": "Q3", "2022": "Q3", "2021": "Q3" },
        total: "5/5",
        note: "৫/৫ বছর ১০০%! প্রতি বছর Q3-এ `y''+y=tan x` বা Undetermined Coefficients / Operator।"
      },
      {
        id: "m_lpp_opt",
        topic: "Optimization Concepts, Graphical LPP & Production Cost",
        tier: "A",
        recentHot: true,
        hits: { "2025": "Q7", "2024": "Q5, Q6a", "2023": "Q6, Q7, Q8a", "2022": "Q5a, Q8a", "2021": "Q5" },
        total: "5/5",
        note: "৫/৫ বছর ১০০%! ২০২৫-এ ২-সপ্তাহের উৎপাদন/ইনভেন্টরি খরচ মডেলিং + Graphical Solution।"
      },
      {
        id: "m_partial_grad",
        topic: "Partial Derivatives, Continuity, Directional Deriv & Gradient",
        tier: "A",
        recentHot: true,
        hits: { "2025": "Q6", "2024": "—", "2023": "Q5a", "2022": "Q5b-c", "2021": "Q6a-b" },
        total: "4/5",
        note: "২০২৫-এ পুরো Q6 (১০ মার্কস)! `f_x, f_y` exist but discontinuous & `f_xy(0,0)≠f_yx(0,0)`।"
      },
      {
        id: "m_extrema_lagr",
        topic: "FONC Check, Extrema, Box in Sphere & Lagrange Multipliers",
        tier: "B",
        recentHot: false,
        hits: { "2025": "—", "2024": "Q6b, Q7", "2023": "Q5b, Q8b", "2022": "Q6, Q8c", "2021": "Q8b" },
        total: "4/5",
        note: "২০২৫-এ বাদ গেছে — ২০২৬-এ FONC `[1,3]ᵀ, [0,3]ᵀ` ও Box in Sphere ফেরার চান্স।"
      },
      {
        id: "m_convex_sqp",
        topic: "Convexity / Epigraph / Golden Section / Helmholtz / SQP",
        tier: "B",
        recentHot: false,
        hits: { "2025": "—", "2024": "—", "2023": "Q7c", "2022": "—", "2021": "Q4b, Q7, Q8a,c" },
        total: "2/5",
        note: "পুরনো ২০২১ প্যাটার্ন — শুধু Strictly Convex unique solution প্রমাণটা দেখে রাখুন।"
      }
    ],
    top10: [
      {
        id: "m_p1", rank: 1, tier: "S", marks: "4.5–5",
        question: "The profit per acre of a farm is given by 20x₁ + 26x₂ + 4x₁x₂ − 4x₁² − 3x₂². Find the values of x₁ and x₂ to maximize the profit.",
        reason: "হুবহু রিপিট! ২০২৫ Q8(a), ২০২৪ Q8(a), ২০২২ Q7(a) — একদম একই সংখ্যা!",
        solutionKey: "Set ∂f/∂x₁ = 20+4x₂−8x₁ = 0 and ∂f/∂x₂ = 26+4x₁−6x₂ = 0 ⇒ x₁=7, x₂=9 (check Hessian H = [[-8,4],[4,-6]], det=32>0, H₁₁=-8<0 ⇒ maximum!)."
      },
      {
        id: "m_p2", rank: 2, tier: "S", marks: "5–5.5",
        question: "Using the Steepest Descent Method, minimize f(x₁,x₂) = x₁ − x₂ + 2x₁² + 2x₁x₂ + x₂² starting from X₁ = (0, 0)ᵀ.",
        reason: "হুবহু রিপিট! ২০২৫ Q8(b), ২০২৪ Q8(b), ২০২২ Q7(b) — একই ফাংশন ও একই starting point!",
        solutionKey: "∇f = [1+4x₁+2x₂, −1+2x₁+2x₂]ᵀ. At (0,0): g₀=[1,−1]ᵀ, S₀=−g₀=[−1,1]ᵀ. Minimize f(−λ, λ) = −2λ + λ² ⇒ d/dλ = 0 ⇒ λ=1, X₂=(−1, 1)ᵀ. Repeat step 2!"
      },
      {
        id: "m_p3", rank: 3, tier: "S", marks: "4.5–5",
        question: "Define exact ODE & IVP. Solve the IVP (2x cos y + 3x²y)dx + (x³ − x² sin y − y)dy = 0; y(0) = 2. (Also prove necessary condition ∂M/∂y = ∂N/∂x.)",
        reason: "হুবহু রিপিট! ২০২৫ Q2(b)+Q4(a), ২০২৪ Q2(b), ২০২৩ Q2(b) — টানা ৩ বছর!",
        solutionKey: "M_y = −2x sin y + 3x² = N_x (Exact!). ∫M dx + ∫(y-only in N)dy = C ⇒ x² cos y + x³y − y²/2 = C. Put x=0, y=2 ⇒ C = −2."
      },
      {
        id: "m_p4", rank: 4, tier: "S", marks: "3–5",
        question: "Define Homogeneous ODE and solve (x³ + y³)dx − 3xy²dy = 0. Also define Bernoulli DE and solve dy/dx + xy = xy².",
        reason: "হুবহু রিপিট! ২০২৫ Q2(a), Q4(c) ও ২০২৪ Q2(a), Q2(c) — দুটোই টানা রিপিট!",
        solutionKey: "Homog: put y=vx ⇒ (1−2v³)dx − 3v²x dv = 0 ⇒ x³−2y³ = Cx. Bernoulli: divide by y², put z = y⁻¹ ⇒ dz/dx − xz = −x ⇒ y = 1 / (1 + Ce^(x²/2))."
      },
      {
        id: "m_p5", rank: 5, tier: "S", marks: "4.75–5",
        question: "Define regular singular point & examine x²y'' − xy' + 8(x²−1)y = 0 (or 2x²y'' − xy' + (x−5)y = 0). Find the power series solution of y'' + xy' + (x²+2)y = 0 in powers of x.",
        reason: "৫/৫ বছর ১০০%! ২০২৫ Q5(a,b) ও ২০২১ Q4(a)-তে হুবহু একই series ODE!",
        solutionKey: "Put y = ∑ a_n xⁿ, match coefficients of xⁿ to find recurrence: (n+2)(n+1)a_{n+2} + (n+2)a_n + a_{n-2} = 0. Express a₂,a₃,a₄... in terms of a₀, a₁."
      },
      {
        id: "m_p6", rank: 6, tier: "S", marks: "3–4",
        question: "Define ODE, order & degree with examples; find order & degree of given ODEs (e.g. y''+5y²=0, y''+2y=sin y) and form ODE from y=cx² or solve separable x²y dx = xy³ dy.",
        reason: "৫/৫ বছর Q1-এ নিশ্চিত সহজ নম্বর! ২০২৫ Q1(a-c), ২০২৪ Q1, ২০২৩ Q1।",
        solutionKey: "Order = highest derivative; Degree = power of highest derivative after clearing radicals/fractions in derivatives. From y=cx²: y'=2cx ⇒ c=y'/2x ⇒ xy'=2y."
      },
      {
        id: "m_p7", rank: 7, tier: "A", marks: "4.5–5",
        question: "Solve higher-order ODE by Method of Undetermined Coefficients (y'' + 4y' + 9y = x² + 3x) OR Variation of Parameters (y'' + y = tan x).",
        reason: "৫/৫ বছর Q3! ২০২৫ Q3(b) (Undet coeff), ২০২৪ Q3(b) & ২০২৩ Q3(c) (y''+y=tan x)।",
        solutionKey: "Undet coeff: y_c from m²+4m+9=0; try y_p = Ax²+Bx+C. VoP: y_c=c₁cos x+c₂sin x, W=1, u₁=−∫sin x tan x dx, u₂=∫cos x tan x dx = −cos x."
      },
      {
        id: "m_p8", rank: 8, tier: "A", marks: "3–4 each",
        question: "Multivariable partial derivatives: (a) f=xy/(x²+y²) prove f_x(0,0), f_y(0,0) exist but discontinuous at (0,0). (b) f=xy(x²−y²)/(x²+y²) prove f_xy(0,0)≠f_yx(0,0). (c) Directional derivative.",
        reason: "২০২৫-এ পুরো Q6 (১০ মার্কস)! নতুন সিলেবাসে যুক্ত বড় প্রশ্ন।",
        solutionKey: "Part (a): f_x(0,0)=lim f(h,0)/h = 0, same f_y=0; along y=mx, limit = m/(1+m²) (depends on m → discontinuous!). Part (b): f_xy(0,0)=−1, f_yx(0,0)=+1."
      },
      {
        id: "m_p9", rank: 9, tier: "A", marks: "5–5.5",
        question: "Formulate & graphically solve an optimization problem: either the 2-week production & inventory cost problem (2025 Q7b) OR max z = 2x+3y s.t. x+y≤30, x−y≥0, x≤20, y≤12, x,y≥0.",
        reason: "৫/৫ বছর Optimization/LPP এসেছে (২০২৫ Q7b, ২০২৪ Q6a, ২০২৩ Q8a, ২০২২ Q5a)।",
        solutionKey: "Find feasible corner points by intersecting constraints, evaluate objective function at every vertex (and interior stationary point for nonlinear quadratic cost)."
      },
      {
        id: "m_p10", rank: 10, tier: "B", marks: "3–4",
        question: "Solve integrating factor IVP (x²+1)y' + 4xy = x; y(2)=1, OR check First-Order Necessary Condition (FONC) at [1,3]ᵀ, [0,3]ᵀ for constrained minimization.",
        reason: "২০২৫ Q3(a) (IF IVP 5m) ও ২০২৪ Q6(b)/২০২৩ Q5(b) (FONC)।",
        solutionKey: "Linear IF: y' + [4x/(x²+1)]y = x/(x²+1) ⇒ IF = e^(∫4x/(x²+1)dx) = (x²+1)². Multiply, integrate both sides, apply y(2)=1."
      }
    ],
    roadmap: [
      { step: 1, title: "Exact Repeat Duo: Farm Profit + Steepest Descent", tier: "S", estHours: "১ ঘণ্টা", whyFirst: "৩ বার হুবহু এসেছে! মাত্র ১ ঘণ্টায় পুরো ১০ মার্কস গ্যারান্টেড।", topicsCovered: "Q8(a) Hessian check & Q8(b) 2 steepest descent steps" },
      { step: 2, title: "1st Order ODE Classics: Order/Degree, Homog, Exact IVP, Bernoulli", tier: "S", estHours: "৩ ঘণ্টা", whyFirst: "২০২৫-এ Q1+Q2+Q3a+Q4 মিলিয়ে প্রায় ৩৫ মার্কস!", topicsCovered: "Exact IVP y(0)=2, (x³+y³)dx−3xy²dy=0, y'+xy=xy², IF" },
      { step: 3, title: "Regular Singular Point & Power Series Solution", tier: "S", estHours: "২ ঘণ্টা", whyFirst: "৫/৫ বছর Q5-এ নিশ্চিত ১০ মার্কস।", topicsCovered: "lim (x−x₀)P(x), Frobenius/power series recurrence" },
      { step: 4, title: "Partial Derivatives (2025 Q6) & Higher-Order ODE (Q3b)", tier: "A", estHours: "২.৫ ঘণ্টা", whyFirst: "২০২৫-এর নতুন Q6 ও ৫/৫ বছর আসা Q3।", topicsCovered: "Discontinuity along y=mx, f_xy≠f_yx, Undet Coeff, VoP" },
      { step: 5, title: "Graphical Optimization / LPP & Production Cost", tier: "A", estHours: "১.৫ ঘণ্টা", whyFirst: "Section B-তে সহজ নিরাপদ প্রশ্ন।", topicsCovered: "Feasible region, corner points, 2-week cost formulation" },
      { step: 6, title: "FONC, Box in Sphere & Strictly Convex Uniqueness", tier: "B", estHours: "১ ঘণ্টা", whyFirst: "ব্যাকআপ প্রুফ ও ২০২৬ কামব্যাক সম্ভাবনা।", topicsCovered: "∇f(x*)ᵀd ≥ 0, Lagrange multiplier, convexity proof" }
    ],
    pastPapers: [
      {
        year: "2025",
        meta: "60 / 52.5 Marks • 3 Hours • Affiliated Colleges (হুবহু একই প্রশ্ন)",
        questions: [
          "1. (a) Define ODE w/ example; form ODE from y=cx². (b) Order & degree of: (i) y''+5y²=0 (ii) (y')²+5y=x (iii) y'''+yy'=eˣ (iv) y''+2y=sin y. (c) Solve x²y dx = xy³ dy.",
          "2. (a) Homogeneous ODE & solve (x³+y³)dx − 3xy²dy = 0. (b) Exact ODE & IVP; solve (2x cos y + 3x²y)dx + (x³ − x² sin y − y)dy = 0; y(0)=2.",
          "3. (a) Integrating factor & solve IVP (x²+1)y' + 4xy = x; y(2)=1. (b) Undetermined coefficients: y'' + 4y' + 9y = x² + 3x.",
          "4. (a) State & prove necessary condition for exactness. (b) Convert (1+xy)y dx + (1−xy)x dy = 0 into exact & solve. (c) Bernoulli DE: dy/dx + xy = xy².",
          "5. (a) Regular singular point & examine x²y'' − xy' + 8(x²−1)y = 0. (b) Power series solution of y'' + xy' + (x²+2)y = 0 in power of x.",
          "6. (a) f(x,y)=xy/(x²+y²): prove f_x(0,0), f_y(0,0) exist but discontinuous at (0,0). (b) f(x,y)=xy(x²−y²)/(x²+y²): prove f_xy(0,0)≠f_yx(0,0). (c) Directional derivative + counterexample.",
          "7. (a) Statement of unconstrained optimization problem. (b) 2-week production cost (4xᵢ² + $10 inventory, ≥200 & ≥400) — formulate & solve graphically.",
          "8. (a) Farm profit 20x₁ + 26x₂ + 4x₁x₂ − 4x₁² − 3x₂² — maximize. (b) Steepest descent minimize f=x₁−x₂+2x₁²+2x₁x₂+x₂² from X₁=(0,0)ᵀ."
        ]
      },
      {
        year: "2024",
        meta: "52.5 Marks • 3 Hours • Session 2022–23",
        questions: [
          "1. (a) DE & verify 2sin x+3cos x. (b) Order/degree + circles through origin centers on x-axis. (c) Homogeneous y²+x²y'=xyy'.",
          "2. (a) Homogeneous (x³+y³)dx−3xy²dy=0. (b) Exact IVP (2x cos y+3x²y)dx+(x³−x² sin y−y)dy=0; y(0)=2. (c) Bernoulli y'+xy=xy².",
          "3. (a) Operator method (D²+4D+4)y = x³e^(−2x). (b) Variation of parameters y''+y=tan x.",
          "4. (a) Regular singular points 2x(1−x)y''+3(x−1)y'−y=0. (b) Series solution y''+2xy'−y=0.",
          "5. (a) Optimization, constrained/unconstrained. (b) Local & global minimizer. (c) arg min (x+1)²+3.",
          "6. (a) Graphical LPP max 2x+3y s.t. x+y≤30, x−y≥0, x≤20, y≤12. (b) FONC check [1,3]ᵀ, [0,3]ᵀ. (c) Steepest descent method.",
          "7. (a) Single-var opt f'(x*)=0. (b) Extreme points x₁³+x₂³+2x₁²+4x₂²+6. (c) Largest box in unit sphere.",
          "8. (a) Farm profit 20x₁+26x₂+4x₁x₂−4x₁²−3x₂². (b) Steepest descent x₁−x₂+2x₁²+2x₁x₂+x₂² from (0,0)ᵀ."
        ]
      },
      {
        year: "2023",
        meta: "60 Marks • 3 Hours • Session 2021–22 & 2020–21",
        questions: [
          "1. ODE verify x+3e^(−x); order/degree + parabolas focus at origin; homogeneous (y+√(x²+y²))dx−xdy=0.",
          "2. Separable x(y²+1)dx+y(x²+1)dy=0; Exact (2x cos y+3x²y)dx+...; Bernoulli y'+y=xy³.",
          "3. y''+3y'+2y=0; y''+y=cos 2x; Variation of parameters y''+y=tan x.",
          "4. Regular singular 2x²y''−xy'+(x−5)y=0; Series IVP y''−xy'−y=0, y(0)=1, y'(0)=1.",
          "5. Temperature T=eˣcos y+eʸcos x max rate at (0,0); FONC check [1,3]ᵀ, [0,3]ᵀ, [1,0]ᵀ.",
          "6. Optimization, unconstrained/constrained, LPP vs NLP.",
          "7. Local/global maximizer; arg min (x+1)²+3; strictly convex ⇒ unique optimal.",
          "8. LPP graphical max 2x+3y; Lagrange multiplier max 4x²−5xy+6y s.t. x+y=30."
        ]
      }
    ]
  },

  STAT2111: {
    years: ["2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018"],
    summary: {
      headline: "মাত্র ৫টি পিলার থেকেই প্রতি বছর ১০০% প্রশ্ন আসে — ২ ক্রেডিটের সবচেয়ে স্কোরিং কোর্স!",
      shiftAlert: "২০২০–২০২৫ টানা ৬ বছর Non-Parametric Test (Sign / Mann-Whitney / Run) প্রতিবার এসেছে! সাথে Contingency Table χ² (৮/৮), χ²/t/F distributions (৮/৮), Point Est/Unbiasedness/MLE (৮/৮) ও Hypothesis Testing (৮/৮)।",
      skipNote: "আগের হাবে থাকা CRLB, Neyman-Pearson Lemma, OLS ও ANOVA গত ৮ বছরের প্রশ্নে আসেনি (কারিকুলামেও নেই) — ওগুলো বাদ দিন!"
    },
    matrix: [
      {
        id: "st_cont",
        topic: "Contingency Table (r×c, 2×2 χ² Proof & Independence Math)",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q6", "2024": "Q5", "2023": "Q5", "2022": "Q5", "2021": "Q4", "2020": "Q4(gof)", "2019": "Q6", "2018": "Q6" },
        total: "8/8",
        note: "৮/৮ বছর ১০০%! ২০২৫-এ C++ vs Python pass/fail `2×2`, ২০২৪-এ Day/Night, প্রতি বছর ১টি ফুল প্রশ্ন!"
      },
      {
        id: "st_nonparam",
        topic: "Non-Parametric Test (Param vs Non-Param, Sign / MW-U / Run)",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q5", "2024": "Q6", "2023": "Q6", "2022": "Q6", "2021": "Q6", "2020": "Q6", "2019": "—", "2018": "—" },
        total: "6/8",
        note: "২০২০–২০২৫ টানা ৬ বছর Q6/Q5 হিসেবে ১০০% এসেছে! Sign test (২০২৫, ২৩, ২০) ও Mann-Whitney (২০২৪)।"
      },
      {
        id: "st_dist",
        topic: "Sampling Distributions: χ², t & F (PDF, MGF & Relations)",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q1, Q2", "2024": "Q1", "2023": "Q1", "2022": "Q1", "2021": "Q1", "2020": "Q1, Q3", "2019": "Q1", "2018": "Q1, Q2" },
        total: "8/8",
        note: "৮/৮ বছর ১০০%! ২০২৫-এ Q1 (χ²) + Q2 (F & t-F relation) মিলিয়ে দুটো পুরো প্রশ্ন!"
      },
      {
        id: "st_est_mle",
        topic: "Point Estimation, Unbiased/Consistent & MLE (Normal/Poisson)",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q3", "2024": "Q2, Q3", "2023": "Q2, Q3", "2022": "Q2, Q3", "2021": "Q2, Q3", "2020": "Q2", "2019": "Q2, Q3", "2018": "Q3" },
        total: "8/8",
        note: "৮/৮ বছর ১০০%! ২০২৫ Q3 (sample mean unbiased proof + weights point est) ও ২০২৪ Q2-Q3 (MLE Normal/Poisson)।"
      },
      {
        id: "st_hypo",
        topic: "Hypothesis Testing (Errors, z/t-test & Variance χ² Test)",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q4", "2024": "Q4", "2023": "Q4", "2022": "Q4", "2021": "Q5", "2020": "Q5", "2019": "Q4, Q5", "2018": "Q4, Q5" },
        total: "8/8",
        note: "৮/৮ বছর ১০০%! Type-I/II errors + ২০২৫-এ variance test `σ²=16` (crit 3.816, 21.92)।"
      }
    ],
    top10: [
      {
        id: "st_p1", rank: 1, tier: "S", marks: "8.75 / 10",
        question: "Define r×c Contingency Table & state assumptions of Chi-square test. Derive Pearson's χ² = N(ad−bc)² / [(a+b)(c+d)(a+c)(b+d)] for a 2×2 table, and test independence on a given dataset.",
        reason: "৮/৮ বছর ১০০%! ২০২৫ Q6 (C++ vs Python), ২০২৪ Q5 (Day/Night), ২০২৩ Q5 (Car/Age), ২০২১ Q4, ২০১৮ Q6।",
        solutionKey: "E_ij = (R_i × C_j) / N. χ² = ∑ (O−E)²/E, df = (r−1)(c−1). For 2×2 (df=1), critical χ²₀.₀₅ = 3.841. If χ²_cal > 3.841, reject H₀ (attributes are associated/dependent)."
      },
      {
        id: "st_p2", rank: 2, tier: "S", marks: "8.75 / 10",
        question: "Distinguish between Parametric & Non-Parametric tests. Perform a Sign Test (testing median claim at 5% level) on a given sample.",
        reason: "২০২০–২০২৫ টানা ৬ বছর এসেছে! ২০২৫ Q5 (median 65 kg), ২০২৩ Q6 (10 days), ২০২০ Q6b।",
        solutionKey: "Replace values > m₀ with '+', < m₀ with '−', drop ties (=m₀). Under H₀, S⁺ ~ Binomial(n, 0.5). Compute p-value or compare min(S⁺, S⁻) with critical value."
      },
      {
        id: "st_p3", rank: 3, tier: "S", marks: "8.75 / 10",
        question: "Define Chi-square (χ²) statistic & write its PDF. Find E(X) & Var(X) (e.g., X~χ²(10)), explain how df affects shape, and derive MGF / discuss relationship among χ², t & F distributions.",
        reason: "৮/৮ বছর ১০০%! ২০২৫ Q1, ২০২৩ Q1, ২০২১ Q1, ২০১৯ Q1।",
        solutionKey: "For X~χ²(n): E(X)=n, Var(X)=2n (so χ²(10) ⇒ mean 10, var 20). MGF: M_X(t)=(1−2t)^(−n/2). As df increases, skewness decreases and shape approaches Normal."
      },
      {
        id: "st_p4", rank: 4, tier: "S", marks: "8.75 / 10",
        question: "Define F statistic, state properties, derive the PDF of F distribution, and establish the relationship between t and F distributions (t²_n = F_{1,n}).",
        reason: "২০২৫ Q2 পুরো ১০ মার্কস, ২০২০ Q3, ২০১৮ Q2।",
        solutionKey: "F = (χ²₁/n₁) / (χ²₂/n₂). Since t = Z / √(χ²_n/n) and Z² ~ χ²(1), squaring gives t² = (Z²/1) / (χ²_n/n) ~ F(1, n)."
      },
      {
        id: "st_p5", rank: 5, tier: "S", marks: "8.75 / 10",
        question: "Distinguish between estimator & estimate. Prove that sample mean X̄ is an unbiased (and consistent) estimator of population mean μ, and find the point estimate from given sample data.",
        reason: "৮/৮ বছর ১০০%! ২০২৫ Q3, ২০২৩ Q2c, ২০২০ Q2c, ২০১৯ Q3c।",
        solutionKey: "E(X̄) = E[(1/n)∑Xᵢ] = (1/n)∑E(Xᵢ) = (1/n)(nμ) = μ (unbiased!). Var(X̄) = σ²/n → 0 as n→∞ (consistent!). Point estimate for [52,55,58,60,62,65] = 352/6 = 58.67 kg."
      },
      {
        id: "st_p6", rank: 6, tier: "S", marks: "8.75 / 10",
        question: "Define Likelihood Function & MLE properties. Derive the Maximum Likelihood Estimators (MLE) for μ and σ² of Normal distribution N(μ, σ²) OR λ of Poisson distribution.",
        reason: "২০২৪ Q2c+Q3c, ২০২২ Q2c, ২০২১ Q3c, ২০১৯ Q2c, ২০১৮ Q3c — প্রায় প্রতি বছর রিপিট!",
        solutionKey: "Take L(θ)=∏f(xᵢ|θ), log-likelihood ℓ(θ)=ln L, solve ∂ℓ/∂θ = 0. Normal: μ̂=X̄, σ̂²=(1/n)∑(Xᵢ−X̄)². Poisson: λ̂=X̄."
      },
      {
        id: "st_p7", rank: 7, tier: "S", marks: "8.75 / 10",
        question: "Explain Hypothesis Testing, Type-I & Type-II errors, critical region & p-value. Test H₀: σ² = σ₀² against H₁: σ² ≠ σ₀² using χ² = (n−1)S² / σ₀².",
        reason: "৮/৮ বছর! ২০২৫ Q4 পুরো (variance test `σ²=16, n=12, S²=25`)।",
        solutionKey: "χ² = (12−1)×25 / 16 = 275/16 = 17.1875. Since 3.816 < 17.1875 < 21.92, FAIL TO REJECT H₀ at 5% level!"
      },
      {
        id: "st_p8", rank: 8, tier: "A", marks: "6–7",
        question: "Define Mann-Whitney U Test with assumptions & perform it to test whether two independent groups differ significantly at 5% level.",
        reason: "২০২৪ Q6 (3.75m) ও ২০২০ Q6c (rank-sum) — Sign test-এর পর সবচেয়ে সম্ভাব্য non-parametric!",
        solutionKey: "Combine & rank all n₁+n₂ values, find rank sums R₁, R₂. U₁ = n₁n₂ + n₁(n₁+1)/2 − R₁, U₂ = n₁n₂ − U₁. Test statistic U = min(U₁, U₂)."
      },
      {
        id: "st_p9", rank: 9, tier: "A", marks: "4–6",
        question: "Distinguish between Student's t and Fisher's t / Normal test. Perform a 1-sample z-test (n=400) or 2-sample independent t-test comparing two classes/groups.",
        reason: "২০২৪ Q4c (z-test n=400), ২০২৩ Q4c (2-sample t-test), ২০২২ Q4c (Class I vs II)।",
        solutionKey: "z = (x̄−μ₀)/(σ/√n). 2-sample t = (x̄₁−x̄₂) / (s_p √(1/n₁+1/n₂)) with df = n₁+n₂−2."
      },
      {
        id: "st_p10", rank: 10, tier: "B", marks: "3–4",
        question: "Show that for an r×c contingency table, df = (r−1)(c−1), OR explain the One-Sample Run Test for randomness.",
        reason: "২০২৪ Q5b (df proof) ও ২০২২ Q6b (run test)। দ্রুত পড়ে নিলে ফুল মার্কস।",
        solutionKey: "r×c has rc cells, subject to r row-sum + c column-sum constraints minus 1 redundant total sum ⇒ df = rc − (r+c−1) = (r−1)(c−1)."
      }
    ],
    roadmap: [
      { step: 1, title: "Contingency Table χ² (2×2 Derivation + Numericals)", tier: "S", estHours: "১.৫ ঘণ্টা", whyFirst: "৮/৮ বছর ১০০%! মনে রাখুন পরীক্ষার ৪টির ১টি প্রশ্নই এটা!", topicsCovered: "2×2 formula proof, df=(r−1)(c−1), expected freq, crit 3.841" },
      { step: 2, title: "Non-Parametric Tests (Sign Test + Mann-Whitney U)", tier: "S", estHours: "১.৫ ঘণ্টা", whyFirst: "২০২০–২০২৫ টানা ৬ বছর এসেছে — সহজেই আরেকটি ফুল প্রশ্ন!", topicsCovered: "Param vs non-param, Sign test steps, Mann-Whitney U" },
      { step: 3, title: "χ², t & F Distributions (PDF, Mean/Var, MGF, t²=F)", tier: "S", estHours: "২ ঘণ্টা", whyFirst: "২০২৫-এ Section A-র ২টি পুরো প্রশ্ন এখান থেকে!", topicsCovered: "χ² mean=n var=2n, F PDF, t²=F(1,n) proof" },
      { step: 4, title: "Point Estimation, Unbiasedness & MLE (Normal/Poisson)", tier: "S", estHours: "২ ঘণ্টা", whyFirst: "৮/৮ বছর! ছোট্ট proof গুলোতে ফুল মার্কস।", topicsCovered: "E(X̄)=μ, Var(X̄)→0, Normal & Poisson MLE" },
      { step: 5, title: "Hypothesis Testing: Errors, χ² Variance & z/t-test", tier: "A", estHours: "১.৫ ঘণ্টা", whyFirst: "২০২৫ Q4, ২০২৪ Q4, ২০২৩ Q4 — প্রতি বছর কমন।", topicsCovered: "Type-I/II errors, (n−1)S²/σ₀², 1-sample z & 2-sample t" }
    ],
    pastPapers: [
      {
        year: "2025",
        meta: "40 / 35 Marks • 2 Hours • Affiliated Colleges (হুবহু একই প্রশ্ন)",
        questions: [
          "1. (a) Define Chi-square (χ²) statistic & write PDF. (b) How df affects shape + relationship among F, t, χ². (c) If X~χ²(10), find E(X) & Var(X).",
          "2. (a) F statistic & properties. (b) Derive PDF of F statistic. (c) Establish relationship between t & F distributions.",
          "3. (a) Define estimator & estimate w/ examples. (b) Prove sample mean is unbiased estimator of pop mean. (c) Weights 52,55,58,60,62,65 — point estimate of mean.",
          "4. (a) Hypothesis testing & types of errors. (b) Test procedure for H₀: σ²=σ₀² vs H₁: σ²≠σ₀². (c) Execution time σ²=16 ms², n=12, S²=25 ms² at 5% (crit: 3.816, 21.92).",
          "5. (a) Non-parametric vs parametric test. (b) Why Sign test is non-parametric & purpose. (c) Sign test median=65 kg: 62,68,70,64,67,61,66,69,63,65,71,60 at 5%.",
          "6. (a) r×c contingency table. (b) Derive Pearson χ² for 2×2 & state assumptions. (c) C++ (45P,15F) vs Python (30P,30F) association at 5% (tab: 3.841)."
        ]
      },
      {
        year: "2024",
        meta: "35 Marks • 2 Hours • Affiliated Colleges",
        questions: [
          "1. (a) Student's t vs Fisher's t. (b) Mean & variance of Student's t. (c) Characteristics & applications.",
          "2. (a) Estimate vs estimator. (b) Notes: Method of Moments & MLE. (c) Derive MLE of μ and σ² for Normal pop.",
          "3. (a) Point & interval estimation. (b) Consistent vs unbiased; is consistent unique? (c) MLE of λ for Poisson distribution.",
          "4. (a) Test of significance steps. (b) Normal test H₀: μ=μ₀ vs H₁: μ≠μ₀. (c) n=400, μ=5, σ²=4, x̄=4.45 (crit: 2.58).",
          "5. (a) Purpose of contingency table. (b) Show df=(r−1)(c−1). (c) Day (25 def, 175 ok) vs Night (35 def, 165 ok) test.",
          "6. (a) Non-parametric vs parametric. (b) Mann-Whitney U test & assumptions. (c) Group A (12,15,14,10,18) vs Group B (20,22,25,19,24) at 5%."
        ]
      },
      {
        year: "2023",
        meta: "40 Marks • 2 Hours • Session 2021–22 & 2020–21",
        questions: [
          "1. (a) Pop/sample & param/stat. (b) Mean & var of χ². (c) Derive MGF of χ².",
          "2. (a) Mode & median. (b) Likelihood fn & MLE props. (c) Bakery 20 days cupcake point estimate.",
          "3. (a) Methods of point estimator. (b) Consistent vs unbiased. (c) Prove MLE = OLSE for simple linear regression.",
          "4. (a) p-value, critical & acceptance region. (b) Test H₀: μ₁=μ₂=...=μₖ. (c) Group A vs B running time t-test.",
          "5. (a) Contingency table & uses. (b) Prove 2×2 χ² formula. (c) Car model appeal vs 4 age groups (χ² crit 7.81).",
          "6. (a) Non-parametric test. (b) Sign test & assumptions. (c) Courier delivery median 10 days (11 samples)."
        ]
      }
    ]
  },

  ACCO2111: {
    years: ["2025", "2024(35)", "2024(40)", "2023", "2022", "2021", "2020", "2019", "2018", "2017"],
    summary: {
      headline: "হিসাববিজ্ঞানের ৪টি ফিক্সড অংক + ম্যানেজমেন্টের ৩টি থিওরি — এতেই ২ ঘণ্টার পরীক্ষা ১০০% কভার!",
      shiftAlert: "২০২৫-এ নতুন জোয়ার: Double-Column Cash Book (Q6b — ২০২৪-এ থিওরি ছিল!), Factory Location & Plant Layout (Q3 পুরো!) এবং Planning + Maslow। Journalizing ও Trial Balance Fix/Prep প্রায় প্রতি বছরই নিশ্চিত!",
      skipNote: "EOQ Inventory ও Financial Ratio Analysis গত ১০ বছরের একটি প্রশ্নেও আসেনি — সম্পূর্ণ বাদ দিন।"
    },
    matrix: [
      {
        id: "ac_biz",
        topic: "Business, Commerce, Industry & Company (Private vs Public)",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q2", "2024(35)": "Q1", "2024(40)": "Q1", "2023": "Q1", "2022": "Q1", "2021": "Q1, Q2", "2020": "Q1, Q2", "2019": "Q1, Q2", "2018": "Q1, Q2", "2017": "Q1" },
        total: "10/10",
        note: "১০/১০ সেটে ১০০%! Section A-র প্রথম প্রশ্নই সবসময় এই ব্লক থেকে!"
      },
      {
        id: "ac_journal",
        topic: "Journalizing Transactions (+ Accounting Purpose / Cycle)",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q4, Q6a", "2024(35)": "Q4", "2024(40)": "Q4", "2023": "Q5a", "2022": "Q5", "2021": "Q5", "2020": "Q5a-b", "2019": "Q4a", "2018": "Q5", "2017": "Q4b, Q6" },
        total: "10/10",
        note: "১০/১০ সেটে ১০০%! ২০২৫ Mr. Hamid, ২০২৪ Ahamed Computers (দুই সেটেই!)।"
      },
      {
        id: "ac_tb",
        topic: "Trial Balance Preparation & Error Correction",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q5", "2024(35)": "Q5", "2024(40)": "—", "2023": "—", "2022": "Q5(iii)", "2021": "Q5c", "2020": "Q5c", "2019": "Q5", "2018": "Q5c", "2017": "Q6b" },
        total: "8/10",
        note: "২০২৫ Maria Enterprise (unbalanced fix!), ২০২৪ Khan Enterprise, ২০১৯ Ahmed & Sons!"
      },
      {
        id: "ac_mgmt",
        topic: "Management: Planning, Functions, Principles (Fayol) & Maslow",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q1", "2024(35)": "Q2, Q3", "2024(40)": "Q2, Q3", "2023": "Q2, Q3", "2022": "Q2, Q3", "2021": "Q3", "2020": "Q3", "2019": "Q3", "2018": "Q3", "2017": "Q2, Q3" },
        total: "10/10",
        note: "১০/১০ সেটে ১০০%! ২০২৩–২৫ টানা Maslow's Hierarchy + Planning / Fayol!"
      },
      {
        id: "ac_cashbook",
        topic: "Double-Column Cash Book (Practical + Theory)",
        tier: "S",
        recentHot: true,
        hits: { "2025": "Q6b", "2024(35)": "—", "2024(40)": "Q5", "2023": "—", "2022": "—", "2021": "—", "2020": "—", "2019": "—", "2018": "—", "2017": "—" },
        total: "2/10",
        note: "২০২৪-এ থিওরি (Q5) এবং ২০২৫-এ সরাসরি অংক (Rafi & Co Q6b) — নতুন হট ট্রেন্ড!"
      },
      {
        id: "ac_worksheet",
        topic: "10-Column Worksheet & Financial Statements (IS, OE, BS)",
        tier: "A",
        recentHot: true,
        hits: { "2025": "Q5a(def)", "2024(35)": "—", "2024(40)": "Q6", "2023": "Q6", "2022": "—", "2021": "Q4b-c", "2020": "—", "2019": "Q5b(ii)", "2018": "Q6", "2017": "—" },
        total: "5/10",
        note: "২০২৪ Luna ও ২০২৩ Polina হুবহু একই সংখ্যা! ২০২৫-এ শুধু সংজ্ঞা এসেছে — ২০২৬-এ ফিরতে পারে!"
      },
      {
        id: "ac_layout",
        topic: "Factory Location & Plant Layout (Product vs Process)",
        tier: "A",
        recentHot: true,
        hits: { "2025": "Q3", "2024(35)": "—", "2024(40)": "—", "2023": "—", "2022": "—", "2021": "—", "2020": "—", "2019": "—", "2018": "—", "2017": "—" },
        total: "1/10",
        note: "২০২৫-এ পুরো Q3 (১০ মার্কস!) নতুন এসেছে — ২০২৬-এ রিপিট হওয়ার চান্স বেশি।"
      },
      {
        id: "ac_cvp_cost",
        topic: "Cost Terms & CVP / Break-Even Point (BEP) Analysis",
        tier: "A",
        recentHot: true,
        hits: { "2025": "—", "2024(35)": "Q6", "2024(40)": "—", "2023": "Q4", "2022": "Q6", "2021": "Q6", "2020": "Q6", "2019": "Q6", "2018": "—", "2017": "Q5" },
        total: "7/10",
        note: "৭/১০ সেটে! ২০২৫-এ বাদ গেছে — ২০২৬-এ BEP অংক ফেরার সবচেয়ে বড় প্রার্থী!"
      },
      {
        id: "ac_tabular",
        topic: "Accounting Equation & Tabular Analysis",
        tier: "B",
        recentHot: false,
        hits: { "2025": "—", "2024(35)": "—", "2024(40)": "—", "2023": "Q5b", "2022": "—", "2021": "Q4a", "2020": "Q4", "2019": "Q4b", "2018": "—", "2017": "Q4a" },
        total: "5/10",
        note: "A = L + OE ছক; খুব সহজ ব্যাকআপ অংক।"
      }
    ],
    top10: [
      {
        id: "ac_p1", rank: 1, tier: "S", marks: "6–7",
        question: "Describe the purpose/uses of accounting and journalize a month's transactions (e.g., cash invested, rent, credit purchase, cash/credit sales, drawings, creditor payment, salary).",
        reason: "১০/১০ সেটে ১০০%! ২০২৫ Q4 (Mr. Hamid), ২০২৪ Q4 (Ahamed Computers)।",
        solutionKey: "Debit↑: Assets, Expenses, Drawings. Credit↑: Liabilities, Capital/Equity, Revenue. Always match total Dr = total Cr per entry with brief narration."
      },
      {
        id: "ac_p2", rank: 2, tier: "S", marks: "6.5–7",
        question: "Correct an unbalanced Trial Balance where Debits and Credits are placed on the wrong sides (e.g., Maria Enterprise 2025), OR prepare a Trial Balance from account balances (Khan Enterprise 2024).",
        reason: "৮/১০ সেটে এসেছে! ২০২৫ Q5 ও ২০২৪ Q5 — টানা ২ বছর!",
        solutionKey: "Dr side: Cash, Bank, A/R, Inventory, Prepaid Ins, Fixed Deposit, Drawings, Purchase, Rent/Utility/Ent/Salary Exp. Cr side: Capital, A/P, Salary Payable, Sales Revenue. Verify Dr Total == Cr Total!"
      },
      {
        id: "ac_p3", rank: 3, tier: "S", marks: "8.75 / 10",
        question: "Define Planning & its steps, Fayol's principles / levels of management, and explain Maslow's Hierarchy of Needs Theory.",
        reason: "১০/১০ সেটে ১০০%! ২০২৩–২০২৫ টানা ৩ বছর Maslow's 5 needs + Planning/Management!",
        solutionKey: "Maslow (bottom→top): (1) Physiological, (2) Safety, (3) Social/Belonging, (4) Esteem, (5) Self-Actualization. Planning steps: Objectives → Premises → Alternatives → Evaluate → Select → Implement → Review."
      },
      {
        id: "ac_p4", rank: 4, tier: "S", marks: "8.75 / 10",
        question: "Define Organization & differentiate Private Ltd vs Public Ltd Company. Explain relationship among Commerce, Industry & Business and common features of a business.",
        reason: "১০/১০ সেটে ১০০%! Section A-র সবচেয়ে কমন প্রথম প্রশ্ন (২০২৫ Q2, ২০২৪ Q1, ২০২৩ Q1)।",
        solutionKey: "Private Ltd: 2–50 members, shares not public, 'Ltd'. Public Ltd: min 7 max unlimited, shares traded publicly, 'PLC'. Business = Industry (production) + Commerce (distribution + aids to trade)."
      },
      {
        id: "ac_p5", rank: 5, tier: "S", marks: "6–7",
        question: "State key steps of Accounting Cycle & prepare a Double-Column Cash Book (Cash & Bank columns) handling contra entries ('C'), cheques & bank charges.",
        reason: "২০২৫ Q6 (Rafi & Co) + ২০২৪(40) Q5 — নতুন ট্রেন্ড, ২০২৬-এও অত্যন্ত গুরুত্বপূর্ণ!",
        solutionKey: "Contra entry ('C'): Cash deposited to bank (Dr Bank / Cr Cash) or withdrawn for office use (Dr Cash / Cr Bank). Credit purchase (office equip on credit) is NOT entered in Cash Book!"
      },
      {
        id: "ac_p6", rank: 6, tier: "A", marks: "7–8.75",
        question: "Compute Break-Even Point (units & Tk), Contribution Margin & CM Ratio, Margin of Safety, Estimated Profit & Target Profit Sales Volume (CVP Analysis).",
        reason: "৭/১০ সেটে এসেছে! ২০২৫-এ স্কিপ হওয়ায় ২০২৬-এ কামব্যাকের সর্বোচ্চ সম্ভাবনা!",
        solutionKey: "CM/unit = SP − VC | CM Ratio = CM/SP | BEP(u) = FC/CM | BEP(Tk) = FC/CM Ratio | MoS = Actual − BEP | Target Sales(u) = (FC + Target Profit)/CM."
      },
      {
        id: "ac_p7", rank: 7, tier: "A", marks: "8.75 / 10",
        question: "Given an unadjusted Trial Balance and 4 adjustments (expired insurance, supplies on hand, monthly depreciation, accrued interest), prepare a 10-Column Worksheet, Income Statement, OE & Balance Sheet.",
        reason: "২০২৪(40) Q6 (Luna) ও ২০২৩ Q6 (Polina) হুবহু একই সংখ্যা! ২০২৫-এ worksheet def এসেছে।",
        solutionKey: "Adjustments: (i) Dr Ins Exp / Cr Prepaid Ins; (ii) Dr Supplies Exp / Cr Supplies (diff used); (iii) Dr Dep Exp / Cr Accum Dep; (iv) Dr Int Exp / Cr Int Payable."
      },
      {
        id: "ac_p8", rank: 8, tier: "A", marks: "8.75 / 10",
        question: "Discuss factors determining the location of a factory. Explain different types of plant layout & key advantages of Process Layout.",
        reason: "২০২৫-এ পুরো Q3 (১০ মার্কস!) — নতুন সিলেবাসের বড় ফোকাস।",
        solutionKey: "Location factors: raw materials, market, labor, power/utilities, transport, land cost, govt policy. Layouts: Product (line), Process (functional), Fixed-position, Cellular."
      },
      {
        id: "ac_p9", rank: 9, tier: "B", marks: "4–5",
        question: "Short notes on cost classifications: Variable vs Fixed, Direct vs Indirect, Product vs Period, Opportunity vs Sunk, Manufacturing vs Non-Manufacturing costs.",
        reason: "২০২৪(35) Q6 পুরো ৮.৭৫ মার্কস ও ২০২৩ Q4a (5m)!",
        solutionKey: "Variable changes in total w/ output; Fixed constant in total. Opportunity = next best foregone benefit. Sunk = past irrecoverable cost (irrelevant for decisions)."
      },
      {
        id: "ac_p10", rank: 10, tier: "B", marks: "5–6",
        question: "Prepare a Tabular Analysis showing the effect of transactions on the basic Accounting Equation (Assets = Liabilities + Owner's Equity).",
        reason: "৫/১০ সেটে এসেছে (২০২৩ Q5b, ২০২১ Q4a, ২০২০ Q4b, ২০১৯ Q4b)।",
        solutionKey: "Columns: Cash, A/R, Supplies, Equipment = A/P, Notes Payable, Capital. Verify total Assets == total Liabilities + OE after every row!"
      }
    ],
    roadmap: [
      { step: 1, title: "Journalizing + Trial Balance Correction + Cash Book", tier: "S", estHours: "৩ ঘণ্টা", whyFirst: "Section B-র পুরো ২টি অংক এখান থেকেই নিশ্চিত (১৭.৫ মার্কস)!", topicsCovered: "Dr/Cr rules, Maria/Khan TB, Rafi Double-Column Cash Book" },
      { step: 2, title: "Business/Industry/Company + Planning & Maslow", tier: "S", estHours: "২ ঘণ্টা", whyFirst: "Section A-তে ১০/১০ সেটেই নিশ্চিত (১৭.৫ মার্কস)!", topicsCovered: "Commerce/Industry, Pvt vs Pub Ltd, Planning steps, Maslow" },
      { step: 3, title: "CVP / Break-Even Analysis (Comeback Alert!)", tier: "A", estHours: "১.৫ ঘণ্টা", whyFirst: "৭/১০ সেটে এসে ২০২৫-এ স্কিপ — ২০২৬-এ ফিরতে পারে!", topicsCovered: "CM, CM Ratio, BEP, Margin of Safety, Target Profit" },
      { step: 4, title: "10-Column Worksheet & Financial Statements", tier: "A", estHours: "১.৫ ঘণ্টা", whyFirst: "২০২৩ ও ২০২৪-এ হুবহু একই অংক রিপিট!", topicsCovered: "Luna/Polina 4 adjustments, IS, OE, BS" },
      { step: 5, title: "Factory Location, Plant Layout & Cost Terms", tier: "A", estHours: "১ ঘণ্টা", whyFirst: "২০২৫ Q3 + ২০২৪ Q6 — সহজ থিওরি ব্যাকআপ।", topicsCovered: "Product vs Process layout, Sunk/Opportunity/Period costs" }
    ],
    pastPapers: [
      {
        year: "2025",
        meta: "40 / 35 Marks • 2 Hours • Affiliated Colleges (হুবহু একই প্রশ্ন)",
        questions: [
          "1. (a) Define planning. (b) Steps in planning. (c) Five needs as per Maslow's Hierarchy of Needs Theory.",
          "2. (a) Define organization; Private Ltd vs Public Ltd Company. (b) Relationship among Commerce, Industry & Business. (c) Common features of a business.",
          "3. (a) Factors determining location of a factory. (b) Different types of plant layout. (c) Key advantages of Process layout.",
          "4. (a) Purpose of accounting. (b) Journalize Mr. Hamid's shoe store (Sep 2026: invest 150k, rent 10k, purchase 30k credit, ad 2k, sales 15k credit, withdraw 2k, pay Kalam, salary 5k).",
          "5. (a) Define worksheet. (b) Correct the unbalanced Trial Balance of Maria Enterprise (Jun 30, 2026 — 16 accounts, wrong Dr 1,76,000 vs Cr 2,26,000).",
          "6. (a) Key steps in Accounting Cycle. (b) Double-Column Cash Book for Rafi & Co (June 2026: 9 cash/bank/cheque transactions)."
        ]
      },
      {
        year: "2024 (40m & 35m)",
        meta: "2 Separate Sets • 2 Hours • Affiliated Colleges",
        questions: [
          "[Both] Business & features; types of industry; commerce vs industry.",
          "[35m] Management & functions; human vs technical skills; manager functions; HRM; motivational factors.",
          "[40m] Motivation & Maslow's hierarchy; principles of management; levels of management.",
          "[Both] Accounting & uses; Journalize Ahamed Computers (Jan 2025: 9 software firm transactions).",
          "[35m] Trial Balance & prepare for Khan Enterprise. [35m] Short notes (any 4): Variable/Fixed, Direct/Indirect, Product/Period, Opportunity/Sunk, Mfg/Non-mfg.",
          "[40m] Cash book = journal & ledger; cash vs trade discount; features. [40m] Luna Answering Service: 4 adjustments → worksheet, IS, OE, BS."
        ]
      },
      {
        year: "2023",
        meta: "40 Marks • 2 Hours • Session 2021–22 & 2020–21",
        questions: [
          "1. Business, industry & various types of industries.",
          "2. Principles of management & levels of management.",
          "3. Motivation & importance; Maslow's Need Hierarchy Theory.",
          "4. Variable vs fixed cost statement; applications of CVP analysis.",
          "5. Users of accounting info; Tabular analysis for Alpha IT CO (May 2023, 8 transactions).",
          "6. Polina Answering Service (Aug 31, 2023 — exact same figures as 2024 Luna) → worksheet, IS, OE, BS."
        ]
      }
    ]
  }
};
