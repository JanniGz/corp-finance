window.CF_TOPICS = [
  {
    id: "L1",
    name: "L1: Corporate Finance, Governance & Ethics",
    shortName: "L1: Governance & Ethics",
    lecture: "Lecture 1"
  },
  {
    id: "L2",
    name: "L2: Time Value of Money & Investment Rules",
    shortName: "L2: TVM & Investment Rules",
    lecture: "Lecture 2 & Tutorials 1–2"
  },
  {
    id: "L3",
    name: "L3: Project Cash Flows, Risk Analysis & CAPM",
    shortName: "L3: Cash Flows, Risk & CAPM",
    lecture: "Lecture 3 & Tutorials 2–3"
  },
  {
    id: "L4",
    name: "L4: Cost of Capital (WACC) & Capital Structure",
    shortName: "L4: WACC & Capital Structure",
    lecture: "Lecture 4 & Tutorial 3"
  },
  {
    id: "L5",
    name: "L5: Payout Policy & Corporate Financing",
    shortName: "L5: Payout Policy & IPOs",
    lecture: "Lecture 5"
  },
  {
    id: "EXCEL",
    name: "Excel Financial Modeling & Exam Traps",
    shortName: "Excel Modeling & Traps",
    lecture: "Tutorials 1–2 & Worksheets 2-1/2-2/2-3"
  }
];

