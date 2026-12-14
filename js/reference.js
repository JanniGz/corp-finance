window.CF_REFERENCE = {
  sections: [
    {
      id: "exam-rules",
      title: "Final Exam Logistics & High-Yield Traps",
      items: [
        {
          title: "PMBA 6003 Final Exam Format (Syllabus p. 9)",
          formula: "Dec 19, 2026 | 2:00 PM – 5:00 PM (180 min) | 33 MCQs (~5.45 min/Q)",
          notes: "Weight: 30% of course grade. Open book: all class materials allowed. Laptops allowed ONLY with Excel, lecture slides, and e-textbook activated."
        },
        {
          title: "Top 6 Exam Traps to Double-Check",
          formula: "1) Cost of debt vs After-tax | 2) =NPV() Year-0 | 3) Semi-annual *2 | 4) D0 vs D1 | 5) Sunk costs | 6) Non-conventional IRR",
          notes: "1) 'Cost of debt' = pre-tax YTM; 'aftertax cost of debt' = YTM*(1-Tc). 2) Excel NPV() starts at Year 1. 3) Multiply RATE() by 2 for semiannual bonds. 4) 'Just paid' = D0 -> multiply by (1+g). 5) Ignore sunk costs & financing interest in project CFs. 6) >1 sign change -> multiple IRRs -> use NPV."
        }
      ]
    },
    {
      id: "excel-functions",
      title: "Excel Financial Functions Quick-Reference",
      table: {
        headers: ["Task", "Excel Formula", "Critical Exam Trap"],
        rows: [
          ["Future Value (lump sum)", "=FV(rate/m, years*m, 0, -PV, 0)", "Put 0 in pmt (3rd arg); negate PV for positive output."],
          ["Present Value (lump sum)", "=PV(rate/m, years*m, 0, -FV, 0)", "Put 0 in pmt (3rd arg); negate FV for positive output."],
          ["Annuity Future Value", "=FV(rate/m, years*m, -PMT, 0, type)", "type=0 ordinary (end); type=1 annuity due (beginning)."],
          ["Annuity Present Value", "=PV(rate/m, years*m, -PMT, 0, type)", "Divide APR by m; multiply years by m."],
          ["Loan / Annuity Payment", "=PMT(rate/m, years*m, PV, 0, type)", "Check if rate is already monthly (e.g. 0.58%/mo) vs APR."],
          ["Number of Periods", "=NPER(rate/m, -PMT, -PV, FV)", "Keep inflows (+) and outflows (-) opposite signs."],
          ["Bond YTM / Implied Rate", "=RATE(n*m, CPN/m, -Price, Face)*m", "MUST multiply by m (e.g. *2 for semiannual bonds)!"],
          ["Net Present Value", "=NPV(r, CF1:CFn) + CF0_signed", "NPV() starts at Year 1! Add negative CF0 outside NPV()."],
          ["NPV (Beginning-of-Year CFs)", "=CF1 + NPV(r, CF2:CFn) - Outlay0", "First inflow occurs at t=0, keep outside NPV()."],
          ["Internal Rate of Return", "=IRR(CF0:CFn, [guess])", "Include CF0 inside range; use different guess for multi-IRR."],
          ["Goal Seek for IRR", "Set NPV cell = 0 by changing Rate cell", "Data → What-If Analysis → Goal Seek."],
          ["Effective Annual Rate", "=EFFECT(APR, m)  or  =EXP(APR)-1", "Use EXP(APR)-1 for continuous compounding."]
        ]
      }
    },
    {
      id: "lec1-ref",
      title: "Lecture 1: Corporate Finance, Governance & Ethics",
      items: [
        {
          title: "Financial Management Decisions",
          formula: "Capital Budgeting (Left/Assets) vs Capital Structure (Right/Debt+Equity)",
          notes: "Capital budgeting: which long-term tangible/intangible assets to take on. Capital structure: how to finance them (D/E mix)."
        },
        {
          title: "Goal & Agency Problem",
          formula: "Goal: Maximize current stock price | Agency: Principal (Owners) vs Agent (Managers)",
          notes: "Governance tools: structured compensation, threat of takeover (corporate control), stakeholder/short-seller monitoring. Watch perverse incentives (backdating, attendance bonuses backfiring, shadow insider trading like Panuwat/Incyte)."
        }
      ]
    },
    {
      id: "lec2-ref",
      title: "Lecture 2: Time Value of Money & Investment Decision Rules",
      items: [
        {
          title: "Single Cash Flow & Rates",
          formula: "FV = PV(1 + r)^t  |  PV = FV/(1 + r)^t  |  r = (FV/PV)^(1/t) - 1  |  t = ln(FV/PV)/ln(1 + r)",
          notes: "Simple interest: FV = PV(1 + r*t). Continuous EAR = e^APR - 1."
        },
        {
          title: "Annuities & Perpetuities",
          formula: "PVA = C·[1 - (1+r)^(-t)]/r  |  FVA = C·[(1+r)^t - 1]/r  |  Perpetuity: PV = C/r",
          notes: "Annuity Due = Ordinary Annuity × (1 + r). Loan types: Pure Discount (T-bills), Interest-only (bonds), Amortized (fixed principal vs fixed payment)."
        },
        {
          title: "Investment Decision Rules",
          formula: "NPV = CF0 + Σ CFt/(1+r)^t > 0  |  PI = PV(Future CFs)/Cost > 1  |  IRR: NPV(IRR)=0",
          notes: "Whenever NPV conflicts with IRR (non-conventional CFs or mutually exclusive scale/timing differences), ALWAYS choose highest positive NPV. Payback ignores TVM & post-cutoff CFs; Discounted Payback > Ordinary Payback."
        }
      ]
    },
    {
      id: "lec3-ref",
      title: "Lecture 3: Project Cash Flows, Risk Analysis & CAPM",
      items: [
        {
          title: "Incremental Cash Flows & OCF",
          formula: "OCF = EBIT + D - Taxes = (S - VC - FC - D)(1 - T) + D = (S - VC - FC)(1 - T) + D·T",
          notes: "CFFA = OCF - NCS - ΔNWC. Include: opportunity costs, side effects (synergy/cannibalism), ΔNWC (recovered at end). Exclude: sunk costs and interest expense."
        },
        {
          title: "After-Tax Salvage & Book Value",
          formula: "BV = Cost - Accum. Dep  |  After-Tax Salvage = Salvage - T·(Salvage - BV)",
          notes: "If Salvage > BV, pay tax on gain; if Salvage < BV, get tax credit (savings)."
        },
        {
          title: "Scenario, Sensitivity & Break-Even",
          formula: "Q_CBE = FC/(P-v)  |  Q_ABE = (FC+D)/(P-v)  |  Q_FBE = (FC+OCF*)/(P-v)",
          notes: "Best case: max Q & P, min v & FC. Worst case: min Q & P, max v & FC. Sensitivity varies ONE variable at a time (larger |ΔNPV/ΔVar| = higher forecasting risk). Ordering: Q_CBE < Q_ABE < Q_FBE."
        },
        {
          title: "Risk, Diversification & CAPM / SML",
          formula: "R = E(R) + U  |  Total Risk (σ) = Systematic (β) + Unsystematic  |  E(Ri) = Rf + βi[E(RM) - Rf]",
          notes: "Diversification eliminates unsystematic risk; only systematic risk (β) is rewarded. Market β = 1; Rf β = 0. SML slope = Reward-to-Risk = [E(Ri)-Rf]/βi = E(RM)-Rf. Above SML = undervalued; below SML = overvalued."
        }
      ],
      table: {
        headers: ["Year", "MACRS 3-Year", "MACRS 5-Year", "MACRS 7-Year"],
        rows: [
          ["1", "33.33%", "20.00%", "14.29%"],
          ["2", "44.44%", "32.00%", "24.49%"],
          ["3", "14.82%", "19.20%", "17.49%"],
          ["4", "7.41%", "11.52%", "12.49%"],
          ["5", "—", "11.52%", "8.93%"],
          ["6", "—", "5.76%", "8.93%"],
          ["7", "—", "—", "8.93%"],
          ["8", "—", "—", "4.45%"]
        ]
      }
    },
    {
      id: "lec4-ref",
      title: "Lecture 4: Cost of Capital (WACC) & Capital Structure",
      items: [
        {
          title: "Cost of Equity, Debt & WACC",
          formula: "RE (DGM) = D1/P0 + g = D0(1+g)/P0 + g  |  RE (CAPM) = Rf + βE(RM - Rf)  |  WACC = (E/V)RE + (D/V)RD(1 - Tc)",
          notes: "Use market values E and D for weights (V = E + D). Cost of debt RD = YTM (NOT coupon rate!). For non-core projects, use Pure Play beta/cost of capital or Subjective Adjustment."
        },
        {
          title: "Break-Even EBIT & Leverage",
          formula: "EBIT / Shares_U = (EBIT - Interest) / Shares_L  |  βE = βA(1 + D/E) [no tax]",
          notes: "Leverage amplifies EPS & ROE swings. Homemade leverage/deleverage proves capital structure irrelevance without taxes/frictions."
        },
        {
          title: "Pecking Order & Bankruptcy Process",
          formula: "Pecking Order: 1. Internal Funds → 2. Debt → 3. Equity",
          notes: "Pecking Order (Myers & Majluf): no target D/E; profitable firms borrow less. Chapter 7 = Liquidation (absolute priority rule); Chapter 11 = Reorganization. Indirect distress costs > direct legal fees."
        }
      ],
      table: {
        headers: ["M&M Framework", "Assumptions", "Prop I (Firm Value)", "Prop II (RE & WACC)", "Optimal Debt"],
        rows: [
          ["Case I", "No taxes, no bankruptcy costs", "VL = VU (Irrelevant)", "RE = RA + (RA - RD)(D/E); WACC = RA (flat)", "Any D/E"],
          ["Case II", "Corporate tax Tc, no distress", "VL = VU + Tc·D; VU = EBIT(1-Tc)/RU", "RE = RU + (RU - RD)(D/E)(1-Tc); WACC falls", "100% Debt"],
          ["Case III", "Corporate tax + Bankruptcy costs", "VL = VU + PV(Tax Shield) - PV(Distress)", "WACC is U-shaped; hits minimum at D*/E*", "Interior D*/E*"]
        ]
      }
    },
    {
      id: "lec5-ref",
      title: "Lecture 5: Payout Policy & Corporate Financing",
      items: [
        {
          title: "Dividends & Chronology",
          formula: "Declaration → Ex-Dividend (2 bus. days before Record) → Record → Payment",
          notes: "Buy ON or AFTER ex-dividend date → NO dividend; price drops by ≈ dividend. Types: Regular, Extra (may not repeat), Special (definitely won't repeat), Liquidating (business sold). Cuts signal trouble; repurchases signal undervaluation (1% excise tax since 2023)."
        },
        {
          title: "Clientele & Payout Preferences",
          formula: "Low Payout: High tax bracket, flotation costs, debt covenants | High Payout: Retirees, trusts, corp. 70%+ exclusion",
          notes: "Firms smooth dividends; never forgo positive-NPV projects just to pay dividends."
        },
        {
          title: "Going Public, Underwriting & IPOs",
          formula: "Seed (FFF/Angels) → VC (Early/Late/Mezzanine) → IPO (20-day SEC wait + Red Herring) → SEO",
          notes: "Firm Commitment: syndicate buys & bears risk (earns spread). Best Efforts: company bears unsold risk. Dutch Auction: pay clearing price. Green Shoe = +15% shares. Lockup = ~180 days (price drops at expiry). Direct listing (Spotify), SPAC (Grab), Reverse merger. SEO announcements usually drop stock price."
        }
      ]
    }
  ]
};
