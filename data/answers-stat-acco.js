"use strict";

// Exam-Script Ready ("খাতায় লেখার মতো") Full Answers — Part 3: STAT2111 & ACCO2111 (20 Answers)
// All statistical math & accounting tables balanced & verified; all video/playlist URLs live oEmbed-checked.

const ANSWERS_STAT_ACCO = {
  // ============================================================================
  // STAT2111: THEORY OF STATISTICS (st_p1 .. st_p10)
  // ============================================================================
  st_p1: {
    stars: 5,
    marksSplit: "(a) ২ + (b) ৩.৫ + (c) ৩.২৫ = ৮.৭৫ নম্বর (৮/৮ বছর!)",
    examTip: "2×2 ডেরিভেশনে দেখান প্রতি ঘরের (O−E) মান সংখ্যাগতভাবে সমান |ad−bc|/N — তাহলেই মাত্র ৪ লাইনে প্রমাণ শেষ!",
    video: { title: "Chi-Square Independence — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=-yyw-FT2iPM" },
    playlist: { title: "Theory of Statistics — AlgoBangla29", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PL-fqJwobrXB-4pQW4-jBiEs0LwpW9zji3" },
    sections: [
      {
        type: "text",
        heading: "(a) r × c Contingency Table ও Chi-Square টেস্টের শর্তাবলি",
        content: "দুটি categorical attribute-এর যুগপৎ গণসংখ্যা (joint frequency) প্রদর্শনের r-সারি ও c-কলামের টেবিলকে Contingency Table বলে।\nশর্ত: (1) ডেটা frequency/count হতে হবে, (2) নমুনা স্বাধীন ও র‍্যান্ডম, (3) মোট N ≥ 50 ও প্রতিটি expected frequency Eᵢⱼ ≥ 5 (না হলে Yates' correction বা pooling লাগে)।"
      },
      {
        type: "steps",
        heading: "(b) 2×2 টেবিলের জন্য Pearson's χ² সূত্র প্রমাণ",
        items: [
          "ধরি কোষগুলো a, b, c, d; সারি যোগফল R₁=a+b, R₂=c+d; কলাম যোগফল C₁=a+c, C₂=b+d; মোট N = a+b+c+d।",
          "E₁₁ = (a+b)(a+c)/N ⇒ O₁₁ − E₁₁ = [a(a+b+c+d) − (a²+ab+ac+bc)]/N = (ad − bc)/N।",
          "একইভাবে প্রতি কোষে |Oᵢⱼ − Eᵢⱼ| = |ad − bc|/N।",
          "χ² = ∑(Oᵢⱼ−Eᵢⱼ)²/Eᵢⱼ = [(ad−bc)²/N²] · [N/R₁C₁ + N/R₁C₂ + N/R₂C₁ + N/R₂C₂]।",
          "লসাগু করে: χ² = [(ad−bc)²/N] · [(R₁+R₂)(C₁+C₂)/(R₁R₂C₁C₂)] = N(ad−bc)² / [(a+b)(c+d)(a+c)(b+d)] (প্রমাণিত!)।"
        ]
      },
      {
        type: "table",
        heading: "(c) Worked ২০২৫ Q6(c): C++ (45P, 15F) বনাম Python (30P, 30F) @ α = 5%",
        headers: ["Language", "Pass", "Fail", "Row Total"],
        rows: [
          ["C++", "45 (a)", "15 (b)", "60"],
          ["Python", "30 (c)", "30 (d)", "60"],
          ["Col Total", "75", "45", "N = 120"]
        ]
      },
      {
        type: "text",
        heading: "হিসাব ও সিদ্ধান্ত",
        content: "H₀: পাস/ফেল ও প্রোগ্রামিং ভাষা পরস্পর স্বাধীন। H₁: সম্পর্ক আছে।\nχ² = [120 × (45×30 − 15×30)²] / (60 × 60 × 75 × 45) = [120 × 900²] / 12,150,000 = 97,200,000 / 12,150,000 = 8.00।\nCritical মান (df=1, α=0.05): χ²₀.₀₅ = 3.841। যেহেতু 8.00 > 3.841, তাই Reject H₀ — ভাষা ও পাসের মধ্যে তাৎপর্যপূর্ণ সম্পর্ক আছে!"
      }
    ]
  },

  st_p2: {
    stars: 5,
    marksSplit: "(a) ৩ + (b) ২ + (c) ৩.৭৫ = ৮.৭৫ নম্বর (টানা ৬ বছর!)",
    examTip: "Sign Test-এ median-এর সমান মানটি (tie) অবশ্যই বাদ দিয়ে নতুন কার্যকর n লিখবেন — ২০২৫ প্রশ্নে 65 ঠিক ১ বার থাকায় n=11 হবে!",
    video: { title: "Sign Test & Non-Parametric — Dr. Hakeem", lang: "হিন্দি/উর্দু", url: "https://www.youtube.com/watch?v=eJHnA5aYk9E" },
    playlist: { title: "Hypothesis Testing — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLHRHy1-UoGh0aG_btaonKsgQhDv9Vwbhq" },
    sections: [
      {
        type: "table",
        heading: "(a) Parametric বনাম Non-Parametric Test",
        headers: ["মানদণ্ড", "Parametric Test (z, t, F)", "Non-Parametric Test (Sign, MW-U, Run)"],
        rows: [
          ["Distribution শর্ত", "Normal distribution অনুমান করে", "Distribution-free (কোনো শর্ত নেই)"],
          ["পরিমাপ স্কেল", "Interval / Ratio", "Nominal / Ordinal বা skewed data"],
          ["ব্যবহৃত মান", "Mean (μ) ও Variance (σ²)", "Median, Sign (+/−) বা Rank"],
          ["Power (নমুনা ছোট হলে)", "শর্ত মানলে বেশি শক্তিশালী", "আউটলায়ারেও নির্ভরযোগ্য (robust)"]
        ]
      },
      {
        type: "steps",
        heading: "(b)-(c) Worked ২০২৫ Q5(c): Sign Test (Median m₀ = 65 kg @ α = 5%, Two-tailed)",
        items: [
          "প্রদত্ত ডেটা (12 জন): 62, 68, 70, 64, 67, 61, 66, 69, 63, 65, 71, 60।",
          "H₀: Median = 65 kg  vs  H₁: Median ≠ 65 kg।",
          "চিহ্ন (xᵢ − 65): −, +, +, −, +, −, +, +, −, 0(tie), +, −।",
          "tie (65) বাদ দিলে কার্যকর n = 11। ধনাত্মক (+) = 6টি (68,70,67,66,69,71), ঋণাত্মক (−) = 5টি (62,64,61,63,60)।",
          "Test statistic S = min(S⁺, S⁻) = min(6, 5) = 5। (n=11, α=0.05 two-tailed Binomial critical মান = 1)।",
          "সিদ্ধান্ত: যেহেতু S = 5 > 1 (এবং p ≈ 1.0 > 0.05), তাই Fail to Reject H₀ — গড়/মিডিয়ান ওজন 65 kg দাবিটি গ্রহণযোগ্য!"
        ]
      }
    ]
  },

  st_p3: {
    stars: 5,
    marksSplit: "(a) ৩ + (b) ৩ + (c) ২.৭৫ = ৮.৭৫ নম্বর (৮/৮ বছর!)",
    examTip: "Gamma function প্রতিস্থাপন u = (1−2t)x/2 দেখালে MGF ও PDF থেকে E(X)=n, Var(X)=2n একদম পরিষ্কার প্রমাণ হয়।",
    video: { title: "Mean & Var of χ² Bangla — AlgoBangla29", lang: "বাংলা", url: "https://www.youtube.com/watch?v=Xb6ldBKUBMM" },
    playlist: { title: "Theory of Statistics — AlgoBangla29", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PL-fqJwobrXB-4pQW4-jBiEs0LwpW9zji3" },
    sections: [
      {
        type: "text",
        heading: "(a) Chi-Square (χ²) সংজ্ঞা ও PDF",
        content: "যদি Z₁, Z₂, ..., Zₙ স্বাধীন standard normal N(0,1) চলক হয়, তবে X = ∑_{i=1}^n Zᵢ² কে n degrees of freedom (df) বিশিষ্ট χ² চলক বলে।\nPDF: f(x) = [1 / (2^(n/2) Γ(n/2))] · x^(n/2 − 1) · e^(−x/2),  x > 0।"
      },
      {
        type: "steps",
        heading: "(b) MGF ডেরিভেশন, Mean ও Variance",
        items: [
          "M_X(t) = E(e^{tx}) = ∫₀^∞ [1/(2^(n/2)Γ(n/2))] x^(n/2−1) e^(−(1−2t)x/2) dx।",
          "ধরি u = (1−2t)x/2 ⇒ x = 2u/(1−2t), dx = 2du/(1−2t)।",
          "সুতরাং M_X(t) = (1−2t)^(−n/2) · [1/Γ(n/2)] ∫₀^∞ u^(n/2−1) e^(−u) du = (1 − 2t)^(−n/2),  t < 1/2।",
          "E(X) = M'(0) = n এবং E(X²) = M''(0) = n(n+2) ⇒ Var(X) = E(X²) − [E(X)]² = 2n।"
        ]
      },
      {
        type: "text",
        heading: "(c) df-এর প্রভাব ও X ~ χ²(10) হিসাব",
        content: "• X ~ χ²(10) হলে: Mean E(X) = n = 10, এবং Variance Var(X) = 2n = 20 (SD = √20 ≈ 4.47)।\n• df বাড়ার সাথে সাথে χ² ডানদিকে-ঝোঁকা (positively skewed) ভাব কমে গিয়ে Normal কার্ভের মতো সিমেট্রিক হতে থাকে।\n• সম্পর্ক: t = Z / √(χ²_n/n), F = (χ²₁/n₁) / (χ²₂/n₂) এবং t²_n = F(1, n)।"
      }
    ]
  },

  st_p4: {
    stars: 5,
    marksSplit: "(a) ২.৫ + (b) ৪ + (c) ২.২৫ = ৮.৭৫ নম্বর (২০২৫ Q2!)",
    examTip: "Jacobian ও Beta integral B(n₁/2, n₂/2) স্পষ্ট দেখালে F-distribution PDF প্রমাণে পুরো নম্বর নিশ্চিত।",
    video: { title: "F-Distribution PDF — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=RlCYTIU23qA" },
    playlist: { title: "Parametric Tests — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLHRHy1-UoGh2ZuynSMWQt4r7CwxjttFH1" },
    sections: [
      {
        type: "text",
        heading: "(a) F-Statistic ও মূল বৈশিষ্ট্যসমূহ",
        content: "দুটি স্বাধীন χ² চলক U ~ χ²(n₁) ও V ~ χ²(n₂)-এর df-ভাগকৃত অনুপাত: F = (U/n₁) / (V/n₂) ~ F(n₁, n₂)।\nবৈশিষ্ট্য: (1) F ≥ 0 (সর্বদা অঋণাত্মক), (2) Positively skewed, (3) Mean = n₂/(n₂−2) (n₂>2), (4) Reciprocal property: 1/F_{n₁,n₂} ~ F_{n₂,n₁}।"
      },
      {
        type: "steps",
        heading: "(b) F-Distribution-এর PDF ডেরিভেশন",
        items: [
          "যেহেতু U, V স্বাধীন: g(u, v) = [1 / (2^((n₁+n₂)/2) Γ(n₁/2)Γ(n₂/2))] · u^(n₁/2−1) v^(n₂/2−1) e^(−(u+v)/2)।",
          "রূপান্তর: F = (n₂ u)/(n₁ v) ⇒ u = (n₁/n₂) vF এবং Jacobian |J| = ∂u/∂F = (n₁/n₂) v।",
          "v এর সাপেক্ষে 0 থেকে ∞ সমাকলন করলে Gamma ফাংশন মিলে B(n₁/2, n₂/2) তৈরি হয়।",
          "চূড়ান্ত PDF: f(F) = [1 / B(n₁/2, n₂/2)] · (n₁/n₂)^(n₁/2) · F^(n₁/2 − 1) / [1 + (n₁/n₂)F]^((n₁+n₂)/2),  F > 0।"
        ]
      },
      {
        type: "text",
        heading: "(c) t ও F-Distribution-এর সম্পর্ক প্রমাণ (t²_n = F_{1, n})",
        content: "সংজ্ঞা থেকে: t_n = Z / √(χ²_n / n), যেখানে Z ~ N(0,1) এবং χ²_n স্বাধীন।\nউভয় পক্ষে বর্গ করে: t²_n = Z² / (χ²_n / n) = (Z² / 1) / (χ²_n / n)।\nযেহেতু Z² ~ χ²(1), তাই দুটি স্বাধীন χ²-এর অনুপাত হিসেবে t²_n ~ F(1, n)! (প্রমাণিত)।"
      }
    ]
  },

  st_p5: {
    stars: 5,
    marksSplit: "(a) ২.৫ + (b) ৪ + (c) ২.২৫ = ৮.৭৫ নম্বর (৮/৮ বছর!)",
    examTip: "Unbiasedness ও Consistency আলাদা করে দেখাবেন; ২০২৫-এ সরাসরি point estimate অংক (58.67 kg) এসেছে।",
    video: { title: "Unbiasedness Bangla — Samadhan", lang: "বাংলা", url: "https://www.youtube.com/watch?v=1y8ef8vViUI" },
    playlist: { title: "Theory of Estimation — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLHRHy1-UoGh2pdh2hqTAUKtb0bCjttby8" },
    sections: [
      {
        type: "table",
        heading: "(a) Estimator বনাম Estimate",
        headers: ["বিষয়", "Estimator", "Estimate"],
        rows: [
          ["অর্থ", "যে সূত্র/ফাংশন (Statistic) দিয়ে প্যারামিটার অনুমান করা হয়", "ডেটা বসিয়ে পাওয়া নির্দিষ্ট সংখ্যাগত মান"],
          ["প্রকৃতি", "Random Variable (নমুনার সাথে বদলায়)", "একটি স্থির Constant সংখ্যা"],
          ["উদাহরণ", "Sample Mean X̄ = (1/n)∑Xᵢ", "x̄ = 58.67 kg"]
        ]
      },
      {
        type: "steps",
        heading: "(b) প্রমাণ: Sample Mean X̄ হলো μ-এর Unbiased ও Consistent Estimator",
        items: [
          "Unbiasedness: E(X̄) = E[(1/n)∑Xᵢ] = (1/n)∑E(Xᵢ) = (1/n)·(nμ) = μ। যেহেতু E(X̄) = μ, তাই X̄ unbiased!",
          "Consistency: Var(X̄) = Var[(1/n)∑Xᵢ] = (1/n²)∑Var(Xᵢ) = (1/n²)·(nσ²) = σ²/n।",
          "যখন n → ∞, তখন Var(X̄) = σ²/n → 0 এবং E(X̄) = μ। Chebyshev's inequality দ্বারা X̄ →ᵖ μ, তাই X̄ consistent!"
        ]
      },
      {
        type: "text",
        heading: "(c) Worked ২০২৫ Q3(c) Point Estimate",
        content: "প্রদত্ত ওজন: 52, 55, 58, 60, 62, 65 (n = 6)।\nPoint estimate of population mean μ: x̄ = (52 + 55 + 58 + 60 + 62 + 65) / 6 = 352 / 6 = 58.67 kg।"
      }
    ]
  },

  st_p6: {
    stars: 5,
    marksSplit: "(a) ২ + (b) ৪ + (c) ২.৭৫ = ৮.৭৫ নম্বর",
    examTip: "Normal-এর MLE তে σ̂² এর নিচে n থাকে (n−1 নয়!), তাই এটি biased কিন্তু asymptotically unbiased।",
    video: { title: "MLE Normal & Poisson — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=6KCF8krj168" },
    playlist: { title: "Theory of Estimation — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLHRHy1-UoGh2pdh2hqTAUKtb0bCjttby8" },
    sections: [
      {
        type: "text",
        heading: "(a) Likelihood Function ও MLE বৈশিষ্ট্য",
        content: "L(θ) = ∏_{i=1}^n f(xᵢ | θ)। যে θ̂ মানটি L(θ) বা log-likelihood ℓ(θ) = ln L(θ) কে সর্বাধিক করে, তাকে MLE বলে। বৈশিষ্ট্য: Consistent, Invariant (g(θ̂) is MLE of g(θ)), এবং বড় n-এ Asymptotically Efficient।"
      },
      {
        type: "steps",
        heading: "(b) Normal Population N(μ, σ²)-এর MLE (μ̂ ও σ̂²)",
        items: [
          "L(μ, σ²) = (2πσ²)^(−n/2) · exp[ −∑(xᵢ − μ)² / (2σ²) ]।",
          "ℓ = −(n/2)ln(2π) − (n/2)ln(σ²) − [∑(xᵢ − μ)² / (2σ²)]।",
          "∂ℓ/∂μ = (1/σ²)∑(xᵢ − μ) = 0 ⇒ nμ = ∑xᵢ ⇒ μ̂ = x̄।",
          "∂ℓ/∂σ² = −n/(2σ²) + ∑(xᵢ − μ)² / (2σ⁴) = 0 ⇒ σ̂² = (1/n) ∑(xᵢ − x̄)²।"
        ]
      },
      {
        type: "steps",
        heading: "(c) Poisson Population P(λ)-এর MLE (λ̂)",
        items: [
          "PMF: f(xᵢ | λ) = e^(−λ) λ^{xᵢ} / xᵢ! ⇒ L(λ) = e^(−nλ) λ^(∑xᵢ) / ∏(xᵢ!)।",
          "ℓ(λ) = −nλ + (∑xᵢ)ln λ − ∑ln(xᵢ!)।",
          "dℓ/dλ = −n + (∑xᵢ)/λ = 0 ⇒ λ̂ = (1/n)∑xᵢ = x̄। (দ্বিতীয় অন্তরক d²ℓ/dλ² = −∑xᵢ/λ² < 0 ⇒ Maximum!)।"
        ]
      }
    ]
  },

  st_p7: {
    stars: 5,
    marksSplit: "(a) ৩ + (b) ২.২৫ + (c) ৩.৫ = ৮.৭৫ নম্বর (২০২৫ Q4!)",
    examTip: "Type-I (α) ও Type-II (β) Error বোঝানোর জন্য 2×2 টেবিলটি অবশ্যই আঁকবেন — সহজেই পুরো নম্বর আসে।",
    video: { title: "Type I & II Errors — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=Dn0sx0aRQ_E" },
    playlist: { title: "Hypothesis Testing — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLHRHy1-UoGh0aG_btaonKsgQhDv9Vwbhq" },
    sections: [
      {
        type: "table",
        heading: "(a) Type-I ও Type-II Error Decision Matrix",
        headers: ["সিদ্ধান্ত", "H₀ বাস্তবে TRUE", "H₀ বাস্তবে FALSE"],
        rows: [
          ["Fail to Reject H₀", "সঠিক সিদ্ধান্ত (1 − α)", "Type-II Error (β)"],
          ["Reject H₀", "Type-I Error (α — Significance level)", "সঠিক সিদ্ধান্ত (Power = 1 − β)"]
        ]
      },
      {
        type: "steps",
        heading: "(b)-(c) Worked ২০২৫ Q4(c): Variance Test (σ₀²=16, n=12, S²=25, α=5%)",
        items: [
          "হাইপোথিসিস: H₀: σ² = 16 ms²   vs   H₁: σ² ≠ 16 ms² (Two-tailed test)।",
          "Test Statistic: χ² = (n − 1)S² / σ₀² = (12 − 1) × 25 / 16 = 275 / 16 = 17.1875।",
          "Critical Region (df = 11, α = 0.05): প্রদত্ত টেবিল মান = 3.816 এবং 21.92। (Reject H₀ যদি χ² < 3.816 বা χ² > 21.92)।",
          "সিদ্ধান্ত: যেহেতু 3.816 < 17.1875 < 21.92 (acceptance region-এর ভেতরে), তাই Fail to Reject H₀। প্রকৃত variance 16 ms² থেকে ভিন্ন হওয়ার পর্যাপ্ত প্রমাণ নেই।"
        ]
      }
    ]
  },

  st_p8: {
    stars: 4,
    marksSplit: "(a) ২.৫ + (b) ৬.২৫ = ৮.৭৫ নম্বর (২০২৪ Q6!)",
    examTip: "Mann-Whitney U test-এ দুই গ্রুপ একসাথে মিশিয়ে ছোট থেকে বড় ক্রমে Rank বসান, তারপর U₁ ও U₂ উভয়ের যোগফল n₁n₂ সমান হচ্ছে কি না চেক করুন!",
    video: { title: "Mann-Whitney U Test — RENU KAUSHIK", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=t3z-djVWgVw" },
    playlist: { title: "Hypothesis Testing — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLHRHy1-UoGh0aG_btaonKsgQhDv9Vwbhq" },
    sections: [
      {
        type: "text",
        heading: "(a) Mann-Whitney U Test সূত্র ও শর্ত",
        content: "দুটি স্বাধীন গ্রুপের distribution/median সমান কি না তা যাচাইয়ের Non-Parametric টেস্ট (2-sample t-test-এর বিকল্প)। সূত্র:\nU₁ = n₁n₂ + n₁(n₁+1)/2 − R₁   |   U₂ = n₁n₂ − U₁   |   U = min(U₁, U₂)।"
      },
      {
        type: "table",
        heading: "(b) Worked ২০২৪ Q6(c): Group A (12,15,14,10,18) vs Group B (20,22,25,19,24)",
        headers: ["মান (Sorted)", "10", "12", "14", "15", "18", "19", "20", "22", "24", "25"],
        rows: [
          ["Group", "A", "A", "A", "A", "A", "B", "B", "B", "B", "B"],
          ["Rank", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]
        ]
      },
      {
        type: "text",
        heading: "হিসাব ও সিদ্ধান্ত (n₁ = 5, n₂ = 5, α = 0.05 Two-tailed)",
        content: "R₁ (Group A) = 1+2+3+4+5 = 15  |  R₂ (Group B) = 6+7+8+9+10 = 40।\nU₁ = 5(5) + 5(6)/2 − 15 = 25 + 15 − 15 = 25  |  U₂ = 25 − 25 = 0।\nU = min(25, 0) = 0। Critical মান (n₁=5, n₂=5, α=0.05 two-tailed) = 2। যেহেতু U = 0 ≤ 2, তাই Reject H₀ — দুই গ্রুপের মধ্যে উল্লেখযোগ্য পার্থক্য রয়েছে!"
      }
    ]
  },

  st_p9: {
    stars: 4,
    marksSplit: "(a) ২.৫ + (b) ৪ = ৬.৫ নম্বর",
    examTip: "n ≥ 30 (বা σ জানা) হলে z-test; n < 30 ও σ অজানা হলে Student's t-test।",
    video: { title: "t-Distribution PDF Bangla — AlgoBangla29", lang: "বাংলা", url: "https://www.youtube.com/watch?v=yiYgmqeV-lA" },
    playlist: { title: "Probability & Stats — Gate Smashers", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiFjZP4z1_3Kr3m3J5wu5Q8V" },
    sections: [
      {
        type: "text",
        heading: "(a) Student's t বনাম Normal z-test",
        content: "Student's t: t = (x̄ − μ₀)/(s/√n), যেখানে s = √[∑(xᵢ−x̄)²/(n−1)] (অজানা σ, ছোট নমুনা)। Normal z-test: z = (x̄ − μ₀)/(σ/√n) (বড় নমুনা বা জানা σ)। 2-sample independent t: t = (x̄₁ − x̄₂) / [s_p √(1/n₁ + 1/n₂)], df = n₁ + n₂ − 2।"
      },
      {
        type: "steps",
        heading: "(b) Worked ২০২৪ Q4(c): 1-Sample Normal z-test (n=400, μ=5, σ²=4, x̄=4.45)",
        items: [
          "σ = √4 = 2। H₀: μ = 5  vs  H₁: μ ≠ 5 (critical z₀.₀₁ = ±2.58)।",
          "z = (x̄ − μ) / (σ / √n) = (4.45 − 5) / (2 / √400) = −0.55 / 0.10 = −5.50।",
          "সিদ্ধান্ত: যেহেতু |z| = 5.50 > 2.58, তাই Reject H₀!"
        ]
      }
    ]
  },

  st_p10: {
    stars: 3,
    marksSplit: "ছোট প্রশ্ন: ৩–৪ নম্বর (২০২৪ Q5b / ২০২২ Q6b)",
    examTip: "df = (r−1)(c−1) প্রমাণটি মাত্র ৩ লাইনের — পরীক্ষার আগে অবশ্যই দেখে রাখবেন।",
    video: { title: "Chi-Square Test — Dr. GP", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=s_cPvnU72g4" },
    playlist: { title: "Hypothesis Testing — Maulik Analytics", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLHRHy1-UoGh0aG_btaonKsgQhDv9Vwbhq" },
    sections: [
      {
        type: "text",
        heading: "(a) প্রমাণ: r × c Contingency Table-এ df = (r − 1)(c − 1)",
        content: "মোট ঘর (cells) সংখ্যা = rc। স্বাধীন constraint-এর সংখ্যা: rটি row-total + cটি column-total, কিন্তু এদের মধ্য থেকে ১টি total (N = ∑Rᵢ = ∑Cⱼ) redundant। ফলে মোট স্বাধীন constraint = r + c − 1।\nসুতরাং Degrees of Freedom = মোট ঘর − স্বাধীন constraint = rc − (r + c − 1) = rc − r − c + 1 = (r − 1)(c − 1)। (প্রমাণিত!)।"
      },
      {
        type: "text",
        heading: "(b) One-Sample Run Test (Randomness পরীক্ষা)",
        content: "একটি sequence-এ পরপর একই চিহ্নের (H/T বা +/−) সমষ্টিকে 'run' বলে। ধাপ: (1) মোট run সংখ্যা R এবং চিহ্ন দুটির গণনা n₁, n₂ বের করুন। (2) বড় নমুনায় E(R) = [2n₁n₂/(n₁+n₂)] + 1 ও Var(R) = [2n₁n₂(2n₁n₂−n₁−n₂)] / [(n₁+n₂)²(n₁+n₂−1)]। (3) z = (R − E(R)) / √Var(R) বের করে randomness যাচাই করুন।"
      }
    ]
  },

  // ============================================================================
  // ACCO2111: INDUSTRIAL MANAGEMENT & ACCOUNTANCY (ac_p1 .. ac_p10)
  // ============================================================================
  ac_p1: {
    stars: 5,
    marksSplit: "(a) ২ + (b) ৬.৭৫ = ৮.৭৫ নম্বর (১০/১০ সেট!)",
    examTip: "প্রতিটি জাবেদায় অবশ্যই Date, Account Titles & Explanation (Narration), Dr ও Cr টাকার ঘর এবং শেষে Total Dr = Total Cr মিলিয়ে দেখাবেন!",
    video: { title: "জাবেদা শিখুন সহজ কৌশলে — FAMS4.0", lang: "বাংলা", url: "https://www.youtube.com/watch?v=sryclr8C9sc" },
    playlist: { title: "Principles of Accounting — BBA 360", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLhr_wrF4nH5O13dTM_FJ0TSFJX2Cd4SVe" },
    sections: [
      {
        type: "text",
        heading: "(a) হিসাববিজ্ঞানের উদ্দেশ্য ও Golden Rules",
        content: "আর্থিক লেনদেন লিপিবদ্ধ, শ্রেণিবদ্ধ ও বিশ্লেষণ করে লাভ-ক্ষতি ও আর্থিক অবস্থা মালিক, ব্যাংক, কর কর্তৃপক্ষ ও বিনিয়োগকারীদের জানানো। নিয়ম: Asset/Expense/Drawings বাড়লে Debit (কমলে Credit); Liability/Capital/Revenue বাড়লে Credit (কমলে Debit)।"
      },
      {
        type: "table",
        heading: "(b) Worked General Journal — Mr. Hamid's Shoe Store (Sep 2026, ২০২৫ Q4 প্যাটার্ন)",
        headers: ["Date", "Account Titles & Explanation", "Dr (Tk)", "Cr (Tk)"],
        rows: [
          ["Sep 1", "Cash  Dr. / Capital  Cr. (ব্যবসায় নগদ বিনিয়োগ)", "1,50,000", "1,50,000"],
          ["Sep 3", "Rent Expense  Dr. / Cash  Cr. (দোকান ভাড়া প্রদান)", "10,000", "10,000"],
          ["Sep 6", "Purchase  Dr. / Accounts Payable (Kalam)  Cr. (বাকিতে ক্রয়)", "30,000", "30,000"],
          ["Sep 10", "Advertising Expense  Dr. / Cash  Cr. (বিজ্ঞাপন খরচ)", "2,000", "2,000"],
          ["Sep 15", "Accounts Receivable  Dr. / Sales Revenue  Cr. (বাকিতে বিক্রয়)", "15,000", "15,000"],
          ["Sep 20", "Drawings  Dr. / Cash  Cr. (ব্যক্তিগত উত্তোলন)", "2,000", "2,000"],
          ["Sep 25", "Accounts Payable (Kalam)  Dr. / Cash  Cr. (পাওনাদার পরিশোধ)", "15,000", "15,000"],
          ["Sep 30", "Salaries Expense  Dr. / Cash  Cr. (বেতন প্রদান)", "5,000", "5,000"],
          ["TOTAL", "মোট ডেবিট = মোট ক্রেডিট ✅", "2,29,000", "2,29,000"]
        ]
      }
    ]
  },

  ac_p2: {
    stars: 5,
    marksSplit: "(a) ২ + (b) ৬.৭৫ = ৮.৭৫ নম্বর (৮/১০ সেট!)",
    examTip: "Unbalanced Trial Balance ঠিক করার সময় মনে রাখুন: Assets/Expenses/Drawings = Debit; Liabilities/Capital/Revenues = Credit।",
    video: { title: "রেওয়ামিল তৈরির সহজ নিয়ম — Teachers BD", lang: "বাংলা", url: "https://www.youtube.com/watch?v=MQ6xYhA4aMo" },
    playlist: { title: "রেওয়ামিল প্লেলিস্ট — Teachers BD", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLlH0F5G8D8-kG4lncVtnwL9Vblq6-SQyk" },
    sections: [
      {
        type: "text",
        heading: "(a) Trial Balance কী? ও ভুল সংশোধনের নিয়ম",
        content: "খতিয়ানের (Ledger) সকল হিসাবের জের নিয়ে গাণিতিক শুদ্ধতা যাচাইয়ের তালিকা। ডেবিট দিকে: Cash, Bank, A/R, Inventory, Prepaid Ins, Fixed Deposit, Equipment, Drawings, Purchase, সব Expense। ক্রেডিট দিকে: Capital, A/P, Salary Payable, Bank Loan, Sales Revenue, Service Revenue।"
      },
      {
        type: "table",
        heading: "(b) নমুনা Corrected Trial Balance (রাবি ২০২৫/২০২৪ প্যাটার্ন — Balanced Check)",
        headers: ["Account Title", "ধরন", "Debit (Tk)", "Credit (Tk)"],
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
          ["TOTAL", "Dr == Cr ✅", "3,50,000", "3,50,000"]
        ]
      }
    ]
  },

  ac_p3: {
    stars: 5,
    marksSplit: "(a) ২ + (b) ৩ + (c) ৩.৭৫ = ৮.৭৫ নম্বর (১০/১০ সেট!)",
    examTip: "ম্যাসলোর ৫টি স্তর পিরামিড আকারে নিচ থেকে ওপরে (Physiological → Self-Actualization) এঁকে দিলে পরীক্ষক সাথে সাথে পুরো নম্বর দেন।",
    video: { title: "ম্যাসলোর চাহিদা তত্ত্ব — Educational Zone", lang: "বাংলা", url: "https://www.youtube.com/watch?v=XFvl868AclY" },
    playlist: { title: "Principles of Management — Accounting Seekho", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLnyJK8kcdCduDmIupzsKHiZ9lXH5uWald" },
    sections: [
      {
        type: "steps",
        heading: "(a)-(b) Planning সংজ্ঞা ও ৭টি ধাপ",
        items: [
          "Planning: ভবিষ্যতে কী করা হবে, কখন ও কে করবে — তা আগে থেকে নির্ধারণ করার মানসিক প্রক্রিয়া।",
          "ধাপ ১–৩: (1) লক্ষ্য নির্ধারণ (Setting Objectives), (2) অনুমান নির্ধারণ (Developing Premises), (3) বিকল্প পথ খোঁজা (Identifying Alternatives)।",
          "ধাপ ৪–৭: (4) বিকল্প মূল্যায়ন, (5) সেরা বিকল্প নির্বাচন, (6) বাস্তবায়ন, (7) পর্যালোচনা ও ফলো-আপ (Follow-up)।"
        ]
      },
      {
        type: "table",
        heading: "(c) Maslow's Hierarchy of Needs (নিচ থেকে ওপরে ৫টি স্তর)",
        headers: ["স্তর", "চাহিদার নাম", "কর্মক্ষেত্র / ব্যক্তিগত উদাহরণ"],
        rows: [
          ["৫ (সর্বোচ্চ)", "Self-Actualization (আত্ম-প্রতিষ্ঠা)", "সৃজনশীল কাজ, নেতৃত্ব, নিজের সর্বোচ্চ সম্ভাবনা অর্জন"],
          ["৪", "Esteem Needs (সম্মান)", "পদোন্নতি, স্বীকৃতি, পুরস্কার, আত্মসম্মান"],
          ["৩", "Social / Belonging (সামাজিক)", "বন্ধুত্ব, টিমওয়ার্ক, ভালো কর্মপরিবেশ"],
          ["২", "Safety / Security (নিরাপত্তা)", "চাকরির নিশ্চয়তা, স্বাস্থ্যবীমা, পেনশন, নিরাপদ অফিস"],
          ["১ (মৌলিক)", "Physiological Needs (শারীরবৃত্তীয়)", "খাদ্য, বস্ত্র, বাসস্থান, মূল বেতন"]
        ]
      },
      {
        type: "text",
        heading: "Fayol-এর প্রধান নীতিসমূহ ও Management Levels",
        content: "Fayol: Division of Work, Authority & Responsibility, Unity of Command, Unity of Direction, Scalar Chain, Esprit de Corps ইত্যাদি (মোট ১৪টি)। Levels: Top (CEO/Board — পরিকল্পনা), Middle (Dept Manager — সমন্বয়), Lower/First-line (Supervisor — দৈনন্দিন তদারকি)।"
      }
    ]
  },

  ac_p4: {
    stars: 5,
    marksSplit: "(a) ৩ + (b) ৩ + (c) ২.৭৫ = ৮.৭৫ নম্বর (১০/১০ সেট!)",
    examTip: "Company তুলনায় সদস্য সংখ্যা (Private 2–50, Public 7–unlimited) ও শেয়ার হস্তান্তর পয়েন্টটি অবশ্যই হাইলাইট করবেন।",
    video: { title: "Business Organisation — Accounting Seekho", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLnyJK8kcdCdvKDr0zbjZMBkkY2dah8P_l" },
    playlist: { title: "Business Organisation Complete — Accounting Seekho", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLnyJK8kcdCdvKDr0zbjZMBkkY2dah8P_l" },
    sections: [
      {
        type: "table",
        heading: "(a) Private Limited বনাম Public Limited Company",
        headers: ["মানদণ্ড", "Private Ltd. Company", "Public Ltd. Company"],
        rows: [
          ["সদস্য সংখ্যা", "সর্বনিম্ন ২, সর্বোচ্চ ৫০ জন", "সর্বনিম্ন ৭, সর্বোচ্চ সীমাহীন (শেয়ার দ্বারা সীমিত)"],
          ["পরিচালক সংখ্যা", "কমপক্ষে ২ জন", "কমপক্ষে ৩ জন"],
          ["শেয়ার বিক্রয়", "জনসাধারণের কাছে বিক্রি নিষিদ্ধ", "স্টক এক্সচেঞ্জে প্রকাশ্যে ক্রয়-বিক্রয়যোগ্য"],
          ["শেয়ার হস্তান্তর", "অন্যের অনুমতি ছাড়া যায় না", "অবাধে হস্তান্তরযোগ্য"],
          ["নামের শেষে", "‘Private Limited’ / ‘(Pvt.) Ltd.’", "‘Limited’ / ‘PLC’"]
        ]
      },
      {
        type: "text",
        heading: "(b)-(c) Business = Industry + Commerce ও ব্যবসায়ের বৈশিষ্ট্য",
        content: "• Industry (শিল্প): কাঁচামাল থেকে পণ্য উৎপাদন (Primary, Genetic, Extractive, Manufacturing, Construction)।\n• Commerce (বাণিজ্য): উৎপাদিত পণ্য ভোক্তার কাছে পৌঁছানো (Trade + Aids to Trade: ব্যাংকিং, বীমা, পরিবহন, গুদামজাতকরণ, বিজ্ঞাপন)।\n• বৈশিষ্ট্য: মুনাফার উদ্দেশ্য, ঝুঁকি ও অনিশ্চয়তা, লেনদেনের পৌনঃপুনিকতা, অর্থনৈতিক কর্মকাণ্ড, আইনগত বৈধতা ও উপযোগ সৃষ্টি।"
      }
    ]
  },

  ac_p5: {
    stars: 5,
    marksSplit: "(a) ২ + (b) ৬.৭৫ = ৮.৭৫ নম্বর (২০২৫ Q6 নতুন হট!)",
    examTip: "ব্যাংকে নগদ জমা ও অফিসের প্রয়োজনে ব্যাংক থেকে উত্তোলন = Contra Entry (‘C’ লিখুন)। বাকিতে ক্রয়-বিক্রয় কখনোই Cash Book-এ আসে না — নোট হিসেবে লিখে দেবেন!",
    video: { title: "Cash Book Bangla — Kamruzzaman Sir", lang: "বাংলা", url: "https://www.youtube.com/watch?v=LsgjJtzsWwg" },
    playlist: { title: "Financial Accounting — Mostafizur Rahman", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLEwuLQAH1k24jdtDtcJyCB4mfrhPZbsAg" },
    sections: [
      {
        type: "text",
        heading: "(a) Accounting Cycle-এর ৯টি ধাপ",
        content: "1. Analyze Transactions → 2. Journalize → 3. Post to Ledger → 4. Unadjusted Trial Balance → 5. Adjusting Entries → 6. Adjusted Trial Balance → 7. Financial Statements → 8. Closing Entries → 9. Post-Closing Trial Balance।"
      },
      {
        type: "table",
        heading: "(b) Worked Double-Column Cash Book (নমুনা — Rafi & Co প্যাটার্ন, Tk)",
        headers: ["Dr Date / Particulars", "C / Ref", "Cash", "Bank", "Cr Date / Particulars", "C / Ref", "Cash", "Bank"],
        rows: [
          ["Jun 1 Balance b/d", "", "20,000", "50,000", "Jun 5 Rent Exp", "", "8,000", "—"],
          ["Jun 3 Cash Sales", "", "15,000", "—", "Jun 8 Cash (Contra)", "C", "10,000", "—"],
          ["Jun 8 Bank (Contra)", "C", "—", "10,000", "Jun 12 A/P (Cheque)", "", "—", "18,000"],
          ["Jun 15 Cash (Contra)", "C", "5,000", "—", "Jun 15 Bank (Contra)", "C", "—", "5,000"],
          ["Jun 22 A/R (Cheque)", "", "—", "12,000", "Jun 28 Bank Charge", "", "—", "1,000"],
          ["", "", "", "", "Jun 30 Balance c/d", "", "22,000", "48,000"],
          ["TOTAL", "", "40,000", "72,000", "TOTAL ✅", "", "40,000", "72,000"]
        ]
      },
      {
        type: "text",
        heading: "গুরুত্বপূর্ণ নোট",
        content: "পরবর্তী মাসের শুরু (Jul 1) Balance b/d: Cash Tk 22,000 এবং Bank Tk 48,000। কোনো ‘Office equipment purchased on credit’ থাকলে সেটি Cash Book-এ যাবে না (কারণ নগদ বা ব্যাংকের লেনদেন হয়নি)।"
      }
    ]
  },

  ac_p6: {
    stars: 4,
    marksSplit: "৭–৮.৭৫ নম্বর (২০২৬ কামব্যাকের শীর্ষ প্রার্থী!)",
    examTip: "২০২৫-এ CVP/BEP বাদ গেছে অথচ ৭/১০ সেটে এসেছে! তাই সূত্র ৬টি মুখস্থ রেখে নিচের নমুনা অংকটি খাতায় দুবার করুন।",
    video: { title: "Break-Even Point Bangla — Edutubebd", lang: "বাংলা", url: "https://www.youtube.com/watch?v=C1CABIAya5g" },
    playlist: { title: "Financial Accounting — Accounting Seekho", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLnyJK8kcdCds1A98RB9Qh9jtbXN-q7cwB" },
    sections: [
      {
        type: "table",
        heading: "CVP / Break-Even Point (BEP) Worked Example (SP=Tk 50, VC=Tk 30, FC=Tk 80,000, Sales=5,000u)",
        headers: ["মান", "সূত্র", "হিসাব ও উত্তর"],
        rows: [
          ["Contribution Margin (CM/unit)", "SP − VC", "50 − 30 = Tk 20 / unit"],
          ["CM Ratio (P/V Ratio)", "(CM / SP) × 100", "(20 / 50) × 100 = 40%"],
          ["BEP (Units)", "FC / CM per unit", "80,000 / 20 = 4,000 units"],
          ["BEP (Taka Sales)", "FC / CM Ratio", "80,000 / 0.40 = Tk 2,00,000"],
          ["Margin of Safety (MoS)", "Actual Sales − BEP", "5,000 − 4,000 = 1,000 units (Tk 50,000)"],
          ["Target Sales (Profit = Tk 40,000)", "(FC + Target Profit) / CM", "(80,000 + 40,000) / 20 = 6,000 units"]
        ]
      }
    ]
  },

  ac_p7: {
    stars: 4,
    marksSplit: "৮.৭৫ নম্বর (২০২৩ ও ২০২৪ হুবহু একই প্যাটার্ন!)",
    examTip: "১০-কলাম কার্যপত্রে সবসময় ৫টি জোড়া কলাম (প্রতিটি Dr/Cr): Unadjusted TB → Adjustments → Adjusted TB → Income Statement → Balance Sheet।",
    video: { title: "10 Column Worksheet — Mostafizur Rahman", lang: "বাংলা", url: "https://www.youtube.com/watch?v=BlsZ0WdCzTY" },
    playlist: { title: "10-Column Work Sheet — Mostafizur Rahman", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLEwuLQAH1k26cIW1WL-lMmEC6a83JUMHT" },
    sections: [
      {
        type: "table",
        heading: "(a) Luna / Polina স্টাইলের ৪টি সাধারণ Adjusting Entries",
        headers: ["সমন্বয় (Adjustment)", "Debit", "Credit"],
        rows: [
          ["১. বীমা মেয়াদোত্তীর্ণ (Expired Insurance)", "Insurance Expense", "Prepaid Insurance"],
          ["২. ব্যবহৃত সাপ্লাইজ (Opening − Ending on hand)", "Supplies Expense", "Supplies"],
          ["৩. মাসিক অবচয় (Depreciation)", "Depreciation Expense", "Accumulated Depreciation"],
          ["৪. বকেয়া সুদ (Accrued Interest)", "Interest Expense", "Interest Payable"]
        ]
      },
      {
        type: "steps",
        heading: "(b) ১০-কলাম Worksheet ও ৩টি Financial Statement তৈরির ক্রম",
        items: [
          "১) Income Statement কলাম: শুধু Revenue (Cr) ও Expense (Dr) নিন। পার্থক্যটি = Net Income (যদি Cr > Dr)।",
          "২) Owner's Equity Statement: Beginning Capital + Net Income − Drawings = Ending Capital।",
          "৩) Balance Sheet কলাম: Assets (Dr) = Liabilities + Ending Capital (Cr)। Net Income ব্যালান্স শিটের Cr দিকে যোগ করলেই দুই পাশ মিলে যাবে!"
        ]
      }
    ]
  },

  ac_p8: {
    stars: 4,
    marksSplit: "(a) ৩ + (b) ৩ + (c) ২.৭৫ = ৮.৭৫ নম্বর (২০২৫ Q3!)",
    examTip: "২০২৫-এ পুরো Q3 এসেছে! Product vs Process Layout-এর পার্থক্য ও Process-এর সুবিধা বুলেট পয়েন্টে লিখবেন।",
    video: { title: "Types of Plant Layout — AK All Education", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=IOEOyrPYrB0" },
    playlist: { title: "Principles of Management — Accounting Seekho", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLnyJK8kcdCduDmIupzsKHiZ9lXH5uWald" },
    sections: [
      {
        type: "text",
        heading: "(a) কারখানা অবস্থান (Factory Location) নির্ধারণের ৮টি নিয়ামক",
        content: "1. কাঁচামালের সহজলভ্যতা, 2. বাজারের নৈকট্য, 3. দক্ষ ও সুলভ শ্রমিক, 4. বিদ্যুৎ, গ্যাস ও পানি সুবিধা, 5. পরিবহন ও যোগাযোগ, 6. জমির দাম ও ভবিষ্যৎ সম্প্রসারণ, 7. জলবায়ু ও পরিবেশ, 8. সরকারি নীতি, কর ছাড় ও আইনশৃঙ্খলা।"
      },
      {
        type: "table",
        heading: "(b) Plant Layout-এর ৪টি প্রধান ধরন",
        headers: ["Layout ধরন", "বৈশিষ্ট্য ও উদাহরণ"],
        rows: [
          ["Product (Line) Layout", "একই কাজের মেশিন ক্রমানুসারে সাজানো — গাড়ি অ্যাসেম্বলি, বোতলজাতকরণ।"],
          ["Process (Functional) Layout", "একই ধরনের মেশিন এক বিভাগে — হাসপাতাল, ওয়ার্কশপ, গার্মেন্টস কাটিং।"],
          ["Fixed-Position Layout", "বড় পণ্য স্থির থাকে, শ্রমিক/মেশিন যায় — জাহাজ বা ব্রিজ নির্মাণ।"],
          ["Cellular Layout", "ছোট ছোট cell-এ মিশ্র মেশিন — আধুনিক স্মার্ট ফ্যাক্টরি।"]
        ]
      },
      {
        type: "text",
        heading: "(c) Process Layout-এর প্রধান সুবিধাসমূহ",
        content: "উচ্চ নমনীয়তা (বিভিন্ন ধরনের কাস্টম পণ্য তৈরি সম্ভব), একটি মেশিন নষ্ট হলেও পুরো প্রোডাকশন থামে না, মেশিনের সর্বোচ্চ ব্যবহার (less duplication) এবং দক্ষ শ্রমিকদের বিশেষায়ন ও তদারকি সহজ হয়।"
      }
    ]
  },

  ac_p9: {
    stars: 3,
    marksSplit: "Short Notes (যেকোনো ৪টি): ৮.৭৫ নম্বর",
    examTip: "প্রতিটি cost পয়েন্টে ১ লাইন সংজ্ঞা + ১টি বাস্তব উদাহরণ দিলেই ফুল মার্কস!",
    video: { title: "Functions of Management — Accounting Seekho", lang: "হিন্দি", url: "https://www.youtube.com/watch?v=WcNgCYgp0TM" },
    playlist: { title: "Financial Accounting — Accounting Seekho", lang: "হিন্দি", url: "https://www.youtube.com/playlist?list=PLnyJK8kcdCds1A98RB9Qh9jtbXN-q7cwB" },
    sections: [
      {
        type: "table",
        heading: "Cost Classifications শর্ট নোট সারণি",
        headers: ["ব্যয়ের ধরন", "সংজ্ঞা ও উদাহরণ"],
        rows: [
          ["Variable Cost", "উৎপাদন বাড়লে মোট খরচ বাড়ে (প্রতি ইউনিটে স্থির)। যেমন: কাঁচামাল।"],
          ["Fixed Cost", "একটি নির্দিষ্ট সীমায় মোট খরচ স্থির থাকে। যেমন: কারখানা ভাড়া।"],
          ["Direct vs Indirect", "Direct সরাসরি পণ্যে ট্রেস করা যায় (শ্রম/কাঁচামাল); Indirect যায় না (ফ্যাক্টরি বিদ্যুৎ/ম্যানেজার বেতন)।"],
          ["Product vs Period", "Product পণ্যের দামে যুক্ত হয় (inventory); Period সময়ের খরচ হিসেবে IS-এ যায় (অফিস ভাড়া, বিজ্ঞাপন)।"],
          ["Opportunity Cost", "একটি বিকল্প বেছে নেওয়ায় পরবর্তী সেরা বিকল্পের ত্যাগকৃত সুবিধা।"],
          ["Sunk Cost", "অতীতে হয়ে যাওয়া খরচ যা আর ফেরত পাওয়া যায় না — সিদ্ধান্ত গ্রহণে অপ্রাসঙ্গিক!"]
        ]
      }
    ]
  },

  ac_p10: {
    stars: 3,
    marksSplit: "৫–৬ নম্বর (Accounting Equation Tabular Analysis)",
    examTip: "প্রতিটি সারির পর Assets == Liabilities + Owner's Equity মিলিয়ে চেক করুন — একটি ভুল হলেই পরের সব সারি নষ্ট হয়!",
    video: { title: "হিসাব সমীকরণ Bangla — FAMS4.0", lang: "বাংলা", url: "https://www.youtube.com/watch?v=1Jf_lkXo1Uk" },
    playlist: { title: "Accounting Equation — BBA 360", lang: "বাংলা", url: "https://www.youtube.com/playlist?list=PLhr_wrF4nH5MTH3_esanKNTLbdLRYhxsR" },
    sections: [
      {
        type: "table",
        heading: "Tabular Analysis: Assets (A) = Liabilities (L) + Owner's Equity (OE)",
        headers: ["লেনদেন", "Cash", "A/R", "Equip", "=", "A/P", "Capital / OE"],
        rows: [
          ["১. নগদ বিনিয়োগ ১,০০,০০০", "+1,00,000", "0", "0", "=", "0", "+1,00,000"],
          ["২. বাকিতে যন্ত্রপাতি ক্রয় ৪০,০০০", "0", "0", "+40,000", "=", "+40,000", "0"],
          ["৩. নগদে সেবা প্রদান ২৫,০০০", "+25,000", "0", "0", "=", "0", "+25,000 (Rev)"],
          ["৪. বাকিতে সেবা প্রদান ১৫,০০০", "0", "+15,000", "0", "=", "0", "+15,000 (Rev)"],
          ["৫. ভাড়া প্রদান ১০,০০০", "−10,000", "0", "0", "=", "0", "−10,000 (Exp)"],
          ["৬. পাওনাদার পরিশোধ ২০,০০০", "−20,000", "0", "0", "=", "−20,000", "0"],
          ["BALANCE ✅", "95,000", "15,000", "40,000", "=", "20,000", "1,30,000"]
        ]
      },
      {
        type: "text",
        heading: "সমীকরণ যাচাই",
        content: "মোট Assets = 95,000 + 15,000 + 40,000 = Tk 1,50,000। মোট L + OE = 20,000 + 1,30,000 = Tk 1,50,000। (সমান ✅)।"
      }
    ]
  }
};
