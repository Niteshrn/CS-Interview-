# CS Interview Chamber — Companies Act 2013 & SEBI Prep

A **100% free, zero-subscription, mobile-first Progressive Web App (PWA)** and offline PDF study system built for **Company Secretaries (Junior CS to Senior CS / KMP)** preparing for multi-round interviews at **Big 4 firms, Tier-1 Law Firms, and Listed MNCs**.

## What Is Included
- **Mock Interview Mode**: Simulates Rounds 1 to 4 (Technical Screening -> Compliance Scenarios -> Partner/Boardroom Crisis -> Leadership & Ethics) with countdown timer, free browser voice read-aloud (`SpeechSynthesis`), optional voice dictation, follow-up cross-questions, and self-assessment tracking.
- **Q&A Answer Bank**: 153 multi-dimensional questions covering **Companies Act, 2013 + MCA Rules + Secretarial Standards (SS-1 to SS-4)**, **SEBI Regulations (LODR, PIT, SAST, ICDR, Buyback, Delisting, SBEB, NCS, PFUTP, SSE, SCORES 2.0)**, **MNC / FEMA (ODI/DI/ECB/FC-TRS) / CCI / POSH / LLP / FSSAI / IBC / Live Drafting**, and **Round 4 HR, Ethics & Situation-Based Questions**—each structured with **Sections & Forms Involved**, **Step-Wise Procedure**, **Latest Amendments & Corrections (Earlier vs. Now)**, **Executive Summary**, **Junior Execution Angle**, **Senior Strategic Angle**, and **Interview Red Flags**.
- **Offline PDF Generator & Ready-Made PDF Booklets**:
  - Generate and download custom `.pdf` booklets directly inside the app on your phone or laptop (100% offline).
  - Pre-generated PDF booklets are also available in the `pdfs/` folder:
    - `pdfs/CS-Master-Interview-Compendium.pdf`
    - `pdfs/CS-Companies-Act-2013-QA.pdf`
    - `pdfs/CS-SEBI-Regulations-QA.pdf`
    - `pdfs/CS-Senior-Boardroom-MNC-QA.pdf`
    - `pdfs/CS-Junior-Filings-Foundations-QA.pdf`
- **Cheat Sheets & Free Official Sources**: Quick-reference threshold/deadline tables and links to official free sources (MCA e-Book, India Code, SEBI, ICSI, RBI, NCLT/SAT).

## How to Run on Your Phone (100% Free)

### Option 1: Free Local Wi-Fi (Instant)
1. Run `node server.mjs` in this folder.
2. On your phone (connected to the same Wi-Fi), open the `Phone (WiFi): http://192.168.x.x:8080` URL printed in the terminal.
3. In Chrome (Android) or Safari (iOS), tap **Share / Menu -> Add to Home Screen** to install it as an offline phone app!

### Option 2: Free Forever Cloud Hosting ($0)
Upload this entire folder to any free static host:
- **GitHub Pages** (free public/static repo)
- **Netlify Drop** (`app.netlify.com/drop` — drag & drop the folder)
- **Cloudflare Pages** (free static hosting)

Then open the link on your phone from anywhere!

## Regenerate PDFs After Adding More Questions
```bash
node scripts/generate-pdfs.mjs
```
