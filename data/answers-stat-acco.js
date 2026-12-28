"use strict";

// Exam-Script Ready Full Answers — Part 3: STAT2111 & ACCO2111 (20 Answers)
// All statistical math & accounting tables balanced & verified; all video/playlist URLs live oEmbed-checked.

const ANSWERS_STAT_ACCO = {
  // ============================================================================
  // STAT2111: THEORY OF STATISTICS (st_p1 .. st_p10)
  // ============================================================================
  st_p1: {
    stars: 5,
    marksSplit: "(a) 2 + (b) 3.5 + (c) 3.25 = 8.75 Marks (8/8 years!)",
    examTip: "2×2 ডেরিভেশনে দেখান প্রতি ঘরের (O−E) মান সংখ্যাগতভাবে সমান |ad−bc|/N — তাহলেই মাত্র ৪ লাইনে প্রমাণ শেষ!",
    video: { title: "Chi-Square Independence — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=-yyw-FT2iPM" },
    playlist: { title: "Theory of Statistics — AlgoBangla29", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PL-fqJwobrXB-4pQW4-jBiEs0LwpW9zji3" },
    sections: [
      {
        type: "text",
        heading: "(a) r × c Contingency Table and Conditions for Chi-Square Test",
        content: "A contingency table is an r-row by c-column table that displays the joint frequencies of two categorical attributes.\nConditions: (1) Data must be frequencies/counts (not percentages), (2) Samples must be random and independent, (3) Total sample size N ≥ 50 and every expected frequency Eᵢⱼ ≥ 5 (otherwise apply pooling or Yates' correction)."
      },
      {
        type: "steps",
        heading: "(b) Proof of Pearson's χ² Formula for a 2 × 2 Table",
        items: [
          "Let the cell frequencies be a, b, c, d; row totals R₁ = a + b, R₂ = c + d; column totals C₁ = a + c, C₂ = b + d; grand total N = a + b + c + d.",
          "Expected frequency E₁₁ = (a + b)(a + c) / N, so O₁₁ − E₁₁ = [a(a + b + c + d) − (a² + ab + ac + bc)] / N = (ad − bc) / N.",
          "Similarly, for every cell, |Oᵢⱼ − Eᵢⱼ| = |ad − bc| / N.",
          "χ² = ∑(Oᵢⱼ − Eᵢⱼ)² / Eᵢⱼ = [(ad − bc)² / N²] · [N/(R₁C₁) + N/(R₁C₂) + N/(R₂C₁) + N/(R₂C₂)].",
          "Taking a common denominator: χ² = [(ad − bc)² / N] · [(R₁ + R₂)(C₁ + C₂) / (R₁R₂C₁C₂)] = **N(ad − bc)² / [(a + b)(c + d)(a + c)(b + d)]** (Proved)."
        ]
      },
      {
        type: "table",
        heading: "(c) Worked 2025 Q6(c): C++ (45P, 15F) vs Python (30P, 30F) at α = 5%",
        headers: ["Language", "Pass", "Fail", "Row Total"],
        rows: [
          ["C++", "45 (a)", "15 (b)", "60"],
          ["Python", "30 (c)", "30 (d)", "60"],
          ["Col Total", "75", "45", "N = 120"]
        ]
      },
      {
        type: "text",
        heading: "Calculation and Decision",
        content: "H₀: Pass/fail result and programming language are independent. H₁: There is an association between them.\nχ² = [120 × (45×30 − 15×30)²] / (60 × 60 × 75 × 45) = [120 × 900²] / 12,150,000 = 97,200,000 / 12,150,000 = **8.00**.\nCritical value (df = 1, α = 0.05): χ²₀.₀₅ = 3.841. Since 8.00 > 3.841, **Reject H₀** — there is a significant association between programming language and pass/fail outcome."
      }
    ]
  },

  st_p2: {
    stars: 5,
    marksSplit: "(a) 3 + (b) 2 + (c) 3.75 = 8.75 Marks (6 years in a row!)",
    examTip: "Sign Test-এ median-এর সমান মানটি (tie) অবশ্যই বাদ দিয়ে নতুন কার্যকর n লিখবেন — ২০২৫ প্রশ্নে 65 ঠিক ১ বার থাকায় n=11 হবে!",
    video: { title: "Sign Test & Non-Parametric — Dr. Hakeem", lang: "হিন্দি/উর্দু", url: "https://www.youtube.com/watch?v=eJHnA5aYk9E" },
    playlist: { title: "Hypothesis Testing — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLHRHy1-UoGh0aG_btaonKsgQhDv9Vwbhq" },
    sections: [
      {
        type: "table",
        heading: "(a) Parametric vs Non-Parametric Test",
        headers: ["Criterion", "Parametric Test (z, t, F)", "Non-Parametric Test (Sign, MW-U, Run)"],
        rows: [
          ["Distribution assumption", "Assumes a Normal distribution", "Distribution-free (no shape assumption)"],
          ["Scale of measurement", "Interval / Ratio data", "Nominal / Ordinal or skewed data"],
          ["Parameters / measure used", "Mean (μ) and Variance (σ²)", "Median, Sign (+/−), or Ranks"],
          ["Power and robustness", "More powerful when assumptions hold", "Robust even with outliers"]
        ]
      },
      {
        type: "steps",
        heading: "(b)-(c) Worked 2025 Q5(c): Sign Test (Median m₀ = 65 kg, α = 5%, Two-tailed)",
        items: [
          "Given data (12 persons): 62, 68, 70, 64, 67, 61, 66, 69, 63, 65, 71, 60.",
          "H₀: Median = 65 kg   vs   H₁: Median ≠ 65 kg.",
          "Signs of (xᵢ − 65): −, +, +, −, +, −, +, +, −, 0 (tie), +, −.",
          "Drop the tie (65), so effective sample size n = 11. Plus signs S⁺ = 6 (68, 70, 67, 66, 69, 71); minus signs S⁻ = 5 (62, 64, 61, 63, 60).",
          "Test statistic S = min(S⁺, S⁻) = min(6, 5) = **5**. Binomial critical value (n = 11, α = 0.05, two-tailed) = 1.",
          "Decision: Since S = 5 > 1 (and p ≈ 1.0 > 0.05), **Fail to Reject H₀** — the claim that median weight is 65 kg is accepted."
        ]
      }
    ]
  },

  st_p3: {
    stars: 5,
    marksSplit: "(a) 3 + (b) 3 + (c) 2.75 = 8.75 Marks (8/8 years!)",
    examTip: "Gamma function প্রতিস্থাপন u = (1−2t)x/2 দেখালে MGF ও PDF থেকে E(X)=n, Var(X)=2n একদম পরিষ্কার প্রমাণ হয়।",
    video: { title: "Mean & Var of χ² Bangla — AlgoBangla29", lang: "বাংলা", url: "https://www.youtube.com/watch?v=Xb6ldBKUBMM" },
    playlist: { title: "Theory of Statistics — AlgoBangla29", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PL-fqJwobrXB-4pQW4-jBiEs0LwpW9zji3" },
    sections: [
      {
        type: "text",
        heading: "(a) Definition and PDF of Chi-Square (χ²) Statistic",
        content: "If Z₁, Z₂, ..., Zₙ are independent standard normal N(0, 1) variables, then X = ∑ᵢ₌₁ⁿ Zᵢ² follows a Chi-square distribution with n degrees of freedom (df).\nPDF: f(x) = [1 / (2^(n/2) Γ(n/2))] · x^(n/2 − 1) · e^(−x/2),  x > 0."
      },
      {
        type: "steps",
        heading: "(b) MGF Derivation, Mean, and Variance",
        items: [
          "M_X(t) = E(e^(tx)) = ∫₀^∞ [1 / (2^(n/2) Γ(n/2))] · x^(n/2 − 1) · e^(−(1 − 2t)x/2) dx.",
          "Substitute u = (1 − 2t)x/2, so x = 2u/(1 − 2t) and dx = 2du/(1 − 2t).",
          "Thus M_X(t) = (1 − 2t)^(−n/2) · [1 / Γ(n/2)] ∫₀^∞ u^(n/2 − 1) e^(−u) du = **(1 − 2t)^(−n/2)**,  t < 1/2.",
          "Differentiating at t = 0: **E(X) = M′(0) = n**, and E(X²) = M″(0) = n(n + 2). Therefore **Var(X) = E(X²) − [E(X)]² = 2n**."
        ]
      },
      {
        type: "text",
        heading: "(c) Effect of df and Calculation for X ~ χ²(10)",
        content: "• For X ~ χ²(10): Mean **E(X) = n = 10**, and Variance **Var(X) = 2n = 20** (SD = √20 ≈ 4.47).\n• As df increases, positive skewness decreases and the χ² curve approaches a symmetric Normal shape.\n• Relationships: t_n = Z / √(χ²_n / n), F_{n₁,n₂} = (χ²₁ / n₁) / (χ²₂ / n₂), and t²_n = F(1, n)."
      }
    ]
  },

  st_p4: {
    stars: 5,
    marksSplit: "(a) 2.5 + (b) 4 + (c) 2.25 = 8.75 Marks (2025 Q2!)",
    examTip: "Jacobian ও Beta integral B(n₁/2, n₂/2) স্পষ্ট দেখালে F-distribution PDF প্রমাণে পুরো নম্বর নিশ্চিত।",
    video: { title: "F-Distribution PDF — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=RlCYTIU23qA" },
    playlist: { title: "Parametric Tests — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLHRHy1-UoGh2ZuynSMWQt4r7CwxjttFH1" },
    sections: [
      {
        type: "text",
        heading: "(a) F-Statistic and Key Properties",
        content: "If U ~ χ²(n₁) and V ~ χ²(n₂) are independent, the ratio F = (U/n₁) / (V/n₂) follows an F(n₁, n₂) distribution.\nProperties: (1) F ≥ 0 (always non-negative), (2) Positively skewed, (3) Mean = n₂ / (n₂ − 2) for n₂ > 2, (4) Reciprocal property: 1 / F_{n₁,n₂} ~ F_{n₂,n₁}."
      },
      {
        type: "steps",
        heading: "(b) Derivation of PDF of F-Distribution",
        items: [
          "Since U and V are independent: g(u, v) = [1 / (2^((n₁+n₂)/2) Γ(n₁/2) Γ(n₂/2))] · u^(n₁/2 − 1) v^(n₂/2 − 1) e^(−(u+v)/2).",
          "Transform F = (n₂ u) / (n₁ v), giving u = (n₁/n₂) vF with Jacobian |J| = ∂u/∂F = (n₁/n₂) v.",
          "Integrate out v from 0 to ∞; the Gamma terms combine into the Beta function B(n₁/2, n₂/2).",
          "Final PDF: **f(F) = [1 / B(n₁/2, n₂/2)] · (n₁/n₂)^(n₁/2) · F^(n₁/2 − 1) / [1 + (n₁/n₂)F]^((n₁+n₂)/2)**,  F > 0."
        ]
      },
      {
        type: "text",
        heading: "(c) Proof of Relationship Between t and F (t²_n = F_{1,n})",
        content: "By definition, t_n = Z / √(χ²_n / n), where Z ~ N(0, 1) and χ²_n are independent.\nSquaring both sides: t²_n = Z² / (χ²_n / n) = (Z² / 1) / (χ²_n / n).\nSince Z² ~ χ²(1) and is independent of χ²_n, their df-ratio follows an F-distribution: **t²_n ~ F(1, n)** (Proved)."
      }
    ]
  },

  st_p5: {
    stars: 5,
    marksSplit: "(a) 2.5 + (b) 4 + (c) 2.25 = 8.75 Marks (8/8 years!)",
    examTip: "Unbiasedness ও Consistency আলাদা করে দেখাবেন; ২০২৫-এ সরাসরি point estimate অংক (58.67 kg) এসেছে।",
    video: { title: "Unbiasedness Bangla — Samadhan", lang: "বাংলা", url: "https://www.youtube.com/watch?v=1y8ef8vViUI" },
    playlist: { title: "Theory of Estimation — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLHRHy1-UoGh2pdh2hqTAUKtb0bCjttby8" },
    sections: [
      {
        type: "table",
        heading: "(a) Estimator vs Estimate",
        headers: ["Aspect", "Estimator", "Estimate"],
        rows: [
          ["Meaning", "A formula/statistic used to estimate a parameter", "A specific numerical value obtained from sample data"],
          ["Nature", "Random variable (changes from sample to sample)", "A fixed constant number"],
          ["Example", "Sample Mean X̄ = (1/n)∑Xᵢ", "x̄ = 58.67 kg"]
        ]
      },
      {
        type: "steps",
        heading: "(b) Proof: Sample Mean X̄ is an Unbiased and Consistent Estimator of μ",
        items: [
          "Unbiasedness: E(X̄) = E[(1/n)∑Xᵢ] = (1/n)∑E(Xᵢ) = (1/n)(nμ) = **μ**. Since E(X̄) = μ, X̄ is unbiased.",
          "Variance: Var(X̄) = Var[(1/n)∑Xᵢ] = (1/n²)∑Var(Xᵢ) = (1/n²)(nσ²) = σ² / n.",
          "Consistency: As n → ∞, Var(X̄) = σ² / n → 0 while E(X̄) = μ. By Chebyshev's inequality, X̄ →ᵖ μ, so X̄ is **consistent**."
        ]
      },
      {
        type: "text",
        heading: "(c) Worked 2025 Q3(c): Point Estimate",
        content: "Given weights: 52, 55, 58, 60, 62, 65 (n = 6).\nPoint estimate of population mean μ: x̄ = (52 + 55 + 58 + 60 + 62 + 65) / 6 = 352 / 6 = **58.67 kg**."
      }
    ]
  },

  st_p6: {
    stars: 5,
    marksSplit: "(a) 2 + (b) 4 + (c) 2.75 = 8.75 Marks",
    examTip: "Normal-এর MLE তে σ̂² এর নিচে n থাকে (n−1 নয়!), তাই এটি biased কিন্তু asymptotically unbiased।",
    video: { title: "MLE Normal & Poisson — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=6KCF8krj168" },
    playlist: { title: "Theory of Estimation — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLHRHy1-UoGh2pdh2hqTAUKtb0bCjttby8" },
    sections: [
      {
        type: "text",
        heading: "(a) Likelihood Function and Properties of MLE",
        content: "The likelihood function is L(θ) = ∏ᵢ₌₁ⁿ f(xᵢ | θ). The value θ̂ that maximizes L(θ) (or log-likelihood ℓ(θ) = ln L(θ)) is the Maximum Likelihood Estimator (MLE).\nProperties: Consistent, Invariant (g(θ̂) is the MLE of g(θ)), and Asymptotically Efficient for large n."
      },
      {
        type: "steps",
        heading: "(b) MLE of μ and σ² for Normal Population N(μ, σ²)",
        items: [
          "L(μ, σ²) = (2πσ²)^(−n/2) · exp[ −∑(xᵢ − μ)² / (2σ²) ].",
          "Log-likelihood: ℓ = −(n/2) ln(2π) − (n/2) ln(σ²) − [∑(xᵢ − μ)² / (2σ²)].",
          "Set ∂ℓ/∂μ = (1/σ²) ∑(xᵢ − μ) = 0 ⇒ nμ = ∑xᵢ ⇒ **μ̂ = x̄**.",
          "Set ∂ℓ/∂σ² = −n/(2σ²) + ∑(xᵢ − μ)² / (2σ⁴) = 0 ⇒ **σ̂² = (1/n) ∑(xᵢ − x̄)²**."
        ]
      },
      {
        type: "steps",
        heading: "(c) MLE of λ for Poisson Population P(λ)",
        items: [
          "PMF: f(xᵢ | λ) = e^(−λ) λ^(xᵢ) / xᵢ! ⇒ L(λ) = e^(−nλ) λ^(∑xᵢ) / ∏(xᵢ!).",
          "Log-likelihood: ℓ(λ) = −nλ + (∑xᵢ) ln λ − ∑ln(xᵢ!).",
          "Set dℓ/dλ = −n + (∑xᵢ)/λ = 0 ⇒ **λ̂ = (1/n) ∑xᵢ = x̄**. (Second derivative d²ℓ/dλ² = −∑xᵢ/λ² < 0 confirms a maximum.)"
        ]
      }
    ]
  },

  st_p7: {
    stars: 5,
    marksSplit: "(a) 3 + (b) 2.25 + (c) 3.5 = 8.75 Marks (2025 Q4!)",
    examTip: "Type-I (α) ও Type-II (β) Error বোঝানোর জন্য 2×2 টেবিলটি অবশ্যই আঁকবেন — সহজেই পুরো নম্বর আসে।",
    video: { title: "Type I & II Errors — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=Dn0sx0aRQ_E" },
    playlist: { title: "Hypothesis Testing — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLHRHy1-UoGh0aG_btaonKsgQhDv9Vwbhq" },
    sections: [
      {
        type: "table",
        heading: "(a) Type-I and Type-II Error Decision Matrix",
        headers: ["Decision", "H₀ is Actually TRUE", "H₀ is Actually FALSE"],
        rows: [
          ["Fail to Reject H₀", "Correct Decision (1 − α)", "Type-II Error (β)"],
          ["Reject H₀", "Type-I Error (α — Significance Level)", "Correct Decision (Power = 1 − β)"]
        ]
      },
      {
        type: "steps",
        heading: "(b)-(c) Worked 2025 Q4(c): Single Variance Test (σ₀² = 16, n = 12, S² = 25, α = 5%)",
        items: [
          "Hypotheses: H₀: σ² = 16 ms²   vs   H₁: σ² ≠ 16 ms² (two-tailed test).",
          "Test statistic: χ² = (n − 1)S² / σ₀² = (12 − 1) × 25 / 16 = 275 / 16 = **17.1875**.",
          "Critical region (df = 11, α = 0.05): Given table values are 3.816 and 21.92. (Reject H₀ if χ² < 3.816 or χ² > 21.92.)",
          "Decision: Since 3.816 < 17.1875 < 21.92 (inside the acceptance region), **Fail to Reject H₀**. There is insufficient evidence that the true variance differs from 16 ms²."
        ]
      }
    ]
  },

  st_p8: {
    stars: 4,
    marksSplit: "(a) 2.5 + (b) 6.25 = 8.75 Marks (2024 Q6!)",
    examTip: "Mann-Whitney U test-এ দুই গ্রুপ একসাথে মিশিয়ে ছোট থেকে বড় ক্রমে Rank বসান, তারপর U₁ ও U₂ উভয়ের যোগফল n₁n₂ সমান হচ্ছে কি না চেক করুন!",
    video: { title: "Mann-Whitney U Test — RENU KAUSHIK", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=t3z-djVWgVw" },
    playlist: { title: "Hypothesis Testing — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLHRHy1-UoGh0aG_btaonKsgQhDv9Vwbhq" },
    sections: [
      {
        type: "text",
        heading: "(a) Mann-Whitney U Test Formula and Conditions",
        content: "A non-parametric test to compare whether two independent groups come from the same distribution/median (alternative to the 2-sample t-test).\nFormula: U₁ = n₁n₂ + n₁(n₁ + 1)/2 − R₁   |   U₂ = n₁n₂ − U₁   |   U = min(U₁, U₂)."
      },
      {
        type: "table",
        heading: "(b) Worked 2024 Q6(c): Group A (12, 15, 14, 10, 18) vs Group B (20, 22, 25, 19, 24)",
        headers: ["Value (Sorted)", "10", "12", "14", "15", "18", "19", "20", "22", "24", "25"],
        rows: [
          ["Group", "A", "A", "A", "A", "A", "B", "B", "B", "B", "B"],
          ["Rank", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]
        ]
      },
      {
        type: "text",
        heading: "Calculation and Decision (n₁ = 5, n₂ = 5, α = 0.05 Two-tailed)",
        content: "R₁ (Group A) = 1 + 2 + 3 + 4 + 5 = 15   |   R₂ (Group B) = 6 + 7 + 8 + 9 + 10 = 40.\nU₁ = 5(5) + 5(6)/2 − 15 = 25 + 15 − 15 = 25   |   U₂ = 25 − 25 = 0.\nTest statistic **U = min(25, 0) = 0**. Critical value (n₁ = 5, n₂ = 5, α = 0.05 two-tailed) = 2. Since U = 0 ≤ 2, **Reject H₀** — there is a significant difference between the two groups."
      }
    ]
  },

  st_p9: {
    stars: 4,
    marksSplit: "(a) 2.5 + (b) 4 = 6.5 Marks",
    examTip: "n ≥ 30 (বা σ জানা) হলে z-test; n < 30 ও σ অজানা হলে Student's t-test।",
    video: { title: "t-Distribution PDF Bangla — AlgoBangla29", lang: "বাংলা", url: "https://www.youtube.com/watch?v=yiYgmqeV-lA" },
    playlist: { title: "Probability & Stats — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiFjZP4z1_3Kr3m3J5wu5Q8V" },
    sections: [
      {
        type: "text",
        heading: "(a) Student's t-Test vs Normal z-Test",
        content: "Student's t-test: t = (x̄ − μ₀) / (s / √n), where s = √[∑(xᵢ − x̄)² / (n − 1)] (used for small samples when σ is unknown). Normal z-test: z = (x̄ − μ₀) / (σ / √n) (used for large samples or known σ). Two-sample independent t-test: t = (x̄₁ − x̄₂) / [s_p √(1/n₁ + 1/n₂)], df = n₁ + n₂ − 2."
      },
      {
        type: "steps",
        heading: "(b) Worked 2024 Q4(c): 1-Sample Normal z-Test (n = 400, μ = 5, σ² = 4, x̄ = 4.45)",
        items: [
          "Standard deviation σ = √4 = 2. Hypotheses: H₀: μ = 5 vs H₁: μ ≠ 5 (critical z₀.₀₁ = ±2.58).",
          "z = (x̄ − μ) / (σ / √n) = (4.45 − 5) / (2 / √400) = −0.55 / 0.10 = **−5.50**.",
          "Decision: Since |z| = 5.50 > 2.58, **Reject H₀**."
        ]
      }
    ]
  },

  st_p10: {
    stars: 3,
    marksSplit: "Short Question: 3–4 Marks (2024 Q5b / 2022 Q6b)",
    examTip: "df = (r−1)(c−1) প্রমাণটি মাত্র ৩ লাইনের — পরীক্ষার আগে অবশ্যই দেখে রাখবেন।",
    video: { title: "Chi-Square Test — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=s_cPvnU72g4" },
    playlist: { title: "Hypothesis Testing — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLHRHy1-UoGh0aG_btaonKsgQhDv9Vwbhq" },
    sections: [
      {
        type: "text",
        heading: "(a) Proof: df = (r − 1)(c − 1) in an r × c Contingency Table",
        content: "Total number of cells = rc. Constraints consist of r row totals and c column totals, but 1 constraint is redundant because ∑Rᵢ = ∑Cⱼ = N. Thus, independent constraints = r + c − 1.\nTherefore, Degrees of Freedom = total cells − independent constraints = rc − (r + c − 1) = rc − r − c + 1 = **(r − 1)(c − 1)** (Proved)."
      },
      {
        type: "text",
        heading: "(b) One-Sample Run Test (Test for Randomness)",
        content: "A 'run' is a sequence of consecutive identical symbols (such as H/T or +/−).\nSteps: (1) Count total runs R and the frequencies n₁, n₂ of the two symbols. (2) For large samples: E(R) = [2n₁n₂ / (n₁ + n₂)] + 1 and Var(R) = [2n₁n₂(2n₁n₂ − n₁ − n₂)] / [(n₁ + n₂)²(n₁ + n₂ − 1)]. (3) Compute z = (R − E(R)) / √Var(R) to test randomness."
      }
    ]
  },

  // ============================================================================
  // ACCO2111: INDUSTRIAL MANAGEMENT & ACCOUNTANCY (ac_p1 .. ac_p10)
  // ============================================================================
  ac_p1: {
    stars: 5,
    marksSplit: "(a) 2 + (b) 6.75 = 8.75 Marks (10/10 sets!)",
    examTip: "প্রতিটি জাবেদায় অবশ্যই Date, Account Titles & Explanation (Narration), Dr ও Cr টাকার ঘর এবং শেষে Total Dr = Total Cr মিলিয়ে দেখাবেন!",
    video: { title: "জাবেদা শিখুন সহজ কৌশলে — FAMS4.0", lang: "বাংলা", url: "https://www.youtube.com/watch?v=sryclr8C9sc" },
    playlist: { title: "Principles of Accounting — BBA 360", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLhr_wrF4nH5O13dTM_FJ0TSFJX2Cd4SVe" },
    sections: [
      {
        type: "text",
        heading: "(a) Purpose of Accounting and Debit/Credit Rules",
        content: "Accounting records, classifies, and summarizes financial transactions to report profit/loss and financial position to owners, banks, tax authorities, and investors.\nRules: Assets, Expenses, and Drawings increase on Debit (decrease on Credit). Liabilities, Capital, and Revenues increase on Credit (decrease on Debit)."
      },
      {
        type: "table",
        heading: "(b) Worked General Journal — Mr. Hamid's Shoe Store (Sep 2026, 2025 Q4 Pattern)",
        headers: ["Date", "Account Titles & Explanation", "Dr (Tk)", "Cr (Tk)"],
        rows: [
          ["Sep 1", "Cash Dr. / Capital Cr. (Invested cash in business)", "1,50,000", "1,50,000"],
          ["Sep 3", "Rent Expense Dr. / Cash Cr. (Paid shop rent)", "10,000", "10,000"],
          ["Sep 6", "Purchases Dr. / Accounts Payable (Kalam) Cr. (Credit purchase)", "30,000", "30,000"],
          ["Sep 10", "Advertising Expense Dr. / Cash Cr. (Paid for advertising)", "2,000", "2,000"],
          ["Sep 15", "Accounts Receivable Dr. / Sales Revenue Cr. (Credit sales)", "15,000", "15,000"],
          ["Sep 20", "Drawings Dr. / Cash Cr. (Cash withdrawn for personal use)", "2,000", "2,000"],
          ["Sep 25", "Accounts Payable (Kalam) Dr. / Cash Cr. (Paid creditor Kalam)", "15,000", "15,000"],
          ["Sep 30", "Salaries Expense Dr. / Cash Cr. (Paid staff salaries)", "5,000", "5,000"],
          ["TOTAL", "Total Debit = Total Credit (Balanced)", "2,29,000", "2,29,000"]
        ]
      }
    ]
  },

  ac_p2: {
    stars: 5,
    marksSplit: "(a) 2 + (b) 6.75 = 8.75 Marks (8/10 sets!)",
    examTip: "Unbalanced Trial Balance ঠিক করার সময় মনে রাখুন: Assets/Expenses/Drawings = Debit; Liabilities/Capital/Revenues = Credit।",
    video: { title: "রেওয়ামিল তৈরির সহজ নিয়ম — Teachers BD", lang: "বাংলা", url: "https://www.youtube.com/watch?v=MQ6xYhA4aMo" },
    playlist: { title: "রেওয়ামিল প্লেলিস্ট — Teachers BD", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLlH0F5G8D8-kG4lncVtnwL9Vblq6-SQyk" },
    sections: [
      {
        type: "text",
        heading: "(a) Trial Balance Definition and Correction Rule",
        content: "A Trial Balance is a statement listing all ledger account balances to verify arithmetical accuracy (Total Dr = Total Cr).\nDebit side: Cash, Bank, A/R, Opening Inventory, Prepaid Insurance, Fixed Deposit, Equipment, Drawings, Purchases, and all Expenses.\nCredit side: Capital, A/P, Salaries Payable, Bank Loan, Sales Revenue, and Service Revenue."
      },
      {
        type: "table",
        heading: "(b) Sample Corrected Trial Balance (RU 2025/2024 Pattern — Balanced)",
        headers: ["Account Title", "Type", "Debit (Tk)", "Credit (Tk)"],
        rows: [
          ["Cash in Hand", "Asset", "35,000", "—"],
          ["Cash at Bank", "Asset", "60,000", "—"],
          ["Accounts Receivable", "Asset", "42,000", "—"],
          ["Merchandise Inventory (Opening)", "Asset", "28,000", "—"],
          ["Prepaid Insurance", "Asset", "6,000", "—"],
          ["Office Equipment", "Asset", "55,000", "—"],
          ["Drawings", "Contra Equity", "9,000", "—"],
          ["Purchases", "Expense", "85,000", "—"],
          ["Salaries & Rent Expense", "Expense", "30,000", "—"],
          ["Capital (Owner's Equity)", "Equity", "—", "1,40,000"],
          ["Accounts Payable", "Liability", "—", "32,000"],
          ["Salaries Payable", "Liability", "—", "8,000"],
          ["Sales Revenue", "Revenue", "—", "1,70,000"],
          ["TOTAL", "Dr = Cr (Balanced)", "3,50,000", "3,50,000"]
        ]
      }
    ]
  },

  ac_p3: {
    stars: 5,
    marksSplit: "(a) 2 + (b) 3 + (c) 3.75 = 8.75 Marks (10/10 sets!)",
    examTip: "ম্যাসলোর ৫টি স্তর পিরামিড আকারে নিচ থেকে ওপরে (Physiological → Self-Actualization) এঁকে দিলে পরীক্ষক সাথে সাথে পুরো নম্বর দেন।",
    video: { title: "ম্যাসলোর চাহিদা তত্ত্ব — Educational Zone", lang: "বাংলা", url: "https://www.youtube.com/watch?v=XFvl868AclY" },
    playlist: { title: "Principles of Management — Accounting Seekho", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLnyJK8kcdCduDmIupzsKHiZ9lXH5uWald" },
    sections: [
      {
        type: "steps",
        heading: "(a)-(b) Definition of Planning and Its 7 Steps",
        items: [
          "Planning: The mental process of deciding in advance what is to be done, when, how, and by whom.",
          "Steps 1–3: (1) Setting Objectives, (2) Developing Planning Premises, (3) Identifying Alternatives.",
          "Steps 4–7: (4) Evaluating Alternatives, (5) Selecting the Best Alternative, (6) Implementing the Plan, (7) Reviewing and Follow-up."
        ]
      },
      {
        type: "table",
        heading: "(c) Maslow's Hierarchy of Needs (5 Levels, Bottom to Top)",
        headers: ["Level", "Need Category", "Workplace / Personal Example"],
        rows: [
          ["5 (Top)", "Self-Actualization", "Creative work, leadership, reaching full potential"],
          ["4", "Esteem Needs", "Promotion, recognition, awards, self-respect"],
          ["3", "Social / Belonging", "Friendship, teamwork, healthy work environment"],
          ["2", "Safety / Security", "Job security, health insurance, pension, safe workplace"],
          ["1 (Basic)", "Physiological Needs", "Food, clothing, shelter, basic salary"]
        ]
      },
      {
        type: "text",
        heading: "Fayol's Key Principles and Levels of Management",
        content: "Fayol's key principles (14 total): Division of Work, Authority & Responsibility, Unity of Command, Unity of Direction, Scalar Chain, Esprit de Corps, etc.\nLevels: Top (CEO/Board — strategy & planning), Middle (Dept. Managers — coordination), Lower/First-line (Supervisors — daily supervision)."
      }
    ]
  },

  ac_p4: {
    stars: 5,
    marksSplit: "(a) 3 + (b) 3 + (c) 2.75 = 8.75 Marks (10/10 sets!)",
    examTip: "Company তুলনায় সদস্য সংখ্যা (Private 2–50, Public 7–unlimited) ও শেয়ার হস্তান্তর পয়েন্টটি অবশ্যই হাইলাইট করবেন।",
    video: { title: "Business Organisation — Accounting Seekho", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLnyJK8kcdCdvKDr0zbjZMBkkY2dah8P_l" },
    playlist: { title: "Business Organisation Complete — Accounting Seekho", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLnyJK8kcdCdvKDr0zbjZMBkkY2dah8P_l" },
    sections: [
      {
        type: "table",
        heading: "(a) Private Limited vs Public Limited Company",
        headers: ["Basis", "Private Ltd. Company", "Public Ltd. Company"],
        rows: [
          ["Number of members", "Minimum 2, maximum 50", "Minimum 7, maximum unlimited (limited by shares)"],
          ["Number of directors", "At least 2", "At least 3"],
          ["Sale of shares", "Cannot offer shares to the public", "Shares can be traded publicly on stock exchange"],
          ["Share transfer", "Restricted (requires permission)", "Freely transferable"],
          ["Name suffix", "'Private Limited' / '(Pvt.) Ltd.'", "'Limited' / 'PLC'"]
        ]
      },
      {
        type: "text",
        heading: "(b)-(c) Business = Industry + Commerce and Features of Business",
        content: "• Industry: Produces goods from raw materials (Primary, Genetic, Extractive, Manufacturing, Construction).\n• Commerce: Delivers goods to consumers (Trade + Aids to Trade: banking, insurance, transport, warehousing, advertising).\n• Features: Profit motive, risk and uncertainty, regularity of transactions, economic activity, legal validity, and utility creation."
      }
    ]
  },

  ac_p5: {
    stars: 5,
    marksSplit: "(a) 2 + (b) 6.75 = 8.75 Marks (2025 Q6 New Hot!)",
    examTip: "ব্যাংকে নগদ জমা ও অফিসের প্রয়োজনে ব্যাংক থেকে উত্তোলন = Contra Entry (‘C’ লিখুন)। বাকিতে ক্রয়-বিক্রয় কখনোই Cash Book-এ আসে না — নোট হিসেবে লিখে দেবেন!",
    video: { title: "Cash Book Bangla — Kamruzzaman Sir", lang: "বাংলা", url: "https://www.youtube.com/watch?v=LsgjJtzsWwg" },
    playlist: { title: "Financial Accounting — Mostafizur Rahman", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLEwuLQAH1k24jdtDtcJyCB4mfrhPZbsAg" },
    sections: [
      {
        type: "text",
        heading: "(a) 9 Steps of the Accounting Cycle",
        content: "1. Analyze Transactions → 2. Journalize → 3. Post to Ledger → 4. Unadjusted Trial Balance → 5. Adjusting Entries → 6. Adjusted Trial Balance → 7. Financial Statements → 8. Closing Entries → 9. Post-Closing Trial Balance."
      },
      {
        type: "table",
        heading: "(b) Worked Double-Column Cash Book (Sample — Rafi & Co Pattern, Tk)",
        headers: ["Dr Date / Particulars", "C / Ref", "Cash", "Bank", "Cr Date / Particulars", "C / Ref", "Cash", "Bank"],
        rows: [
          ["Jun 1 Balance b/d", "", "20,000", "50,000", "Jun 5 Rent Exp", "", "8,000", "—"],
          ["Jun 3 Cash Sales", "", "15,000", "—", "Jun 8 By Bank A/c (Contra)", "C", "10,000", "—"],
          ["Jun 8 To Cash A/c (Contra)", "C", "—", "10,000", "Jun 12 A/P (Cheque)", "", "—", "18,000"],
          ["Jun 15 To Bank A/c (Contra)", "C", "5,000", "—", "Jun 15 By Cash A/c (Contra)", "C", "—", "5,000"],
          ["Jun 22 A/R (Cheque)", "", "—", "12,000", "Jun 28 Bank Charge", "", "—", "1,000"],
          ["", "", "", "", "Jun 30 Balance c/d", "", "22,000", "48,000"],
          ["TOTAL", "", "40,000", "72,000", "TOTAL (Balanced)", "", "40,000", "72,000"]
        ]
      },
      {
        type: "text",
        heading: "Important Note",
        content: "Opening balances on Jul 1 (Balance b/d): **Cash Tk 22,000** and **Bank Tk 48,000**. Any credit transaction (such as 'Office equipment purchased on credit') is NOT recorded in the Cash Book because no cash or bank balance changes."
      }
    ]
  },

  ac_p6: {
    stars: 4,
    marksSplit: "7–8.75 Marks (Top 2026 Comeback Candidate!)",
    examTip: "২০২৫-এ CVP/BEP বাদ গেছে অথচ ৭/১০ সেটে এসেছে! তাই সূত্র ৬টি মুখস্থ রেখে নিচের নমুনা অংকটি খাতায় দুবার করুন।",
    video: { title: "Break-Even Point Bangla — Edutubebd", lang: "বাংলা", url: "https://www.youtube.com/watch?v=C1CABIAya5g" },
    playlist: { title: "Financial Accounting — Accounting Seekho", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLnyJK8kcdCds1A98RB9Qh9jtbXN-q7cwB" },
    sections: [
      {
        type: "table",
        heading: "CVP / Break-Even Point (BEP) Worked Example (SP = Tk 50, VC = Tk 30, FC = Tk 80,000, Sales = 5,000 units)",
        headers: ["Measure", "Formula", "Calculation and Answer"],
        rows: [
          ["Contribution Margin (CM / unit)", "SP − VC", "50 − 30 = **Tk 20 / unit**"],
          ["CM Ratio (P/V Ratio)", "(CM / SP) × 100", "(20 / 50) × 100 = **40%**"],
          ["BEP (Units)", "FC / CM per unit", "80,000 / 20 = **4,000 units**"],
          ["BEP (Taka Sales)", "FC / CM Ratio", "80,000 / 0.40 = **Tk 2,00,000**"],
          ["Margin of Safety (MoS)", "Actual Sales − BEP", "5,000 − 4,000 = **1,000 units (Tk 50,000)**"],
          ["Target Sales (Profit = Tk 40,000)", "(FC + Target Profit) / CM", "(80,000 + 40,000) / 20 = **6,000 units**"]
        ]
      }
    ]
  },

  ac_p7: {
    stars: 4,
    marksSplit: "8.75 Marks (Exact Same Pattern in 2023 & 2024!)",
    examTip: "১০-কলাম কার্যপত্রে সবসময় ৫টি জোড়া কলাম (প্রতিটি Dr/Cr): Unadjusted TB → Adjustments → Adjusted TB → Income Statement → Balance Sheet।",
    video: { title: "10 Column Worksheet — Mostafizur Rahman", lang: "বাংলা", url: "https://www.youtube.com/watch?v=BlsZ0WdCzTY" },
    playlist: { title: "10-Column Work Sheet — Mostafizur Rahman", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLEwuLQAH1k26cIW1WL-lMmEC6a83JUMHT" },
    sections: [
      {
        type: "table",
        heading: "(a) 4 Common Adjusting Entries (Luna / Polina Style)",
        headers: ["Adjustment", "Debit", "Credit"],
        rows: [
          ["1. Expired insurance", "Insurance Expense", "Prepaid Insurance"],
          ["2. Supplies used (Opening − Ending on hand)", "Supplies Expense", "Supplies"],
          ["3. Monthly depreciation", "Depreciation Expense", "Accumulated Depreciation"],
          ["4. Accrued interest", "Interest Expense", "Interest Payable"]
        ]
      },
      {
        type: "steps",
        heading: "(b) Order of Preparing the 10-Column Worksheet and 3 Financial Statements",
        items: [
          "1) Income Statement columns: Enter only Revenues (Cr) and Expenses (Dr). The difference is Net Income (when Cr > Dr).",
          "2) Owner's Equity Statement: Beginning Capital + Net Income − Drawings = Ending Capital.",
          "3) Balance Sheet columns: Assets (Dr) = Liabilities + Ending Capital (Cr). Adding Net Income to the Cr column balances both sides."
        ]
      }
    ]
  },

  ac_p8: {
    stars: 4,
    marksSplit: "(a) 3 + (b) 3 + (c) 2.75 = 8.75 Marks (2025 Q3!)",
    examTip: "২০২৫-এ পুরো Q3 এসেছে! Product vs Process Layout-এর পার্থক্য ও Process-এর সুবিধা বুলেট পয়েন্টে লিখবেন।",
    video: { title: "Types of Plant Layout — AK All Education", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=IOEOyrPYrB0" },
    playlist: { title: "Principles of Management — Accounting Seekho", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLnyJK8kcdCduDmIupzsKHiZ9lXH5uWald" },
    sections: [
      {
        type: "text",
        heading: "(a) 8 Factors Determining Factory Location",
        content: "1. Availability of raw materials, 2. Nearness to market, 3. Skilled and cheap labor, 4. Power, gas, and water supply, 5. Transport and communication, 6. Land cost and room for expansion, 7. Climate and environment, 8. Government policy, tax incentives, and law & order."
      },
      {
        type: "table",
        heading: "(b) 4 Main Types of Plant Layout",
        headers: ["Layout Type", "Features and Examples"],
        rows: [
          ["Product (Line) Layout", "Machines arranged in sequence of operations — car assembly, bottling plant."],
          ["Process (Functional) Layout", "Similar machines grouped in one department — hospital, workshop, garments cutting."],
          ["Fixed-Position Layout", "Heavy product stays fixed; workers and tools move to it — shipbuilding, bridge construction."],
          ["Cellular Layout", "Mixed machines grouped in small cells for product families — modern smart factories."]
        ]
      },
      {
        type: "text",
        heading: "(c) Key Advantages of Process Layout",
        content: "High flexibility (handles varied/custom products), breakdown of one machine does not stop the entire line, better machine utilization (less duplication), and easier supervision and specialization of skilled workers."
      }
    ]
  },

  ac_p9: {
    stars: 3,
    marksSplit: "Short Notes (Any 4): 8.75 Marks",
    examTip: "প্রতিটি cost পয়েন্টে ১ লাইন সংজ্ঞা + ১টি বাস্তব উদাহরণ দিলেই ফুল মার্কস!",
    video: { title: "Functions of Management — Accounting Seekho", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=WcNgCYgp0TM" },
    playlist: { title: "Financial Accounting — Accounting Seekho", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLnyJK8kcdCds1A98RB9Qh9jtbXN-q7cwB" },
    sections: [
      {
        type: "table",
        heading: "Cost Classifications Short Notes Table",
        headers: ["Cost Type", "Definition and Example"],
        rows: [
          ["Variable Cost", "Total cost changes directly with output (constant per unit). Example: raw materials."],
          ["Fixed Cost", "Total cost stays constant within a relevant range of output. Example: factory rent."],
          ["Direct vs Indirect", "Direct cost is traced directly to a product (direct labor/material); Indirect cannot be traced directly (factory electricity, manager salary)."],
          ["Product vs Period", "Product cost is attached to inventory until sold; Period cost is expensed in the period incurred (office rent, advertising)."],
          ["Opportunity Cost", "Benefit given up by choosing one alternative over the next best option."],
          ["Sunk Cost", "Past cost that cannot be recovered — irrelevant for future decisions."]
        ]
      }
    ]
  },

  ac_p10: {
    stars: 3,
    marksSplit: "5–6 Marks (Accounting Equation Tabular Analysis)",
    examTip: "প্রতিটি সারির পর Assets == Liabilities + Owner's Equity মিলিয়ে চেক করুন — একটি ভুল হলেই পরের সব সারি নষ্ট হয়!",
    video: { title: "হিসাব সমীকরণ Bangla — FAMS4.0", lang: "বাংলা", url: "https://www.youtube.com/watch?v=1Jf_lkXo1Uk" },
    playlist: { title: "Accounting Equation — BBA 360", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLhr_wrF4nH5MTH3_esanKNTLbdLRYhxsR" },
    sections: [
      {
        type: "table",
        heading: "Tabular Analysis: Assets (A) = Liabilities (L) + Owner's Equity (OE)",
        headers: ["Transaction", "Cash", "A/R", "Equip", "=", "A/P", "Capital / OE"],
        rows: [
          ["1. Invested cash Tk 1,00,000", "+1,00,000", "0", "0", "=", "0", "+1,00,000"],
          ["2. Bought equipment on credit Tk 40,000", "0", "0", "+40,000", "=", "+40,000", "0"],
          ["3. Provided service for cash Tk 25,000", "+25,000", "0", "0", "=", "0", "+25,000 (Rev)"],
          ["4. Provided service on account Tk 15,000", "0", "+15,000", "0", "=", "0", "+15,000 (Rev)"],
          ["5. Paid rent Tk 10,000", "−10,000", "0", "0", "=", "0", "−10,000 (Exp)"],
          ["6. Paid accounts payable Tk 20,000", "−20,000", "0", "0", "=", "−20,000", "0"],
          ["BALANCE", "95,000", "15,000", "40,000", "=", "20,000", "1,30,000"]
        ]
      },
      {
        type: "text",
        heading: "Equation Verification",
        content: "Total Assets = 95,000 + 15,000 + 40,000 = **Tk 1,50,000**. Total L + OE = 20,000 + 1,30,000 = **Tk 1,50,000** (Balanced)."
      }
    ]
  }
};
