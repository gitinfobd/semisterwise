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
          { label: "(a)", title: "χ² সংজ্ঞা ও PDF", body: "Z₁..Zₙ স্বাধীন N(0,1) হলে `X = ∑Zᵢ² ~ χ²(n)`।\nPDF: `f(x) = [1 / (2^(n/2) Γ(n/2))] · x^(n/2 − 1) · e^(−x/2),  x > 0`।" },
          { label: "(b)", title: "df-এর প্রভাব ও χ², t, F সম্পর্ক", body: "df (n) যত বাড়ে, χ² কার্ভের ডান-ঝোঁকা (positive skewness) কমে গিয়ে Normal distribution-এর দিকে যায় (n≥30 হলে প্রায় সিমেট্রিক)।\nসম্পর্ক: `t_n = Z / √(χ²_n/n)`, `F_{n₁,n₂} = (χ²₁/n₁)/(χ²₂/n₂)`, এবং `t²_n = F_{1, n}`।" },
          { label: "(c)", title: "X ~ χ²(10) হলে E(X) ও Var(X)", body: "সূত্র: E(X) = n, Var(X) = 2n।\nসুতরাং **E(X) = 10**, **Var(X) = 2 × 10 = 20** (SD = √20 ≈ 4.47)।" }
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
          { label: "(a)", title: "F Statistic ও বৈশিষ্ট্য", body: "`F = (U/n₁) / (V/n₂)`, যেখানে U~χ²(n₁) ও V~χ²(n₂) স্বাধীন। বৈশিষ্ট্য: F ≥ 0, Positively skewed, Mean = n₂/(n₂−2) (n₂>2), Reciprocal: `1/F_{n₁,n₂} ~ F_{n₂,n₁}`।" },
          { label: "(b)", title: "F-Distribution PDF ডেরিভেশন", body: "Joint PDF g(u,v) এ `u = (n₁/n₂)vF`, Jacobian `|J| = (n₁/n₂)v` বসিয়ে v=0..∞ ইন্টিগ্রেট করলে Beta function আসে:\n`f(F) = [1 / B(n₁/2, n₂/2)] · (n₁/n₂)^(n₁/2) · F^(n₁/2 − 1) / [1 + (n₁/n₂)F]^((n₁+n₂)/2),  F > 0`।" },
          { label: "(c)", title: "t ও F এর সম্পর্ক: t²_n = F_{1,n}", body: "t_n = Z / √(χ²_n/n) ⇒ বর্গ করে: `t²_n = (Z²/1) / (χ²_n/n)`। যেহেতু Z² ~ χ²(1) এবং স্বাধীন, তাই **`t²_n ~ F(1, n)`** ✅।" }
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
          { label: "(a)", title: "Estimator বনাম Estimate", body: "Estimator হলো সূত্র/চলক (যেমন X̄ = ∑Xᵢ/n); Estimate হলো ডেটা বসিয়ে পাওয়া নির্দিষ্ট সংখ্যা (যেমন 58.67 kg)।" },
          { label: "(b)", title: "প্রমাণ: E(X̄) = μ (Unbiased)", body: "E(X̄) = E[(1/n)∑Xᵢ] = (1/n)∑E(Xᵢ) = (1/n)(nμ) = **μ** ✅। (আর Var(X̄)=σ²/n → 0 তাই Consistentও!)।" },
          { label: "(c)", title: "Point Estimate (52,55,58,60,62,65)", body: "x̄ = (52 + 55 + 58 + 60 + 62 + 65) / 6 = 352 / 6 = **58.67 kg**।" }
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
            title: "Type-I ও Type-II Error",
            body: "Hypothesis testing হলো নমুনা প্রমাণ দিয়ে কোনো দাবি যাচাই করা।",
            table: { headers: ["সিদ্ধান্ত", "H₀ TRUE", "H₀ FALSE"], rows: [["Accept / Fail to Reject H₀", "সঠিক (1−α)", "Type-II Error (β)"], ["Reject H₀", "Type-I Error (α)", "সঠিক (Power 1−β)"]] }
          },
          { label: "(b)", title: "Single Variance χ² Test ধাপ", body: "H₀: σ²=σ₀² vs H₁: σ²≠σ₀² → Test statistic `χ² = (n−1)S² / σ₀²` (df = n−1) → দুই লেজের critical মান χ²_{α/2} ও χ²_{1−α/2} এর সাথে তুলনা।" },
          { label: "(c)", title: "Worked Numerical (n=12, S²=25, σ₀²=16)", body: "χ² = (12 − 1) × 25 / 16 = 275 / 16 = **17.1875**।\nযেহেতু `3.816 < 17.1875 < 21.92`, তাই **Fail to Reject H₀** — প্রকৃত variance 16 ms² থেকে ভিন্ন হওয়ার পর্যাপ্ত প্রমাণ নেই ✅।" }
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
          { label: "(a)", title: "Parametric বনাম Non-Parametric", body: "Parametric: Normal distribution লাগে, Mean/Variance ব্যবহার করে (z,t,F)। Non-Parametric: Distribution-free, Median/Sign/Rank ব্যবহার করে (Sign, MW-U, Run)।" },
          { label: "(b)", title: "Sign Test কেন Non-Parametric?", body: "এটি সংখ্যার আসল মান বা distribution না দেখে শুধু median-এর চেয়ে বড় (+) নাকি ছোট (−) তা গোনে — তাই skewed বা ordinal ডেটাতেও কাজ করে।" },
          { label: "(c)", title: "Sign Test (m₀ = 65 kg, α = 5%, Two-tailed)", body: "চিহ্ন (xᵢ−65): `−, +, +, −, +, −, +, +, −, 0(tie), +, −`।\n65 (tie) বাদ দিয়ে **n = 11**। S⁺ = 6, S⁻ = 5। Test statistic S = min(6, 5) = **5**।\nCritical value (n=11, α=0.05 two-tailed) = **1**। যেহেতু S = 5 > 1 (p ≈ 1.0 > 0.05), তাই **Fail to Reject H₀** — median ওজন 65 kg দাবিটি সঠিক ✅।" }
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
          { label: "(a)", title: "r×c Contingency Table", body: "দুটি categorical attribute-এর যুগপৎ গণসংখ্যা (frequency) প্রদর্শনের r×c সারণি।" },
          { label: "(b)", title: "2×2 χ² সূত্র প্রমাণ ও শর্তাবলি", body: "প্রতি ঘরে `|O−E| = |ad−bc|/N` ⇒ `χ² = N(ad−bc)² / [(a+b)(c+d)(a+c)(b+d)]`। শর্ত: count ডেটা, স্বাধীন নমুনা, প্রতিটি Eᵢⱼ ≥ 5।" },
          { label: "(c)", title: "C++ vs Python Independence Test", body: "N=120, a=45, b=15, c=30, d=30; R₁=60, R₂=60, C₁=75, C₂=45।\nχ² = [120 × (45×30 − 15×30)²] / (60×60×75×45) = [120 × 900²] / 12,150,000 = **8.00**।\nযেহেতু `8.00 > 3.841`, তাই **Reject H₀** — ভাষা ও পাস/ফেলের মধ্যে তাৎপর্যপূর্ণ সম্পর্ক আছে ✅।" }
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
          { label: "(a)", title: "Student's t বনাম Fisher's t", body: "Student's t: এক নমুনার গড় `t = (x̄−μ)/(s/√n)` (df=n−1)। Fisher's t: দুটি স্বাধীন নমুনার গড়ের পার্থক্য `t = (x̄₁−x̄₂)/[s_p√(1/n₁+1/n₂)]` (df=n₁+n₂−2)।" },
          { label: "(b)", title: "Mean ও Variance of Student's t (df = n)", body: "• **Mean = 0** (n > 1)।\n• **Variance = n / (n − 2)** (n > 2) — যা সর্বদা 1-এর চেয়ে বড় (লেজ ভারী/heavier tails)।" },
          { label: "(c)", title: "বৈশিষ্ট্য ও ব্যবহার", body: "০-এর সাপেক্ষে সিমেট্রিক, Bell-shaped, রেঞ্জ (−∞, ∞), n→∞ হলে Normal N(0,1) হয়। ব্যবহার: ছোট নমুনার mean টেস্ট (n<30), CI, regression slope ও correlation test।" }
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
          { label: "(a)", title: "Estimate vs Estimator", body: "Estimate = নির্দিষ্ট সংখ্যা; Estimator = সূত্র/Random Variable।" },
          { label: "(b)", title: "Method of Moments (MoM) ও MLE", body: "MoM: নমুনা মোমেন্ট (mₖ) কে পপুলেশন মোমেন্ট (μₖ′)-এর সমান ধরে সমাধান। MLE: L(θ) বা ln L(θ) সর্বাধিক করে θ̂ বের করা।" },
          { label: "(c)", title: "Normal N(μ, σ²) MLE ডেরিভেশন", body: "ℓ = −(n/2)ln(2π) − (n/2)ln(σ²) − ∑(xᵢ−μ)²/(2σ²)।\n∂ℓ/∂μ = 0 ⇒ **μ̂ = x̄** | ∂ℓ/∂σ² = 0 ⇒ **σ̂² = (1/n)∑(xᵢ − x̄)²** ✅।" }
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
          { label: "(a)", title: "Point vs Interval Estimation", body: "Point: ১টি মান (x̄)। Interval: নির্দিষ্ট confidence (যেমন 95% CI: x̄ ± z·σ/√n) সহ একটি রেঞ্জ।" },
          { label: "(b)", title: "Consistent vs Unbiased (Unique কিনা?)", body: "Unbiased: E(θ̂)=θ (যেকোনো n-এ)। Consistent: n→∞ হলে θ̂ →ᵖ θ (অর্থাৎ Bias→0 ও Var→0)। **না, Consistent estimator ইউনিক নয়!** (যেমন X̄ এবং n/(n+1)·X̄ দুটিই consistent!)।" },
          { label: "(c)", title: "Poisson P(λ) MLE", body: "ℓ(λ) = −nλ + (∑xᵢ)ln λ − ∑ln(xᵢ!) ⇒ dℓ/dλ = −n + ∑xᵢ/λ = 0 ⇒ **λ̂ = x̄** ✅।" }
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
          { label: "(a)-(b)", title: "Normal z-test ধাপ", body: "1. H₀ ও H₁ সেট → 2. α ঠিক করা → 3. `z = (x̄ − μ₀) / (σ / √n)` → 4. Critical মানের সাথে তুলনা → 5. সিদ্ধান্ত।" },
          { label: "(c)", title: "Worked Numerical (σ = √4 = 2)", body: "z = (4.45 − 5) / (2 / √400) = −0.55 / 0.10 = **−5.50**।\nযেহেতু `|z| = 5.50 > 2.58` (α=1%), তাই **Reject H₀** ✅।" }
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
          { label: "(a)-(b)", title: "df = (r−1)(c−1) প্রমাণ", body: "মোট ঘর rc। স্বাধীন শর্ত = r (row total) + c (col total) − 1 (common grand total) = r+c−1।\nসুতরাং `df = rc − (r+c−1) = (r−1)(c−1)` ✅।" },
          { label: "(c)", title: "Day vs Night Shift Defects (α=5%, crit=3.841)", body: "N=400, a=25, b=175, c=35, d=165; R₁=200, R₂=200, C₁=60, C₂=340।\nχ² = [400 × (25×165 − 175×35)²] / (200×200×60×340) = [400 × (−2000)²] / 816,000,000 = 1,600,000,000 / 816,000,000 = **1.961**।\nযেহেতু `1.961 < 3.841`, তাই **Fail to Reject H₀** — শিফট ও ত্রুটি পরস্পর স্বাধীন ✅।" }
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
          { label: "(a)-(b)", title: "Mann-Whitney U Test ও সূত্র", body: "২টি স্বাধীন গ্রুপের distribution তুলনার Non-parametric টেস্ট। `U₁ = n₁n₂ + n₁(n₁+1)/2 − R₁`, `U₂ = n₁n₂ − U₁`, `U = min(U₁, U₂)`।" },
          {
            label: "(c)",
            title: "Worked Numerical (n₁=5, n₂=5, α=0.05 Two-tailed)",
            body: "সব ১০টি মান মিশিয়ে Rank: A (10→1, 12→2, 14→3, 15→4, 18→5) ⇒ **R₁ = 15**; B (19→6, 20→7, 22→8, 24→9, 25→10) ⇒ **R₂ = 40**।\nU₁ = 25 + 15 − 15 = 25; U₂ = 25 − 25 = 0 ⇒ **U = 0**।\nCritical মান = 2। যেহেতু `0 ≤ 2`, তাই **Reject H₀** — দুই গ্রুপের মধ্যে স্পষ্ট পার্থক্য আছে ✅।"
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
          { label: "(a)", title: "Population/Sample & Parameter/Statistic", body: "Population = সম্পূর্ণ তথ্যভাণ্ডার (বৈশিষ্ট্য = Parameter μ, σ²); Sample = তার অংশ (বৈশিষ্ট্য = Statistic x̄, S²)।" },
          { label: "(b)-(c)", title: "χ² MGF, Mean & Var ডেরিভেশন", body: "`M_X(t) = (1 − 2t)^(−n/2), t < 1/2` (u=(1−2t)x/2 প্রতিস্থাপন)। M'(0) = **n**, M''(0) = n(n+2) ⇒ Var = **2n** ✅।" }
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
          { label: "(a)-(b)", title: "Mode/Median ও MLE বৈশিষ্ট্য", body: "Median = মধ্যম মান; Mode = সর্বাধিক পুনরাবৃত্ত মান। MLE বৈশিষ্ট্য: Consistent, Invariant, Asymptotically Efficient।" },
          { label: "(c)", title: "Point Estimate", body: "প্রদত্ত ২০ দিনের বিক্রয় সংখ্যার গড় `x̄ = (∑xᵢ) / 20` হলো population mean দৈনিক বিক্রয়ের unbiased point estimate।" }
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
          { label: "(a)-(b)", title: "Methods ও Consistent vs Unbiased", body: "Methods: MLE, Method of Moments (MoM), Least Squares, Minimum Variance। Unbiased = E(θ̂)=θ; Consistent = Bias→0 ও Var→0 (n→∞)।" },
          { label: "(c)", title: "প্রমাণ: Simple Linear Regression-এ MLE = OLSE", body: "মডেল: `yᵢ = α + βxᵢ + εᵢ`, যেখানে `εᵢ ~ i.i.d. N(0, σ²)` ⇒ `yᵢ ~ N(α + βxᵢ, σ²)`।\nLog-likelihood: `ℓ(α, β, σ²) = −(n/2)ln(2πσ²) − [1/(2σ²)] ∑(yᵢ − α − βxᵢ)²`।\nযেহেতু প্রথম পদটি α, β নিরপেক্ষ এবং −1/(2σ²) < 0, তাই ℓ কে সর্বাধিক করা এবং **∑(yᵢ − α − βxᵢ)²** (Residual Sum of Squares) কে সর্বনিম্ন করা সম্পূর্ণ এক — সুতরাং **MLE ≡ OLSE** ✅।" }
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
          { label: "(a)", title: "p-value ও Regions", body: "Critical Region: যেখানে পড়লে H₀ reject হয় (আকার = α)। Acceptance Region: যেখানে H₀ reject হয় না। p-value: H₀ সত্য হলে বর্তমান/আরও চরম ফলাফল পাওয়ার সম্ভাবনা (`p ≤ α` হলে Reject H₀)।" },
          { label: "(b)-(c)", title: "k-mean ANOVA ধারণা ও 2-sample t-test", body: "H₀: μ₁=μ₂=...=μₖ যাচাইয়ের জন্য One-way ANOVA (F-test) ব্যবহৃত হয়। ২ গ্রুপের তুলনায় Pooled 2-sample t: `t = (x̄₁ − x̄₂) / [s_p √(1/n₁ + 1/n₂)]`, df = n₁+n₂−2।" }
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
          { label: "(a)-(b)", title: "Contingency Table ও 2×2 প্রমাণ", body: "2025 Q6(a)-(b) হুবহু একই: `χ² = N(ad−bc)² / [(a+b)(c+d)(a+c)(b+d)]`।" },
          { label: "(c)", title: "2×4 Contingency Test পদ্ধতি (df = (2−1)(4−1) = 3)", body: "প্রতি ঘরে Expected freq `Eᵢⱼ = (Rᵢ × Cⱼ) / N` বের করে `χ² = ∑(Oᵢⱼ − Eᵢⱼ)² / Eᵢⱼ` হিসাব করুন। χ²_cal > 7.81 হলে Reject H₀ (বয়সের সাথে গাড়ির পছন্দের সম্পর্ক আছে)!" }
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
          { label: "(a)-(b)", title: "Sign Test পদ্ধতি", body: "Distribution-free, ordinal/continuous ডেটা, স্বাধীন পর্যবেক্ষণ। Median m₀ = 10-এর চেয়ে বড় (+), ছোট (−), সমান (tie, বাদ)।" },
          { label: "(c)", title: "সিদ্ধান্ত নিয়ম (m₀ = 10 days)", body: "S⁺ ও S⁻ গুনে `S = min(S⁺, S⁻)` বের করুন (tie বাদ দিয়ে কার্যকর n নির্ণয়)। Two-tailed Binomial(n, 0.5) critical value এর সাথে তুলনা: `S ≤ S_crit` হলে Reject H₀।" }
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
