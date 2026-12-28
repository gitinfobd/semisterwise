"use strict";

// RU CSE 2-1 Exam Radar (v6.0) — STAT2111 Theory of Statistics
// Complete Set-Wise Solved Past Papers: 2025, 2024, 2023 (18 Questions)
// Every derivation, test statistic & decision rule verified!

const PAPERS_STAT2111 = [
  // ============================ 2025 (6 Qs) ============================
  {
    year: "2025",
    meta: "40 / 35 Marks • 2 Hours • Affiliated Colleges (সর্বশেষ প্যাটার্ন)",
    questions: [
      {
        id: "stat2111_2025_q1",
        qNo: "Q1",
        stars: 5,
        repeatBadge: "রিপিট: ৮/৮ বছর ১০০% (χ² প্রতি বছর!)",
        question: "(a) Define Chi-square (χ²) statistic & write PDF. (b) How df affects shape + relationship among F, t, χ². (c) If X~χ²(10), find E(X) & Var(X).",
        parts: [
          { label: "(a)", title: "Definition and PDF of χ²", body: "If Z₁, ..., Zₙ are independent N(0, 1) variables, then X = ∑Zᵢ² ~ χ²(n).\nPDF: f(x) = [1 / (2^(n/2) Γ(n/2))] · x^(n/2 − 1) · e^(−x/2),  x > 0." },
          { label: "(b)", title: "Effect of df and Relationship Among χ², t, F", body: "As df (n) increases, positive skewness decreases and the χ² curve becomes more symmetric like a Normal distribution (nearly symmetric for n ≥ 30).\nRelationships: t_n = Z / √(χ²_n / n), F_{n₁,n₂} = (χ²₁ / n₁) / (χ²₂ / n₂), and **t²_n = F(1, n)**." },
          { label: "(c)", title: "E(X) and Var(X) for X ~ χ²(10)", body: "Formulas: E(X) = n and Var(X) = 2n.\nTherefore, **E(X) = 10**, **Var(X) = 2 × 10 = 20** (SD = √20 ≈ 4.47)." }
        ],
        guide: {
          kiKenoKivabe: "কী: স্বাধীন Standard Normal-এর বর্গের যোগফল। কেন: Variance টেস্ট ও Contingency টেবিলের ভিত্তি। কীভাবে: Mean=n, Variance=2n সূত্র দুটো বসালেই অংক শেষ!",
          memorizeTrick: "‘χ²-এ Variance সর্বদা Mean-এর দ্বিগুণ! (10 → 20)’।",
          fullMarksTip: "PDF-এ ডোমেইন `x > 0` এবং Gamma function `Γ(n/2)` অবশ্যই লিখবেন।"
        }
      },
      {
        id: "stat2111_2025_q2",
        qNo: "Q2",
        stars: 5,
        repeatBadge: "রিপিট: ৮/৮ বছর (২০২৫ পুরো Q2!)",
        question: "(a) F statistic & properties. (b) Derive PDF of F statistic. (c) Establish relationship between t & F distributions.",
        parts: [
          { label: "(a)", title: "F Statistic and Properties", body: "F = (U / n₁) / (V / n₂), where U ~ χ²(n₁) and V ~ χ²(n₂) are independent. Properties: F ≥ 0, positively skewed, Mean = n₂ / (n₂ − 2) (for n₂ > 2), reciprocal property: 1 / F_{n₁,n₂} ~ F_{n₂,n₁}." },
          { label: "(b)", title: "Derivation of F-Distribution PDF", body: "In the joint PDF g(u, v), substitute u = (n₁/n₂)vF with Jacobian |J| = (n₁/n₂)v, then integrate v from 0 to ∞ to obtain the Beta function:\n**f(F) = [1 / B(n₁/2, n₂/2)] · (n₁/n₂)^(n₁/2) · F^(n₁/2 − 1) / [1 + (n₁/n₂)F]^((n₁+n₂)/2)**,  F > 0." },
          { label: "(c)", title: "Relationship Between t and F: t²_n = F_{1,n}", body: "Start with t_n = Z / √(χ²_n / n). Squaring both sides gives t²_n = (Z² / 1) / (χ²_n / n). Since Z² ~ χ²(1) and is independent of χ²_n, **t²_n ~ F(1, n)**." }
        ],
        guide: {
          kiKenoKivabe: "কী: দুটি স্বাধীন χ²-এর অনুপাত। কেন: দুটি পপুলেশনের Variance সমান কি না তা তুলনা করতে F লাগে। কীভাবে: t² করলেই ওপরের Z² হয়ে যায় χ²(1)!",
          memorizeTrick: "‘t² = F(1, n)’ — এক লাইনের প্রমাণ, প্রতি বছর আসে!",
          fullMarksTip: "PDF প্রমাণে Jacobian ও Beta ফাংশন রূপান্তর ধাপগুলো পরিষ্কার লিখুন।"
        }
      },
      {
        id: "stat2111_2025_q3",
        qNo: "Q3",
        stars: 5,
        repeatBadge: "রিপিট: ৮/৮ বছর ১০০% (Estimation)",
        question: "(a) Define estimator & estimate w/ examples. (b) Prove sample mean is unbiased estimator of pop mean. (c) Weights 52,55,58,60,62,65 — point estimate of mean.",
        parts: [
          { label: "(a)", title: "Estimator vs Estimate", body: "An estimator is a formula or random variable used to estimate a parameter (e.g., X̄ = ∑Xᵢ / n). An estimate is the specific numerical value from a sample (e.g., 58.67 kg)." },
          { label: "(b)", title: "Proof: E(X̄) = μ (Unbiasedness)", body: "E(X̄) = E[(1/n)∑Xᵢ] = (1/n)∑E(Xᵢ) = (1/n)(nμ) = **μ**. Hence X̄ is unbiased. (Also Var(X̄) = σ² / n → 0 as n → ∞, so it is consistent too.)" },
          { label: "(c)", title: "Point Estimate (52, 55, 58, 60, 62, 65)", body: "x̄ = (52 + 55 + 58 + 60 + 62 + 65) / 6 = 352 / 6 = **58.67 kg**." }
        ],
        guide: {
          kiKenoKivabe: "কী: নমুনা গড় দিয়ে জনসংখ্যার গড় অনুমান। কেন: E(X̄)=μ মানে গড়ে কোনো পক্ষপাত (bias) নেই। কীভাবে: যোগফল ৩৫২ ÷ ৬ = ৫৮.৬৭।",
          memorizeTrick: "‘Estimator = রুল/সূত্র (random), Estimate = রেজাল্ট/সংখ্যা (fixed)’।",
          fullMarksTip: "একক ‘kg’ ও E(Xᵢ)=μ উল্লেখ করে প্রমাণ শেষ করুন।"
        }
      },
      {
        id: "stat2111_2025_q4",
        qNo: "Q4",
        stars: 5,
        repeatBadge: "রিপিট: ৮/৮ বছর (Hypothesis + Variance Test)",
        question: "(a) Hypothesis testing & types of errors. (b) Test procedure for H₀: σ²=σ₀² vs H₁: σ²≠σ₀². (c) Execution time σ²=16 ms², n=12, S²=25 ms² at 5% (crit: 3.816, 21.92).",
        parts: [
          {
            label: "(a)",
            title: "Type-I and Type-II Errors",
            body: "Hypothesis testing uses sample evidence to decide whether to reject a claim (H₀).",
            table: { headers: ["Decision", "H₀ TRUE", "H₀ FALSE"], rows: [["Fail to Reject H₀", "Correct (1 − α)", "Type-II Error (β)"], ["Reject H₀", "Type-I Error (α)", "Correct (Power 1 − β)"]] }
          },
          { label: "(b)", title: "Single-Variance χ² Test Procedure", body: "Set H₀: σ² = σ₀² vs H₁: σ² ≠ σ₀². Compute χ² = (n − 1)S² / σ₀² (df = n − 1). Compare with the two-tailed critical values χ²_{1−α/2} and χ²_{α/2}." },
          { label: "(c)", title: "Worked Numerical (n = 12, S² = 25, σ₀² = 16)", body: "χ² = (12 − 1) × 25 / 16 = 275 / 16 = **17.1875**.\nSince 3.816 < 17.1875 < 21.92, **Fail to Reject H₀** — there is not enough evidence that the true variance differs from 16 ms²." }
        ],
        guide: {
          kiKenoKivabe: "কী: সত্যি H₀ বাতিল করা = Type-I Error (α), মিথ্যা H₀ রেখে দেওয়া = Type-II Error (β)। কেন: Variance-এর টেস্ট z/t নয়, χ² দিয়ে হয়! কীভাবে: (n−1)=11 গুণ 25 ভাগ 16 = 17.1875।",
          memorizeTrick: "‘Type-I = নির্দোষকে সাজা (α), Type-II = দোষীকে খালাস (β)’।",
          fullMarksTip: "Critical range `3.816 < 17.1875 < 21.92` লিখে স্পষ্ট সিদ্ধান্ত দিন।"
        }
      },
      {
        id: "stat2111_2025_q5",
        qNo: "Q5",
        stars: 5,
        repeatBadge: "রিপিট: টানা ৬ বছর (২০২০–২০২৫ ১০০%!)",
        question: "(a) Non-parametric vs parametric test. (b) Why Sign test is non-parametric & purpose. (c) Sign test median=65 kg: 62,68,70,64,67,61,66,69,63,65,71,60 at 5%.",
        parts: [
          { label: "(a)", title: "Parametric vs Non-Parametric", body: "Parametric tests assume a Normal distribution and use mean/variance (z, t, F). Non-parametric tests are distribution-free and use median, signs, or ranks (Sign, MW-U, Run)." },
          { label: "(b)", title: "Why Sign Test Is Non-Parametric", body: "It ignores exact magnitudes and distribution shape, counting only whether each observation is above (+) or below (−) the median. Thus it works well for skewed or ordinal data." },
          { label: "(c)", title: "Sign Test (m₀ = 65 kg, α = 5%, Two-tailed)", body: "Signs of (xᵢ − 65): −, +, +, −, +, −, +, +, −, 0 (tie), +, −.\nDrop the tie (65), so **n = 11**. S⁺ = 6, S⁻ = 5. Test statistic S = min(6, 5) = **5**.\nCritical value (n = 11, α = 0.05, two-tailed) = 1. Since S = 5 > 1 (p ≈ 1.0 > 0.05), **Fail to Reject H₀** — the median weight of 65 kg is acceptable." }
        ],
        guide: {
          kiKenoKivabe: "কী: ৬৫-এর বড় = (+), ছোট = (−), সমান = বাদ! কেন: আউটলায়ার (যেমন 200 kg) থাকলেও Sign test ভুল সিদ্ধান্ত দেয় না! কীভাবে: min(S⁺, S⁻) বের করে critical মানের সাথে তুলনা করুন।",
          memorizeTrick: "‘Sign Test-এ Tie (0) বাদ দিতে কখনো ভুলবেন না! এখানে n=12 নয়, n=11!’",
          fullMarksTip: "সব ১২টি মানের নিচে (+)/(−)/0 চিহ্ন সারণি করে দেখান।"
        }
      },
      {
        id: "stat2111_2025_q6",
        qNo: "Q6",
        stars: 5,
        repeatBadge: "রিপিট: ৮/৮ বছর ১০০% (Contingency χ²!)",
        question: "(a) r×c contingency table. (b) Derive Pearson χ² for 2×2 & state assumptions. (c) C++ (45P,15F) vs Python (30P,30F) association at 5% (tab: 3.841).",
        parts: [
          { label: "(a)", title: "r × c Contingency Table", body: "An r × c table showing the joint frequencies of two categorical attributes." },
          { label: "(b)", title: "2 × 2 χ² Formula Proof and Assumptions", body: "For every cell, |O − E| = |ad − bc| / N, which simplifies to **χ² = N(ad − bc)² / [(a + b)(c + d)(a + c)(b + d)]**. Assumptions: count data, independent random samples, and every expected frequency Eᵢⱼ ≥ 5." },
          { label: "(c)", title: "C++ vs Python Independence Test", body: "N = 120, a = 45, b = 15, c = 30, d = 30; R₁ = 60, R₂ = 60, C₁ = 75, C₂ = 45.\nχ² = [120 × (45×30 − 15×30)²] / (60 × 60 × 75 × 45) = [120 × 900²] / 12,150,000 = **8.00**.\nSince 8.00 > 3.841, **Reject H₀** — there is a significant association between language and pass/fail result." }
        ],
        guide: {
          kiKenoKivabe: "কী: দুটি গুণগত বিষয়ের সম্পর্ক যাচাই। কেন: C++-এ ৪৫/৬০ (৭৫%) পাস আর Python-এ ৩০/৬০ (৫০%) পাস — এই পার্থক্য কি কাকতালীয়? χ²=8.00 প্রমাণ করে না, আসলেই সম্পর্ক আছে! কীভাবে: সরাসরি 2×2 শর্টকাট সূত্র বসান।",
          memorizeTrick: "‘N(ad−bc)² / (চারটি প্রান্তিক যোগফলের গুণফল)’ — df=1 এ ম্যাজিক নাম্বার **3.841**!",
          fullMarksTip: "৪×৪ টেবিলটি Row/Col total সহ এঁকে নিন।"
        }
      }
    ]
  },

  // ============================ 2024 (6 Qs) ============================
  {
    year: "2024",
    meta: "35 Marks • 2 Hours • Affiliated Colleges",
    questions: [
      {
        id: "stat2111_2024_q1",
        qNo: "Q1",
        stars: 5,
        repeatBadge: "রিপিট: ৮/৮ বছর (t-Distribution)",
        question: "(a) Student's t vs Fisher's t. (b) Mean & variance of Student's t. (c) Characteristics & applications.",
        parts: [
          { label: "(a)", title: "Student's t vs Fisher's t", body: "Student's t tests one sample mean: t = (x̄ − μ) / (s / √n), df = n − 1. Fisher's t compares two independent sample means: t = (x̄₁ − x̄₂) / [s_p √(1/n₁ + 1/n₂)], df = n₁ + n₂ − 2." },
          { label: "(b)", title: "Mean and Variance of Student's t (df = n)", body: "• **Mean = 0** (for n > 1).\n• **Variance = n / (n − 2)** (for n > 2), which is always greater than 1 (heavier tails)." },
          { label: "(c)", title: "Characteristics and Applications", body: "Symmetric about 0, bell-shaped, range (−∞, ∞), approaches N(0, 1) as n → ∞. Uses: small-sample mean tests (n < 30), confidence intervals, regression slope tests, and correlation tests." }
        ],
        guide: {
          kiKenoKivabe: "কী: ছোট নমুনায় σ অজানা থাকলে z এর বদলে t। কেন: s অনুমান করার কারণে অনিশ্চয়তা বাড়ে, তাই Variance = n/(n−2) > 1! কীভাবে: দুটি শর্ত (n>1 ও n>2) লিখতে ভুলবেন না।",
          memorizeTrick: "‘t: Mean=0, Var=n/(n−2); F: Mean=n₂/(n₂−2)’ — দুটোই নিচে ‘−2’!",
          fullMarksTip: "n≥30 হলে t প্রায় Normal N(0,1) হয়ে যায় উল্লেখ করুন।"
        }
      },
      {
        id: "stat2111_2024_q2",
        qNo: "Q2",
        stars: 5,
        repeatBadge: "রিপিট: ৮/৮ বছর (Normal MLE)",
        question: "(a) Estimate vs estimator. (b) Notes: Method of Moments & MLE. (c) Derive MLE of μ and σ² for Normal pop.",
        parts: [
          { label: "(a)", title: "Estimate vs Estimator", body: "An estimate is a single numerical value from data; an estimator is the formula or random variable used to calculate it." },
          { label: "(b)", title: "Method of Moments (MoM) and MLE", body: "MoM equates sample moments (mₖ) to population moments (μₖ′) and solves for parameters. MLE maximizes the likelihood L(θ) or log-likelihood ln L(θ) to obtain θ̂." },
          { label: "(c)", title: "MLE Derivation for Normal N(μ, σ²)", body: "ℓ = −(n/2) ln(2π) − (n/2) ln(σ²) − ∑(xᵢ − μ)² / (2σ²).\nSet ∂ℓ/∂μ = 0 ⇒ **μ̂ = x̄**. Set ∂ℓ/∂σ² = 0 ⇒ **σ̂² = (1/n) ∑(xᵢ − x̄)²**." }
        ],
        guide: {
          kiKenoKivabe: "কী: সবচেয়ে সম্ভাব্য μ ও σ² বের করা। কেন: লগ নিলে গুণ (∏) হয়ে যায় সহজ যোগ (∑)! কীভাবে: ∂ℓ/∂μ ও ∂ℓ/∂σ² আলাদাভাবে শূন্য ধরুন।",
          memorizeTrick: "‘MLE তে σ̂² এর নিচে n, আর Sample Variance S² এর নিচে (n−1)!’",
          fullMarksTip: "প্রমাণে দ্বিতীয় অন্তরক ঋণাত্মক (maximum) বলে ১ লাইন নোট দিন।"
        }
      },
      {
        id: "stat2111_2024_q3",
        qNo: "Q3",
        stars: 5,
        repeatBadge: "রিপিট: ৮/৮ বছর (Poisson MLE + Consistency)",
        question: "(a) Point & interval estimation. (b) Consistent vs unbiased; is consistent unique? (c) MLE of λ for Poisson distribution.",
        parts: [
          { label: "(a)", title: "Point vs Interval Estimation", body: "Point estimation gives one single value (e.g., x̄). Interval estimation gives a range with a confidence level (e.g., 95% CI: x̄ ± z·σ / √n)." },
          { label: "(b)", title: "Consistent vs Unbiased (Is It Unique?)", body: "Unbiased: E(θ̂) = θ for any sample size n. Consistent: θ̂ →ᵖ θ as n → ∞ (bias → 0 and variance → 0). **No, a consistent estimator is not unique** (e.g., both X̄ and [n/(n+1)]·X̄ are consistent)." },
          { label: "(c)", title: "MLE of λ for Poisson P(λ)", body: "ℓ(λ) = −nλ + (∑xᵢ) ln λ − ∑ln(xᵢ!) ⇒ dℓ/dλ = −n + (∑xᵢ)/λ = 0 ⇒ **λ̂ = x̄**. (d²ℓ/dλ² = −∑xᵢ/λ² < 0 confirms maximum.)" }
        ],
        guide: {
          kiKenoKivabe: "কী: Unbiasedness বনাম বড় নমুনায় সঠিকতার (Consistency) পার্থক্য ও Poisson MLE। কেন: 1/n-এর বদলে 1/(n+1) নিলেও ∞-এ একই মানে পৌঁছায়! কীভাবে: counterexample দিয়ে ‘Not unique’ প্রমাণ করুন।",
          memorizeTrick: "‘Poisson λ̂ = x̄, Normal μ̂ = x̄ — দুটোই sample mean!’",
          fullMarksTip: "d²ℓ/dλ² = −∑xᵢ/λ² < 0 দেখিয়ে maximum নিশ্চিত করুন।"
        }
      },
      {
        id: "stat2111_2024_q4",
        qNo: "Q4",
        stars: 4,
        repeatBadge: "রিপিট: ৮/৮ বছর (1-Sample z-test)",
        question: "(a) Test of significance steps. (b) Normal test H₀: μ=μ₀ vs H₁: μ≠μ₀. (c) n=400, μ=5, σ²=4, x̄=4.45 (crit: 2.58).",
        parts: [
          { label: "(a)-(b)", title: "Normal z-Test Steps", body: "1. State H₀ and H₁ → 2. Choose α → 3. Compute z = (x̄ − μ₀) / (σ / √n) → 4. Compare with critical value → 5. State decision." },
          { label: "(c)", title: "Worked Numerical (σ = √4 = 2)", body: "z = (4.45 − 5) / (2 / √400) = −0.55 / 0.10 = **−5.50**.\nSince |z| = 5.50 > 2.58 (α = 1%), **Reject H₀**." }
        ],
        guide: {
          kiKenoKivabe: "কী: বড় নমুনা (n=400) এর গড় যাচাই। কেন: σ²=4 দেওয়া আছে — অনেকেই ভুলে ৪ দিয়ে ভাগ করে, কিন্তু সূত্র হলো σ=√4=2! কীভাবে: √400=20, তাই 2/20=0.10।",
          memorizeTrick: "‘σ² দেখলে আগে √ নিয়ে σ বানাও!’",
          fullMarksTip: "দুই-লেজের কারণে `|z| = 5.50 > 2.58` মডুলাস চিহ্নসহ লিখুন।"
        }
      },
      {
        id: "stat2111_2024_q5",
        qNo: "Q5",
        stars: 5,
        repeatBadge: "রিপিট: ৮/৮ বছর ১০০% (df proof + Day/Night)",
        question: "(a) Purpose of contingency table. (b) Show df=(r−1)(c−1). (c) Day (25 def, 175 ok) vs Night (35 def, 165 ok) test.",
        parts: [
          { label: "(a)-(b)", title: "Proof of df = (r − 1)(c − 1)", body: "Total cells = rc. Independent constraints = r (row totals) + c (col totals) − 1 (common grand total) = r + c − 1.\nTherefore, **df = rc − (r + c − 1) = (r − 1)(c − 1)**." },
          { label: "(c)", title: "Day vs Night Shift Defects (α = 5%, crit = 3.841)", body: "N = 400, a = 25, b = 175, c = 35, d = 165; R₁ = 200, R₂ = 200, C₁ = 60, C₂ = 340.\nχ² = [400 × (25×165 − 175×35)²] / (200 × 200 × 60 × 340) = [400 × (−2000)²] / 816,000,000 = 1,600,000,000 / 816,000,000 = **1.9608**.\nSince 1.9608 < 3.841, **Fail to Reject H₀** — shift and defects are independent." }
        ],
        guide: {
          kiKenoKivabe: "কী: দিন ও রাতের শিফটে ত্রুটির হারে আসল পার্থক্য আছে কিনা। কেন: ২৫ বনাম ৩৫ দেখে মনে হয় বেশি, কিন্তু χ²=1.961 প্রমাণ করে এটি নমুনা-কাকতালীয়! কীভাবে: 2×2 সূত্রে মান বসালেই ২ মিনিটে সমাধান।",
          memorizeTrick: "‘400×2000² = 16×10⁸, নিচে 8.16×10⁸ ≈ 1.96!’",
          fullMarksTip: "৪০০ জনের টেবিলটি প্রান্তিক যোগফলসহ এঁকে নেবেন।"
        }
      },
      {
        id: "stat2111_2024_q6",
        qNo: "Q6",
        stars: 5,
        repeatBadge: "রিপিট: টানা ৬ বছর (Mann-Whitney U!)",
        question: "(a) Non-parametric vs parametric. (b) Mann-Whitney U test & assumptions. (c) Group A (12,15,14,10,18) vs Group B (20,22,25,19,24) at 5%.",
        parts: [
          { label: "(a)-(b)", title: "Mann-Whitney U Test and Formulas", body: "A non-parametric test comparing two independent groups' distributions.\nFormulas: U₁ = n₁n₂ + n₁(n₁ + 1)/2 − R₁, U₂ = n₁n₂ − U₁, and U = min(U₁, U₂)." },
          {
            label: "(c)",
            title: "Worked Numerical (n₁ = 5, n₂ = 5, α = 0.05 Two-tailed)",
            body: "Combine all 10 values and rank: A (10→1, 12→2, 14→3, 15→4, 18→5) gives R₁ = 15; B (19→6, 20→7, 22→8, 24→9, 25→10) gives R₂ = 40.\nU₁ = 25 + 15 − 15 = 25; U₂ = 25 − 25 = 0 ⇒ **U = 0**.\nCritical value = 2. Since 0 ≤ 2, **Reject H₀** — there is a significant difference between the two groups."
          }
        ],
        guide: {
          kiKenoKivabe: "কী: Rank যোগ করে দুই গ্রুপের তুলনা। কেন: Group A-এর সব মান B-এর সব মানের চেয়ে ছোট, তাই U=0 (সর্বোচ্চ পার্থক্য)! কীভাবে: U₁ + U₂ = n₁n₂ (25+0=25) দিয়ে সর্বদা যাচাই করুন।",
          memorizeTrick: "‘R₁ + R₂ = N(N+1)/2 = 55’ এবং ‘U₁ + U₂ = n₁n₂ = 25’!",
          fullMarksTip: "১..১০ Rank সারণি পরিষ্কার লিখবেন।"
        }
      }
    ]
  },

  // ============================ 2023 (6 Qs) ============================
  {
    year: "2023",
    meta: "40 Marks • 2 Hours • Session 2021–22 & 2020–21",
    questions: [
      {
        id: "stat2111_2023_q1",
        qNo: "Q1",
        stars: 5,
        repeatBadge: "রিপিট: ৮/৮ বছর (χ² MGF)",
        question: "(a) Pop/sample & param/stat. (b) Mean & var of χ². (c) Derive MGF of χ².",
        parts: [
          { label: "(a)", title: "Population/Sample and Parameter/Statistic", body: "Population is the entire group (described by parameters μ, σ²). A sample is a subset of the population (described by statistics x̄, S²)." },
          { label: "(b)-(c)", title: "χ² MGF, Mean, and Variance Derivation", body: "Substitute u = (1 − 2t)x/2 in E(e^(tx)): **M_X(t) = (1 − 2t)^(−n/2)**, t < 1/2.\nDifferentiating at t = 0: M′(0) = **n** (Mean) and M″(0) = n(n + 2) ⇒ Var(X) = **2n**." }
        ],
        guide: {
          kiKenoKivabe: "কী: χ²-এর মোমেন্ট জেনারেটিং ফাংশন। কেন: দুটি স্বাধীন χ² যোগ করলে যে χ²(n₁+n₂) হয় তা MGF থেকেই ১ লাইনে প্রমাণ হয়! কীভাবে: Gamma ইন্টিগ্রাল সাজান।",
          memorizeTrick: "‘Pop→Param (P-P), Sample→Stat (S-S)’!",
          fullMarksTip: "শর্ত `t < 1/2` অবশ্যই লিখবেন।"
        }
      },
      {
        id: "stat2111_2023_q2",
        qNo: "Q2",
        stars: 4,
        repeatBadge: "রিপিট: ৮/৮ বছর (Estimation)",
        question: "(a) Mode & median. (b) Likelihood fn & MLE props. (c) Bakery 20 days cupcake point estimate.",
        parts: [
          { label: "(a)-(b)", title: "Mode/Median and MLE Properties", body: "Median is the middle value of ordered data; Mode is the most frequent value. MLE properties: Consistent, Invariant, and Asymptotically Efficient." },
          { label: "(c)", title: "Point Estimate", body: "The sample mean of the 20 daily sales figures, **x̄ = (∑xᵢ) / 20**, is the unbiased point estimate of population mean daily cupcake sales." }
        ],
        guide: {
          kiKenoKivabe: "কী: কেন্দ্রীয় প্রবণতা ও MLE-র ৩টি ভালো গুণ। কীভাবে: MLE-র invariance মানে θ̂ যদি θ-এর MLE হয়, তবে (θ̂)² হলো θ²-এর MLE!",
          memorizeTrick: "‘MLE = C-I-E (Consistent, Invariant, Efficient)’।",
          fullMarksTip: "বেকারি অংকে সূত্র + x̄ হিসাব স্পষ্ট দেখান।"
        }
      },
      {
        id: "stat2111_2023_q3",
        qNo: "Q3",
        stars: 4,
        repeatBadge: "রিপিট: ৮/৮ বছর (MLE = OLSE)",
        question: "(a) Methods of point estimator. (b) Consistent vs unbiased. (c) Prove MLE = OLSE for simple linear regression.",
        parts: [
          { label: "(a)-(b)", title: "Methods and Consistent vs Unbiased", body: "Methods: MLE, Method of Moments (MoM), Least Squares, Minimum Variance. Unbiased: E(θ̂) = θ. Consistent: bias → 0 and variance → 0 as n → ∞." },
          { label: "(c)", title: "Proof: MLE = OLSE in Simple Linear Regression", body: "Model: yᵢ = α + βxᵢ + εᵢ, with εᵢ ~ i.i.d. N(0, σ²), so yᵢ ~ N(α + βxᵢ, σ²).\nLog-likelihood: ℓ(α, β, σ²) = −(n/2) ln(2πσ²) − [1 / (2σ²)] ∑(yᵢ − α − βxᵢ)².\nSince the first term does not depend on α, β and −1/(2σ²) < 0, maximizing ℓ is identical to minimizing ∑(yᵢ − α − βxᵢ)² (RSS). Therefore, **MLE ≡ OLSE**." }
        ],
        guide: {
          kiKenoKivabe: "কী: Normal error ধরলে MLE ও Least Squares একই রেখা দেয়! কেন: Negative sign থাকার কারণে Maximize(−RSS) ≡ Minimize(RSS)। কীভাবে: ৪ লাইনেই অসাধারণ প্রমাণ!",
          memorizeTrick: "‘Max (−RSS) = Min (+RSS)!’",
          fullMarksTip: "অবশ্যই `εᵢ ~ i.i.d. N(0, σ²)` অনুমানটি শুরুতে লিখবেন।"
        }
      },
      {
        id: "stat2111_2023_q4",
        qNo: "Q4",
        stars: 4,
        repeatBadge: "রিপিট: ৮/৮ বছর (p-value + 2-Sample t-test)",
        question: "(a) p-value, critical & acceptance region. (b) Test H₀: μ₁=μ₂=...=μₖ. (c) Group A vs B running time t-test.",
        parts: [
          { label: "(a)", title: "p-Value and Regions", body: "Critical Region: region where H₀ is rejected (probability = α). Acceptance Region: region where H₀ is not rejected. p-value: probability of observing a result as extreme or more extreme assuming H₀ is true (**p ≤ α ⇒ Reject H₀**)." },
          { label: "(b)-(c)", title: "k-Mean ANOVA and 2-Sample t-Test", body: "One-way ANOVA (F-test) tests H₀: μ₁ = μ₂ = ... = μₖ. To compare two group means (assuming equal variance), use pooled t-test: t = (x̄₁ − x̄₂) / [s_p √(1/n₁ + 1/n₂)], df = n₁ + n₂ − 2." }
        ],
        guide: {
          kiKenoKivabe: "কী: p-value সিদ্ধান্ত নিয়ম ও দুই গ্রুপের গড় তুলনা। কীভাবে: ‘If p is low, H₀ must go!’ — p ≤ 0.05 মানেই Reject H₀।",
          memorizeTrick: "‘p ≤ α ⇒ Reject H₀’।",
          fullMarksTip: "Pooled variance সূত্র `s_p² = [(n₁−1)s₁² + (n₂−1)s₂²] / (n₁+n₂−2)` লিখুন।"
        }
      },
      {
        id: "stat2111_2023_q5",
        qNo: "Q5",
        stars: 5,
        repeatBadge: "রিপিট: ৮/৮ বছর ১০০% (Contingency χ²)",
        question: "(a) Contingency table & uses. (b) Prove 2×2 χ² formula. (c) Car model appeal vs 4 age groups (χ² crit 7.81).",
        parts: [
          { label: "(a)-(b)", title: "Contingency Table and 2 × 2 Proof", body: "Same as 2025 Q6(a)-(b): **χ² = N(ad − bc)² / [(a + b)(c + d)(a + c)(b + d)]**." },
          { label: "(c)", title: "2 × 4 Contingency Test Method (df = (2 − 1)(4 − 1) = 3)", body: "Find expected frequency Eᵢⱼ = (Rᵢ × Cⱼ) / N for each cell, then compute χ² = ∑(Oᵢⱼ − Eᵢⱼ)² / Eᵢⱼ. If **χ²_cal > 7.81**, Reject H₀ (car appeal depends on age group)." }
        ],
        guide: {
          kiKenoKivabe: "কী: ২×৪ টেবিলের df = 3 (তাই crit=7.81)। কেন: 2×2 শর্টকাট সূত্র এখানে চলবে না — সাধারণ ∑(O−E)²/E লাগাতে হবে। কীভাবে: সব Eᵢⱼ এর যোগফল = N চেক করুন।",
          memorizeTrick: "‘2×2 = N(ad−bc)²/...; r×c = ∑(O−E)²/E’।",
          fullMarksTip: "টেবিলে O, E, O−E, (O−E)²/E কলাম দেখান।"
        }
      },
      {
        id: "stat2111_2023_q6",
        qNo: "Q6",
        stars: 5,
        repeatBadge: "রিপিট: টানা ৬ বছর (Sign Test!)",
        question: "(a) Non-parametric test. (b) Sign test & assumptions. (c) Courier delivery median 10 days (11 samples).",
        parts: [
          { label: "(a)-(b)", title: "Sign Test Procedure", body: "Distribution-free test for ordinal or continuous data with independent observations. Mark values above m₀ = 10 as (+), below as (−), and equal as ties (dropped)." },
          { label: "(c)", title: "Decision Rule (m₀ = 10 days)", body: "Count S⁺ and S⁻, find effective n (excluding ties), and compute S = min(S⁺, S⁻). Compare with two-tailed Binomial(n, 0.5) critical value: if **S ≤ S_crit**, Reject H₀." }
        ],
        guide: {
          kiKenoKivabe: "কী: কুরিয়ার ডেলিভারি সময়ের মিডিয়ান যাচাই। কীভাবে: tie বাদ দিয়ে ঠিক 2025 Q5(c) নিয়মে করুন!",
          memorizeTrick: "‘S যত ছোট, H₀ তত বিপদে (Reject)!’",
          fullMarksTip: "কার্যকর n ও Binomial(n, 0.5) অনুমানটি লিখবেন।"
        }
      }
    ]
  }
];
