# PMBA 6003 Corporate Finance — Multiple-Choice Exam Prep

Static, zero-dependency exam preparation web application for **HKU Business School PMBA 6003 Corporate Finance** (Prof. Tse-Chun Lin).

## Features
- **Complete Verified Question Bank**: Official Final Exam Sample Questions (14), Tutorial 1–3 & Practice Sets, Excel Worksheets 2-1/2-2/2-3, and Lecture 1–5 synthesis MCQs (5 options A–E) with full mathematical derivations, copyable Excel formulas, and exam trap alerts.
- **33-Question Timed Mock Exam**: Simulates the Dec 19, 2026 (2:00 PM – 5:00 PM) final exam format with a 180-minute timer, question navigator, right-click option elimination, and topic-by-topic score report.
- **Open-Book Formula & Excel Cheat Sheet**: Printable reference covering Lectures 1–5, Excel financial functions (`FV`, `PV`, `PMT`, `NPER`, `RATE`, `NPV`, `IRR`, `Goal Seek`, `EFFECT`), MACRS 3/5/7-year depreciation rates, and M&M Propositions (Cases I–III).
- **6 Interactive Financial Calculators** (also available as a slide-over drawer during practice): TVM Solver, Bond YTM & After-Tax Debt, NPV/IRR/PI (with multi-IRR detection), WACC & CAPM, Salvage & Break-Even, and M&M Capital Structure.
- **Account Login & Cloud Progress Sync**: Create an account or sign in with "Remember me" (30-day persistent session cookie) to automatically save practice answers, flags, mock history, active mock exams, filters, and your last question to private Vercel Blob storage and resume where you left off from any device.

## Running Locally or Deploying
- **Local (`file://`)**: Double-click `index.html` in Windows Explorer — runs offline with browser `localStorage` fallback.
- **Vercel (Full Cloud Accounts & Sync)**: Deploy with Vercel (`api/*.js` Node.js Serverless Functions + `@vercel/blob`). Requires `AUTH_SECRET` and `BLOB_READ_WRITE_TOKEN` (private Vercel Blob store) configured in Vercel project environment variables.