window.CF_QUESTIONS = [
  // =========================================================================
  // OFFICIAL FINAL EXAM SAMPLE QUESTIONS (14 QUESTIONS: EXAM-01 .. EXAM-14)
  // Source: PMBA6003_Final Exam_Sample Questions with Answers.pdf
  // =========================================================================
  {
    id: "EXAM-01",
    topic: "L2",
    source: "Final Exam Sample",
    type: "Quantitative",
    difficulty: "Standard",
    question: "Meadow Brook Manor would like to buy some additional land and build a new assisted living center. The anticipated total cost is $23.6 million. The CEO of the firm is quite conservative and will only do this when the company has sufficient funds to pay cash for the entire construction project. Management has decided to save $1.2 million a quarter for this purpose. The firm earns 6.25 percent, compounded quarterly, on the funds it saves. How long does the company have to wait before expanding its operations?",
    options: [
      "16.36 quarters",
      "4.32 years",
      "17.84 quarters",
      "57.84 months",
      "4.91 years"
    ],
    answer: 1,
    explanation: "Step 1: Identify the periodic rate and cash flows.\n• Quarterly rate r = 6.25% / 4 = 1.5625% = 0.015625.\n• Quarterly saving PMT = $1.2 million, Target FV = $23.6 million.\n\nStep 2: Solve for N (number of quarters) using the Future Value of an Ordinary Annuity formula:\nFV = PMT × [((1 + r)^N − 1) / r]\n23.6 = 1.2 × [((1.015625)^N − 1) / 0.015625]\n(1.015625)^N = 1 + (23.6 × 0.015625) / 1.2 = 1.3072917\nN = ln(1.3072917) / ln(1.015625) = 17.2829 quarters.\n\nStep 3: Convert quarters to years:\nYears = 17.2829 / 4 = 4.3207 years ≈ 4.32 years.",
    formula: "N = ln(1 + FV·r / PMT) / ln(1 + r), then divide by 4 for years",
    excelFormula: "=NPER(6.25%/4, -1.2, 0, 23.6)/4",
    examTip: "Always match the compounding frequency (quarterly) to the rate (6.25%/4) and check the unit of the answer choices (years vs. quarters vs. months)."
  },
  {
    id: "EXAM-02",
    topic: "L2",
    source: "Final Exam Sample",
    type: "Conceptual",
    difficulty: "Standard",
    question: "Which of the following statements concerning the effective annual rate are correct?",
    statements: [
      "I. When making financial decisions, you should compare effective annual rates rather than annual percentage rates.",
      "II. The more frequently interest is compounded, the higher the effective annual rate.",
      "III. A quoted rate of 6% compounded continuously has a higher effective annual rate than if the rate were compounded daily.",
      "IV. When borrowing and choosing which loan to accept, you should select the offer with the highest effective annual rate."
    ],
    options: [
      "I and II only",
      "I and IV only",
      "I, II, and III only",
      "II, III, and IV only",
      "I, II, III, and IV"
    ],
    answer: 2,
    explanation: "• Statement I is CORRECT: EAR accounts for intra-year compounding and is the true apples-to-apples benchmark.\n• Statement II is CORRECT: As m increases in EAR = (1 + APR/m)^m − 1, EAR strictly increases for any positive APR.\n• Statement III is CORRECT: Continuous compounding (e^APR − 1 = e^0.06 − 1 = 6.1837%) achieves the maximum possible EAR, higher than daily compounding ((1 + 0.06/365)^365 − 1 = 6.1831%).\n• Statement IV is INCORRECT: When borrowing, you want to pay less interest, so choose the loan with the LOWEST effective annual rate.",
    formula: "EAR = (1 + APR/m)^m − 1; Continuous EAR = e^APR − 1",
    excelFormula: "=EFFECT(6%, 365) vs =EXP(6%)-1",
    examTip: "Watch for borrower vs. investor reversals in Roman-numeral questions: borrowers want the lowest EAR, investors want the highest EAR."
  },
  {
    id: "EXAM-03",
    topic: "L2",
    source: "Final Exam Sample",
    type: "Conceptual",
    difficulty: "Standard",
    question: "The internal rate of return (IRR):",
    statements: [
      "I. rule states that a typical investment project with an IRR that is less than the required rate should be accepted.",
      "II. is the rate generated solely by the cash flows of an investment.",
      "III. is the rate that causes the net present value of a project to exactly equal zero.",
      "IV. can effectively be used to analyze all investment scenarios."
    ],
    options: [
      "I and IV only",
      "II and III only",
      "I, II, and III only",
      "II, III, and IV only",
      "None of the above"
    ],
    answer: 1,
    explanation: "• Statement I is INCORRECT: For a typical investment (outflow followed by inflows), accept when IRR > required return, not less.\n• Statement II is CORRECT: IRR depends strictly on the project's cash flows, independent of market interest rates elsewhere.\n• Statement III is CORRECT: By definition, IRR is the discount rate that sets NPV = 0.\n• Statement IV is INCORRECT: IRR fails with non-conventional cash flows (multiple IRRs) and can conflict with NPV for mutually exclusive projects (scale or timing differences).",
    formula: "0 = CF₀ + Σ CF_t / (1 + IRR)^t",
    examTip: "Whenever a statement says IRR works for 'all investment scenarios', it is false — non-conventional cash flows and mutually exclusive projects break IRR."
  },
  {
    id: "EXAM-04",
    topic: "L4",
    source: "Final Exam Sample",
    type: "Quantitative",
    difficulty: "Standard",
    question: "Wind Power Systems has 20-year, semi-annual bonds outstanding with a 5 percent coupon. These bonds pay interest semiannually. The face value of each bond is $1,000. These bonds are currently selling for 114 percent of face value. The tax rate is 20%. What is the company's cost of debt?",
    options: [
      "1.59 percent",
      "1.99 percent",
      "3.18 percent",
      "3.98 percent",
      "4.42 percent"
    ],
    answer: 3,
    explanation: "Step 1: Read carefully — the question asks for 'cost of debt' (pre-tax R_D = YTM), NOT 'after-tax cost of debt'. (Notice 3.18% is 3.98% × (1 − 0.20), a deliberate trap!)\n\nStep 2: Set up bond inputs:\n• N = 20 × 2 = 40 semiannual periods\n• PMT = ($1,000 × 5%) / 2 = $25\n• PV = −$1,140 (114% of $1,000)\n• FV = $1,000\n\nStep 3: Solve for semiannual yield r:\n1,140 = 25 × [1 − (1+r)^−40]/r + 1,000 / (1+r)^40 → r = 1.9892%.\n\nStep 4: Annualize by multiplying by 2:\nYTM = 1.9892% × 2 = 3.9784% ≈ 3.98 percent.",
    formula: "Price = C·[1 − (1+r)^−n]/r + F/(1+r)^n; YTM = 2 × r_semi",
    excelFormula: "=RATE(20*2, 1000*5%/2, -1140, 1000)*2",
    examTip: "Check the exact wording: 'cost of debt' = pre-tax YTM (3.98%), whereas 'aftertax cost of debt' = YTM × (1 − Tc) = 3.18%. Both are in the options!"
  },
  {
    id: "EXAM-05",
    topic: "L2",
    source: "Final Exam Sample",
    type: "Quantitative",
    difficulty: "Core",
    question: "You are considering two independent projects both of which have been assigned a discount rate of 15 percent. Based on the profitability index, what is your recommendation concerning these projects?",
    table: {
      headers: ["Year", "Project A Cash Flow", "Project B Cash Flow"],
      rows: [
        ["0", "-$46,000", "-$50,000"],
        ["1", "$32,000", "$18,000"],
        ["2", "$27,000", "$54,000"]
      ]
    },
    options: [
      "You should accept both projects.",
      "You should reject both projects.",
      "You should accept project A and reject project B.",
      "You should accept project B and reject project A.",
      "You should accept project A and be indifferent to project B."
    ],
    answer: 0,
    explanation: "Profitability Index (PI) = PV(Future Cash Flows) / Initial Investment. Accept independent projects when PI > 1.\n\nProject A:\nPV(Future CFs) = 32,000 / 1.15 + 27,000 / 1.15² = 27,826.09 + 20,415.88 = $48,241.97\nPI_A = 48,241.97 / 46,000 = 1.0487 > 1 → Accept A.\n\nProject B:\nPV(Future CFs) = 18,000 / 1.15 + 54,000 / 1.15² = 15,652.17 + 40,831.76 = $56,483.93\nPI_B = 56,483.93 / 50,000 = 1.1297 > 1 → Accept B.\n\nSince the projects are independent and both have PI > 1, accept both.",
    formula: "PI = [Σ CF_t / (1 + r)^t] / Initial Cost; Accept if PI > 1",
    excelFormula: "=NPV(15%, B2:B3)/ABS(B1)",
    examTip: "Independent projects are NOT mutually exclusive: if both have PI > 1 (equivalently NPV > 0), accept both!"
  },
  {
    id: "EXAM-06",
    topic: "L3",
    source: "Final Exam Sample",
    type: "Quantitative",
    difficulty: "Challenge",
    question: "Dog Up! Franks is looking at a new sausage system with a cost of $397,800. This cost will be depreciated straight-line to zero over the project's 7-year life, at the end of which the sausage system can be scrapped for $61,200. The sausage system will generate the firm $122,400 per year in EBITDA (earnings before interest, tax, depreciation, and amortization), and the system requires an initial investment in accounts receivable of $18,560, inventory of $10,000. The tax rate is 33 percent and the discount rate is 9 percent. What is the net present value of this project?",
    options: [
      "-$41,311",
      "-$7,820",
      "$81,507",
      "$98,441",
      "$118,821"
    ],
    answer: 4,
    explanation: "Step 1: Annual Depreciation D = $397,800 / 7 = $56,828.57.\n\nStep 2: Annual Operating Cash Flow (OCF):\nEBIT = EBITDA − D = 122,400 − 56,828.57 = $65,571.43\nTaxes = 65,571.43 × 0.33 = $21,638.57\nOCF = EBIT + D − Taxes = 122,400 − 21,638.57 = $100,761.43\n(Shortcut: OCF = EBITDA×(1−T) + D×T = 122,400×0.67 + 56,828.57×0.33 = $100,761.43).\n\nStep 3: Time 0 Cash Flow:\nNWC₀ = $18,560 + $10,000 = $28,560\nCF₀ = −$397,800 − $28,560 = −$426,360.\n\nStep 4: Terminal Year 7 Non-Operating Cash Flows:\nBook Value at t=7 = $0 (depreciated to zero).\nAfter-tax Salvage = 61,200 − 0.33 × (61,200 − 0) = $41,004.\nNWC Recovery = +$28,560.\nTotal Terminal Extra CF = 41,004 + 28,560 = $69,564.\n\nStep 5: Discount all cash flows at 9%:\nPV(OCF) = 100,761.43 × [1 − 1.09^−7] / 0.09 = $507,127.49\nPV(Terminal) = 69,564 / 1.09^7 = $38,053.92\nNPV = −426,360 + 507,127.49 + 38,053.92 = $118,821.41 ≈ $118,821.",
    formula: "NPV = −(CapEx + NWC₀) + OCF·PVAF(r,n) + (ATS + NWC₀)/(1+r)^n",
    excelFormula: "=-397800-28560 + PV(9%, 7, -100761.43) + (61200*(1-33%)+28560)/1.09^7",
    examTip: "Don't forget NWC recovery (+$28,560) and after-tax salvage (+$41,004) in Year 7! Also note straight-line depreciation goes to zero (not to salvage value) as explicitly stated."
  },
  {
    id: "EXAM-07",
    topic: "L3",
    source: "Final Exam Sample",
    type: "Conceptual",
    difficulty: "Core",
    question: "As we add more securities to a portfolio, the ____ will decrease:",
    options: [
      "financial risk.",
      "systematic risk.",
      "unsystematic risk.",
      "economic risk.",
      "standard error."
    ],
    answer: 2,
    explanation: "By the Principle of Diversification, spreading an investment across different assets and industries allows asset-specific surprises to offset each other. As more securities are added, unsystematic (diversifiable / idiosyncratic) risk decreases toward zero, leaving only systematic (market / non-diversifiable) risk.",
    examTip: "Systematic risk CANNOT be eliminated by diversification; only unsystematic risk decreases as securities are added."
  },
  {
    id: "EXAM-08",
    topic: "L3",
    source: "Final Exam Sample",
    type: "Conceptual",
    difficulty: "Standard",
    question: "All of the following are related to a proposed project. Which of these should be included in the cash flow at time zero?",
    statements: [
      "I. purchase of $1,400 of parts inventory needed to support the project",
      "II. feasibility analysis of $125,000 conducted 3 years ago from now",
      "III. depreciation tax shield of $1,100",
      "IV. $6,500 of equipment needed to commence the project"
    ],
    options: [
      "I and II only",
      "I and IV only",
      "II and IV only",
      "I, II, and IV only",
      "I, II, III, and IV"
    ],
    answer: 1,
    explanation: "• I ($1,400 inventory): INCLUDE — initial investment in Net Working Capital at t = 0.\n• II ($125,000 feasibility study 3 years ago): EXCLUDE — sunk cost already incurred in the past.\n• III ($1,100 depreciation tax shield): EXCLUDE at t = 0 — depreciation occurs during operating years (t = 1..n), not at time zero.\n• IV ($6,500 equipment): INCLUDE — initial Net Capital Spending at t = 0.",
    examTip: "Sunk costs are always ignored, and depreciation tax shields belong to Years 1..N, never Year 0."
  },
  {
    id: "EXAM-09",
    topic: "L2",
    source: "Final Exam Sample",
    type: "Quantitative",
    difficulty: "Standard",
    question: "Nadine is retiring at age 62 and expects to live to age 85. On the day she retires, she has $348,219 in her retirement savings account. She is somewhat conservative with her money and expects to earn 6 percent during her retirement years. How much can she withdraw from her retirement savings each month?",
    options: [
      "$1,609.92",
      "$1,847.78",
      "$1,919.46",
      "$2,116.08",
      "$2,329.05"
    ],
    answer: 4,
    explanation: "Step 1: Determine monthly parameters:\n• Years = 85 − 62 = 23 years → N = 23 × 12 = 276 months.\n• Monthly interest rate r = 6% / 12 = 0.5% = 0.005.\n• Present Value PV = $348,219.\n\nStep 2: Solve for monthly withdrawal PMT:\nPV = PMT × [1 − (1 + r)^−N] / r\n348,219 = PMT × [1 − (1.005)^−276] / 0.005\nAnnuity PV Factor = [1 − 0.252431] / 0.005 = 149.51377\nPMT = 348,219 / 149.51377 = $2,329.01 ≈ $2,329.05 (exact Excel PMT = $2,329.05).",
    formula: "PMT = PV · r / [1 − (1 + r)^−N]",
    excelFormula: "=-PMT(6%/12, (85-62)*12, 348219)",
    examTip: "Since withdrawals are monthly, divide 6% by 12 and multiply 23 years by 12."
  },
  {
    id: "EXAM-10",
    topic: "L4",
    source: "Final Exam Sample",
    type: "Conceptual",
    difficulty: "Core",
    question: "MM Proposition I with corporate taxes states that:",
    options: [
      "capital structure can affect firm value.",
      "by raising the debt-to-equity ratio, the firm can lower its taxes and thereby increase its total value.",
      "firm value is maximized at an all debt capital structure.",
      "All of the above.",
      "None of the above."
    ],
    answer: 3,
    explanation: "Under MM Case II (corporate taxes, no bankruptcy costs): V_L = V_U + T_C × D.\nBecause interest is tax-deductible, adding debt increases the interest tax shield (T_C × D), which raises total firm value. Without financial distress/bankruptcy costs, firm value rises linearly with debt and is theoretically maximized at 100% debt. Thus A, B, and C are all true.",
    formula: "V_L = V_U + T_C × D",
    examTip: "Distinguish MM Case I (no tax: capital structure is irrelevant), Case II (corporate tax only: 100% debt maximizes V_L), and Case III (tax + bankruptcy costs: interior optimal D*)."
  },
  {
    id: "EXAM-11",
    topic: "L3",
    source: "Final Exam Sample",
    type: "Conceptual",
    difficulty: "Core",
    question: "According to CAPM, the amount of reward an investor receives for bearing the risk of an individual security depends upon the:",
    options: [
      "amount of total risk assumed and the market risk premium.",
      "market risk premium and the amount of systematic risk inherent in the security.",
      "risk free rate, the market rate of return, and the standard deviation of the security.",
      "beta of the security and the market rate of return.",
      "standard deviation of the security and the risk-free rate of return."
    ],
    answer: 1,
    explanation: "In CAPM: E(R_i) = R_f + β_i × [E(R_M) − R_f].\nThe reward for bearing risk is the security's risk premium: E(R_i) − R_f = β_i × [E(R_M) − R_f], which depends on:\n1. The amount of systematic risk (β_i), and\n2. The market risk premium [E(R_M) − R_f].\nNote why D is wrong: reward depends on the market RISK PREMIUM (R_M − R_f), not R_M alone; total risk / standard deviation is irrelevant because unsystematic risk is not rewarded.",
    formula: "Risk Premium = E(R_i) − R_f = β_i · [E(R_M) − R_f]",
    examTip: "Watch the difference between expected return (which includes R_f) and the reward for bearing risk (risk premium = β × MRP)."
  },
  {
    id: "EXAM-12",
    topic: "L4",
    source: "Final Exam Sample",
    type: "Quantitative",
    difficulty: "Standard",
    question: "Bright Morning Foods has expected annual earnings before interest and taxes of $48,600, an unlevered cost of capital of 13.2 percent, and debt has a value of $25,000 with an 8.5 percent coupon rate. The tax rate is 34 percent. What is the value of the firm?",
    options: [
      "$245,500",
      "$247,600",
      "$251,500",
      "$264,800",
      "$271,300"
    ],
    answer: 2,
    explanation: "Step 1: Compute the unlevered firm value V_U:\nV_U = [EBIT × (1 − T_C)] / R_U = [$48,600 × (1 − 0.34)] / 0.132 = $32,076 / 0.132 = $243,000.\n\nStep 2: Add the Present Value of the Interest Tax Shield (MM Prop I with taxes):\nV_L = V_U + T_C × D = $243,000 + (0.34 × $25,000) = $243,000 + $8,500 = $251,500.\n\nNotice the 8.5% coupon rate is extra information (the tax shield PV is simply T_C × D for perpetual debt).",
    formula: "V_U = EBIT(1 − T_C) / R_U;  V_L = V_U + T_C · D",
    excelFormula: "=(48600*(1-0.34))/0.132 + 0.34*25000",
    examTip: "To find V_U, multiply EBIT by (1 − T_C) first! And don't get distracted by the coupon rate — V_L = V_U + T_C × D."
  },
  {
    id: "EXAM-13",
    topic: "L3",
    source: "Final Exam Sample",
    type: "Quantitative",
    difficulty: "Standard",
    question: "Miller Mfg. is analyzing a proposed project. The company expects to sell 8,000 units, plus or minus 2 percent. The expected variable cost per unit is $11 and the expected fixed costs are $287,000. The fixed and variable cost estimates are considered accurate within a plus or minus 5 percent range. The depreciation expense is $68,000. The tax rate is 32 percent. The sales price is estimated at $64 a unit, give or take 3 percent. What is the operating cash flow under the best case scenario?",
    options: [
      "$144,150",
      "$148,475",
      "$107,146",
      "$168,630",
      "$174,220"
    ],
    answer: 0,
    explanation: "In a best-case scenario, revenues are at their highest and costs are at their lowest:\n• Best-case Units (Q) = 8,000 × (1 + 0.02) = 8,160 units\n• Best-case Price (P) = $64 × (1 + 0.03) = $65.92\n• Best-case Variable Cost/unit (v) = $11 × (1 − 0.05) = $10.45\n• Best-case Fixed Costs (FC) = $287,000 × (1 − 0.05) = $272,650\n\nCompute EBIT:\nSales = 8,160 × 65.92 = $537,907.20\nVariable Costs = 8,160 × 10.45 = $85,272.00\nEBIT = 537,907.20 − 85,272 − 272,650 − 68,000 = $111,985.20\n\nCompute OCF:\nTaxes = 111,985.20 × 0.32 = $35,835.26\nOCF = EBIT − Taxes + D = 111,985.20 − 35,835.26 + 68,000 = $144,149.94 ≈ $144,150.",
    formula: "OCF = [Q(P − v) − FC − D](1 − T) + D",
    excelFormula: "=((8000*1.02)*(64*1.03 - 11*0.95) - 287000*0.95 - 68000)*(1-0.32) + 68000",
    examTip: "Best case = high Q, high P, LOW v, LOW FC. Worst case = low Q, low P, HIGH v, HIGH FC. Depreciation and tax rate stay unchanged."
  },
  {
    id: "EXAM-14",
    topic: "L4",
    source: "Final Exam Sample",
    type: "Quantitative",
    difficulty: "Challenge",
    question: "Jake's Sound Systems has 210,000 shares of common stock outstanding at a market price of $36 a share. Last month, Jake's paid an annual dividend in the amount of $1.59 per share. The dividend growth rate is 4%. Jake's also has 6,000 bonds outstanding with a face value of $1,000 per bond. The bonds carry a 7% coupon, pay interest annually, and mature in 4.89 years. The bonds are selling at 99% of face value. The company's tax rate is 34%. What is Jake's weighted average cost of capital?",
    options: [
      "5.34%",
      "5.86%",
      "6.35%",
      "6.92%",
      "7.28%"
    ],
    answer: 3,
    explanation: "Step 1: Market Values & Weights:\n• E = 210,000 × $36 = $7,560,000\n• D = 6,000 × ($1,000 × 0.99) = $5,940,000\n• V = $7,560,000 + $5,940,000 = $13,500,000\n• w_E = 7,560,000 / 13,500,000 = 0.56;  w_D = 5,940,000 / 13,500,000 = 0.44.\n\nStep 2: Cost of Equity (DGM — note D₀ = $1.59 'paid last month'):\nR_E = [D₀(1 + g) / P₀] + g = [1.59 × 1.04 / 36] + 0.04 = 0.045933 + 0.04 = 8.5933%.\n\nStep 3: Cost of Debt (Annual Bond YTM):\nN = 4.89, PMT = $70, PV = −$990, FV = $1,000 → YTM = R_D = 7.2501%.\nAfter-tax cost of debt = 7.2501% × (1 − 0.34) = 4.7851%.\n\nStep 4: WACC:\nWACC = (0.56 × 8.5933%) + (0.44 × 4.7851%) = 4.8123% + 2.1054% = 6.9177% ≈ 6.92%.",
    formula: "WACC = (E/V)·R_E + (D/V)·R_D·(1 − T_C)",
    excelFormula: "=(210000*36/(210000*36+6000*990))*(1.59*1.04/36+0.04) + (6000*990/(210000*36+6000*990))*RATE(4.89,70,-990,1000)*(1-0.34)",
    examTip: "'Paid an annual dividend' means D₀ = $1.59, so you MUST multiply by (1+g) to get D₁! Also notice N = 4.89 works directly in Excel's RATE() or our Bond YTM calculator."
  },

  // =========================================================================
  // TUTORIAL 1 / PRACTICE SET 1 MCQs (TUT1-01 .. TUT1-06)
  // =========================================================================
  {
    id: "TUT1-01",
    topic: "L2",
    source: "Tutorial 1",
    type: "Quantitative",
    difficulty: "Core",
    question: "You invested $1,650 in an account that pays 5 percent simple interest. How much more could you have earned over a 20-year period if the interest had compounded annually?",
    options: [
      "$849.22",
      "$930.11",
      "$982.19",
      "$1,021.15",
      "$1,077.94"
    ],
    answer: 4,
    explanation: "• Simple interest FV = $1,650 × (1 + 0.05 × 20) = $1,650 × 2.00 = $3,300.00\n• Annual compounding FV = $1,650 × (1.05)^20 = $4,377.94\n• Difference = $4,377.94 − $3,300.00 = $1,077.94.",
    formula: "Difference = PV(1 + r)^t − PV(1 + r·t)",
    excelFormula: "=-FV(5%, 20, 0, 1650) - 1650*(1 + 5%*20)",
    examTip: "Simple interest pays interest only on the original principal; compound interest earns interest on prior interest."
  },
  {
    id: "TUT1-02",
    topic: "L2",
    source: "Tutorial 1",
    type: "Quantitative",
    difficulty: "Standard",
    question: "At an 11 percent interest rate, how long would it take from today to quadruple your $1,500 if it is invested 3 years later from now?",
    options: [
      "13.09 years",
      "13.28 years",
      "13.56 years",
      "16.28 years",
      "16.56 years"
    ],
    answer: 3,
    explanation: "Step 1: Time required once invested to quadruple $1,500 to $6,000 at 11%:\nt₁ = ln(6,000 / 1,500) / ln(1.11) = ln(4) / ln(1.11) = 13.283 years.\n\nStep 2: Since the money is not invested until 3 years from now, total time from TODAY is:\nt_total = 3 + 13.283 = 16.28 years.",
    formula: "t_total = t_delay + ln(FV/PV) / ln(1 + r)",
    excelFormula: "=NPER(11%, 0, -1500, 6000) + 3",
    examTip: "Read the timeline anchor carefully: 'from today' + 'invested 3 years later' requires adding the 3-year waiting period."
  },
  {
    id: "TUT1-03",
    topic: "L2",
    source: "Tutorial 1",
    type: "Quantitative",
    difficulty: "Standard",
    question: "You are the beneficiary of a life insurance policy. The insurance company informs you that you have two options for receiving the insurance proceeds. You can receive a lump sum of $200,000 today or receive payments of $1,400 a month for 20 years. You can earn 6 percent on your money. Which option should you take and why?",
    options: [
      "You should accept the payments because they are worth $209,414 to you today.",
      "You should accept the payments because they are worth $247,800 to you today.",
      "You should accept the payments because they are worth $336,000 to you today.",
      "You should accept the $200,000 because the payments are only worth $189,311 to you today.",
      "You should accept the $200,000 because the payments are only worth $195,413 to you today."
    ],
    answer: 4,
    explanation: "Compute the Present Value of the 20-year monthly annuity:\n• PMT = $1,400, r = 6%/12 = 0.5% per month, N = 20 × 12 = 240 months.\n• PVA = 1,400 × [1 − (1.005)^−240] / 0.005 = $195,413.09 ≈ $195,413.\nSince $195,413 < $200,000, take the $200,000 lump sum today.",
    formula: "PVA₀ = C · [1 − (1+r)^−t] / r",
    excelFormula: "=-PV(6%/12, 20*12, 1400)",
    examTip: "Only cash flows at the same point in time can be compared. Always discount the annuity to t=0 before comparing to a lump sum today."
  },
  {
    id: "TUT1-04",
    topic: "L2",
    source: "Tutorial 1",
    type: "Quantitative",
    difficulty: "Core",
    question: "Your grandmother is gifting you $100 a month for four years while you attend college to earn your bachelor's degree. At a 5.5 percent discount rate, what are these payments worth to you on the day you enter college?",
    options: [
      "$4,201.16",
      "$4,299.88",
      "$4,509.19",
      "$4,608.87",
      "$4,800.00"
    ],
    answer: 1,
    explanation: "Monthly ordinary annuity for 4 years:\n• PMT = $100\n• r = 5.5% / 12 = 0.055 / 12\n• N = 4 × 12 = 48 months\nPV = 100 × [1 − (1 + 0.055/12)^−48] / (0.055/12) = $4,299.88.",
    formula: "PV = 100 × [1 − (1 + 0.055/12)^−48] / (0.055/12)",
    excelFormula: "=-PV(5.5%/12, 4*12, 100)",
    examTip: "Notice $4,800.00 is the undiscounted sum ($100 × 48) — always discount!"
  },
  {
    id: "TUT1-05",
    topic: "L2",
    source: "Tutorial 1",
    type: "Quantitative",
    difficulty: "Core",
    question: "Your parents have made you two offers. The first offer includes annual gifts of $10,000, $11,000, and $12,000 at the end of each of the next three years, respectively. The other offer is the payment of one lump sum amount today. You are trying to decide which offer to accept given the fact that your discount rate is 8 percent. What is the minimum amount that you will accept today if you are to select the lump sum offer?",
    options: [
      "$28,216",
      "$29,407",
      "$29,367",
      "$30,439",
      "$30,691"
    ],
    answer: 0,
    explanation: "Discount each uneven annual gift back to today at 8%:\nPV = 10,000 / 1.08¹ + 11,000 / 1.08² + 12,000 / 1.08³\n   = 9,259.26 + 9,430.73 + 9,525.99 = $28,215.98 ≈ $28,216.",
    formula: "PV = CF₁/(1+r) + CF₂/(1+r)² + CF₃/(1+r)³",
    excelFormula: "=NPV(8%, 10000, 11000, 12000)",
    examTip: "Since all cash flows start at Year 1 and end at Year 3, Excel's =NPV(8%, B1:B3) directly gives the present value."
  },
  {
    id: "TUT1-06",
    topic: "L2",
    source: "Tutorial 1",
    type: "Quantitative",
    difficulty: "Core",
    question: "You are considering changing jobs. Your goal is to work for three years and then return to school full-time in pursuit of an advanced degree. A potential employer just offered you an annual salary of $41,000, $44,000, and $46,000 a year for the next three years, respectively. All salary payments are made as lump sum payments at the end of each year. The offer also includes a starting bonus of $2,500 payable immediately. What is this offer worth to you today at a discount rate of 6.75 percent?",
    options: [
      "$112,406",
      "$115,545",
      "$117,333",
      "$121,212",
      "$134,697"
    ],
    answer: 2,
    explanation: "The $2,500 starting bonus is at t = 0 (not discounted). Discount the 3 year-end salaries at 6.75%:\nPV = $2,500 + 41,000/1.0675¹ + 44,000/1.0675² + 46,000/1.0675³\n   = 2,500 + 38,407.49 + 38,611.49 + 37,813.86 = $117,332.84 ≈ $117,333.",
    formula: "PV = CF₀ + Σ CF_t / (1 + r)^t",
    excelFormula: "=2500 + NPV(6.75%, 41000, 44000, 46000)",
    examTip: "Do not put the immediate $2,500 bonus inside Excel's NPV() range — add it outside!"
  },

  // =========================================================================
  // TUTORIAL 2 MCQs (TUT2-01 .. TUT2-08)
  // =========================================================================
  {
    id: "TUT2-01",
    topic: "L2",
    source: "Tutorial 2",
    type: "Conceptual",
    difficulty: "Core",
    question: "A project has a required payback period of three years. Which one of the following statements is correct concerning the payback analysis of this project?",
    options: [
      "The cash flows in each of the three years must exceed one-third of the project's initial cost if the project is to be accepted.",
      "The cash flow in year three is ignored.",
      "The project's cash flow in year three is discounted by a factor of (1 + R)³.",
      "The project is acceptable whenever the payback period is less than three years.",
      "The cash flow in year two is valued higher than the cash flow in year one."
    ],
    answer: 3,
    explanation: "Under the Payback Rule, a project is acceptable if its calculated payback period is less than the preset cutoff (3 years). Ordinary payback does not discount cash flows (so C is wrong), does not require equal annual cash flows (so A is wrong), includes year 3 up to the cutoff (B wrong), and treats all nominal dollars equally regardless of timing (E wrong).",
    examTip: "Ordinary payback ignores the time value of money AND ignores cash flows beyond the cutoff date."
  },
  {
    id: "TUT2-02",
    topic: "L2",
    source: "Tutorial 2",
    type: "Conceptual",
    difficulty: "Standard",
    question: "Douglass Interiors is considering two mutually exclusive projects and has determined that the crossover rate for these projects is 11.7 percent. Project A has an internal rate of return (IRR) of 15.3 percent and Project B has an IRR of 16.5 percent. Given this information, which one of the following statements is correct?",
    options: [
      "Project A should be accepted as its IRR is closer to the crossover point than is Project B's IRR.",
      "Project B should be accepted as it has higher IRR.",
      "Both projects should be accepted as both of the project's IRRs exceed the crossover rate.",
      "Neither project should be accepted since both of the project's IRRs exceed the crossover rate.",
      "You cannot determine which project should be accepted given the information provided."
    ],
    answer: 4,
    explanation: "For mutually exclusive projects, NPV and IRR rankings reverse at the crossover rate (11.7%). Because we are NOT given the firm's required rate of return (discount rate), we do not know whether the discount rate lies below 11.7%, between 11.7% and 15.3%, or above 16.5% (where neither project has positive NPV). Therefore, the choice cannot be determined.",
    examTip: "To choose between mutually exclusive projects using NPV profiles, you ALWAYS need the discount rate relative to the crossover rate."
  },
  {
    id: "TUT2-03",
    topic: "L2",
    source: "Tutorial 2",
    type: "Conceptual",
    difficulty: "Standard",
    question: "You are considering a project with conventional cash flows and the following characteristics: Internal rate of return: 11.63%; Net present value: $987; Profitability ratio: 1.04; Payback period: 2.98 years. Which of the following statements is correct given this information?",
    statements: [
      "I. The discount rate used in computing the net present value was less than 11.63%.",
      "II. The discounted payback period must be more than 2.98 years.",
      "III. The discount rate used in the computation of the profitability ratio was 11.63%.",
      "IV. This project should be accepted as the IRR exceeds the required return."
    ],
    options: [
      "I and II only",
      "III and IV only",
      "I, II, and IV only",
      "II, III, and IV only",
      "I, II, III, and IV"
    ],
    answer: 2,
    explanation: "• Statement I is CORRECT: Since NPV = $987 > 0 and cash flows are conventional, the discount rate must be less than the IRR (11.63%).\n• Statement II is CORRECT: Discounted cash flows are smaller than undiscounted cash flows (for r > 0), so discounted payback is always longer than ordinary payback (2.98 yrs).\n• Statement III is INCORRECT: If the discount rate were 11.63% (the IRR), NPV would be $0 and PI would be 1.00, not 1.04.\n• Statement IV is CORRECT: IRR > required return (and NPV > 0, PI > 1), so accept.",
    examTip: "For conventional independent projects: NPV > 0 ⇔ PI > 1 ⇔ IRR > r."
  },
  {
    id: "TUT2-04",
    topic: "L2",
    source: "Tutorial 2",
    type: "Quantitative",
    difficulty: "Standard",
    question: "An investment has the following cash flows and a required return of 13 percent. Based on IRR, should this project be accepted? Why or why not?",
    table: {
      headers: ["Year", "Cash Flow"],
      rows: [
        ["0", "-$42,000"],
        ["1", "$16,500"],
        ["2", "$28,400"],
        ["3", "$7,500"]
      ]
    },
    options: [
      "No; The IRR exceeds the required return by about 0.06 percent.",
      "No; The IRR is less than the required return by about 0.94 percent.",
      "Yes; The IRR exceeds the required return by about 0.06 percent.",
      "Yes; The IRR exceeds the required return by about 0.94 percent.",
      "Yes; The IRR is less than the required return by about 0.06 percent."
    ],
    answer: 2,
    explanation: "At r = 13%:\nNPV = −42,000 + 16,500/1.13 + 28,400/1.13² + 7,500/1.13³ = −42,000 + 14,601.77 + 22,241.37 + 5,197.88 = +$41.02 > 0.\nSolving for IRR where NPV = 0 gives IRR = 13.0621% ≈ 13.06%.\nSince 13.06% > 13.00% by about 0.06%, accept the project.",
    formula: "0 = −42,000 + 16,500/(1+IRR) + 28,400/(1+IRR)² + 7,500/(1+IRR)³",
    excelFormula: "=IRR({-42000, 16500, 28400, 7500})",
    examTip: "Quick check without solving IRR: compute NPV at 13%. If NPV is tiny and positive (+$41), IRR is just slightly above 13%!"
  },
  {
    id: "TUT2-05",
    topic: "L2",
    source: "Tutorial 2",
    type: "Conceptual",
    difficulty: "Standard",
    question: "You are considering an investment with the following cash flows. If the required rate of return for this investment is 15.5 percent, should this project be accepted? Why or why not?",
    table: {
      headers: ["Year", "Cash Flow"],
      rows: [
        ["0", "-$152,800"],
        ["1", "$96,100"],
        ["2", "$102,300"],
        ["3", "-$4,900"]
      ]
    },
    options: [
      "Yes; The IRR exceeds the required return.",
      "Yes; The IRR is less than the required return.",
      "No; The IRR is less than the required return.",
      "No; The IRR exceeds the required return.",
      "You cannot apply the IRR rule in this case."
    ],
    answer: 4,
    explanation: "Look at the cash flow signs: Year 0 (−), Year 1 (+), Year 2 (+), Year 3 (−). The cash flows change sign TWICE (non-conventional cash flows), which creates multiple IRRs. Therefore, you cannot apply the standard IRR rule; you must evaluate the project using NPV.",
    examTip: "Always scan the cash flow signs from Year 0 to Year N first! More than one sign change = multiple IRRs = cannot apply the IRR rule."
  },
  {
    id: "TUT2-06",
    topic: "L2",
    source: "Tutorial 2",
    type: "Quantitative",
    difficulty: "Core",
    question: "What is the net present value of a project that has an initial cash outflow of $34,900 and the following cash inflows? The required return is 15.35 percent.",
    table: {
      headers: ["Year", "Cash Inflows"],
      rows: [
        ["1", "$12,500"],
        ["2", "$19,700"],
        ["3", "$0"],
        ["4", "$10,400"]
      ]
    },
    options: [
      "-$3,383.25",
      "-$2,784.62",
      "-$2,481.53",
      "$52,311.08",
      "$66,416.75"
    ],
    answer: 0,
    explanation: "NPV = −34,900 + 12,500/1.1535¹ + 19,700/1.1535² + 0/1.1535³ + 10,400/1.1535⁴\n    = −34,900 + 10,836.58 + 14,805.78 + 0 + 5,874.39 = −$3,383.25.",
    formula: "NPV = −34,900 + Σ CF_t / (1.1535)^t",
    excelFormula: "=NPV(15.35%, 12500, 19700, 0, 10400) - 34900",
    examTip: "Never omit the Year 3 zero cash flow in Excel's NPV()! Skipping 0 shifts Year 4 into Year 3 and produces the wrong answer."
  },
  {
    id: "TUT2-07",
    topic: "L2",
    source: "Tutorial 2",
    type: "Quantitative",
    difficulty: "Core",
    question: "What is the profitability index for an investment with the following cash flows given a 14.5 percent required return?",
    table: {
      headers: ["Year", "Cash Flow"],
      rows: [
        ["0", "-$46,500"],
        ["1", "$12,200"],
        ["2", "$38,400"],
        ["3", "$11,300"]
      ]
    },
    options: [
      "0.94",
      "0.98",
      "1.02",
      "1.06",
      "1.11"
    ],
    answer: 2,
    explanation: "PV(Future CFs) = 12,200/1.145 + 38,400/1.145² + 11,300/1.145³\n               = 10,655.02 + 29,290.06 + 7,527.14 = $47,472.22\nPI = $47,472.22 / $46,500 = 1.0209 ≈ 1.02.",
    formula: "PI = PV(Future CFs) / Initial Investment",
    excelFormula: "=NPV(14.5%, 12200, 38400, 11300)/46500",
    examTip: "PI divides PV of future cash flows by the positive initial investment magnitude."
  },
  {
    id: "TUT2-08",
    topic: "L3",
    source: "Tutorial 2",
    type: "Quantitative",
    difficulty: "Standard",
    question: "Crafter's Supply purchased some fixed assets 2 years ago at a cost of $38,700. It no longer needs these assets so it is going to sell them today for $25,000. The assets are classified as 5-year property for MACRS. What is the net cash flow from this sale if the firm's tax rate is 30 percent?",
    table: {
      headers: ["Year", "MACRS 5-Year Rate"],
      rows: [
        ["1", "20.00%"],
        ["2", "32.00%"],
        ["3", "19.20%"],
        ["4", "11.52%"],
        ["5", "11.52%"],
        ["6", "5.76%"]
      ]
    },
    options: [
      "$13,122.20",
      "$18,576.00",
      "$20,843.68",
      "$23,072.80",
      "$25,211.09"
    ],
    answer: 3,
    explanation: "Step 1: Accumulated MACRS depreciation over 2 years = 20.00% + 32.00% = 52.00%.\nAccumulated Depreciation = $38,700 × 0.52 = $20,124.\n\nStep 2: Current Book Value = $38,700 − $20,124 = $18,576.00 (notice $18,576 is distractor B!).\n\nStep 3: After-tax Salvage Value:\nATS = Salvage − T × (Salvage − Book Value)\n    = $25,000 − 0.30 × ($25,000 − $18,576)\n    = $25,000 − $1,927.20 = $23,072.80.",
    formula: "ATS = Salvage − T · (Salvage − Book Value)",
    excelFormula: "=25000 - 0.30*(25000 - 38700*(1 - 0.20 - 0.32))",
    examTip: "When selling above book value ($25,000 > $18,576), you owe tax on the gain, so net cash flow is LESS than $25,000."
  },

  // =========================================================================
  // TUTORIAL 3 (MBA_Tutorials.pdf) MCQs (TUT3-01 .. TUT3-16)
  // =========================================================================
  {
    id: "TUT3-01",
    topic: "L3",
    source: "Tutorial 3",
    type: "Conceptual",
    difficulty: "Core",
    question: "Which one of the following will be used in the computation of the best-case analysis of a proposed project?",
    options: [
      "minimal number of units that are expected to be produced and sold",
      "the lowest salvage value that can be obtained for a project's fixed assets",
      "the most anticipated sales price per unit",
      "the lowest variable cost per unit that can reasonably be expected",
      "the highest level of fixed costs that is actually anticipated"
    ],
    answer: 3,
    explanation: "Best-case scenario analysis uses the most optimistic values: highest unit sales, highest price, highest salvage value, LOWEST variable cost per unit, and lowest fixed costs.",
    examTip: "In best-case analysis, revenues go UP and costs go DOWN."
  },
  {
    id: "TUT3-02",
    topic: "L3",
    source: "Tutorial 3",
    type: "Conceptual",
    difficulty: "Core",
    question: "Which of the following variables will be at their highest expected level under a worst case scenario?",
    statements: [
      "I. fixed cost",
      "II. sales price",
      "III. variable cost",
      "IV. sales quantity"
    ],
    options: [
      "I only",
      "III only",
      "II and III only",
      "I and III only",
      "I, III, and IV only"
    ],
    answer: 3,
    explanation: "Under a worst-case scenario, costs (fixed cost I and variable cost III) are at their HIGHEST expected levels, while sales price (II) and sales quantity (IV) are at their LOWEST expected levels.",
    examTip: "Worst case = highest costs (I & III), lowest revenue drivers (II & IV)."
  },
  {
    id: "TUT3-03",
    topic: "L3",
    source: "Tutorial 3",
    type: "Conceptual",
    difficulty: "Core",
    question: "Sensitivity analysis is based on:",
    options: [
      "varying a single variable value and measuring the resulting change in the NPV of a project.",
      "applying differing discount rates to a project's cash flows and measuring the effect on the PI.",
      "expanding and contracting the number of years for a project to determine the optimal project length.",
      "the best, worst, and most expected situations.",
      "various states of the economy and the probability of each state occurring."
    ],
    answer: 0,
    explanation: "Sensitivity analysis freezes all variables at their base-case values except ONE and measures ΔNPV / ΔVariable. Option D describes scenario analysis.",
    formula: "Sensitivity = (NPV_new − NPV_base) / (Var_new − Var_base)",
    examTip: "Sensitivity = 1 variable at a time. Scenario = multiple variables shifted together (best/base/worst)."
  },
  {
    id: "TUT3-04",
    topic: "L3",
    source: "Tutorial 3",
    type: "Quantitative",
    difficulty: "Standard",
    question: "DOL Machinery is analyzing a proposed project. The company expects to sell 2,100 units; unit sales are accurate within a plus or minus 5 percent range. The expected variable cost per unit is $260 and the expected fixed costs are $589,000. Cost estimates are considered accurate within a plus or minus 4 percent range. The depreciation expense is $129,000. The sales price is estimated at $750 per unit, plus or minus 2 percent. What is the sales revenue and total costs under the worst case scenario respectively?",
    options: [
      "$1,543,500; $1,281,008",
      "$1,496,250; $1,152,008",
      "$1,466,325; $1,152,008",
      "$1,466,325; $1,180,400",
      "$1,620,675; $1,180,400"
    ],
    answer: 2,
    explanation: "Worst-case inputs:\n• Q_worst = 2,100 × (1 − 0.05) = 1,995 units\n• P_worst = $750 × (1 − 0.02) = $735\n• v_worst = $260 × (1 + 0.04) = $270.40\n• FC_worst = $589,000 × (1 + 0.04) = $612,560\n\nCalculations:\n• Worst-case Sales Revenue = 1,995 × $735 = $1,466,325.\n• Worst-case Total Costs (VC + FC, excluding non-cash depreciation) = (1,995 × $270.40) + $612,560 = $539,448 + $612,560 = $1,152,008.\n(Note: Including $129,000 depreciation would give $1,281,008, which is paired with the wrong revenue in A).",
    formula: "Rev_worst = Q(1−ΔQ)·P(1−ΔP); Total Costs = Q_worst·v(1+Δc) + FC(1+Δc)",
    excelFormula: "=(2100*0.95)*(750*0.98) and =(2100*0.95)*(260*1.04) + 589000*1.04",
    examTip: "Compute worst-case revenue first ($1,466,325) — that immediately narrows choices to C or D."
  },
  {
    id: "TUT3-05",
    topic: "L3",
    source: "Tutorial 3",
    type: "Quantitative",
    difficulty: "Core",
    question: "Your company is reviewing a project with estimated labor costs of $21.20 per unit, estimated raw material costs of $37.18 a unit, and estimated fixed costs of $20,000 a month. Sales are projected at 42,000 units over the one-year life of the project. All estimates are accurate within a range of plus or minus 5 percent. What are the total variable costs for the base case scenario?",
    options: [
      "$890,400",
      "$1,561,560",
      "$2,445,830",
      "$2,451,960",
      "$2,691,960"
    ],
    answer: 3,
    explanation: "Base case uses initial projections (no ±5% adjustment):\nVariable cost per unit = Labor + Raw Materials = $21.20 + $37.18 = $58.38/unit.\nTotal Variable Costs = 42,000 units × $58.38 = $2,451,960.\n(Notice fixed costs of $20,000/month = $240,000/yr are ignored because only total VARIABLE costs are asked; $2,691,960 includes fixed costs!).",
    formula: "TVC_base = Q × (Labor/unit + Material/unit)",
    excelFormula: "=42000*(21.20+37.18)",
    examTip: "Read the target metric: Total VARIABLE costs excludes fixed costs ($240,000)."
  },
  {
    id: "TUT3-06",
    topic: "L3",
    source: "Tutorial 3",
    type: "Conceptual",
    difficulty: "Core",
    question: "Which one of the following statements is correct?",
    options: [
      "The unexpected return is always negative.",
      "The expected return minus the unexpected return is equal to the total return.",
      "Over time, the average return is equal to the unexpected return.",
      "The expected return includes the surprise portion of news announcements.",
      "Over time, the average unexpected return will be zero."
    ],
    answer: 4,
    explanation: "Total Return R = E(R) + U. Unexpected return U can be positive or negative at any point in time, driven by the surprise component of news. If expectations are unbiased/correct, the average unexpected return over time equals zero.",
    formula: "R = E(R) + U;  Average(U) = 0",
    examTip: "Surprises are unpredictable, so their average over time is zero."
  },
  {
    id: "TUT3-07",
    topic: "L3",
    source: "Tutorial 3",
    type: "Conceptual",
    difficulty: "Core",
    question: "Which one of the following is least apt to reduce the unsystematic risk of a portfolio?",
    options: [
      "reducing the number of stocks held in the portfolio",
      "adding bonds to a stock portfolio",
      "adding international securities into a portfolio of U.S. stocks",
      "adding U.S. Treasury bills to a risky portfolio",
      "adding technology stocks to a portfolio of industrial stocks"
    ],
    answer: 0,
    explanation: "Diversification reduces unsystematic risk by spreading investments across more assets, sectors, asset classes, and countries. Reducing the number of stocks held concentrates the portfolio and INCREASES (or fails to reduce) unsystematic risk.",
    examTip: "Diversification is NOT just holding more assets — it means holding assets across different industries/asset classes, and reducing holdings goes in the opposite direction."
  },
  {
    id: "TUT3-08",
    topic: "L3",
    source: "Tutorial 3",
    type: "Conceptual",
    difficulty: "Core",
    question: "Which one of the following statements is correct concerning unsystematic risk?",
    options: [
      "An investor is rewarded for assuming unsystematic risk.",
      "Eliminating unsystematic risk is the responsibility of the individual investor.",
      "Unsystematic risk is rewarded when it exceeds the market level of unsystematic risk.",
      "Beta measures the level of unsystematic risk inherent in an individual security.",
      "Standard deviation is a measure of unsystematic risk."
    ],
    answer: 1,
    explanation: "Because unsystematic risk can be diversified away easily at low cost, the market provides NO reward for bearing it (A & C wrong). Eliminating it via portfolio diversification is the investor's responsibility (B correct). Beta measures systematic risk (D wrong) and standard deviation measures total risk (E wrong).",
    examTip: "There is NO reward for bearing risk unnecessarily (Systematic Risk Principle)."
  },
  {
    id: "TUT3-09",
    topic: "L3",
    source: "Tutorial 3",
    type: "Conceptual",
    difficulty: "Standard",
    question: "The capital asset pricing model (CAPM) assumes which of the following?",
    statements: [
      "I. a risk-free asset has no systematic risk.",
      "II. beta is a reliable estimate of total risk.",
      "III. the reward-to-risk ratio is constant.",
      "IV. the market rate of return can be approximated."
    ],
    options: [
      "I and III only",
      "II and IV only",
      "I, III, and IV only",
      "II, III, and IV only",
      "I, II, III, and IV"
    ],
    answer: 2,
    explanation: "• I is CORRECT: A risk-free asset has β = 0 (no systematic risk).\n• II is INCORRECT: Beta measures SYSTEMATIC risk, NOT total risk (standard deviation measures total risk).\n• III is CORRECT: In market equilibrium, every asset has the same reward-to-risk ratio [E(R_i) − R_f]/β_i = E(R_M) − R_f.\n• IV is CORRECT: The market portfolio return is approximated using a broad market index (e.g., S&P 500).",
    examTip: "Beta = systematic risk; Standard deviation = total risk. Never confuse the two!"
  },
  {
    id: "TUT3-10",
    topic: "L3",
    source: "Tutorial 3",
    type: "Quantitative",
    difficulty: "Core",
    question: "Jerilu Markets has a beta of 1.09. The risk-free rate of return is 2.75 percent and the expected market rate of return is 9.80 percent. What is the risk premium on this stock?",
    options: [
      "6.47 percent",
      "7.03 percent",
      "7.68 percent",
      "8.99 percent",
      "9.80 percent"
    ],
    answer: 2,
    explanation: "Stock Risk Premium = E(R_stock) − R_f = β × [E(R_M) − R_f]\n= 1.09 × (9.80% − 2.75%) = 1.09 × 7.05% = 7.6845% ≈ 7.68 percent.",
    formula: "Stock Risk Premium = β_i · [E(R_M) − R_f]",
    excelFormula: "=1.09*(9.80%-2.75%)",
    examTip: "Question asks for the RISK PREMIUM (β × MRP = 7.68%), not the total expected return (2.75% + 7.68% = 10.43%)."
  },
  {
    id: "TUT3-11",
    topic: "L4",
    source: "Tutorial 3",
    type: "Conceptual",
    difficulty: "Core",
    question: "The weighted average cost of capital for a wholesaler in an economy with corporate tax:",
    options: [
      "is equivalent to the aftertax cost of the firm's liabilities.",
      "should be used as the required return when analyzing a potential acquisition of a retail outlet.",
      "is the return investors require on the total assets of the firm.",
      "remains constant when the debt-equity ratio changes.",
      "is unaffected by changes in corporate tax rates."
    ],
    answer: 2,
    explanation: "WACC represents the overall required return on the firm's total assets, reflecting the market's perception of asset risk (C correct). Using a wholesaler's WACC for a retail outlet with different risk is inappropriate (B wrong); WACC varies with D/E and corporate taxes when taxes exist (D & E wrong).",
    examTip: "WACC is only valid as a hurdle rate for projects with the SAME risk as the firm's existing operations."
  },
  {
    id: "TUT3-12",
    topic: "L4",
    source: "Tutorial 3",
    type: "Quantitative",
    difficulty: "Challenge",
    question: "R.S. Green has 250,000 shares of common stock outstanding at a market price of $28 a share. Recent annual dividend was $1.52 a share. The dividend growth rate is 2 percent. The firm also has 7,500 bonds outstanding with a face value of $1,000 per bond. The bonds carry a 7 percent coupon, pay interest semiannually, and mature in 7.5 years. The bonds are selling at 98 percent of face value. The company's tax rate is 34 percent. What is the firm's weighted average cost of capital?",
    options: [
      "5.4 percent",
      "6.2 percent",
      "7.5 percent",
      "8.5 percent",
      "9.0 percent"
    ],
    answer: 1,
    explanation: "Step 1: Market Values:\n• E = 250,000 × $28 = $7,000,000\n• D = 7,500 × $980 = $7,350,000\n• V = $14,350,000 → w_E = 7/14.35 = 48.78%, w_D = 7.35/14.35 = 51.22%.\n\nStep 2: Cost of Equity (DGM):\nR_E = (1.52 × 1.02 / 28) + 0.02 = 5.5371% + 2% = 7.5371%.\n\nStep 3: Cost of Debt (Semiannual Bond):\nN = 7.5 × 2 = 15, PMT = $35, PV = −$980, FV = $1,000 → r_semi = 3.6759% → YTM = 7.3517%.\nAfter-tax R_D = 7.3517% × (1 − 0.34) = 4.8521%.\n\nStep 4: WACC:\nWACC = 0.4878(7.5371%) + 0.5122(4.8521%) = 3.6766% + 2.4852% = 6.1619% ≈ 6.2 percent.",
    formula: "WACC = (E/V)R_E + (D/V)R_D(1 − T_C)",
    excelFormula: "=(7000000/14350000)*(1.52*1.02/28+0.02)+(7350000/14350000)*RATE(15,35,-980,1000)*2*(1-0.34)",
    examTip: "Always compute market values (not book/par values) for E and D, and remember to double the semiannual bond RATE()."
  },
  {
    id: "TUT3-13",
    topic: "L4",
    source: "Tutorial 3",
    type: "Quantitative",
    difficulty: "Standard",
    question: "Sister Pools sells outdoor swimming pools and currently has an aftertax cost of capital of 11.6 percent. Al's Construction builds and sells water features and fountains and has an aftertax cost of capital of 10.8 percent. Sister Pools is considering building and selling its own water features and fountains. The sales manager of Sister Pools estimates that the water features and fountains would produce 20 percent of the firm's future total sales. The initial cash outlay for this project would be $85,000. The expected net cash inflows are $16,000 a year for 7 years. What is the net present value of the Sister Pools project?",
    options: [
      "-$11,044",
      "-$9,115",
      "-$7,262",
      "-$4,508",
      "$1,219"
    ],
    answer: 1,
    explanation: "Apply the Pure Play Approach! Water features and fountains have the same risk profile as Al's Construction (10.8%), NOT Sister Pools' core swimming pool business (11.6%).\n\nDiscount $16,000/yr for 7 years at 10.8%:\nNPV = −$85,000 + $16,000 × [1 − (1.108)^−7] / 0.108\n    = −$85,000 + $75,884.83 = −$9,115.17 ≈ −$9,115.\n(Note: Using 11.6% gives the distractor −$11,044).",
    formula: "NPV = −85,000 + 16,000 · PVAF(10.8%, 7)",
    excelFormula: "=-85000 + PV(10.8%, 7, -16000)",
    examTip: "Project risk determines the discount rate — use the pure-play firm's cost of capital (10.8%), not the parent firm's WACC (11.6%)."
  },
  {
    id: "TUT3-14",
    topic: "L4",
    source: "Tutorial 3",
    type: "Conceptual",
    difficulty: "Core",
    question: "Scholastic Toys is considering developing and distributing a new board game for children. The project is similar in risk to the firm's current operations. The firm maintains a debt-equity ratio of 0.40 and retains all profits to fund the firm's rapid growth. How should the firm determine its cost of equity?",
    options: [
      "by adding the market risk premium to the aftertax cost of debt",
      "by multiplying the market risk premium by (1 - 0.40)",
      "by using the dividend growth model",
      "by using the capital asset pricing model",
      "by averaging the costs based on the dividend growth model and the capital asset pricing model"
    ],
    answer: 3,
    explanation: "Because Scholastic Toys 'retains all profits', it pays NO dividends (D = 0). The Dividend Growth Model cannot be used without steady growing dividends, so the firm must use the Capital Asset Pricing Model (CAPM / SML).",
    examTip: "Zero dividends or erratic dividend growth → cannot use DGM → use CAPM."
  },
  {
    id: "TUT3-15",
    topic: "L4",
    source: "Tutorial 3",
    type: "Quantitative",
    difficulty: "Core",
    question: "Sweet Treats common stock is currently priced at $19.06 a share. The company just paid $1.15 per share as its annual dividend. The dividends have been increasing by 2.5 percent annually and are expected to continue doing the same. What is this firm's cost of equity?",
    options: [
      "6.03 percent",
      "6.18 percent",
      "8.47 percent",
      "8.68 percent",
      "8.82 percent"
    ],
    answer: 3,
    explanation: "'Just paid $1.15' means D₀ = $1.15.\nFirst compute D₁ = D₀ × (1 + g) = $1.15 × 1.025 = $1.17875.\nR_E = (D₁ / P₀) + g = (1.17875 / 19.06) + 0.025 = 0.061844 + 0.025 = 8.6844% ≈ 8.68 percent.\n(Distractor 8.47% comes from forgetting to multiply $1.15 by 1.025!)",
    formula: "R_E = [D₀(1 + g) / P₀] + g",
    excelFormula: "=(1.15*(1+0.025))/19.06 + 0.025",
    examTip: "'Just paid' = D₀ (multiply by 1+g). 'Will pay next year' = D₁ (use directly)."
  },
  {
    id: "TUT3-16",
    topic: "L4",
    source: "Tutorial 3",
    type: "Quantitative",
    difficulty: "Standard",
    question: "Boulder Furniture has bonds outstanding that mature in 13 years, have a 6 percent coupon, and pay interest annually. These bonds have a face value of $1,000 and a current market price of $1,040. What is the company's aftertax cost of debt if its tax rate is 32 percent?",
    options: [
      "2.97 percent",
      "3.24 percent",
      "3.78 percent",
      "5.21 percent",
      "5.53 percent"
    ],
    answer: 2,
    explanation: "Step 1: Find pre-tax YTM (annual payments):\nN = 13, PMT = $60, PV = −$1,040, FV = $1,000 → YTM = 5.5597%.\n\nStep 2: Apply corporate tax shield (1 − T_C):\nAfter-tax cost of debt = 5.5597% × (1 − 0.32) = 3.7806% ≈ 3.78 percent.",
    formula: "After-tax R_D = YTM × (1 − T_C)",
    excelFormula: "=RATE(13, 60, -1040, 1000)*(1-0.32)",
    examTip: "Compare this with EXAM-04: here it asks for AFTERTAX cost of debt, so multiply YTM by (1 − 0.32)."
  },

  // =========================================================================
  // EXCEL WORKSHEETS & PRACTICE SETS (EXCEL-01 .. EXCEL-10)
  // Sources: Practice Questions 1, Practice Question 2, Worksheets 2-1, 2-2, 2-3
  // =========================================================================
  {
    id: "EXCEL-01",
    topic: "EXCEL",
    source: "Excel Worksheets",
    type: "Excel",
    difficulty: "Core",
    question: "Suppose you invest $5,000 in a savings account with an annual interest rate of 4%, compounded semi-annually. Which Excel formula correctly calculates the positive future value of this investment after 5 years?",
    options: [
      "=FV(4%, 5, 0, -5000, 0)",
      "=FV(4%/2, 5*2, -5000, 0, 0)",
      "=FV(4%/2, 5*2, 0, -5000, 0)",
      "=FV(4%, 5*2, 0, -5000, 0)",
      "=FV(4%/2, 5, 0, 5000, 0)"
    ],
    answer: 2,
    explanation: "For semi-annual compounding over 5 years:\n• rate = 4%/2 (periodic rate = 2%)\n• nper = 5*2 = 10 periods\n• pmt = 0 (lump sum only — putting -5000 in the 3rd argument treats it as an annuity payment!)\n• pv = -5000 (cash outflow so FV returns positive $6,094.97).\nThus =FV(4%/2, 5*2, 0, -5000, 0) is correct.",
    formula: "FV = 5,000 × (1 + 0.04/2)^10 = $6,094.97",
    excelFormula: "=FV(4%/2, 5*2, 0, -5000, 0)",
    examTip: "In FV(rate, nper, pmt, pv, type), the 3rd argument is PMT, NOT PV! Always enter 0 for pmt on lump-sum problems."
  },
  {
    id: "EXCEL-02",
    topic: "EXCEL",
    source: "Excel Worksheets",
    type: "Excel",
    difficulty: "Core",
    question: "You plan to save $200 per month for the next 20 years in a savings account that pays an annual interest rate of 5%, compounded monthly. Using Excel's FV() function, which formula returns the positive future value and what is the amount?",
    options: [
      "=FV(5%/12, 20*12, 0, -200, 0) → $542.53",
      "=FV(5%/12, 20*12, -200, 0, 0) → $82,206.73",
      "=FV(5%, 20, -200, 0, 0) → $6,613.19",
      "=FV(5%/12, 20*12, -200, 0, 1) → $82,206.73",
      "=-FV(5%/12, 20, -200, 0, 0) → $4,166.15"
    ],
    answer: 1,
    explanation: "For an ordinary monthly savings annuity:\n• rate = 5%/12\n• nper = 20*12 = 240 months\n• pmt = -200 (negative outflow so FV is positive)\n• pv = 0, type = 0 (end of period).\nResult = $82,206.73. (Note: type=1 is annuity due, which would give $82,549.26).",
    formula: "FV = 200 × [((1 + 0.05/12)^240 − 1) / (0.05/12)] = $82,206.73",
    excelFormula: "=FV(5%/12, 20*12, -200, 0, 0)",
    examTip: "Notice =FV(..., type=1) multiplies an ordinary annuity by (1 + r) for beginning-of-period payments."
  },
  {
    id: "EXCEL-03",
    topic: "EXCEL",
    source: "Excel Worksheets",
    type: "Excel",
    difficulty: "Core",
    question: "You expect to receive rental income of $1,000 per month for the next 10 years. Your required return is 6% per annum, compounded monthly. Which Excel formula yields the positive present value of these cash flows, and what is that value?",
    options: [
      "=PV(6%/12, 10*12, -1000, 0, 0) → $90,073.45",
      "=PV(6%/12, 10*12, 1000, 0, 0) → $90,073.45",
      "=PV(6%, 10, -1000, 0, 0) → $7,360.09",
      "=PV(6%/12, 10*12, 0, -1000, 0) → $549.63",
      "=PV(6%/12, 10*12, -1000, 0, 1) → $89,625.32"
    ],
    answer: 0,
    explanation: "Because Excel uses opposite signs for inflows and outflows, entering pmt = -1000 inside =PV(6%/12, 10*12, -1000, 0, 0) (or putting a minus sign in front of PV with +1000) returns positive +$90,073.45. Option B returns -$90,073.45!",
    formula: "PV = 1,000 × [1 − (1.005)^−120] / 0.005 = $90,073.45",
    excelFormula: "=PV(6%/12, 10*12, -1000, 0, 0)",
    examTip: "Sign convention: =PV(6%/12, 120, 1000) returns a NEGATIVE number in Excel unless you negate the PMT or put a minus sign before PV()."
  },
  {
    id: "EXCEL-04",
    topic: "EXCEL",
    source: "Excel Worksheets",
    type: "Excel",
    difficulty: "Standard",
    question: "An investment promises to pay $4,000 at the end of Year 3 and $6,000 at the end of Year 5. At a 5% annual discount rate, which Excel expression computes the total present value today?",
    options: [
      "=PV(5%, 5, 0, -10000, 0)",
      "=PV(5%, 3, -4000, 0, 0) + PV(5%, 5, -6000, 0, 0)",
      "=PV(5%, 3, 0, -4000, 0) + PV(5%, 5, 0, -6000, 0)",
      "=NPV(5%, 4000, 6000)",
      "=NPV(5%, 0, 4000, 0, 6000)"
    ],
    answer: 2,
    explanation: "Each lump sum must be placed in the fv (4th) argument with pmt = 0:\n=PV(5%, 3, 0, -4000, 0) + PV(5%, 5, 0, -6000, 0) = $3,455.35 + $4,701.16 = $8,156.51.\nOption B puts them in pmt (treating them as annuities); Option D discounts $4,000 at Year 1 and $6,000 at Year 2; Option E discounts them at Years 2 and 4.",
    formula: "PV = 4,000/(1.05)³ + 6,000/(1.05)⁵ = $8,156.51",
    excelFormula: "=PV(5%, 3, 0, -4000, 0) + PV(5%, 5, 0, -6000, 0)",
    examTip: "Equivalently, =NPV(5%, 0, 0, 4000, 0, 6000) works because Years 1, 2, and 4 have zeros."
  },
  {
    id: "EXCEL-05",
    topic: "EXCEL",
    source: "Excel Worksheets",
    type: "Excel",
    difficulty: "Standard",
    question: "In Worksheet 2-3, cells B1:E1 contain Years 0, 1, 2, 3, and cells B2:E2 contain Cash Flows -165,000, 63,120, 70,800, 91,080. Cell B4 holds the required return 12%. Why is the formula =NPV(B4, B2:E2) WRONG, and what does the correct formula give?",
    options: [
      "Excel's NPV() treats B2 (-165,000) as occurring at Year 1 instead of Year 0; correct formula =NPV(B4, C2:E2) + B2 gives $12,627.41.",
      "Excel's NPV() requires percentages as whole numbers (12 instead of 0.12); correct formula gives $11,274.48.",
      "Excel's NPV() ignores negative numbers; correct formula =NPV(B4, C2:E2) − B2 gives $12,627.41.",
      "Excel's NPV() assumes beginning-of-year cash flows; correct formula gives $14,142.70.",
      "Excel's NPV() cannot handle uneven cash flows; use =PV() instead."
    ],
    answer: 0,
    explanation: "CRITICAL EXCEL TRAP (Lecture 2 p. 47 & Worksheet 2-3):\nExcel's =NPV(rate, value1, value2, ...) assumes value1 occurs at END OF YEAR 1!\n• =NPV(0.12, B2:E2) discounts -165,000 by 1.12, giving the WRONG answer $11,274.48 (off by a factor of 1.12!).\n• Correct formula: =NPV(B4, C2:E2) + B2 (since B2 is already negative -165,000) = $12,627.41.",
    formula: "NPV = CF₀ + NPV_Excel(r, CF₁:CF_n)",
    excelFormula: "=NPV(B4, C2:E2) + B2",
    examTip: "If CF₀ in cell B2 is stored as a negative number (-165,000), ADD B2 outside NPV(). If stored as a positive outlay (+10,000), SUBTRACT it outside NPV()."
  },
  {
    id: "EXCEL-06",
    topic: "EXCEL",
    source: "Excel Worksheets",
    type: "Excel",
    difficulty: "Standard",
    question: "An investment requires an initial outlay of $10,000 (stored as positive 10000 in cell A2) and generates cash inflows of $3,000, $4,000, $4,500, and $5,000 in cells B2:E2. If these inflows occur at the BEGINNING of each year (Years 0, 1, 2, 3) instead of at the end, which Excel formula calculates the NPV at 10%?",
    options: [
      "=NPV(10%, B2:E2) - A2",
      "=B2 + NPV(10%, C2:E2) - A2",
      "=NPV(10%, A2:E2)",
      "=B2 + NPV(10%, B2:E2) - A2",
      "=NPV(10%, C2:E2) + A2"
    ],
    answer: 1,
    explanation: "From Practice Question 2 (Question 2):\nIf the four inflows occur at the beginning of Years 1, 2, 3, and 4 (i.e., t = 0, 1, 2, 3):\n• B2 ($3,000) occurs at t = 0 (no discounting).\n• C2:E2 ($4,000, $4,500, $5,000) occur at t = 1, 2, 3 → discounted by NPV(10%, C2:E2).\n• Subtract initial outlay A2 ($10,000 at t = 0).\nFormula: =B2 + NPV(10%, C2:E2) - A2 = $4,111.95.",
    formula: "NPV = CF_inflow0 − Outlay₀ + Σ CF_t/(1+r)^t = $4,111.95",
    excelFormula: "=B2 + NPV(10%, C2:E2) - A2",
    examTip: "Whenever cash flows happen at the beginning of periods, the first period's flow occurs at t = 0 and sits outside Excel's NPV()."
  },
  {
    id: "EXCEL-07",
    topic: "EXCEL",
    source: "Excel Worksheets",
    type: "Excel",
    difficulty: "Standard",
    question: "In Worksheet 2-3 (sheet 3), a project has cash flows in B2:E2 of -90,000 (Year 0), +132,000 (Year 1), +100,000 (Year 2), and -150,000 (Year 3). What happens when you run =IRR(B2:E2, 0) versus =IRR(B2:E2, 0.35) in Excel?",
    options: [
      "Both return #NUM! because IRR cannot handle negative cash flows in Year 3.",
      "Both converge to 10.11% because Excel always returns the smallest positive root.",
      "=IRR(B2:E2, 0) converges to 10.11%, whereas =IRR(B2:E2, 0.35) converges to 42.66%.",
      "=IRR(B2:E2, 0) returns 15.00%, whereas =IRR(B2:E2, 0.35) returns 42.66%.",
      "Excel automatically returns both 10.11% and 42.66% as a spilled array."
    ],
    answer: 2,
    explanation: "Because cash flows change signs twice (− → + → −), the NPV profile crosses zero twice: at 10.11% and 42.66%.\n• With the default/low initial guess (0), Excel's iterative solver converges to 10.11%.\n• With a higher initial guess (0.35), Excel converges to 42.66%.\nExcel only ever returns ONE root per IRR() call — whichever root the solver hits first from the guess.",
    formula: "NPV(10.11%) = 0 and NPV(42.66%) = 0; at r=15%, NPV = +$1,769 > 0",
    excelFormula: "=IRR($B$2:$E$2, 0) vs =IRR($B$2:$E$2, 0.35)",
    examTip: "Watch out: at a 15% required return, this project has NPV = +$1,769 (Accept!), even though default =IRR(..., 0) says 10.11% < 15% (Reject!). Always check NPV when cash flows are non-conventional."
  },
  {
    id: "EXCEL-08",
    topic: "EXCEL",
    source: "Excel Worksheets",
    type: "Excel",
    difficulty: "Standard",
    question: "In Practice Question 2 (Question 7) and Worksheet 2-3, how do you use Excel's Goal Seek (Data → What-If Analysis → Goal Seek) to find the IRR of a project whose NPV formula is in cell B15 and whose discount rate guess is in cell B14?",
    options: [
      "Set cell: B14 | To value: 0 | By changing cell: B15",
      "Set cell: B15 | To value: 0 | By changing cell: B14",
      "Set cell: B15 | To value: 1 | By changing cell: B14",
      "Set cell: B14 | To value: 100% | By changing cell: B15",
      "Set cell: B15 | To value: B14 | By changing cell: A2"
    ],
    answer: 1,
    explanation: "IRR is the discount rate that makes NPV equal to 0.\n• 'Set cell' must be the formula cell (NPV in B15).\n• 'To value' must be 0.\n• 'By changing cell' must be the input rate cell (B14).\nDepending on the starting guess in B14, Goal Seek converges to different roots if multiple IRRs exist.",
    excelFormula: "Set cell: B15 (NPV formula) → To value: 0 → By changing cell: B14 (rate)",
    examTip: "Goal Seek's 'Set cell' MUST contain a formula (NPV), and 'By changing cell' MUST be a hardcoded number (the rate guess)."
  },
  {
    id: "EXCEL-09",
    topic: "EXCEL",
    source: "Excel Worksheets",
    type: "Excel",
    difficulty: "Standard",
    question: "In Worksheet 2-2 (sheet 6), a 25-year bond with a 9% semiannual coupon sells for $908.72 per $1,000 face value. Which Excel formula correctly computes the bond's annual Yield to Maturity (cost of debt), and what is the result?",
    options: [
      "=RATE(25, 90, -908.72, 1000) → 9.98%",
      "=RATE(50, 45, -908.72, 1000) → 5.00%",
      "=RATE(50, 45, -908.72, 1000)*2 → 10.00%",
      "=RATE(50, 45, 908.72, 1000)*2 → #NUM!",
      "=IRR(50, 45, -908.72, 1000)*2 → 10.00%"
    ],
    answer: 2,
    explanation: "For a semiannual bond: nper = 25 × 2 = 50, pmt = 9% × 1000 / 2 = 45, pv = -908.72, fv = 1000.\n=RATE(50, 45, -908.72, 1000) returns the SEMIANNUAL rate of 5.00%. Multiply by 2 to get the annual YTM (APR) of 10.00%. Also notice PV and FV/PMT must have opposite signs (D gives #NUM!).",
    formula: "YTM = 2 × r_semi = 2 × 5.00% = 10.00%",
    excelFormula: "=RATE(50, 45, -908.72, 1000)*2",
    examTip: "Forgetting `*2` on semiannual bonds is one of the most common exam mistakes (and half the YTM is almost always one of the MCQ distractors, just like 1.99% in EXAM-04!)."
  },
  {
    id: "EXCEL-10",
    topic: "EXCEL",
    source: "Excel Worksheets",
    type: "Excel",
    difficulty: "Core",
    question: "In Worksheet 2-2 (sheet 5), you borrow $250,000 for 30 years at a monthly interest rate of 0.58%. Which formula computes the monthly payment, and why does Excel return -$1,656.55?",
    options: [
      "=PMT(0.58%, 360, 250000); negative because monthly loan payments are cash outflows.",
      "=PMT(0.58%/12, 360, 250000); negative because interest exceeds principal.",
      "=PMT(0.58%, 30, 250000); negative because FV defaults to -250,000.",
      "=PMT(0.58%, 360, -250000); negative because of compounding.",
      "=NPER(0.58%, 360, 250000); negative because it is a liability."
    ],
    answer: 0,
    explanation: "The rate is ALREADY given as 0.58% per month (do NOT divide by 12!), and nper = 30 × 12 = 360 months. Entering pv = +250,000 (loan proceeds received today) makes PMT return negative -$1,656.55 because repayments are cash outflows.",
    formula: "PMT = 250,000 × 0.0058 / [1 − (1.0058)^−360] = $1,656.55",
    excelFormula: "=PMT(0.58%, 30*12, 250000)",
    examTip: "Watch whether a problem gives an ANNUAL rate (divide by 12) or a MONTHLY rate like '0.58% per month' (use directly!)."
  },

  // =========================================================================
  // LECTURE 1 SYNTHESIS (L1-01 .. L1-08)
  // =========================================================================
  {
    id: "L1-01",
    topic: "L1",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Core",
    question: "Which of the following questions represents a firm's Capital Structure decision rather than a Capital Budgeting decision?",
    options: [
      "Should the firm build a new automated manufacturing plant in Shenzhen?",
      "Should the firm acquire a competitor's intangible software patents?",
      "Should the firm finance its new factory using long-term bonds, issuing equity, or a mix of both?",
      "Should the firm replace an aging assembly line with a faster robotic unit?",
      "What expected cash flows will a proposed 8-year product line generate?"
    ],
    answer: 2,
    explanation: "From Lecture 1 (slides 7–9):\n• Capital Budgeting concerns the left-hand side of the balance sheet (which long-term tangible or intangible fixed assets to invest in).\n• Capital Structure concerns the right-hand side of the balance sheet (how to raise funds using debt vs. shareholders' equity).",
    examTip: "Capital Budgeting = left side (Assets / investments). Capital Structure = right side (Debt vs. Equity)."
  },
  {
    id: "L1-02",
    topic: "L1",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Standard",
    question: "According to Lecture 1, why does the textbook goal 'maximize the current value of the company's stock' face complications in the real world?",
    statements: [
      "I. Markets may not be perfectly efficient, and ethical or long-term impacts may not be fully priced in.",
      "II. Survey evidence (Graham, Harvey, and Rajgopal, 2005) shows many CFOs are willing to sacrifice firm value to avoid a bumpy earnings path.",
      "III. Stakeholder / ESG / DEI initiatives can create conflicts with shareholders or fiduciary duties (e.g., Spence v. American Airlines).",
      "IV. Short-term profit maximization ignores risk and the timing of cash flows."
    ],
    options: [
      "I and II only",
      "I, II, and III only",
      "II and IV only",
      "I, III, and IV only",
      "I, II, III, and IV"
    ],
    answer: 4,
    explanation: "All four points are explicitly covered in Lecture 1 (slides 10–19): profit maximization lacks timing/risk clarity; CFO surveys reveal value sacrifices for smooth earnings; real-world markets aren't perfect (externalities/ethics aren't fully priced); and ESG/DEI vs. shareholder profit creates legal and fiduciary conflicts (e.g., Spence v. American Airlines injunction against non-pecuniary influence).",
    examTip: "Know the Value vs. Values tension from Lecture 1: in a perfect market, maximizing stock price is optimal; in an imperfect world, agency, ethics, and stakeholder conflicts arise."
  },
  {
    id: "L1-03",
    topic: "L1",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Standard",
    question: "In Lecture 1, the SEC's insider trading case against Matthew Panuwat (former Medivation executive) illustrates a novel form of agency conflict ('shadow insider trading') because Panuwat:",
    options: [
      "backdated his own stock options to a historical price trough.",
      "sold Medivation shares short right before Pfizer's acquisition announcement.",
      "used confidential news of Pfizer acquiring Medivation to buy call options in a comparable competitor, Incyte.",
      "bribed investment bankers to lower Medivation's valuation.",
      "used company cash to repurchase overpriced shares."
    ],
    answer: 2,
    explanation: "Lecture 1 (slides 23–25) highlights Matthew Panuwat at Medivation: upon learning confidentially that Pfizer would acquire Medivation, he bought out-of-the-money options in Incyte (a comparable mid-cap oncology firm cited by bankers), profiting $107,066 when Incyte rose ~8% on the announcement.",
    examTip: "Managers are agents of stockholders; exploiting confidential firm information for personal trading violates fiduciary duty even when trading a peer company's securities."
  },
  {
    id: "L1-04",
    topic: "L1",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Standard",
    question: "What did 'option backdating' (illustrated in Lecture 1 with former Affiliated Computer Services CEO Jeffrey Rich) involve?",
    options: [
      "Setting the option exercise price equal to the stock price on a future date after earnings.",
      "Reporting an earlier grant date when the stock price was at a trough so the strike price was artificially low.",
      "Allowing employees to cancel underwater options and replace them with cash bonuses.",
      "Extending the expiration date of executive options past retirement.",
      "Exercising options during a blackout window before a merger."
    ],
    answer: 1,
    explanation: "Lecture 1 (slides 29–30) explains option backdating: options were actually granted when the market price was higher (e.g., $10), but the reported grant date was backdated to an earlier trough ($5) so the strike price was artificially lower, creating instant paper gains (at odds of ~1 in 300 billion).",
    examTip: "Option backdating = picking a past date with a low stock price as the reported grant date to lock in a lower strike price."
  },
  {
    id: "L1-05",
    topic: "L1",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Standard",
    question: "Which takeaway best summarizes the empirical studies on incentives presented in Lecture 1 (Ariely et al. 2009; workplace attendance bonuses; Acemoglu et al. 2020)?",
    options: [
      "Higher monetary bonuses always linearly increase effort and output quality.",
      "Stock options eliminate all conflicts of interest between managers and shareholders.",
      "Poorly structured or excessively high-powered incentives can backfire, distorting behavior or hurting performance.",
      "Takeover threats are ineffective at disciplining corporate managers.",
      "CEO pay is unrelated to firm size or global competition."
    ],
    answer: 2,
    explanation: "Lecture 1 (slides 26–33) emphasizes that incentives must be structured carefully: Ariely et al. (2009) show very high stakes can impair performance; attendance bonuses increased absenteeism by 50% by shifting norms; and high-powered combat bonuses in Colombia led to 'false positives'.",
    examTip: "Incentives align interests only if structured carefully — bad metrics or extreme stakes create perverse behavior."
  },
  {
    id: "L1-06",
    topic: "L1",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Standard",
    question: "According to Kedia, Rajgopal, and Zhou (2014, 2016) discussed in Lecture 1, what happened after Moody's went public via IPO in 2000?",
    options: [
      "Moody's became stricter than S&P on all corporate bond ratings to protect its reputation.",
      "Moody's assigned more favorable ratings than S&P, especially to important investee firms of Moody's large stable shareholders (Berkshire Hathaway & Davis Selected Advisors).",
      "Moody's eliminated all conflicts of interest by switching to investor-paid ratings.",
      "Moody's stopped rating firms in the banking and financial sector.",
      "S&P and Moody's merged their rating methodologies."
    ],
    answer: 1,
    explanation: "Lecture 1 (slides 47–49): After Moody's IPO in 2000, its culture shifted toward maximizing revenues/shareholder interests, and its ratings became more favorable relative to S&P — particularly for important investees of its two largest stable shareholders (who owned ~23.5% of Moody's).",
    examTip: "Public listing can introduce pressure to please large shareholders or boost revenue at the expense of independent gatekeeping."
  },
  {
    id: "L1-07",
    topic: "L1",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Core",
    question: "Which mechanisms help align managers' (agents') actions with shareholders' (principals') interests?",
    statements: [
      "I. Carefully structured managerial compensation",
      "II. The market for corporate control (threat of takeover)",
      "III. Monitoring by other stakeholders (employees, regulators, short-sellers)",
      "IV. Eliminating all debt from the capital structure"
    ],
    options: [
      "I and II only",
      "I, II, and III only",
      "II and III only",
      "I and IV only",
      "I, II, III, and IV"
    ],
    answer: 1,
    explanation: "Lecture 1 (slide 26) lists three mechanisms for managing managers: (1) Managerial compensation (carefully structured), (2) Corporate control (threat of takeover), and (3) Other stakeholders' monitoring. Eliminating all debt is not a mechanism to align managers (in fact, debt often disciplines free cash flow).",
    examTip: "Three classic governance tools in Lecture 1: compensation, takeover threat, stakeholder monitoring."
  },
  {
    id: "L1-08",
    topic: "L1",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Standard",
    question: "What strategic response did Lecture 1 highlight in the UK's 2022 choice-architecture policy restricting prominent placement of unhealthy packaged foods near checkouts?",
    options: [
      "Retailers stopped selling all sugary foods permanently.",
      "Packaged unhealthy food share fell 7%, but retailers shifted exempt freshly baked sugary pastries to prominent entrance displays.",
      "Consumers switched completely to vegetables and fruit.",
      "McDonald's charged $0.10 for toys inside Happy Meals.",
      "Firms lowered prices by 50% to offset placement rules."
    ],
    answer: 1,
    explanation: "Lecture 1 (slide 40): The UK policy reduced affected packaged foods' share of sales by 7%, but because freshly baked sugary/greasy pastries were exempt, retailers strategically shifted pastries to prominent entrance displays. Takeaway: 'Choice architecture can change behavior, but firms respond strategically.' (Option D was McDonald's response to San Francisco's 2011 Happy Meal toy ban).",
    examTip: "Both McDonald's ($0.10 toy) and UK retailers (moving exempt pastries) illustrate how firms respond strategically to regulation."
  },

  // =========================================================================
  // LECTURE 2 SYNTHESIS (L2-01 .. L2-05)
  // =========================================================================
  {
    id: "L2-01",
    topic: "L2",
    source: "Lecture Synthesis",
    type: "Quantitative",
    difficulty: "Core",
    question: "Bank X quotes a loan at an APR of 12% compounded monthly, while Bank Y quotes an APR of 12% compounded continuously. What are their Effective Annual Rates (EARs), respectively?",
    options: [
      "12.00%; 12.68%",
      "12.55%; 12.68%",
      "12.68%; 12.75%",
      "12.36%; 12.75%",
      "12.68%; 12.92%"
    ],
    answer: 2,
    explanation: "• Bank X (monthly): EAR = (1 + 0.12/12)^12 − 1 = (1.01)^12 − 1 = 12.6825% ≈ 12.68%.\n• Bank Y (continuous): EAR = e^0.12 − 1 = 1.127497 − 1 = 12.7497% ≈ 12.75%.",
    formula: "EAR_m = (1 + APR/m)^m − 1;  EAR_cont = e^APR − 1",
    excelFormula: "=EFFECT(12%, 12) and =EXP(12%)-1",
    examTip: "Use Excel's =EFFECT(nominal_rate, npery) for discrete compounding and =EXP(rate)-1 for continuous compounding."
  },
  {
    id: "L2-02",
    topic: "L2",
    source: "Lecture Synthesis",
    type: "Quantitative",
    difficulty: "Core",
    question: "A preferred stock pays a constant quarterly dividend of $1.00 forever. If the current market price of the preferred stock is $40, what is its required quarterly return and its EAR (ignoring compounding vs. APR)? Specifically, what is the quarterly required return?",
    options: [
      "1.50% per quarter",
      "2.00% per quarter",
      "2.50% per quarter",
      "4.00% per quarter",
      "10.00% per quarter"
    ],
    answer: 2,
    explanation: "From Lecture 2 (slide 37): Using the perpetuity formula PV = C / r:\n$40 = $1.00 / r → r = 1 / 40 = 0.025 = 2.50% per quarter.",
    formula: "PV = C / r  ⇒  r = C / PV",
    excelFormula: "=1/40",
    examTip: "In a perpetuity, the period of the cash flow (quarterly) MUST match the period of the discount rate (quarterly)."
  },
  {
    id: "L2-03",
    topic: "L2",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Core",
    question: "Which loan type pays periodic interest each period and repays the entire principal in one lump sum at maturity (like a typical corporate bond)?",
    options: [
      "Pure discount loan",
      "Interest-only loan",
      "Fixed-principal amortized loan",
      "Fixed-payment amortized loan",
      "Balloon-zero loan"
    ],
    answer: 1,
    explanation: "From Tutorial 1 (slides 15–17):\n• Pure discount loan (e.g., T-bills): pays lump sum (principal + all interest) only at expiration, no periodic payments.\n• Interest-only loan (e.g., corporate bonds): pays interest each period and principal at expiration.\n• Amortized loan: repays principal gradually over time (either fixed principal + declining total payment, or fixed total payment).",
    examTip: "T-bills = pure discount; Corporate bonds = interest-only; Mortgages = fixed-payment amortized."
  },
  {
    id: "L2-04",
    topic: "L2",
    source: "Lecture Synthesis",
    type: "Quantitative",
    difficulty: "Standard",
    question: "Consider two mutually exclusive projects from Lecture 2 (slide 62) with a required return of 10%: Project A has CFs (-500, 325, 325), IRR = 19.43%, NPV = $64.05. Project B has CFs (-400, 325, 200), IRR = 22.17%, NPV = $60.74. The crossover rate is 11.8%. Which project should you accept and why?",
    options: [
      "Project B, because its IRR (22.17%) is higher than Project A's IRR (19.43%).",
      "Project A, because it has a higher NPV ($64.05 > $60.74) at the 10% required return.",
      "Both projects, because both have IRRs above 10%.",
      "Neither project, because the required return (10%) is below the crossover rate (11.8%).",
      "Project B, because it requires a smaller initial investment ($400 vs. $500)."
    ],
    answer: 1,
    explanation: "Because A and B are mutually exclusive, you can pick only one. Whenever NPV and IRR conflict, ALWAYS choose the project with the highest NPV — here Project A ($64.05 > $60.74). Note that below the crossover rate (10% < 11.8%), Project A has higher NPV; above 11.8% (and below 19.43%), Project B has higher NPV. IRR assumes intermediate cash flows are reinvested at the IRR, whereas NPV realistically assumes reinvestment at the cost of capital (10%).",
    formula: "Conflict rule: Always pick highest positive NPV",
    examTip: "Why do NPV and IRR conflict on mutually exclusive projects? (1) Scale differences ($500 vs $400), and (2) Timing differences (IRR assumes reinvestment at IRR, NPV assumes reinvestment at r)."
  },
  {
    id: "L2-05",
    topic: "L2",
    source: "Lecture Synthesis",
    type: "Quantitative",
    difficulty: "Standard",
    question: "Suppose you invest $15,000 today at 9% compounded annually. How many years will it take to reach $25,000, and what is the Excel formula (from Worksheet 2-1, sheet 4)?",
    options: [
      "5.93 years; =NPER(9%, 0, -15000, 25000)",
      "5.93 years; =NPER(9%, -15000, 0, 25000)",
      "6.67 years; =NPER(9%, 0, -15000, 25000)",
      "5.14 years; =RATE(9%, 0, -15000, 25000)",
      "5.93 years; =NPER(9%, 0, 15000, 25000)"
    ],
    answer: 0,
    explanation: "t = ln(25,000 / 15,000) / ln(1.09) = ln(1.6667) / 0.086178 = 5.9276 ≈ 5.93 years.\nIn Excel, =NPER(rate, pmt, pv, fv) has pmt = 0 (3rd arg) and opposite signs for pv (-15000) and fv (25000). Option B puts -15000 in pmt, and Option E gives #NUM! because both pv and fv are positive.",
    formula: "t = ln(FV / PV) / ln(1 + r) = 5.93 years",
    excelFormula: "=NPER(9%, 0, -15000, 25000)",
    examTip: "Always keep PV and FV opposite signs in RATE() and NPER(), and remember pmt = 0 for single lump sums."
  },

  // =========================================================================
  // LECTURE 3 SYNTHESIS (L3-01 .. L3-07)
  // =========================================================================
  {
    id: "L3-01",
    topic: "L3",
    source: "Lecture Synthesis",
    type: "Quantitative",
    difficulty: "Challenge",
    question: "A 5-year project requires an initial fixed asset purchase of $100,000 (depreciated straight-line to zero, zero salvage, no taxes T=0, no NWC). Unit price P = $50, variable cost v = $30, and annual fixed costs FC = $100,000. If the discount rate is 10%, what are the Accounting Break-Even Quantity (Q_ABE), Cash Break-Even Quantity (Q_CBE), and Financial Break-Even Quantity (Q_FBE), respectively?",
    options: [
      "5,000; 6,000; 6,319 units",
      "6,000; 5,000; 6,319 units",
      "6,000; 5,000; 5,800 units",
      "5,000; 5,000; 6,000 units",
      "6,000; 6,000; 6,319 units"
    ],
    answer: 1,
    explanation: "From Tutorial 3 (slides 4–7):\nContribution margin P − v = $50 − $30 = $20/unit.\nAnnual Depreciation D = $100,000 / 5 = $20,000.\n\n1. Cash Break-Even (OCF = 0): Q_CBE = FC / (P − v) = 100,000 / 20 = 5,000 units.\n2. Accounting Break-Even (NI = 0): Q_ABE = (FC + D) / (P − v) = (100,000 + 20,000) / 20 = 6,000 units.\n3. Financial Break-Even (NPV = 0): Find OCF* whose 5-year PV at 10% equals $100,000:\n   OCF* = 100,000 / [(1 − 1.10^−5)/0.10] = 100,000 / 3.790787 = $26,379.75.\n   Q_FBE = (100,000 + 26,379.75) / 20 = 6,318.99 ≈ 6,319 units.",
    formula: "Q_CBE = FC/(P−v);  Q_ABE = (FC+D)/(P−v);  Q_FBE = (FC+OCF*)/(P−v)",
    excelFormula: "=(100000 - PMT(10%, 5, 100000))/(50-30)",
    examTip: "Always remember the strict ordering for positive discount rates: Q_CBE < Q_ABE < Q_FBE! At Q_ABE, NPV is still negative (you recovered cost without earning the 10% return)."
  },
  {
    id: "L3-02",
    topic: "L3",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Core",
    question: "From Lecture 3 (slide 61), Security C has a standard deviation of 20% and a beta of 1.25. Security K has a standard deviation of 30% and a beta of 0.95. Which statement is correct?",
    options: [
      "Security C has more total risk and a higher expected return.",
      "Security K has more total risk and a higher expected return.",
      "Security K has more total risk, but Security C has more systematic risk and a higher expected return.",
      "Security C has more total risk, while Security K has more systematic risk.",
      "Both securities must have the same expected return in equilibrium."
    ],
    answer: 2,
    explanation: "• Total risk is measured by standard deviation: Security K (30%) > Security C (20%).\n• Systematic risk is measured by beta: Security C (1.25) > Security K (0.95).\n• By the Systematic Risk Principle, expected return depends ONLY on systematic risk (beta), so Security C has the higher expected return.",
    examTip: "High total volatility does NOT earn higher expected return if most of that volatility is diversifiable (unsystematic) risk."
  },
  {
    id: "L3-03",
    topic: "L3",
    source: "Lecture Synthesis",
    type: "Quantitative",
    difficulty: "Standard",
    question: "Suppose the risk-free rate is 4% and the expected market return is 12% (so the SML slope is 8%). Stock X has a beta of 1.20 and is currently priced to offer an expected return of 15%. According to the Security Market Line (SML), Stock X is:",
    options: [
      "overvalued, because it plots below the SML (reward-to-risk ratio 9.17% > 8%).",
      "undervalued, because it plots above the SML (reward-to-risk ratio 9.17% > 8%).",
      "fairly priced, because its beta is greater than 1.",
      "overvalued, because its CAPM required return is 13.60% < 15%.",
      "undervalued, because its CAPM required return is 16.00% > 15%."
    ],
    answer: 1,
    explanation: "Compute Stock X's CAPM required return:\nE(R_req) = 4% + 1.20 × (12% − 4%) = 13.60%.\nStock X offers 15% > 13.60%, and its reward-to-risk ratio = (15% − 4%) / 1.20 = 9.17% > 8.00% (market SML slope). Thus Stock X plots ABOVE the SML and is UNDERVALUED (a bargain — investors buy it, pushing price up and expected return down toward 13.60%).",
    formula: "Reward-to-Risk = [E(R_i) − R_f] / β_i vs [E(R_M) − R_f]",
    excelFormula: "=(15%-4%)/1.20 vs =(12%-4%)",
    examTip: "Plots ABOVE SML = higher expected return than required = UNDERVALUED (cheap). Plots BELOW SML = OVERVALUED (expensive)."
  },
  {
    id: "L3-04",
    topic: "L3",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Standard",
    question: "In the Majestic Mulch and Compost Company (MMCC) case in Lecture 3 (slides 16–18), the project requires $20,000 initial NWC at t = 0 and NWC equal to 15% of sales each year. Why does Total Change in NWC become a positive cash INFLOW (+$66,000) in the final year (Year 8)?",
    options: [
      "Because fixed assets are fully depreciated to zero in Year 8.",
      "Because all remaining Net Working Capital (inventory and receivables) is recovered/liquidated at the end of the project.",
      "Because GAAP allows a tax deduction for working capital in the final year.",
      "Because variable costs drop to zero in Year 8.",
      "Because accounts payable exceed sales in Year 8."
    ],
    answer: 1,
    explanation: "From Lecture 3 (slides 16–17): Increases in NWC are cash outflows during growth years, decreases in NWC as sales decline are cash inflows, and at the end of the project (Year 8), all remaining NWC ($49,500) is recovered as receivables are collected and inventory is sold off (plus the $16,500 sales-decline reduction = +$66,000 inflow).",
    examTip: "NWC is never 'consumed' permanently — whatever cumulative NWC is tied up in a project is recovered as a cash inflow in the final year."
  },
  {
    id: "L3-05",
    topic: "L3",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Standard",
    question: "According to Lecture 3, which statement about Efficient Markets and news announcements is TRUE?",
    options: [
      "Stock prices react mainly to the expected portion of earnings announcements.",
      "Efficient markets mean stock prices never fluctuate.",
      "The easier and faster it is for investors to trade on surprises, the more efficient markets should be.",
      "Realized returns always equal expected returns in an efficient market.",
      "Short selling prevents markets from incorporating negative surprises."
    ],
    answer: 2,
    explanation: "Lecture 3 (slides 35–36): Only the SURPRISE component of announcements moves stock prices. Market efficiency results from investors trading on surprises; the easier it is to trade on surprises, the more efficient the market. And short sellers help uncover fraud (e.g., Muddy Waters vs. Sino-Forest) and keep prices accurate, though they face unlimited upside loss risk (e.g., GME short squeeze).",
    examTip: "Expected news is already priced in; only the unexpected (surprise) portion drives price changes."
  },
  {
    id: "L3-06",
    topic: "L3",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Core",
    question: "Why does Lecture 3 warn that short sellers (discussed in Earnings Management / Muddy Waters / GameStop) face asymmetric risk compared to long stock investors?",
    options: [
      "Short sellers cannot earn profits if a firm goes bankrupt.",
      "A stock's price can fall at most to $0 (capping gains), while its price has no upside limit (creating theoretically unlimited losses).",
      "Short sellers must pay corporate income taxes on dividends.",
      "Short sellers are banned from trading on NYSE and Nasdaq.",
      "Short sellers are guaranteed a positive return if beta > 1."
    ],
    answer: 1,
    explanation: "Lecture 3 (slides 28, 68–70): Short selling is 'borrow to sell high, buy back low'. If the stock price surges (as in the Jan 2021 GameStop short/gamma squeeze to $483), short sellers face unlimited losses because a stock price has no upper bound.",
    examTip: "Short selling = sell borrowed shares high, buy back low; upside risk is unlimited."
  },
  {
    id: "L3-07",
    topic: "L3",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Core",
    question: "What is the key output of a Monte Carlo Simulation Analysis in capital budgeting, and what limitation does Lecture 3 highlight?",
    options: [
      "Output: a single exact IRR; Limitation: ignores depreciation.",
      "Output: a probability distribution of NPV (and probability of NPV > 0); Limitation: bad decisions result if interactions/correlations between variables are ignored.",
      "Output: the accounting break-even quantity; Limitation: requires T = 0.",
      "Output: the payback period; Limitation: ignores cash flows after cutoff.",
      "Output: the CAPM beta; Limitation: assumes zero debt."
    ],
    answer: 1,
    explanation: "Lecture 3 (slides 24–26): Monte Carlo simulation expands sensitivity/scenario analysis across thousands of draws from probability distributions to produce a probability distribution of NPV, but it is only as good as the inputs and requires modeling variable interactions (plus managers must avoid 'paralysis of analysis').",
    examTip: "Monte Carlo gives a probability distribution of NPV, not a single point estimate."
  },

  // =========================================================================
  // LECTURE 4 SYNTHESIS (L4-01 .. L4-09)
  // =========================================================================
  {
    id: "L4-01",
    topic: "L4",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Standard",
    question: "Suppose a firm's WACC is 15%. It evaluates three projects: Project A (Required Return 20%, IRR 17%), Project B (Required Return 15%, IRR 18%), and Project C (Required Return 10%, IRR 12%). What mistake occurs if the firm blindly uses its 15% WACC as the hurdle rate for all three projects (Lecture 4, slide 22)?",
    options: [
      "It accepts A and B, mistakenly accepting high-risk Project A (IRR 17% < 20%) and rejecting low-risk Project C (IRR 12% > 10%).",
      "It accepts B and C, which is the exact optimal decision.",
      "It rejects all three projects.",
      "It accepts only Project A.",
      "It accepts only Project C."
    ],
    answer: 0,
    explanation: "Compare IRR vs. WACC (15%): A (17% > 15%) and B (18% > 15%) are accepted, while C (12% < 15%) is rejected. Compare IRR vs. true risk-adjusted Required Return: A should be REJECTED (17% < 20%), while B (18% > 15%) and C (12% > 10%) should be ACCEPTED! Using a flat WACC biases firms toward overly risky projects and rejects safe positive-NPV projects.",
    examTip: "Using firm WACC for all projects causes two errors: accepting bad high-risk projects and rejecting good low-risk projects."
  },
  {
    id: "L4-02",
    topic: "L4",
    source: "Lecture Synthesis",
    type: "Quantitative",
    difficulty: "Standard",
    question: "A firm currently has no debt and 500,000 shares at $10/share ($5M equity). It proposes issuing $2.5M of 10% debt (annual interest $250,000) to repurchase 250,000 shares, leaving 250,000 shares. Ignoring taxes, what is the Break-Even EBIT where EPS is identical under both capital structures (Lecture 4, slide 35)?",
    options: [
      "$250,000",
      "$350,000",
      "$500,000",
      "$650,000",
      "$1,000,000"
    ],
    answer: 2,
    explanation: "Set EPS_unlevered = EPS_levered:\nEBIT / 500,000 = (EBIT − 250,000) / 250,000\nEBIT = 2 × (EBIT − 250,000) = 2·EBIT − 500,000\nEBIT = $500,000 (at which EPS = $1.00 under both structures).\nIf expected EBIT > $500,000, leverage increases EPS; if EBIT < $500,000, leverage hurts EPS.",
    formula: "EBIT / Shares_U = (EBIT − Interest) / Shares_L",
    excelFormula: "=250000*500000/(500000-250000)",
    examTip: "Above Break-Even EBIT, leverage boosts EPS; below Break-Even EBIT, leverage lowers EPS."
  },
  {
    id: "L4-03",
    topic: "L4",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Standard",
    question: "In Lecture 4's 'Homemade Leverage' proof (MM Proposition I without taxes), how can an individual investor with $500 replicate the exact payoffs of an all-equity firm using the shares of an otherwise identical levered firm (50% debt at 10%, 50% equity)?",
    options: [
      "Borrow an extra $500 at 10% and invest $1,000 in the levered firm's stock.",
      "Invest $250 in the levered firm's stock and lend $250 in bonds paying 10% ('homemade deleverage').",
      "Invest all $500 in the levered firm's stock and short-sell $250 of bonds.",
      "Buy $500 of the levered firm's bonds only.",
      "It is impossible to replicate unlevered payoffs without paying corporate taxes."
    ],
    answer: 1,
    explanation: "From Lecture 4 (slide 40, 'Homemade Deleverage'): To undo the firm's 1:1 leverage, the investor splits her $500 equally — putting $250 into the levered stock and $250 into 10% bonds. Her payoffs across Recession ($30), Expected ($65), and Expansion ($100) exactly mirror buying $500 of the unlevered firm's stock! Therefore, investors won't pay a premium for corporate leverage when they can borrow/lend at the same rate without taxes.",
    examTip: "Buying unlevered stock + personal borrowing = Homemade Leverage. Buying levered stock + lending/buying bonds = Homemade Deleverage."
  },
  {
    id: "L4-04",
    topic: "L4",
    source: "Lecture Synthesis",
    type: "Quantitative",
    difficulty: "Standard",
    question: "Under MM Case I (no taxes, no bankruptcy costs), a firm has an unlevered cost of capital (R_A) of 12% and a cost of debt (R_D) of 6%. If the firm adopts a debt-to-equity ratio (D/E) of 0.50, what are the firm's cost of equity (R_E) and WACC?",
    options: [
      "R_E = 15.0%, WACC = 12.0%",
      "R_E = 15.0%, WACC = 10.0%",
      "R_E = 18.0%, WACC = 12.0%",
      "R_E = 12.0%, WACC = 10.0%",
      "R_E = 13.5%, WACC = 11.0%"
    ],
    answer: 0,
    explanation: "By MM Proposition II without taxes:\nR_E = R_A + (R_A − R_D) × (D/E) = 12% + (12% − 6%) × 0.50 = 12% + 3% = 15.0%.\nAnd by Proposition II without taxes, WACC remains unchanged at R_A = 12.0%!\nCheck: w_E = 1/1.5 = 2/3, w_D = 0.5/1.5 = 1/3 → WACC = (2/3)(15%) + (1/3)(6%) = 10% + 2% = 12.0%.",
    formula: "R_E = R_A + (R_A − R_D)(D/E);  WACC = R_A (no taxes)",
    excelFormula: "=0.12 + (0.12 - 0.06)*0.5",
    examTip: "Without taxes, adding cheap debt raises R_E linearly so that WACC stays completely flat!"
  },
  {
    id: "L4-05",
    topic: "L4",
    source: "Lecture Synthesis",
    type: "Quantitative",
    difficulty: "Standard",
    question: "A firm has an asset beta (β_A) of 1.10 and risk-free debt (R_D = R_f). If the firm operates with a debt-to-equity ratio (D/E) of 0.60 (ignoring taxes), what is its equity beta (β_E) and what two risks does it reflect?",
    options: [
      "β_E = 1.10; reflects business risk only.",
      "β_E = 1.76; reflects business risk (β_A) and financial risk (leverage D/E).",
      "β_E = 0.69; reflects market risk and unsystematic risk.",
      "β_E = 1.70; reflects inflation risk and default risk.",
      "β_E = 1.83; reflects operating leverage only."
    ],
    answer: 1,
    explanation: "From Lecture 4 (slide 48):\nβ_E = β_A × (1 + D/E) = 1.10 × (1 + 0.60) = 1.76.\nEquity systematic risk depends on: (1) systematic risk of the assets β_A (business risk), and (2) the level of financial leverage D/E (financial risk).",
    formula: "β_E = β_A · (1 + D/E)",
    excelFormula: "=1.10*(1 + 0.60)",
    examTip: "Business risk = β_A (assets). Financial risk = additional risk from D/E leverage."
  },
  {
    id: "L4-06",
    topic: "L4",
    source: "Lecture Synthesis",
    type: "Quantitative",
    difficulty: "Standard",
    question: "Under MM Proposition II WITH corporate taxes, an unlevered firm has R_U = 14%, cost of debt R_D = 8%, and corporate tax rate T_C = 30%. If the firm moves to a debt-to-equity ratio (D/E) of 0.50, what is its new cost of equity (R_E)?",
    options: [
      "14.0%",
      "16.1%",
      "17.0%",
      "15.2%",
      "12.6%"
    ],
    answer: 1,
    explanation: "MM Proposition II with corporate taxes (Lecture 4, slide 52):\nR_E = R_U + (R_U − R_D) × (D/E) × (1 − T_C)\n    = 14% + (14% − 8%) × 0.50 × (1 − 0.30)\n    = 14% + 6% × 0.50 × 0.70 = 14% + 2.1% = 16.1%.",
    formula: "R_E = R_U + (R_U − R_D)·(D/E)·(1 − T_C)",
    excelFormula: "=0.14 + (0.14 - 0.08)*0.5*(1 - 0.30)",
    examTip: "With corporate taxes, R_E rises more slowly as D/E increases (multiplied by 1 − T_C), causing WACC to fall."
  },
  {
    id: "L4-07",
    topic: "L4",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Standard",
    question: "In MM Case III (Static Trade-Off Theory of Capital Structure), how is the optimal capital structure (D*/E*) determined?",
    options: [
      "At 100% debt, where the interest tax shield is maximized.",
      "At 0% debt, where expected bankruptcy costs are zero.",
      "At the point where the marginal tax benefit of an extra dollar of debt equals the marginal increase in expected financial distress/bankruptcy costs.",
      "At the point where direct legal fees exceed indirect lost sales.",
      "At the point where R_E equals R_D."
    ],
    answer: 2,
    explanation: "Lecture 4 (slides 53–58): Under static trade-off theory, adding debt initially raises firm value (and lowers WACC) via the interest tax shield, but as D/E rises, expected bankruptcy costs (direct fees + larger indirect costs like lost sales and interrupted operations) grow. Optimal D* maximizes V_L and minimizes WACC* where the marginal tax shield gain equals the marginal distress cost.",
    examTip: "Indirect bankruptcy costs (lost customers, key employees leaving, management distraction) are LARGER than direct legal/accounting fees."
  },
  {
    id: "L4-08",
    topic: "L4",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Standard",
    question: "According to the Pecking Order Theory (Myers and Majluf, 1984) in Lecture 4, which statements are true?",
    statements: [
      "I. Firms prefer internal financing first, then external debt, and finally external equity as a last resort.",
      "II. Issuing new equity sends a negative signal to the market.",
      "III. Firms maintain a strict target debt-to-equity ratio.",
      "IV. More profitable firms tend to borrow less because they can fund projects internally."
    ],
    options: [
      "I and II only",
      "I, II, and IV only",
      "II, III, and IV only",
      "I and III only",
      "I, II, III, and IV"
    ],
    answer: 1,
    explanation: "Lecture 4 (slides 60–61):\n• I is CORRECT: Pecking order is Internal funds → Debt → Equity.\n• II is CORRECT: Issuing equity is costly and signals management thinks shares may be overpriced.\n• III is INCORRECT: An explicit implication of Pecking Order is that there is NO target or optimal capital structure (unlike static trade-off).\n• IV is CORRECT: Profitable firms generate abundant internal cash flow and therefore use less debt.",
    examTip: "Static Trade-Off = target D/E ratio (long-run). Pecking Order = no target D/E, profitable firms use less debt (short-run)."
  },
  {
    id: "L4-09",
    topic: "L4",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Standard",
    question: "Which distinction between Chapter 7 and Chapter 11 bankruptcy (and 'empty creditors') in Lecture 4 is accurate?",
    options: [
      "Chapter 7 is reorganization to keep the firm operating; Chapter 11 is trustee-led liquidation.",
      "Chapter 7 is liquidation where a trustee sells assets under the absolute priority rule; Chapter 11 is reorganization to restructure and repay creditors.",
      "Under the absolute priority rule, stockholders are always paid before senior bondholders.",
      "An 'empty creditor' is a lender who has forgiven all debt without taking collateral.",
      "In Chapter 11, indirect bankruptcy costs are always zero."
    ],
    answer: 1,
    explanation: "Lecture 4 (slides 64, 66): Chapter 7 = Liquidation (trustee sells assets and distributes proceeds by Absolute Priority Rule: secured/senior creditors before junior/equity). Chapter 11 = Reorganization (restructure corporation with provision to repay creditors). An 'empty creditor' (e.g., Goldman Sachs / AIG via CDS) holds debt but hedged it with credit default swaps so it actually profits if the borrower defaults!",
    examTip: "Chapter 7 = Sell/Liquidate; Chapter 11 = Restructure/Reorganize."
  },

  // =========================================================================
  // LECTURE 5 SYNTHESIS (L5-01 .. L5-10)
  // =========================================================================
  {
    id: "L5-01",
    topic: "L5",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Core",
    question: "In the dividend payment chronology (Lecture 5, slides 4–5), when does a stock trade 'ex-dividend', and who receives the dividend?",
    options: [
      "The ex-dividend date is two business days AFTER the date of record; buyers on that date receive the dividend.",
      "The ex-dividend date is two business days BEFORE the date of record; if you buy the stock on or after the ex-dividend date, you do NOT receive the dividend.",
      "The dividend becomes a legal liability of the firm on the date of record.",
      "Stock prices generally jump UP by the dividend amount on the ex-dividend date.",
      "Checks are mailed on the declaration date."
    ],
    answer: 1,
    explanation: "Chronology (Lecture 5, slides 4–5):\n1. Declaration Date: Board declares dividend → becomes a liability of the firm.\n2. Ex-Dividend Date: 2 business days BEFORE the Date of Record. Buying ON or AFTER the ex-dividend date means you do NOT get the dividend; the price generally drops by about the dividend amount (slightly less if dividends are taxed).\n3. Date of Record: Holders of record are determined.\n4. Date of Payment: Checks are mailed.",
    examTip: "To receive the dividend, you must buy BEFORE the ex-dividend date! On the ex-dividend date, the stock price drops by ≈ the dividend."
  },
  {
    id: "L5-02",
    topic: "L5",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Core",
    question: "Which cash dividend type signals that the payment is a one-time payout that definitely will NOT be repeated (such as Microsoft's $32.6 billion payout in 2004)?",
    options: [
      "Regular cash dividend",
      "Extra cash dividend",
      "Special cash dividend",
      "Liquidating dividend",
      "Stock split dividend"
    ],
    answer: 2,
    explanation: "Lecture 5 (slides 3, 6):\n• Regular cash dividend: routine quarterly payments.\n• Extra cash dividend: 'extra' amount MAY not be repeated.\n• Special cash dividend: DEFINITELY won't be repeated (e.g., Microsoft $32.6B).\n• Liquidating dividend: some or all of the business has been sold.",
    examTip: "Extra = MAY not be repeated; Special = DEFINITELY won't be repeated; Liquidating = business sold."
  },
  {
    id: "L5-03",
    topic: "L5",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Standard",
    question: "Which investor group or situation favors a HIGH dividend payout rather than a low payout (Lecture 5, slides 8–9)?",
    options: [
      "Individual investors in the highest marginal income tax bracket facing lower capital gains taxes.",
      "Firms seeking to avoid flotation costs of issuing new equity.",
      "Firms constrained by restrictive debt covenants.",
      "Retirees seeking current income, endowments prohibited from spending principal, and corporations benefiting from a 70%+ dividend exclusion.",
      "Growth startups with abundant positive-NPV investment opportunities."
    ],
    answer: 3,
    explanation: "High payout is favored by: (1) Desire for current income (retirees, trusts/endowments restricted from spending principal), (2) Uncertainty resolution, and (3) Tax-exempt investors & corporations (which get a 70%+ dividend exclusion). Upper-income individuals, high flotation costs, and debt covenants favor LOW payouts.",
    examTip: "Clientele effect: Firms in senior-heavy areas are more likely to pay dividends and have higher dividend yields (Becker et al.)."
  },
  {
    id: "L5-04",
    topic: "L5",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Core",
    question: "According to the Signaling & Information Content view of payout policy (Lecture 5, slides 10, 13–15), what typically happens when a firm announces a dividend cut vs. a stock repurchase?",
    options: [
      "Dividend cuts signal financial strength; repurchases signal overvaluation.",
      "Dividend cuts signal financial difficulty (price drops); stock repurchases signal management believes the stock is undervalued (price often rises).",
      "Both dividend cuts and stock repurchases cause immediate price drops due to the 1% buyback tax.",
      "Firms frequently issue new stock specifically to fund regular dividends.",
      "Firms cut positive-NPV projects first before ever adjusting dividends."
    ],
    answer: 1,
    explanation: "Lecture 5 (slides 10–15): Corporations 'smooth' dividends and avoid cuts (93.8% of CFOs try to avoid reducing DPS). A dividend cut signals management can no longer sustain earnings/dividends. Conversely, a stock repurchase (tender offer or open market; subject to 1% excise tax since 2023) signals management believes shares are undervalued, often boosting stock price. Sensible policy: don't forgo positive-NPV projects just to pay dividends.",
    examTip: "Dividend increase / repurchase = positive signal; Dividend decrease / new equity issue = negative signal."
  },
  {
    id: "L5-05",
    topic: "L5",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Core",
    question: "In the Startup Financing Cycle (Lecture 5, slides 19–22), which sequence correctly orders funding from earliest to latest, and what are the two primary Venture Capital (VC) exit strategies?",
    options: [
      "IPO → Mezzanine → Seed (FFF/Angels) → VC; Exits: Bond issue or Dividend.",
      "Seed (FFF/Angels) → Early/Later Stage VC & Mezzanine → IPO & Secondary Offerings; Exits: Strategic Sale or IPO.",
      "VC → Angels → Friends/Family/Fools → SPAC; Exits: Liquidation or Chapter 11.",
      "Mezzanine → Seed → Secondary Offering → Angel; Exits: Tender Offer or Direct Listing.",
      "Angel → IPO → Series A VC → Seed; Exits: Reverse Merger or Debt."
    ],
    answer: 1,
    explanation: "Lecture 5 (slides 19, 22): Startups progress from Seed Capital (Friends, Family & Fools / Angels) → Early-Stage & Later-Stage VC / Mezzanine → Public Market (IPO and Secondary Offerings). VCs require an exit strategy: either (1) Sell the company strategically (e.g., Instagram, WhatsApp, Wiz), or (2) Take the company public via IPO.",
    examTip: "Two classic VC exits: Strategic Sale (M&A) or IPO."
  },
  {
    id: "L5-06",
    topic: "L5",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Standard",
    question: "When selling securities to the public in the U.S. (Lecture 5, slide 37), what is a 'red herring', and what happens during the SEC's 20-day waiting period?",
    options: [
      "A red herring is the final offering price set by the syndicate; shares are sold immediately during the 20 days.",
      "A red herring is a preliminary prospectus distributed during the 20-day waiting period; securities may NOT be sold during this period.",
      "A red herring is a 15% overallotment option; the waiting period lasts 180 days.",
      "A red herring is a fraudulent accounting filing; the SEC freezes all trading for 20 days.",
      "A red herring is a Dutch auction bid; the waiting period resets only if the IPO is oversubscribed."
    ],
    answer: 1,
    explanation: "Lecture 5 (slide 37): After board approval and filing an SEC registration statement, the SEC reviews it during a 20-day waiting period. A preliminary prospectus ('red herring') may be distributed, but securities CANNOT be sold until the effective date, when the final offer price is determined.",
    examTip: "Red herring = preliminary prospectus during the 20-day waiting period (no sales allowed yet!)."
  },
  {
    id: "L5-07",
    topic: "L5",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Standard",
    question: "What is the key difference between Firm Commitment underwriting and Best Efforts underwriting (Lecture 5, slides 42–43)?",
    options: [
      "In Firm Commitment, the issuer bears the risk of unsold shares; in Best Efforts, the syndicate bears the risk.",
      "In Firm Commitment, the underwriting syndicate buys the entire issue and resells it (bearing the price/unsold risk and earning the spread); in Best Efforts, the company bears the risk of the issue not being sold.",
      "Best Efforts is the most common method in the U.S., while Firm Commitment is rarely used.",
      "In Best Efforts, the underwriter guarantees the full IPO proceeds even if investors cancel orders.",
      "Firm Commitment requires a Dutch auction clearing price."
    ],
    answer: 1,
    explanation: "Lecture 5 (slides 42–43):\n• Firm Commitment (most common in US): Syndicate buys the entire issue from the issuer and resells to the public; syndicate bears the risk and earns the spread.\n• Best Efforts: Underwriter only promises 'best effort' at an agreed price; the COMPANY bears the risk that the offer is pulled while still incurring flotation costs.",
    examTip: "Who bears the risk of unsold shares? Firm Commitment = Syndicate. Best Efforts = Issuing Company."
  },
  {
    id: "L5-08",
    topic: "L5",
    source: "Lecture Synthesis",
    type: "Quantitative",
    difficulty: "Standard",
    question: "A company is selling 400 shares in a Dutch Auction IPO (Lecture 5, slide 44) and receives the following bids. Assuming all winning bidders pay the single market-clearing price, what is the clearing offer price and how many shares does Bidder C receive?",
    table: {
      headers: ["Bidder", "Quantity Requested", "Bid Price"],
      rows: [
        ["A", "100 shares", "$16"],
        ["B", "100 shares", "$14"],
        ["C", "200 shares", "$12"],
        ["D", "100 shares", "$12"],
        ["E", "200 shares", "$10"]
      ]
    },
    options: [
      "$16; Bidder C receives 0 shares.",
      "$14; Bidder C receives 0 shares.",
      "$12; Bidder C receives 133 shares (pro-rata 2/3 of the remaining 200 shares).",
      "$12; Bidder C receives all 200 shares and Bidder D receives 0.",
      "$10; Bidder C receives 200 shares."
    ],
    answer: 2,
    explanation: "Rank bids from highest to lowest to allocate 400 shares:\n1. Bidder A ($16): 100 shares (cumulative = 100)\n2. Bidder B ($14): 100 shares (cumulative = 200)\n3. At $12, Bidders C (200) and D (100) demand 300 shares total, pushing cumulative demand to 500 > 400.\nSo the clearing price is $12 (all winning bidders pay $12). The remaining 200 shares are split pro-rata between C and D: C gets 200 × (200/300) = 133.33 ≈ 133 shares, and D gets 200 × (100/300) = 66.67 ≈ 67 shares.",
    formula: "Clearing Price = highest price at which cumulative demand ≥ shares offered",
    examTip: "In a Dutch auction (like Google's IPO), you pay the clearing price, NOT your own higher bid — which incentivizes bidding your true valuation."
  },
  {
    id: "L5-09",
    topic: "L5",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Standard",
    question: "In an IPO, what is the purpose of a 'Green Shoe provision', and what typically happens when a 180-day 'lockup agreement' expires (Lecture 5, slide 47)?",
    options: [
      "Green Shoe forces insiders to hold shares for 15 years; lockup expiration raises stock prices.",
      "Green Shoe lets the syndicate buy an additional 15% of shares for price stabilization; lockup expiration tends to cause the stock price to drop as additional insider/VC shares hit the market.",
      "Green Shoe bans institutional investors from flipping IPO shares; lockup expiration applies only to bonds.",
      "Green Shoe caps first-day underpricing at 15%; lockup expiration triggers a special cash dividend.",
      "Green Shoe is a 20-day SEC review; lockup expiration requires a new registration statement."
    ],
    answer: 1,
    explanation: "Lecture 5 (slide 47): A Green Shoe (overallotment) option allows the underwriting syndicate to purchase an additional 15% of the issue from the issuer to cover oversubscription and stabilize prices. Lockup agreements prevent insiders from selling for ~180 days; when the lockup expires, the stock price tends to drop due to anticipated supply hitting the market (especially VC-backed IPOs).",
    examTip: "Green Shoe = +15% shares for underwriter stabilization. Lockup = ~180 days restriction on insiders; price tends to drop at expiration."
  },
  {
    id: "L5-10",
    topic: "L5",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Standard",
    question: "Which statement accurately describes alternative IPO methods and Seasoned Equity Offerings (SEOs) from Lecture 5 (slides 48–56)?",
    statements: [
      "I. A Direct Listing (e.g., Spotify) generally does not issue new shares or conduct a conventional roadshow.",
      "II. A SPAC (e.g., Grab) is a shell company that completes an IPO, holds proceeds in trust, and later merges with a private operating company.",
      "III. IPO underpricing causes the issuing firm to 'leave money on the table', whereas existing stock prices tend to decline when a public firm announces a new equity issue (SEO).",
      "IV. Direct costs as a % of gross proceeds are much higher for straight bonds than for IPOs."
    ],
    options: [
      "I and II only",
      "I, II, and III only",
      "II, III, and IV only",
      "I and III only",
      "I, II, III, and IV"
    ],
    answer: 1,
    explanation: "• I is CORRECT (Slide 48): Direct listings skip issuing new shares and traditional roadshows.\n• II is CORRECT (Slide 48): SPACs raise IPO cash into a trust to merge with a private firm; reverse mergers combine with an already-public shell.\n• III is CORRECT (Slides 49, 55): IPO underpricing transfers wealth ('leaves money on the table'); SEO announcements typically drop the stock price due to negative signals (overpriced stock / no debt alternatives).\n• IV is INCORRECT (Slide 57): Straight bonds have the LOWEST direct flotation costs (~2.0% avg), whereas IPOs (~10.4%) and SEOs (~7.7%) are much higher.",
    examTip: "Issuance cost ranking (highest to lowest %): Small IPOs/SEOs > Convertible bonds > Straight bonds."
  },

  // =========================================================================
  // ADDITIONAL HIGH-YIELD PRACTICE & WORKSHEET QUESTIONS (MORE-01 .. MORE-10)
  // =========================================================================
  {
    id: "MORE-01",
    topic: "L2",
    source: "Excel Worksheets",
    type: "Quantitative",
    difficulty: "Core",
    question: "From Worksheet 2-1 (sheet 3), you have $30,000 to invest and need $45,000 for a down payment on a house in 2 years. What annual interest rate must you earn, and which Excel formula solves it?",
    options: [
      "22.47%; =RATE(2, 0, -30000, 45000)",
      "25.00%; =RATE(2, -30000, 0, 45000)",
      "22.47%; =RATE(2, 0, 30000, 45000)",
      "18.92%; =RATE(2, 0, -30000, 45000)",
      "22.47%; =IRR(2, 0, -30000, 45000)"
    ],
    answer: 0,
    explanation: "r = (FV / PV)^(1/t) − 1 = (45,000 / 30,000)^(1/2) − 1 = (1.5)^0.5 − 1 = 22.4745% ≈ 22.47%.\nIn Excel, =RATE(2, 0, -30000, 45000) sets pmt = 0 and gives pv and fv opposite signs.",
    formula: "r = (45,000 / 30,000)^(1/2) − 1 = 22.47%",
    excelFormula: "=RATE(2, 0, -30000, 45000)",
    examTip: "Worksheet 2-1 note: Excel formats RATE() as a whole percent by default — always add 2 decimal places!"
  },
  {
    id: "MORE-02",
    topic: "L2",
    source: "Practice Sets",
    type: "Quantitative",
    difficulty: "Standard",
    question: "From Lecture 2 (slide 31), suppose you win a $10 million lottery paid in 30 equal annual installments of $333,333.33 starting one year from today. If the appropriate discount rate is 5%, what is the lottery actually worth today?",
    options: [
      "$10,000,000",
      "$7,682,410",
      "$5,124,150",
      "$4,880,143",
      "$3,333,333"
    ],
    answer: 2,
    explanation: "Present value of a 30-year ordinary annuity at 5%:\nPV = 333,333.33 × [1 − 1 / 1.05^30] / 0.05 = 333,333.33 × 15.372451 = $5,124,150.29 ≈ $5,124,150.",
    formula: "PV = 333,333.33 · [1 − (1.05)^−30] / 0.05",
    excelFormula: "=PV(5%, 30, -333333.33)",
    examTip: "Nominal sums of future cash flows ($10M) dramatically overstate true Economic Present Value ($5.12M)."
  },
  {
    id: "MORE-03",
    topic: "L2",
    source: "Practice Sets",
    type: "Quantitative",
    difficulty: "Standard",
    question: "From Lecture 2 (slide 33), you want to borrow $20,000 for a new car at 8% APR, compounded monthly, for 4 years. What is your monthly payment?",
    options: [
      "$416.67",
      "$466.67",
      "$488.26",
      "$512.18",
      "$603.84"
    ],
    answer: 2,
    explanation: "• PV = $20,000\n• Monthly rate r = 8% / 12 = 0.66667% = 0.08/12\n• N = 4 × 12 = 48 months\nPMT = 20,000 × (0.08/12) / [1 − (1 + 0.08/12)^−48] = $488.26.",
    formula: "PMT = 20,000 · (0.08/12) / [1 − (1 + 0.08/12)^−48]",
    excelFormula: "=-PMT(8%/12, 4*12, 20000)",
    examTip: "Always divide annual APR by 12 and multiply years by 12 for monthly car/mortgage loans."
  },
  {
    id: "MORE-04",
    topic: "L2",
    source: "Practice Sets",
    type: "Quantitative",
    difficulty: "Core",
    question: "From Lecture 2 (slide 35), you deposit $2,000 per year into an IRA earning 7.5% per year. How much will you have in 40 years?",
    options: [
      "$80,000.00",
      "$240,000.00",
      "$382,410.12",
      "$454,513.04",
      "$488,601.52"
    ],
    answer: 3,
    explanation: "Future Value of an Ordinary Annuity:\nFV = 2,000 × [(1.075^40 − 1) / 0.075] = 2,000 × 227.25652 = $454,513.04.",
    formula: "FV = C · [(1 + r)^t − 1] / r",
    excelFormula: "=FV(7.5%, 40, -2000)",
    examTip: "Don't confuse PV annuity (1 − (1+r)^−t)/r with FV annuity ((1+r)^t − 1)/r."
  },
  {
    id: "MORE-05",
    topic: "L3",
    source: "Practice Sets",
    type: "Quantitative",
    difficulty: "Standard",
    question: "A company is considering a project with the following cash flows: Year 0 = -$50,000; Year 1 = $22,000; Year 2 = $25,000; Year 3 = $20,000. What is the ordinary Payback Period?",
    options: [
      "2.00 years",
      "2.15 years",
      "2.35 years",
      "2.50 years",
      "3.00 years"
    ],
    answer: 1,
    explanation: "• Year 0: -$50,000 to recover.\n• End of Year 1: $50,000 − $22,000 = $28,000 remaining.\n• End of Year 2: $28,000 − $25,000 = $3,000 remaining.\n• During Year 3: $3,000 / $20,000 = 0.15 years.\nPayback Period = 2 + 0.15 = 2.15 years.",
    formula: "Payback = Full Years Before Recovery + (Unrecovered Cost / Next Year CF)",
    examTip: "Ordinary payback uses undiscounted cash flows; discounted payback discounts each year's CF by (1+r)^t first."
  },
  {
    id: "MORE-06",
    topic: "L3",
    source: "Lecture Synthesis",
    type: "Conceptual",
    difficulty: "Standard",
    question: "Which of the following is an example of an incremental cash flow (rather than a sunk cost) that MUST be included in a new product's capital budgeting analysis?",
    options: [
      "$500,000 spent last year on R&D to test the new product prototype.",
      "An unused warehouse owned by the firm that could otherwise be rented out for $80,000 per year.",
      "$150,000 in marketing consultant fees paid six months ago regardless of project acceptance.",
      "Allocated corporate headquarters overhead that will not change if the project is accepted.",
      "Interest payments on the bonds issued to finance the project."
    ],
    answer: 1,
    explanation: "• Rent foregone ($80,000/yr) is an OPPORTUNITY COST — a relevant incremental cash flow.\n• Past R&D and past consulting fees are sunk costs (ignore).\n• Unchanged overhead is not incremental (ignore).\n• Financing interest is excluded from project cash flows because financing costs are already captured in the discount rate (WACC)!",
    examTip: "Include: opportunity costs, side effects (synergy/cannibalism), NWC changes, after-tax salvage. Exclude: sunk costs and interest expense."
  },
  {
    id: "MORE-07",
    topic: "L4",
    source: "Practice Sets",
    type: "Quantitative",
    difficulty: "Standard",
    question: "From Lecture 4 (slide 12), a company has a beta of 1.5, the risk-free rate is 6%, and the expected market risk premium is 9%. Its last annual dividend was $2.00, dividends grow at 6% per year, and the stock sells for $15.65. What are the cost of equity estimates using SML (CAPM) and the Dividend Growth Model (DGM), respectively?",
    options: [
      "19.50% (SML) and 18.78% (DGM)",
      "19.50% (SML) and 19.55% (DGM)",
      "10.50% (SML) and 19.55% (DGM)",
      "19.50% (SML) and 13.55% (DGM)",
      "15.00% (SML) and 19.55% (DGM)"
    ],
    answer: 1,
    explanation: "• SML (CAPM): R_E = 6% + 1.5 × 9% = 19.50%. (Note: 9% is already the market RISK PREMIUM, do NOT subtract 6% again!)\n• DGM: R_E = [2.00 × 1.06 / 15.65] + 0.06 = 0.13546 + 0.06 = 19.55%.",
    formula: "SML: R_E = R_f + β·MRP;  DGM: R_E = D₀(1+g)/P₀ + g",
    excelFormula: "=0.06 + 1.5*0.09 and =(2*1.06)/15.65 + 0.06",
    examTip: "Always check whether a question gives 'market risk premium' (E(R_M) − R_f) or 'expected market return' (E(R_M))."
  },
  {
    id: "MORE-08",
    topic: "L4",
    source: "Lecture Synthesis",
    type: "Quantitative",
    difficulty: "Standard",
    question: "A firm has a target capital structure of 40% debt and 60% equity. Its pre-tax cost of debt is 8%, its cost of equity is 14%, and its corporate tax rate is 25%. What is the firm's after-tax WACC?",
    options: [
      "10.80%",
      "11.60%",
      "10.20%",
      "11.00%",
      "9.60%"
    ],
    answer: 0,
    explanation: "WACC = w_E × R_E + w_D × R_D × (1 − T_C)\n     = 0.60 × 14% + 0.40 × 8% × (1 − 0.25)\n     = 8.40% + 2.40% = 10.80%.",
    formula: "WACC = w_E·R_E + w_D·R_D·(1 − T_C)",
    excelFormula: "=0.60*14% + 0.40*8%*(1-25%)",
    examTip: "Interest is tax-deductible, dividends are NOT — apply (1 − T_C) ONLY to the debt component."
  },
  {
    id: "MORE-09",
    topic: "L5",
    source: "Lecture Synthesis",
    type: "Quantitative",
    difficulty: "Standard",
    question: "From Lecture 5 (slide 58), Alibaba's 2014 IPO raised $25 billion and underwriters earned $300 million in total fees. What was the gross spread (underwriting fee percentage), and in a typical IPO, who receives shares from the underwriting syndicate?",
    options: [
      "1.2%; historically reserved for the underwriting syndicate's best institutional customers.",
      "12.0%; allocated exclusively to retail investors by lottery.",
      "1.2%; allocated solely to employees of the issuer.",
      "3.0%; sold directly on the open market without an underwriter.",
      "0.12%; distributed via a Dutch auction."
    ],
    answer: 0,
    explanation: "Fee % = $300 million / $25,000 million = 0.012 = 1.2%.\nLecture 5 (slides 60–63) highlights the ethical conflict in IPO allocations ('spinning'): syndicates historically reserved underpriced IPO shares for their best customers (like WorldCom's Bernie Ebbers receiving allocations from Citigroup while paying >$100M in IB fees).",
    formula: "Spread % = Underwriting Fees / Gross Proceeds = 300 / 25,000 = 1.2%",
    excelFormula: "=300/25000",
    examTip: "Know the IPO triangle of wealth transfer (Entrepreneurs ↔ I-Bankers ↔ Institutional Investors): underpricing transfers wealth to institutional clients in exchange for brokerage/IPO business."
  },
  {
    id: "MORE-10",
    topic: "EXCEL",
    source: "Excel Worksheets",
    type: "Excel",
    difficulty: "Standard",
    question: "In Practice Question 2 (Questions 3 & 4), cells A2:E2 hold Year 0..4 cash flows (-10000, 3000, 4000, 4500, 5000). Why does =IRR(A2:E2) include A2 whereas =NPV(10%, B2:E2) - A2 keeps A2 outside?",
    options: [
      "Because IRR() expects the range to start with the Year 0 cash flow (as a negative number), whereas Excel's NPV() always treats the first cell in its range as Year 1.",
      "Because IRR() automatically converts positive numbers in A2 to negative.",
      "Because NPV() starts discounting from Year 0 while IRR() starts from Year 1.",
      "Because IRR() ignores Year 0 completely.",
      "Because A2 is stored as text in Excel."
    ],
    answer: 0,
    explanation: "This is the #1 Excel syntax rule from Lecture 2 & Tutorial 2:\n• =IRR(A2:E2) MUST include Year 0 (A2, entered as a negative outflow) in the range.\n• =NPV(rate, B2:E2) MUST start with Year 1 (B2), and Year 0 (A2) must be added/subtracted OUTSIDE the NPV() function.",
    excelFormula: "=IRR(A2:E2)  vs  =NPV(rate, B2:E2) + A2",
    examTip: "IRR includes t=0 inside the range; NPV keeps t=0 outside the range!"
  }
];
