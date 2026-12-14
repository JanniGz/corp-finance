(function () {
  function fmtNum(v, decimals = 2) {
    if (!Number.isFinite(v)) return "N/A";
    return v.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  function fmtCurr(v, decimals = 2) {
    if (!Number.isFinite(v)) return "N/A";
    const sign = v < 0 ? "-" : "";
    return sign + "$" + fmtNum(Math.abs(v), decimals);
  }

  function fmtPct(v, decimals = 2) {
    if (!Number.isFinite(v)) return "N/A";
    return fmtNum(v * 100, decimals) + "%";
  }

  // Solve periodic rate r for TVM equation:
  // pv*(1+r)^n + pmt*(1+r*type)*[((1+r)^n - 1)/r] + fv = 0
  function tvmResidual(r, n, pmt, pv, fv, type) {
    if (Math.abs(r) < 1e-10) {
      return pv + pmt * n + fv;
    }
    const factor = Math.pow(1 + r, n);
    return pv * factor + pmt * (1 + r * type) * ((factor - 1) / r) + fv;
  }

  function solveRate(n, pmt, pv, fv, type = 0) {
    if (!(n > 0)) return NaN;
    // Scan brackets from -0.95 to 5.0
    const grid = [];
    for (let x = -0.95; x <= 2.0; x += 0.005) grid.push(x);
    for (let x = 2.05; x <= 10.0; x += 0.1) grid.push(x);

    let bestBracket = null;
    for (let i = 0; i < grid.length - 1; i++) {
      const a = grid[i];
      const b = grid[i + 1];
      const fa = tvmResidual(a, n, pmt, pv, fv, type);
      const fb = tvmResidual(b, n, pmt, pv, fv, type);
      if (Number.isFinite(fa) && Number.isFinite(fb) && fa * fb <= 0) {
        bestBracket = [a, b];
        if (a >= -0.05) break; // prefer positive/realistic root first
      }
    }
    if (!bestBracket) return NaN;
    let [lo, hi] = bestBracket;
    let flo = tvmResidual(lo, n, pmt, pv, fv, type);
    for (let iter = 0; iter < 100; iter++) {
      const mid = (lo + hi) / 2;
      const fmid = tvmResidual(mid, n, pmt, pv, fv, type);
      if (Math.abs(fmid) < 1e-12 || (hi - lo) < 1e-12) return mid;
      if (flo * fmid <= 0) {
        hi = mid;
      } else {
        lo = mid;
        flo = fmid;
      }
    }
    return (lo + hi) / 2;
  }

  function solveTVM({ target, annualRatePct, years, m, pmt, pv, fv, type }) {
    const r = (annualRatePct / 100) / m;
    const n = years * m;
    const adj = type === 1 ? 1 + r : 1;

    if (target === "FV") {
      const res = Math.abs(r) < 1e-12
        ? -(pv + pmt * n)
        : -(pv * Math.pow(1 + r, n) + pmt * adj * ((Math.pow(1 + r, n) - 1) / r));
      return {
        label: "Future Value (FV)",
        valueFormatted: fmtCurr(res),
        rawValue: res,
        details: [
          `Periodic rate (r): ${fmtPct(r, 4)}`,
          `Total periods (nper): ${fmtNum(n, 2)}`,
          `Timing: ${type === 1 ? "Beginning of period (Annuity Due)" : "End of period (Ordinary)"}`
        ],
        excel: `=FV(${annualRatePct}%/${m}, ${years}*${m}, ${pmt}, ${pv}, ${type})`
      };
    }

    if (target === "PV") {
      const res = Math.abs(r) < 1e-12
        ? -(fv + pmt * n)
        : -(fv / Math.pow(1 + r, n) + pmt * adj * ((1 - Math.pow(1 + r, -n)) / r));
      return {
        label: "Present Value (PV)",
        valueFormatted: fmtCurr(res),
        rawValue: res,
        details: [
          `Periodic rate (r): ${fmtPct(r, 4)}`,
          `Total periods (nper): ${fmtNum(n, 2)}`,
          `Timing: ${type === 1 ? "Beginning of period (Annuity Due)" : "End of period (Ordinary)"}`
        ],
        excel: `=PV(${annualRatePct}%/${m}, ${years}*${m}, ${pmt}, ${fv}, ${type})`
      };
    }

    if (target === "PMT") {
      const res = Math.abs(r) < 1e-12
        ? -(pv + fv) / n
        : -(pv * Math.pow(1 + r, n) + fv) * r / (adj * (Math.pow(1 + r, n) - 1));
      return {
        label: "Periodic Payment (PMT)",
        valueFormatted: fmtCurr(res),
        rawValue: res,
        details: [
          `Periodic rate (r): ${fmtPct(r, 4)}`,
          `Total periods (nper): ${fmtNum(n, 2)}`,
          `Annualized total payments: ${fmtCurr(res * m)}`
        ],
        excel: `=PMT(${annualRatePct}%/${m}, ${years}*${m}, ${pv}, ${fv}, ${type})`
      };
    }

    if (target === "NPER") {
      let periods = NaN;
      if (Math.abs(r) < 1e-12) {
        periods = -(pv + fv) / pmt;
      } else {
        const pAdj = pmt * adj;
        const num = pAdj - fv * r;
        const den = pv * r + pAdj;
        if (num / den > 0) {
          periods = Math.log(num / den) / Math.log(1 + r);
        }
      }
      const yrs = periods / m;
      return {
        label: "Number of Periods (NPER)",
        valueFormatted: Number.isFinite(periods) ? `${fmtNum(periods, 2)} periods (${fmtNum(yrs, 2)} yrs)` : "No real solution (check signs)",
        rawValue: periods,
        details: [
          `Periods: ${fmtNum(periods, 4)}`,
          `Years: ${fmtNum(yrs, 4)}`,
          `Months: ${fmtNum(yrs * 12, 2)}`
        ],
        excel: `=NPER(${annualRatePct}%/${m}, ${pmt}, ${pv}, ${fv}, ${type})`
      };
    }

    // target === "RATE"
    const rSolved = solveRate(n, pmt, pv, fv, type);
    const apr = rSolved * m;
    const ear = Math.pow(1 + rSolved, m) - 1;
    return {
      label: "Annual Rate (APR / YTM)",
      valueFormatted: Number.isFinite(apr) ? fmtPct(apr, 4) : "No solution (ensure opposing signs)",
      rawValue: apr,
      details: [
        `Periodic rate: ${fmtPct(rSolved, 4)}`,
        `Annual APR (r × ${m}): ${fmtPct(apr, 4)}`,
        `Effective Annual Rate (EAR): ${fmtPct(ear, 4)}`
      ],
      excel: `=RATE(${years}*${m}, ${pmt}, ${pv}, ${fv}, ${type})*${m}`
    };
  }

  function solveBond({ face, couponPct, years, freq, price, taxPct }) {
    const n = years * freq;
    const pmt = (face * (couponPct / 100)) / freq;
    const rPer = solveRate(n, pmt, -price, face, 0);
    const ytm = rPer * freq;
    const afterTax = ytm * (1 - taxPct / 100);
    const currentYield = (face * (couponPct / 100)) / price;
    return {
      ytm,
      afterTax,
      rPer,
      pmt,
      n,
      currentYield,
      excelYtm: `=RATE(${years}*${freq}, ${face}*${couponPct}%/${freq}, -${price}, ${face})*${freq}`,
      excelAfterTax: `=RATE(${years}*${freq}, ${face}*${couponPct}%/${freq}, -${price}, ${face})*${freq}*(1-${taxPct}%)`
    };
  }

  function npvAtRate(cfs, r) {
    let sum = 0;
    for (let t = 0; t < cfs.length; t++) {
      sum += cfs[t] / Math.pow(1 + r, t);
    }
    return sum;
  }

  function findAllIRRs(cfs) {
    const roots = [];
    const step = 0.005;
    let prevR = -0.95;
    let prevVal = npvAtRate(cfs, prevR);
    for (let r = -0.945; r <= 5.0; r += step) {
      const val = npvAtRate(cfs, r);
      if (Number.isFinite(prevVal) && Number.isFinite(val) && prevVal * val <= 0) {
        let lo = prevR;
        let hi = r;
        let flo = prevVal;
        for (let iter = 0; iter < 80; iter++) {
          const mid = (lo + hi) / 2;
          const fmid = npvAtRate(cfs, mid);
          if (Math.abs(fmid) < 1e-10 || hi - lo < 1e-10) {
            lo = hi = mid;
            break;
          }
          if (flo * fmid <= 0) {
            hi = mid;
          } else {
            lo = mid;
            flo = fmid;
          }
        }
        const root = (lo + hi) / 2;
        if (!roots.some((existing) => Math.abs(existing - root) < 1e-4)) {
          roots.push(root);
        }
      }
      prevR = r;
      prevVal = val;
    }
    return roots;
  }

  function countSignChanges(cfs) {
    let changes = 0;
    let prevSign = 0;
    for (const cf of cfs) {
      if (Math.abs(cf) < 1e-9) continue;
      const s = cf > 0 ? 1 : -1;
      if (prevSign !== 0 && s !== prevSign) changes++;
      prevSign = s;
    }
    return changes;
  }

  function computePayback(cfs, r = 0) {
    if (cfs.length === 0 || cfs[0] >= 0) return NaN;
    let cum = cfs[0];
    for (let t = 1; t < cfs.length; t++) {
      const cf = r === 0 ? cfs[t] : cfs[t] / Math.pow(1 + r, t);
      if (cum + cf >= 0) {
        return (t - 1) + Math.abs(cum) / cf;
      }
      cum += cf;
    }
    return Infinity;
  }

  function solveCapitalBudgeting({ cfs, ratePct }) {
    const r = ratePct / 100;
    const npv = npvAtRate(cfs, r);
    const futurePV = npv - cfs[0];
    const pi = cfs[0] < 0 ? futurePV / Math.abs(cfs[0]) : NaN;
    const irrs = findAllIRRs(cfs);
    const signChanges = countSignChanges(cfs);
    const payback = computePayback(cfs, 0);
    const discPayback = computePayback(cfs, r);
    const futureRange = cfs.slice(1).join(", ");
    const allRange = cfs.join(", ");
    return {
      npv,
      futurePV,
      pi,
      irrs,
      signChanges,
      payback,
      discPayback,
      excelNpv: `=NPV(${ratePct}%, ${futureRange}) + (${cfs[0]})`,
      excelIrr: `=IRR({${allRange}})`
    };
  }

  function solveWACC({ shares, price, div, divIsD0, gPct, rfPct, beta, mrpPct, eqMethod, numBonds, face, bondPricePct, couponPct, bondYears, bondFreq, taxPct }) {
    const g = gPct / 100;
    const E = shares * price;
    const D = numBonds * face * (bondPricePct / 100);
    const V = E + D;
    const wE = V > 0 ? E / V : 0;
    const wD = V > 0 ? D / V : 0;

    let re = NaN;
    if (eqMethod === "DGM") {
      const d1 = divIsD0 ? div * (1 + g) : div;
      re = d1 / price + g;
    } else {
      re = (rfPct / 100) + beta * (mrpPct / 100);
    }

    const bondRes = solveBond({
      face,
      couponPct,
      years: bondYears,
      freq: bondFreq,
      price: face * (bondPricePct / 100),
      taxPct
    });

    const wacc = wE * re + wD * bondRes.afterTax;
    return {
      E, D, V, wE, wD, re,
      rdPre: bondRes.ytm,
      rdAfter: bondRes.afterTax,
      wacc,
      excelRe: eqMethod === "DGM"
        ? `=(${div}${divIsD0 ? `*(1+${gPct}%)` : ""})/${price} + ${gPct}%`
        : `=${rfPct}% + ${beta}*${mrpPct}%`,
      excelWacc: `=${fmtNum(wE, 4)}*${fmtNum(re * 100, 2)}% + ${fmtNum(wD, 4)}*${fmtNum(bondRes.ytm * 100, 2)}%*(1-${taxPct}%)`
    };
  }

  const MACRS_TABLES = {
    "3": [0.3333, 0.4444, 0.1482, 0.0741],
    "5": [0.20, 0.32, 0.1920, 0.1152, 0.1152, 0.0576],
    "7": [0.1429, 0.2449, 0.1749, 0.1249, 0.0893, 0.0893, 0.0893, 0.0445]
  };

  function solveDepreciationBreakEven({ cost, depMethod, lifeYears, yearsHeld, salvage, taxPct, price, varCost, fixedCosts, discPct }) {
    const T = taxPct / 100;
    let accumDep = 0;
    let annualDep = 0;
    if (depMethod === "SL") {
      annualDep = cost / lifeYears;
      accumDep = annualDep * Math.min(yearsHeld, lifeYears);
    } else {
      const rates = MACRS_TABLES[depMethod] || [];
      for (let i = 0; i < Math.min(yearsHeld, rates.length); i++) {
        accumDep += cost * rates[i];
      }
      annualDep = cost * (rates[Math.max(0, Math.min(yearsHeld, rates.length) - 1)] || 0);
    }
    const bookValue = Math.max(0, cost - accumDep);
    const afterTaxSalvage = salvage - T * (salvage - bookValue);

    const cm = price - varCost;
    const qCBE = cm > 0 ? fixedCosts / cm : NaN;
    const slDep = cost / lifeYears;
    const qABE = cm > 0 ? (fixedCosts + slDep) / cm : NaN;
    const r = discPct / 100;
    const pvaf = r > 0 ? (1 - Math.pow(1 + r, -lifeYears)) / r : lifeYears;
    const ocfStar = cost / pvaf;
    const qFBE = cm > 0 ? (fixedCosts + ocfStar) / cm : NaN;

    return {
      annualDep, accumDep, bookValue, afterTaxSalvage,
      qCBE, qABE, qFBE, ocfStar, slDep,
      excelAts: `=${salvage} - ${taxPct}%*(${salvage} - ${fmtNum(bookValue, 2)})`,
      excelFbe: `=(${fixedCosts} - PMT(${discPct}%, ${lifeYears}, ${cost}))/(${price}-${varCost})`
    };
  }

  function solveMM({ ebit, ruPct, debt, rdPct, taxPct, deRatio, betaA }) {
    const ru = ruPct / 100;
    const rd = rdPct / 100;
    const tc = taxPct / 100;
    const vu = (ebit * (1 - tc)) / ru;
    const taxShield = tc * debt;
    const vl = vu + taxShield;
    const reNoTax = ru + (ru - rd) * deRatio;
    const reWithTax = ru + (ru - rd) * deRatio * (1 - tc);
    const wE = 1 / (1 + deRatio);
    const wD = deRatio / (1 + deRatio);
    const waccWithTax = wE * reWithTax + wD * rd * (1 - tc);
    const betaE = betaA * (1 + deRatio);
    return {
      vu, taxShield, vl, reNoTax, reWithTax, waccWithTax, betaE,
      excelVl: `=(${ebit}*(1-${taxPct}%))/${ruPct}% + ${taxPct}%*${debt}`,
      excelReTax: `=${ruPct}% + (${ruPct}% - ${rdPct}%)*${deRatio}*(1-${taxPct}%)`
    };
  }

  const CALC_TABS = [
    { id: "tvm", label: "TVM Solver" },
    { id: "bond", label: "Bond YTM" },
    { id: "capbud", label: "NPV / IRR / PI" },
    { id: "wacc", label: "WACC & CAPM" },
    { id: "dep", label: "Salvage & Break-Even" },
    { id: "mm", label: "M&M Capital Structure" }
  ];

  function renderCalculatorSuite(mountEl, initialTab = "tvm") {
    if (!mountEl) return;
    let activeTab = initialTab;

    mountEl.innerHTML = `
      <div class="calc-tabs" role="tablist">
        ${CALC_TABS.map(t => `<button type="button" class="calc-tab-btn ${t.id === activeTab ? "active" : ""}" data-calc-tab="${t.id}">${t.label}</button>`).join("")}
      </div>
      <div class="calc-body"></div>
    `;

    const bodyEl = mountEl.querySelector(".calc-body");

    function renderActivePanel() {
      mountEl.querySelectorAll(".calc-tab-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.calcTab === activeTab);
      });

      if (activeTab === "tvm") {
        bodyEl.innerHTML = `
          <div class="calc-panel">
            <div class="card">
              <div class="calc-form-grid">
                <div class="calc-field full">
                  <label>Solve For</label>
                  <select id="c-tvm-target">
                    <option value="NPER">NPER (Number of Periods / Years)</option>
                    <option value="PV">PV (Present Value)</option>
                    <option value="FV">FV (Future Value)</option>
                    <option value="PMT">PMT (Periodic Payment)</option>
                    <option value="RATE">RATE (Annual APR)</option>
                  </select>
                </div>
                <div class="calc-field"><label>Annual Rate (APR %)</label><input id="c-tvm-rate" type="number" step="any" value="6.25" /></div>
                <div class="calc-field"><label>Years</label><input id="c-tvm-years" type="number" step="any" value="4.32" /></div>
                <div class="calc-field"><label>Compounding / Yr (m)</label>
                  <select id="c-tvm-m">
                    <option value="1">1 (Annual)</option>
                    <option value="2">2 (Semiannual)</option>
                    <option value="4" selected>4 (Quarterly)</option>
                    <option value="12">12 (Monthly)</option>
                    <option value="365">365 (Daily)</option>
                  </select>
                </div>
                <div class="calc-field"><label>Payment Timing</label>
                  <select id="c-tvm-type">
                    <option value="0" selected>0 (End / Ordinary)</option>
                    <option value="1">1 (Beginning / Due)</option>
                  </select>
                </div>
                <div class="calc-field"><label>PMT (outflow = negative)</label><input id="c-tvm-pmt" type="number" step="any" value="-1.2" /></div>
                <div class="calc-field"><label>PV (outflow = negative)</label><input id="c-tvm-pv" type="number" step="any" value="0" /></div>
                <div class="calc-field full"><label>FV</label><input id="c-tvm-fv" type="number" step="any" value="23.6" /></div>
              </div>
              <p class="muted-small mt-sm">Default loaded: Exam Q1 (Meadow Brook Manor: $1.2M/qtr at 6.25% to reach $23.6M = 4.32 yrs).</p>
            </div>
            <div class="calc-result-box" id="c-tvm-out"></div>
          </div>`;
        const update = () => {
          const res = solveTVM({
            target: bodyEl.querySelector("#c-tvm-target").value,
            annualRatePct: parseFloat(bodyEl.querySelector("#c-tvm-rate").value) || 0,
            years: parseFloat(bodyEl.querySelector("#c-tvm-years").value) || 0,
            m: parseFloat(bodyEl.querySelector("#c-tvm-m").value) || 1,
            pmt: parseFloat(bodyEl.querySelector("#c-tvm-pmt").value) || 0,
            pv: parseFloat(bodyEl.querySelector("#c-tvm-pv").value) || 0,
            fv: parseFloat(bodyEl.querySelector("#c-tvm-fv").value) || 0,
            type: parseInt(bodyEl.querySelector("#c-tvm-type").value, 10) || 0
          });
          bodyEl.querySelector("#c-tvm-out").innerHTML = `
            <div class="muted-small">${res.label}</div>
            <div class="calc-result-main">${res.valueFormatted}</div>
            <ul class="calc-breakdown">${res.details.map(d => `<li>${d}</li>`).join("")}</ul>
            <div class="excel-pill"><code class="excel-code">${res.excel}</code><button type="button" class="btn btn-outline btn-sm copy-calc-excel" data-copy="${res.excel}">Copy</button></div>`;
        };
        bodyEl.querySelectorAll("input, select").forEach(el => el.addEventListener("input", update));
        update();
      } else if (activeTab === "bond") {
        bodyEl.innerHTML = `
          <div class="calc-panel">
            <div class="card">
              <div class="calc-form-grid">
                <div class="calc-field"><label>Face Value ($)</label><input id="c-bond-face" type="number" step="any" value="1000" /></div>
                <div class="calc-field"><label>Annual Coupon Rate (%)</label><input id="c-bond-cpn" type="number" step="any" value="5" /></div>
                <div class="calc-field"><label>Years to Maturity</label><input id="c-bond-yrs" type="number" step="any" value="20" /></div>
                <div class="calc-field"><label>Payments / Year</label>
                  <select id="c-bond-freq">
                    <option value="1">1 (Annual)</option>
                    <option value="2" selected>2 (Semiannual)</option>
                  </select>
                </div>
                <div class="calc-field"><label>Current Price ($)</label><input id="c-bond-price" type="number" step="any" value="1140" /></div>
                <div class="calc-field"><label>Corporate Tax Rate (%)</label><input id="c-bond-tax" type="number" step="any" value="20" /></div>
              </div>
              <p class="muted-small mt-sm">Default loaded: Exam Q4 (Wind Power Systems: 20yr, 5% semi, 114% of par, 20% tax → 3.98% pre-tax).</p>
            </div>
            <div class="calc-result-box" id="c-bond-out"></div>
          </div>`;
        const update = () => {
          const res = solveBond({
            face: parseFloat(bodyEl.querySelector("#c-bond-face").value) || 1000,
            couponPct: parseFloat(bodyEl.querySelector("#c-bond-cpn").value) || 0,
            years: parseFloat(bodyEl.querySelector("#c-bond-yrs").value) || 1,
            freq: parseInt(bodyEl.querySelector("#c-bond-freq").value, 10) || 1,
            price: parseFloat(bodyEl.querySelector("#c-bond-price").value) || 1000,
            taxPct: parseFloat(bodyEl.querySelector("#c-bond-tax").value) || 0
          });
          bodyEl.querySelector("#c-bond-out").innerHTML = `
            <div class="muted-small">Pre-Tax Cost of Debt (Annual YTM)</div>
            <div class="calc-result-main">${fmtPct(res.ytm, 2)} <span class="muted-small">(${fmtPct(res.ytm, 4)})</span></div>
            <ul class="calc-breakdown">
              <li>After-Tax Cost of Debt: <strong>${fmtPct(res.afterTax, 2)}</strong> (${fmtPct(res.afterTax, 4)})</li>
              <li>Periodic Yield (r): ${fmtPct(res.rPer, 4)} across ${fmtNum(res.n, 2)} periods</li>
              <li>Coupon per Period: ${fmtCurr(res.pmt)} | Current Yield: ${fmtPct(res.currentYield, 2)}</li>
            </ul>
            <div class="excel-pill"><code class="excel-code">${res.excelYtm}</code><button type="button" class="btn btn-outline btn-sm copy-calc-excel" data-copy="${res.excelYtm}">Copy</button></div>`;
        };
        bodyEl.querySelectorAll("input, select").forEach(el => el.addEventListener("input", update));
        update();
      } else if (activeTab === "capbud") {
        bodyEl.innerHTML = `
          <div class="calc-panel">
            <div class="card">
              <div class="calc-form-grid">
                <div class="calc-field full">
                  <label>Cash Flows from Year 0 (comma-separated)</label>
                  <input id="c-cb-cfs" type="text" value="-90000, 132000, 100000, -150000" />
                </div>
                <div class="calc-field full">
                  <label>Required Return / Discount Rate (%)</label>
                  <input id="c-cb-rate" type="number" step="any" value="12" />
                </div>
              </div>
              <p class="muted-small mt-sm">Default loaded: Worksheet 2-3 non-conventional CFs (detects both IRRs: 10.11% &amp; 42.66%).</p>
            </div>
            <div class="calc-result-box" id="c-cb-out"></div>
          </div>`;
        const update = () => {
          const cfs = bodyEl.querySelector("#c-cb-cfs").value.split(",").map(s => parseFloat(s.trim())).filter(n => Number.isFinite(n));
          const ratePct = parseFloat(bodyEl.querySelector("#c-cb-rate").value) || 0;
          if (cfs.length < 2) {
            bodyEl.querySelector("#c-cb-out").innerHTML = `<div class="muted">Enter at least Year 0 and Year 1 cash flows.</div>`;
            return;
          }
          const res = solveCapitalBudgeting({ cfs, ratePct });
          const irrList = res.irrs.length ? res.irrs.map(x => fmtPct(x, 2)).join(" and ") : "None found";
          const warnHtml = res.signChanges > 1
            ? `<div class="tip-callout"><strong>Non-Conventional Cash Flows (${res.signChanges} sign changes):</strong> Multiple IRRs detected! Use NPV to make the accept/reject decision.</div>`
            : "";
          bodyEl.querySelector("#c-cb-out").innerHTML = `
            <div class="muted-small">Net Present Value (NPV @ ${ratePct}%)</div>
            <div class="calc-result-main">${fmtCurr(res.npv)}</div>
            <ul class="calc-breakdown">
              <li>IRR(s): <strong>${irrList}</strong></li>
              <li>Profitability Index (PI): <strong>${Number.isFinite(res.pi) ? fmtNum(res.pi, 4) : "N/A"}</strong></li>
              <li>Payback Period: ${Number.isFinite(res.payback) ? fmtNum(res.payback, 2) + " yrs" : "Never"} | Discounted: ${Number.isFinite(res.discPayback) ? fmtNum(res.discPayback, 2) + " yrs" : "Never"}</li>
            </ul>
            ${warnHtml}
            <div class="excel-pill"><code class="excel-code">${res.excelNpv}</code><button type="button" class="btn btn-outline btn-sm copy-calc-excel" data-copy="${res.excelNpv}">Copy</button></div>`;
        };
        bodyEl.querySelectorAll("input").forEach(el => el.addEventListener("input", update));
        update();
      } else if (activeTab === "wacc") {
        bodyEl.innerHTML = `
          <div class="calc-panel">
            <div class="card">
              <div class="calc-form-grid">
                <div class="calc-field"><label>Shares Outstanding</label><input id="c-w-shares" type="number" step="any" value="210000" /></div>
                <div class="calc-field"><label>Stock Price ($)</label><input id="c-w-price" type="number" step="any" value="36" /></div>
                <div class="calc-field"><label>Equity Model</label>
                  <select id="c-w-eqm"><option value="DGM" selected>Dividend Growth Model</option><option value="CAPM">CAPM / SML</option></select>
                </div>
                <div class="calc-field"><label>Dividend ($)</label><input id="c-w-div" type="number" step="any" value="1.59" /></div>
                <div class="calc-field"><label>Div Type</label>
                  <select id="c-w-d0"><option value="1" selected>D0 (Just Paid)</option><option value="0">D1 (Next Year)</option></select>
                </div>
                <div class="calc-field"><label>Div Growth g (%)</label><input id="c-w-g" type="number" step="any" value="4" /></div>
                <div class="calc-field"><label>Rf (%) / Beta / MRP (%)</label>
                  <div style="display:flex;gap:4px;">
                    <input id="c-w-rf" type="number" step="any" value="4" title="Rf %" />
                    <input id="c-w-beta" type="number" step="any" value="1.2" title="Beta" />
                    <input id="c-w-mrp" type="number" step="any" value="7" title="MRP %" />
                  </div>
                </div>
                <div class="calc-field"><label># of Bonds</label><input id="c-w-nb" type="number" step="any" value="6000" /></div>
                <div class="calc-field"><label>Bond Price (% of par)</label><input id="c-w-bp" type="number" step="any" value="99" /></div>
                <div class="calc-field"><label>Coupon % / Years / Freq</label>
                  <div style="display:flex;gap:4px;">
                    <input id="c-w-cpn" type="number" step="any" value="7" />
                    <input id="c-w-yrs" type="number" step="any" value="4.89" />
                    <input id="c-w-freq" type="number" step="1" value="1" />
                  </div>
                </div>
                <div class="calc-field"><label>Tax Rate (%)</label><input id="c-w-tax" type="number" step="any" value="34" /></div>
              </div>
              <p class="muted-small mt-sm">Default loaded: Exam Q14 (Jake's Sound Systems → WACC = 6.92%).</p>
            </div>
            <div class="calc-result-box" id="c-w-out"></div>
          </div>`;
        const update = () => {
          const res = solveWACC({
            shares: parseFloat(bodyEl.querySelector("#c-w-shares").value) || 0,
            price: parseFloat(bodyEl.querySelector("#c-w-price").value) || 0,
            eqMethod: bodyEl.querySelector("#c-w-eqm").value,
            div: parseFloat(bodyEl.querySelector("#c-w-div").value) || 0,
            divIsD0: bodyEl.querySelector("#c-w-d0").value === "1",
            gPct: parseFloat(bodyEl.querySelector("#c-w-g").value) || 0,
            rfPct: parseFloat(bodyEl.querySelector("#c-w-rf").value) || 0,
            beta: parseFloat(bodyEl.querySelector("#c-w-beta").value) || 0,
            mrpPct: parseFloat(bodyEl.querySelector("#c-w-mrp").value) || 0,
            numBonds: parseFloat(bodyEl.querySelector("#c-w-nb").value) || 0,
            face: 1000,
            bondPricePct: parseFloat(bodyEl.querySelector("#c-w-bp").value) || 100,
            couponPct: parseFloat(bodyEl.querySelector("#c-w-cpn").value) || 0,
            bondYears: parseFloat(bodyEl.querySelector("#c-w-yrs").value) || 1,
            bondFreq: parseInt(bodyEl.querySelector("#c-w-freq").value, 10) || 1,
            taxPct: parseFloat(bodyEl.querySelector("#c-w-tax").value) || 0
          });
          bodyEl.querySelector("#c-w-out").innerHTML = `
            <div class="muted-small">Weighted Average Cost of Capital (WACC)</div>
            <div class="calc-result-main">${fmtPct(res.wacc, 2)} <span class="muted-small">(${fmtPct(res.wacc, 4)})</span></div>
            <ul class="calc-breakdown">
              <li>Weights: wE = ${fmtPct(res.wE, 2)} (${fmtCurr(res.E, 0)}) | wD = ${fmtPct(res.wD, 2)} (${fmtCurr(res.D, 0)})</li>
              <li>Cost of Equity (RE): ${fmtPct(res.re, 4)}</li>
              <li>Pre-tax RD (YTM): ${fmtPct(res.rdPre, 4)} | After-tax RD: ${fmtPct(res.rdAfter, 4)}</li>
            </ul>
            <div class="excel-pill"><code class="excel-code">${res.excelWacc}</code><button type="button" class="btn btn-outline btn-sm copy-calc-excel" data-copy="${res.excelWacc}">Copy</button></div>`;
        };
        bodyEl.querySelectorAll("input, select").forEach(el => el.addEventListener("input", update));
        update();
      } else if (activeTab === "dep") {
        bodyEl.innerHTML = `
          <div class="calc-panel">
            <div class="card">
              <div class="calc-form-grid">
                <div class="calc-field"><label>Asset Initial Cost ($)</label><input id="c-d-cost" type="number" step="any" value="38700" /></div>
                <div class="calc-field"><label>Depreciation Method</label>
                  <select id="c-d-method">
                    <option value="5" selected>MACRS 5-Year</option>
                    <option value="3">MACRS 3-Year</option>
                    <option value="7">MACRS 7-Year</option>
                    <option value="SL">Straight-Line to Zero</option>
                  </select>
                </div>
                <div class="calc-field"><label>Project Life (SL yrs)</label><input id="c-d-life" type="number" step="1" value="5" /></div>
                <div class="calc-field"><label>Years Held at Sale</label><input id="c-d-held" type="number" step="1" value="2" /></div>
                <div class="calc-field"><label>Sale / Salvage Price ($)</label><input id="c-d-salv" type="number" step="any" value="25000" /></div>
                <div class="calc-field"><label>Tax Rate (%)</label><input id="c-d-tax" type="number" step="any" value="30" /></div>
                <div class="calc-field"><label>Unit Price P / Var Cost v</label>
                  <div style="display:flex;gap:4px;"><input id="c-d-p" type="number" step="any" value="50" /><input id="c-d-v" type="number" step="any" value="30" /></div>
                </div>
                <div class="calc-field"><label>Fixed Costs / Disc Rate %</label>
                  <div style="display:flex;gap:4px;"><input id="c-d-fc" type="number" step="any" value="100000" /><input id="c-d-r" type="number" step="any" value="10" /></div>
                </div>
              </div>
              <p class="muted-small mt-sm">Default loaded: Tutorial 2 p.25 (Crafter's Supply → After-Tax Salvage = $23,072.80).</p>
            </div>
            <div class="calc-result-box" id="c-d-out"></div>
          </div>`;
        const update = () => {
          const res = solveDepreciationBreakEven({
            cost: parseFloat(bodyEl.querySelector("#c-d-cost").value) || 0,
            depMethod: bodyEl.querySelector("#c-d-method").value,
            lifeYears: parseFloat(bodyEl.querySelector("#c-d-life").value) || 5,
            yearsHeld: parseFloat(bodyEl.querySelector("#c-d-held").value) || 0,
            salvage: parseFloat(bodyEl.querySelector("#c-d-salv").value) || 0,
            taxPct: parseFloat(bodyEl.querySelector("#c-d-tax").value) || 0,
            price: parseFloat(bodyEl.querySelector("#c-d-p").value) || 0,
            varCost: parseFloat(bodyEl.querySelector("#c-d-v").value) || 0,
            fixedCosts: parseFloat(bodyEl.querySelector("#c-d-fc").value) || 0,
            discPct: parseFloat(bodyEl.querySelector("#c-d-r").value) || 0
          });
          bodyEl.querySelector("#c-d-out").innerHTML = `
            <div class="muted-small">After-Tax Salvage Value</div>
            <div class="calc-result-main">${fmtCurr(res.afterTaxSalvage)}</div>
            <ul class="calc-breakdown">
              <li>Accumulated Depreciation: ${fmtCurr(res.accumDep)} | Book Value: <strong>${fmtCurr(res.bookValue)}</strong></li>
              <li>Break-Even Quantities (no tax, SL = ${fmtCurr(res.slDep)}):</li>
              <li>Cash BE (Q_CBE): <strong>${fmtNum(res.qCBE, 0)}</strong> | Accounting BE (Q_ABE): <strong>${fmtNum(res.qABE, 0)}</strong> | Financial BE (Q_FBE): <strong>${fmtNum(res.qFBE, 0)}</strong></li>
            </ul>
            <div class="excel-pill"><code class="excel-code">${res.excelAts}</code><button type="button" class="btn btn-outline btn-sm copy-calc-excel" data-copy="${res.excelAts}">Copy</button></div>`;
        };
        bodyEl.querySelectorAll("input, select").forEach(el => el.addEventListener("input", update));
        update();
      } else if (activeTab === "mm") {
        bodyEl.innerHTML = `
          <div class="calc-panel">
            <div class="card">
              <div class="calc-form-grid">
                <div class="calc-field"><label>Expected Annual EBIT ($)</label><input id="c-mm-ebit" type="number" step="any" value="48600" /></div>
                <div class="calc-field"><label>Unlevered Cost Ru (%)</label><input id="c-mm-ru" type="number" step="any" value="13.2" /></div>
                <div class="calc-field"><label>Market Value of Debt ($)</label><input id="c-mm-d" type="number" step="any" value="25000" /></div>
                <div class="calc-field"><label>Cost of Debt Rd (%)</label><input id="c-mm-rd" type="number" step="any" value="8.5" /></div>
                <div class="calc-field"><label>Corporate Tax Tc (%)</label><input id="c-mm-tc" type="number" step="any" value="34" /></div>
                <div class="calc-field"><label>D/E Ratio (for Prop II)</label><input id="c-mm-de" type="number" step="any" value="0.5" /></div>
                <div class="calc-field full"><label>Asset Beta (β_A)</label><input id="c-mm-ba" type="number" step="any" value="1.1" /></div>
              </div>
              <p class="muted-small mt-sm">Default loaded: Exam Q12 (Bright Morning Foods → V_L = $251,500).</p>
            </div>
            <div class="calc-result-box" id="c-mm-out"></div>
          </div>`;
        const update = () => {
          const res = solveMM({
            ebit: parseFloat(bodyEl.querySelector("#c-mm-ebit").value) || 0,
            ruPct: parseFloat(bodyEl.querySelector("#c-mm-ru").value) || 10,
            debt: parseFloat(bodyEl.querySelector("#c-mm-d").value) || 0,
            rdPct: parseFloat(bodyEl.querySelector("#c-mm-rd").value) || 0,
            taxPct: parseFloat(bodyEl.querySelector("#c-mm-tc").value) || 0,
            deRatio: parseFloat(bodyEl.querySelector("#c-mm-de").value) || 0,
            betaA: parseFloat(bodyEl.querySelector("#c-mm-ba").value) || 1
          });
          bodyEl.querySelector("#c-mm-out").innerHTML = `
            <div class="muted-small">Levered Firm Value (V_L = V_U + T_C·D)</div>
            <div class="calc-result-main">${fmtCurr(res.vl)}</div>
            <ul class="calc-breakdown">
              <li>Unlevered Firm Value (V_U): ${fmtCurr(res.vu)} | Tax Shield (T_C·D): ${fmtCurr(res.taxShield)}</li>
              <li>MM Prop II Cost of Equity (no tax): ${fmtPct(res.reNoTax, 2)} | (with tax): <strong>${fmtPct(res.reWithTax, 2)}</strong></li>
              <li>MM Prop II WACC (with tax): ${fmtPct(res.waccWithTax, 2)} | Levered Beta (β_E): ${fmtNum(res.betaE, 2)}</li>
            </ul>
            <div class="excel-pill"><code class="excel-code">${res.excelVl}</code><button type="button" class="btn btn-outline btn-sm copy-calc-excel" data-copy="${res.excelVl}">Copy</button></div>`;
        };
        bodyEl.querySelectorAll("input").forEach(el => el.addEventListener("input", update));
        update();
      }
    }

    mountEl.addEventListener("click", (e) => {
      const tabBtn = e.target.closest(".calc-tab-btn");
      if (tabBtn) {
        activeTab = tabBtn.dataset.calcTab;
        renderActivePanel();
        return;
      }
      const copyBtn = e.target.closest(".copy-calc-excel");
      if (copyBtn && window.CF_APP_COPY) {
        window.CF_APP_COPY(copyBtn.dataset.copy);
      }
    });

    renderActivePanel();
  }

  window.CF_CALCULATORS = {
    solveTVM,
    solveBond,
    solveCapitalBudgeting,
    solveWACC,
    solveDepreciationBreakEven,
    solveMM,
    renderCalculatorSuite
  };
})();
