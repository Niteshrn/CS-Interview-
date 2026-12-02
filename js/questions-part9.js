// Companies Act, LLP, FEMA, FSSAI & Situation Questions from User Notes (Corrected & Upgraded)
// Part 9: CA-69 to CA-82

export const QUESTIONS_PART9 = [
  {
    id: 'CA-69',
    category: 'Companies Act & Rules',
    subtopic: 'Director Appointment, Additional Director Non-Regularization & Minimum Strength',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / Listed MNC / Law Firm',
    interviewerPrompt:
      'Walk me through the complete procedure for appointing a Director (including an Additional Director u/s 161(1))—and explain the exact legal consequences if Shareholders do NOT regularize the Additional Director at the AGM, causing total directors to fall below 2 (Private) or 3 (Public).',
    followUps: [
      'Can the Board simply re-appoint the same person as an Additional Director the day after the AGM?',
      'If total directors drop below the statutory minimum (2 or 3), what are the ONLY two things the remaining directors can do?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 149(1), 152, 160, 161(1), 164(2), 174(2), 179(3), 184(1) of Companies Act, 2013; SEBI LODR Reg 17(1C); Forms DIR-2, DIR-8, MBP-1, DIR-12, MGT-14.',
      stepByStep: [
        '1. Pre-Appointment Documentation: Ensure active **DIN** (or allot via SPICe+ if first-time); obtain **Form DIR-2** (written consent u/s 152(5)), **Form DIR-8** (non-disqualification u/s 164(2)), and **Form MBP-1** (disclosure of interest u/s 184(1) placed at first Board Meeting attended).',
        '2. NRC & Board Approval: In Public/Listed Cos requiring NRC, NRC evaluates and recommends candidate -> Board appoints as **Additional Director u/s 161(1)** (if AOA authorizes) OR recommends direct GM appointment.',
        '3. Post-Appointment Filings: File **Form DIR-12** within **30 days** of appointment (+ **Form MGT-14** within 30 days if MD/WTD/KMP in Public Co u/s 179(3)(c) r/w Sec 117; note Listed Cos must get GM approval within **3 months** or next GM, whichever is earlier u/r 17(1C)!).',
        '4. Regularization at AGM: Additional Director holds office only up to next AGM (or last date AGM ought to have been held, earlier); regularize via Ordinary Resolution (no Rs. 1L deposit u/s 160 if recommended by NRC/Board!).',
        '5. Consequences of Non-Regularization at AGM: (a) **Automatic Vacation** immediately on AGM conclusion / AGM due date (file DIR-12); (b) **Bar on Board Re-Appointment**: Board CANNOT re-appoint the same person as Additional Director u/s 161(1) (specifically barred if failed to get appointed at GM!) — can only be appointed directly by shareholders in GM u/s 160; (c) **Sub-Minimum Quorum Lock (Sec 174(2))**: If directors fall below 2 (Pvt) / 3 (Public), continuing directors can ONLY act to **(i) increase directors to statutory minimum, OR (ii) summon a General Meeting**, and CANNOT pass any other business!'
      ],
      amendments: [
        {
          topic: 'Note Correction: Women Director, Independent Director & LODR Reg 17(1C)',
          earlier: 'Common note errors say "PSC >= 100 Cr AND Turnover >= 300 Cr" for Woman Director and "PSC >= 10 Cr AND TO >= 100 Cr AND borrowings >= 50 Cr" for Unlisted Public Co IDs.',
          now: 'CORRECT RULE: Both use **"OR"** (not AND!) — Woman Director (Sec 149(1) Rule 3) = Listed OR Public Co with PSC >= 100 Cr **OR** TO >= 300 Cr; Unlisted Public IDs (Rule 4) = PSC >= 10 Cr **OR** TO >= 100 Cr **OR** Loans/Deb/Deposits **> Rs. 50 Cr** (strictly exceeding 50 Cr, exempt for WOS/JV/Dormant!). Also Listed Cos face **3-month ratification cap** u/r 17(1C)!'
        }
      ],
      summary:
        'Collect DIN, DIR-2, DIR-8, MBP-1 -> Board appoints Additional Director u/s 161(1) -> DIR-12 (30 days) -> Regularize at AGM (or within 3 months if listed u/r 17(1C)). If not regularized: vacates immediately, Board CANNOT re-appoint as Additional Director, and if strength <2/3, Board u/s 174(2) can ONLY add directors or call GM!',
      statutoryBasis:
        'Sec 149, 152, 160, 161(1), 174(2), 184 | LODR Reg 17(1C) | Forms DIR-2, DIR-8, MBP-1, DIR-12, MGT-14.',
      juniorAngle:
        'Always verify AOA actually contains an enabling clause for Additional Director u/s 161(1) before drafting the Board Resolution!',
      seniorAngle:
        'Never accidentally say "AND" between Paid-up Capital, Turnover, and Borrowings thresholds—satisfying ANY ONE threshold triggers Woman Director / ID / Audit Committee / NRC!',
      redFlags:
        'Using "AND" instead of "OR" for Women Director / ID thresholds; saying `>= 50 Cr` instead of `> 50 Cr` for borrowings; letting Board re-appoint a defeated/unregularized candidate as Additional Director.'
    },
    freeSource: 'MCA Sec 149, 152, 160, 161, 174(2) & SEBI LODR Reg 17(1C)'
  },
  {
    id: 'CA-70',
    category: 'Companies Act & Rules',
    subtopic: 'Board Meeting Execution, Agenda vs Noting, AOB Items & Minutes Revision',
    level: 'Junior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / Corporate CS / Secretarial Practice',
    interviewerPrompt:
      'Walk me through your end-to-end checklist BEFORE, DURING, and AFTER a Board Meeting: what do you check before notice, "Approval" vs "Noting" items, discussing items NOT on the agenda (AOB), lost quorum mid-meeting, and handling director comments on draft minutes.',
    followUps: [
      'Can a Board Meeting be held on a National Holiday? What if it is adjourned for want of quorum?',
      'If a director suggests a change in Draft Minutes that conflicts with what actually happened, whose decision prevails?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 118, 173, 174(3), 174(4) of Companies Act, 2013; Secretarial Standard-1 (SS-1 Paras 1, 3, 4, 7).',
      stepByStep: [
        '1. Pre-Notice Checks: Consult Chairperson/MD on tentative date, mode (physical/VC), venue, 7 clear days notice (+2 days if by post u/s SS-1), quorum & interested directors (Sec 184/174(3)), Notes on Agenda (sensitive UPSI items can be tabled at meeting with majority/ID consent!), and Action Taken Report (ATR) from previous meeting.',
        '2. Distinguish "Approval" vs "Noting" Items: **Approval** items require formal Board decision/authorization (e.g., borrowing, RPT, allotment, financials); **Noting** items place statutory events/filings on formal record (e.g., MBP-1, DIR-8, circular resolutions passed, ROC challans, quarterly Reg 13 complaints).',
        '3. Any Other Business (AOB - SS-1 Para 1.3.10): An item NOT in the Agenda may be taken up ONLY with **Chairperson\'s permission AND consent of majority of directors present** (incl. at least 1 ID, if any; note items requiring specific statutory notice/papers or Sec 179/188 shouldn\'t be rushed without due disclosure!).',
        '4. National Holiday & Quorum Loss: Normal Board Meeting **CAN** be held on a National Holiday. However, if adjourned for want of quorum u/s 174(4) to same day next week and that day is a National Holiday -> moves to **next succeeding day not being a National Holiday**! If quorum is **lost mid-meeting** (e.g., interested director leaves for an item leaving <2 disinterested directors), meeting CANNOT transact that item—record exact time quorum was lost and directors present!',
        '5. Post-Meeting & Minutes Hygiene: Circulate **Draft Minutes within 15 days** -> collect director comments within **7 days** -> verify factual accuracy (if disagreement arises, **Chairperson\'s decision on accurate & fair recording is final!**) -> enter final Minutes within **30 days** -> sign & date -> circulate signed copy within **15 days of signing** (unless directors waive right u/s SS-1!). File MGT-14 (30 days) & LODR Reg 30 (30 min).'
      ],
      amendments: [
        {
          topic: 'Note Correction: Final Minutes Circulation Timeline (SS-1 Para 7.6.2)',
          earlier: 'Some notes state final minutes are circulated "within 15 days from entry in minutes book" for public companies only.',
          now: 'Under SS-1 Para 7.6.2 (2017 & 2024 editions), copy of **signed Minutes** (certified by CS or authorized director) must be circulated to ALL directors within **15 days after the Minutes are SIGNED** (applies to ALL companies subject to SS-1, unless directors waive receipt in writing!).'
        }
      ],
      summary:
        'Verify notice, quorum, interested directors & ATR pre-meeting; separate Approval vs Noting; AOB needs Chair + majority (incl. 1 ID); normal BM can be on National Holiday (adjourned BM cannot!); Draft Minutes in 15d -> comments 7d -> enter in 30d -> signed copy circulated in 15d of signing (Chair decides factual disputes).',
      statutoryBasis:
        'Sec 118, 173, 174 | Secretarial Standard-1 (SS-1).',
      juniorAngle:
        'Differentiate typo fixes (correct directly before circulation/signing) vs substantive errors in draft minutes (align strictly to actual meeting proceedings and re-circulate within 15 days).',
      seniorAngle:
        'Keep a sharp **Statutory Register vs Minutes** distinction in interviews: Registers (MGT-1, MGT-2, CHG-7, MBP-4) store live master records/entries, whereas Minutes record meeting deliberations and binding decisions.',
      redFlags:
        'Saying an adjourned Board Meeting u/s 174(4) can be held on a National Holiday; letting a director rewrite signed minutes instead of placing a formal modification/ratification agenda at the next meeting.'
    },
    freeSource: 'MCA Sec 118, 173, 174 & ICSI SS-1 (icsi.edu)'
  },
  {
    id: 'CA-71',
    category: 'Companies Act & Rules',
    subtopic: 'LLP Act, 2008 — Filings (Form 8/11), Audit Limit, Conversion & Closure (Form 24)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Big 4 / Secretarial Practice',
    interviewerPrompt:
      'Explain the annual compliance calendar for an LLP (Form 11 & Form 8), the exact Statutory Audit threshold for LLPs, how an LLP converts into a Private Limited Company, and how an inactive LLP closes via Form 24.',
    followUps: [
      'Is the LLP Audit threshold Rs. 25 Crore / 40 Crore or Rs. 25 Lakh / 40 Lakh?',
      'Which form is used to close an inactive LLP, and which form is used to convert an LLP into a Company?'
    ],
    answer: {
      sectionsInvolved:
        'Limited Liability Partnership Act, 2008 (Sec 24, 34, 35, 75); LLP Rules, 2009 (Rule 24 & Rule 37); Companies Act Sec 366; Forms RUN-LLP, FiLLiP, Form 3, Form 4, Form 8, Form 11, Form 24, URC-1, URC-2, SPICe+.',
      stepByStep: [
        '1. Annual LLP Filings: **Form 11 (Annual Return)** within **60 days** of FY closure (**May 30**); **Form 8 (Statement of Account & Solvency)** within **30 days from end of 6 months** of FY closure (**October 30**!). Note Rs. 100/day unlimited additional fee if delayed (capped/modified? Wait: Form 8/11 carry Rs. 100/day penalty; check small LLP half fee!).',
        '2. **LLP Audit Threshold (CRITICAL CORRECTION!)**: Statutory Audit by CA is mandatory ONLY if LLP\'s **Contribution exceeds Rs. 25 LAKH** OR **Annual Turnover exceeds Rs. 40 LAKH** (Rule 24(8) — NOT Rs. 25 Crore / 40 Crore!!).',
        '3. Changes in LLP: **Form 3** (LLP Agreement changes within 30 days) & **Form 4** (Partner/Designated Partner changes within 30 days).',
        '4. Conversion of LLP to Company (Sec 366 Companies Act + Authorised to Register Rules): Obtain Partner & Secured Creditor NOCs -> publish **Form URC-2** newspaper advertisement (English + vernacular, 21-day objection window) -> file **Form URC-1** + **SPICe+ (INC-32/33/34)** -> ROC issues COI!',
        '5. Closure / Strike-Off of LLP (Rule 37): Eligible if no business for >= 1 year + NIL assets & liabilities -> clear overdue Form 8 & Form 11 up to cessation FY (if never started business since incorporation, exempt up to cessation!) -> attach Statement of Accounts (<= 30 days old, CA certified), Bank Closure Certificate, ITR copy, Indemnity Bond & Affidavit -> file **Form 24**!'
      ],
      amendments: [
        {
          topic: 'Small LLP Recognition & C-PACE / Form 24 Reforms (LLP Amendment Act, 2021 - w.e.f. April 1, 2022)',
          earlier: 'LLPs had no "Small LLP" category, faced criminal penalties for minor defaults, and Form 24 closures took long ROC queues.',
          now: '2021 Amendment introduced **Small LLP** (Contribution <= Rs. 25L, Turnover <= Rs. 40L — extendable up to 5 Cr/50 Cr) paying 50% lesser penalties u/s 76A, decriminalized 12 procedural offences into civil penalties, and introduced **Centralized C-PACE processing for Form 24** (Rule 37, 2024)!'
        }
      ],
      summary:
        'LLP filings: Form 11 by May 30, Form 8 by Oct 30, Form 3/4 within 30 days. Audit triggers at Contribution > **Rs. 25 LAKH** OR Turnover > **Rs. 40 LAKH** (never Crore!). Conversion to Company = URC-2 ad + URC-1 + SPICe+. Strike-Off = **Form 24**.',
      statutoryBasis:
        'LLP Act 2008 | LLP Rules 2009 Rule 24, 37 | Sec 366 Companies Act | Forms 3, 4, 8, 11, 24, URC-1, URC-2.',
      juniorAngle:
        'Watch the classic trap: **Rs. 25 Lakh / Rs. 40 Lakh** is LLP Audit (LLP Rules); **Rs. 4 Crore / Rs. 40 Crore** is Small Company (Companies Act)! Never confuse Lakhs vs Crores in an interview!',
      seniorAngle:
        'Also know **Section 10B / FDI in LLPs**: Under FEMA NDI Rules, FDI is permitted in LLPs under Automatic Route ONLY in sectors allowing 100% FDI with no performance-linked conditions!',
      redFlags:
        'Saying LLP audit threshold is Rs. 25 Crore / Rs. 40 Crore (massive Lakhs-vs-Crores blunder!); forgetting Form 24 for LLP closure or Form URC-1 for conversion.'
    },
    freeSource: 'MCA LLP Act 2008, LLP Rules 2009 & Sec 366 Companies Act (mca.gov.in)'
  },
  {
    id: 'CA-72',
    category: 'Companies Act & Rules',
    subtopic: 'FEMA FC-TRS (Transfer of Shares) vs FC-GPR & Annual FLA Return',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 FEMA / MNC / Law Firm',
    interviewerPrompt:
      'Compare Form FC-GPR and Form FC-TRS under FEMA (NDI) Rules, 2019—who files each form, what is the exact deadline, which transfers require FC-TRS, and what are the mandatory attachments on RBI FIRMS portal?',
    followUps: [
      'Does a share transfer between two Residents, or between two Non-Residents, require Form FC-TRS?',
      'What happens if Form FC-GPR or FC-TRS is delayed beyond 30/60 days?'
    ],
    answer: {
      sectionsInvolved:
        'FEMA (Non-debt Instruments) Rules, 2019; RBI Master Direction on Reporting under Foreign Exchange Management Act; RBI FIRMS Portal (SMF); Forms FC-GPR, FC-TRS, FLA.',
      stepByStep: [
        '1. **Form FC-GPR (Fresh Issue)**: Filed by the **Indian Investee Company** on RBI FIRMS portal within **30 DAYS** of allotment of capital instruments to a Person Resident Outside India (PROI). Attachments: FIRC, AD Bank KYC Report of remitter, Valuation Certificate (CA/MB/CMA >= Fair Value), CS Certificate (confirming Companies Act + FEMA compliance), Board Resolution for allotment, Press Note 3 declaration.',
        '2. **Form FC-TRS (Secondary Transfer — CRITICAL CORRECTION!)**: Filed ONLY for transfer of capital instruments between a **Resident and a Non-Resident (PROI)** (incl. gift from Resident to PROI with prior RBI approval, or exit via buyback/sale)! **NOT required** for Resident-to-Resident OR Non-Resident-to-Non-Resident transfers!',
        '3. FC-TRS Filing Party & Clock: Filed by the **Resident transferor or transferee** (or investee company on behalf of NR) within **60 DAYS** from the date of transfer OR date of receipt/remittance of consideration (whichever is EARLIER)! Attachments: Executed & stamped **SH-4** (or Demat DIS/delivery proof), Consent Letters of buyer & seller, Valuation Report (pricing cap: Resident -> NR >= Fair Value; NR -> Resident <= Fair Value!), FIRC / Outward Remittance advice + KYC, Pre & Post Shareholding Pattern, Board Resolution noting transfer.',
        '4. **Form FLA (Foreign Liabilities and Assets)**: Filed annually by **July 15** by every Indian company/LLP having FDI or ODI (even on provisional/unaudited financials if audit pending—revised by Sept 30!).'
      ],
      amendments: [
        {
          topic: 'SMF FIRMS Portal & Unified Late Submission Fee (LSF) Formula (Sept 30, 2022)',
          earlier: 'FC-GPR/FC-TRS used older eBiz/paper forms, and delays triggered mandatory lengthy RBI Compounding applications.',
          now: 'All reporting sits on RBI **FIRMS Single Master Form (SMF)**; Sept 2022 RBI Circular introduced predictable formula-based **Late Submission Fee (LSF)** (Rs. 7,500 + % of amount based on delay up to 3 years) avoiding compounding for reporting delays!'
        }
      ],
      summary:
        'FC-GPR = Indian Co reports fresh allotment to NR within **30 days**. FC-TRS = Resident party reports transfer between **Resident & Non-Resident** (NOT Resident-to-Resident!) within **60 days** of transfer/remittance (earlier). FLA = Annual by **July 15**.',
      statutoryBasis:
        'FEMA (NDI) Rules 2019 | RBI Reporting Master Direction | Forms FC-GPR, FC-TRS, FLA.',
      juniorAngle:
        'Watch the pricing direction rule in FC-TRS: When Resident SELLS to Foreigner -> price must be **>= Fair Value**; when Foreigner SELLS to Resident -> price must be **<= Fair Value** (never let foreign investor exit above Fair Value)!',
      seniorAngle:
        'Never register a share transfer (SH-4 or Demat) between a Resident and Non-Resident without receiving the AD Bank-approved FC-TRS acknowledgment (or escrow mechanism), because Sec 47/NDI Rules require FEMA compliance for valid transfer!',
      redFlags:
        'Saying FC-TRS is for "Resident-to-Resident" transfers (it is strictly Resident <-> Non-Resident!); mixing up 30 days (FC-GPR) vs 60 days (FC-TRS) vs July 15 (FLA).'
    },
    freeSource: 'RBI Master Direction on Reporting under FEMA (rbi.org.in)'
  },
  {
    id: 'CA-73',
    category: 'Companies Act & Rules',
    subtopic: 'External Commercial Borrowings (ECB) & Foreign Loan Process',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Big 4 FEMA / MNC Treasury / Law Firm',
    interviewerPrompt:
      'An Indian company wants to borrow USD 5 Million from its foreign parent or an overseas bank. Walk me through the Companies Act, FEMA ECB Master Direction conditions, LRN (Form ECB), and monthly Form ECB-2 compliance.',
    followUps: [
      'What is the Minimum Average Maturity Period (MAMP) for normal ECB vs ECB from a foreign equity holder for working capital?',
      'Which RBI form obtains the Loan Registration Number (LRN) before drawdown?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 179(3)(d), 180(1)(c), 77 of Companies Act, 2013; FEMA (Borrowing and Lending) Regulations, 2018; RBI Master Direction on External Commercial Borrowings (ECB); Forms MGT-14, CHG-1, Form ECB, Form ECB-2.',
      stepByStep: [
        '1. Companies Act Approvals: Pass Board Resolution u/s 179(3)(d) (cannot be by circulation!) and check **Sec 180(1)(c)** borrowing limit (if total borrowings > PSC + Free Reserves + Sec Premium, pass Special Resolution + file MGT-14 for Public Cos!).',
        '2. Check FEMA ECB Parameters: (a) **Eligible Borrower**: All entities eligible to receive FDI; (b) **Recognized Lender**: Resident of FATF/IOSCO-compliant country (incl. Foreign Equity Holder holding >=25% direct equity or >=51% indirect equity/group!); (c) **MAMP**: Generally **3 years** (**5 years** if ECB from foreign equity holder for working capital/general corporate purpose/rupee loan repayment; **1 year** for manufacturing cos <= USD 50M/FY!); (d) **All-in-Cost Ceiling**: Benchmark Rate (SOFR/ARR) + 500 bps spread (FCY) / + 450 bps (INR ECB); (e) **Automatic Route Limit**: Up to **USD 750 Million** per FY; (f) Check negative end-use list (barred for real estate, capital markets, equity investment!).',
        '3. Obtain Loan Registration Number (LRN): Submit **Form ECB** (signed by borrower & certified by CS/CA!) through designated AD Category-I Bank to RBI **BEFORE** drawing down any loan!',
        '4. Drawdown, Security & Monthly Reporting: Receive funds -> register charge in **Form CHG-1** (if secured, within 30 days) -> file monthly **Form ECB-2** within **7 working days** from close of each month (reporting drawdowns, interest, principal repayments) -> include in Annual FLA Return by July 15!'
      ],
      amendments: [
        {
          topic: 'LIBOR Transition to SOFR/ARR & USD 750M Automatic Limit (RBI ECB Reforms 2019-2023)',
          earlier: 'ECB framework had complex Tracks I/II/III and benchmarked all-in-cost to 6-month LIBOR.',
          now: 'RBI merged tracks into FCY vs INR ECB with **USD 750M/FY Automatic Route** and transitioned benchmark from LIBOR to **Alternative Reference Rate (SOFR/ARR) + 500 bps**!'
        }
      ],
      summary:
        'Check Sec 179(3)(d) + 180(1)(c) -> verify ECB FATF lender, 3-yr/5-yr MAMP, All-in-Cost cap, negative end-use & USD 750M limit -> submit **Form ECB** via AD Bank to get **LRN BEFORE drawdown** -> file monthly **Form ECB-2** within 7 working days + CHG-1 (if secured) + FLA.',
      statutoryBasis:
        'Sec 179(3)(d), 180(1)(c), 77 | FEMA Borrowing Regs 2018 | RBI ECB Master Direction.',
      juniorAngle:
        'NEVER allow Treasury to receive foreign loan funds BEFORE RBI issues the **LRN (Loan Registration Number)**—drawdown without LRN is an immediate FEMA violation!',
      seniorAngle:
        'Note the conversion option: ECB can be converted into equity shares post-drawdown (with lender consent, subject to FDI sectoral cap, pricing guidelines & FC-GPR filing within 30 days)!',
      redFlags:
        'Drawing down ECB funds before obtaining LRN; forgetting monthly Form ECB-2 within 7 working days; allowing an FOCC/borrower to use ECB for real estate or domestic equity acquisitions.'
    },
    freeSource: 'RBI Master Direction on ECB (rbi.org.in) & MCA Sec 179, 180'
  },
  {
    id: 'CA-74',
    category: 'Companies Act & Rules',
    subtopic: 'ROC Search Report, Legal/Financial Due Diligence & FSSAI Licensing',
    level: 'Junior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / Bank Panel CS / Secretarial Practice',
    interviewerPrompt:
      'Banks and PE investors routinely ask a CS for an ROC Search Report and Corporate Due Diligence checklist—what exact documents do you inspect and report? Also state the 3 turnover tiers of FSSAI Licensing.',
    followUps: [
      'Why do Banks insist on an ROC Search Report before sanctioning a term loan or issuing a No-Dues/Satisfaction?',
      'What are the three FSSAI registration/license tiers based on turnover?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 77, 82, 399 of Companies Act, 2013; Food Safety and Standards (Licensing and Registration of Food Businesses) Regulations, 2011; MCA V3 Inspection / Public Search.',
      stepByStep: [
        '1. Prepare ROC Search Report (for Banks/Lenders): Inspect MCA V3 Master Data & paid public documents -> verify: (a) Incorporation status (Active/Strike-off/CIRP), CIN, RO, Authorized vs Paid-up Capital; (b) Updated MOA/AOA (checking borrowing powers u/s 180 & seal/signing clauses); (c) Present Directors & Signatories (no Sec 164(2) disqualification!); (d) **Complete Index of Charges** (CHG-1, CHG-4, CHG-9 — Charge IDs, amounts, dates, asset descriptions, prior/pari-passu lenders!); (e) Latest AOC-4 & MGT-7 filing status.',
        '2. Corporate Legal/Secretarial DD Scope (for PE/VC/M&A): Corporate records (COI, MOA/AOA, Minutes, Registers, MCA filings), Material Contracts (change-of-control clauses!), Litigation & Regulatory notices, IP (Trademarks/Patents), Tax, Financials, Immovable Property & Assets, Employment/Labour/POSH.',
        '3. FSSAI Food Business Tiers (Sectoral Compliance Check): (a) **Basic Registration**: Annual Turnover up to **Rs. 12 Lakh** (*Note Correction: NOT Rs. 1.5 Cr!* — Aadhaar/PAN/Rent/Constitution docs); (b) **State License**: Annual Turnover > **Rs. 12 Lakh up to Rs. 20 Crore** (*Note Correction: NOT 50 Cr!* — layout plan, equipment list, water test report, FSMS plan); (c) **Central License**: Annual Turnover **exceeding Rs. 20 Crore** OR **Importer/Exporter (IEC)** / E-commerce FBOs / multi-state operations!'
      ],
      amendments: [
        {
          topic: 'Note Correction: Exact FSSAI Turnover Tiers (Rs. 12 Lakh / Rs. 20 Crore)',
          earlier: 'Common confusion mistakes FSSAI thresholds as "1.5 Cr / 50 Cr".',
          now: 'CORRECT FSSAI TIERS: **Basic Registration** <= Rs. 12 Lakh; **State License** > Rs. 12 Lakh to Rs. 20 Crore (up to Rs. 30 Cr for certain transporters/wholesalers/retailers? Core standard is Rs. 20 Cr); **Central License** > Rs. 20 Crore OR Importers/Exporters (IEC) / E-commerce / Multi-State!'
        }
      ],
      summary:
        'ROC Search Report verifies MCA Master Data, MOA/AOA, Directors, AOC-4/MGT-7 & full Index of Charges (CHG-1/4/9) for lenders. FSSAI tiers: Basic <= Rs. 12 Lakh, State > Rs. 12L to Rs. 20 Cr, Central > Rs. 20 Cr (or Importers/Exporters/E-commerce).',
      statutoryBasis:
        'Sec 77, 399 | MCA V3 Public Inspection | FSSAI Licensing Regs 2011.',
      juniorAngle:
        'Always verify actual Charge instruments attached to CHG-1 (not just Index of Charges table!) to spot negative-lien or pari-passu restrictions before signing a Bank Search Report.',
      seniorAngle:
        'In M&A Due Diligence, flag change-of-control clauses in Material Customer/Bank Contracts and verify sector licenses (FSSAI/Factory/Pollution/Shops) are in the company\'s current name & RO!',
      redFlags:
        'Quoting Rs. 1.5 Cr / 50 Cr for FSSAI (correct is **Rs. 12 Lakh / Rs. 20 Crore**!); delivering a Search Report using only free Master Data without paid inspection of actual CHG-1/PAS-3/MGT-14 filings.'
    },
    freeSource: 'MCA Public Search (mca.gov.in) & FSSAI FoSCoS Portal (foscos.fssai.gov.in)'
  },
  {
    id: 'CA-75',
    category: 'Companies Act & Rules',
    subtopic: 'Board Deadlock on Financial Statements (2 vs 2) & Minutes Correction',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Big 4 / MNC / Law Firm',
    interviewerPrompt:
      'Two scenarios: (1) At a 4-director Board Meeting, 2 directors vote to approve Financial Statements and 2 oppose—what should the CS do? (2) After circulating Draft Minutes, you spot an error (typographical vs substantive). How do you correct both?',
    followUps: [
      'Can Financial Statements be filed in Form AOC-4 if the Board is deadlocked 2-vs-2?',
      'Can signed Minutes of a past Board Meeting be silently edited later?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 118, 134(1), 174 of Companies Act, 2013; Secretarial Standard-1 (SS-1 Para 7); Table F Regulation 68(ii).',
      stepByStep: [
        '1. Deadlock on Financial Statements (2 vs 2): Check AOA immediately—does the **Chairperson** hold a **second/casting vote** in case of equality of votes? If NO casting vote exists (or Chairperson abstained/is deadlocked), the resolution is **NOT PASSED** (majority failed!).',
        '2. Record Dissent & Reconvene: Record dissent & reasons transparently in Board Minutes; facilitate dialogue between dissenting directors, CFO/Management & Statutory Auditor to resolve audit/accounting objections -> reconvene Board Meeting to pass Sec 134(1) approval. Financial Statements **CANNOT be signed or filed in AOC-4** without valid Board majority approval!',
        '3. Correcting Typographical Errors in Minutes: If still in **Draft Minutes** stage -> fix typo cleanly before finalizing; if already **Signed** -> **NEVER overwrite/erase/tamper** (Sec 118(12) offence!); place minor clerical correction note / corrigendum before next Board Meeting or follow SS-1 Para 7.',
        '4. Correcting Substantive Errors: If in Draft stage -> align strictly to actual audio/proceedings of meeting and re-circulate to all directors within 15 days; if already Signed -> pass a formal **Board Resolution at the NEXT Board Meeting** amending/clarifying the earlier decision (SS-1 prohibits altering signed minutes retroactively!).'
      ],
      amendments: [
        {
          topic: 'Strict Anti-Tampering & SS-1 Post-Signing Amendment Rule (Sec 118(12) & SS-1 Para 7)',
          earlier: 'In practice, some companies silently replaced loose-leaf minute pages when errors were noticed.',
          now: 'Sec 118(12) imposes up to **2 years jail + Rs. 25,000-1,00,000 fine** for tampering with Minutes; SS-1 Para 7 strictly requires any modification to signed minutes to happen ONLY via a subsequent Board decision recorded in the next meeting\'s minutes!'
        }
      ],
      summary:
        'In a 2-vs-2 deadlock on Accounts: check AOA for Chairperson\'s casting vote; without it, accounts are NOT approved u/s 134(1) and cannot be filed—record dissent and reconvene. Never alter signed minutes retroactively; modify only via resolution at the next Board Meeting (SS-1).',
      statutoryBasis:
        'Sec 118(12), 134(1) | SS-1 Para 7 | Table F Reg 68.',
      juniorAngle:
        'Never issue a Certified True Copy (CTC) of a Board Resolution on Financial Statements when votes are tied 2-vs-2 without casting vote!',
      seniorAngle:
        'If deadlock persists past AGM deadline, advise Board on applying for AGM extension (GNL-1) or recording inability in AOC-4 filing while protecting Audit Committee / Auditor independence.',
      redFlags:
        'Treating a 2-vs-2 tie as passed without an AOA casting vote; silently replacing pages of already-signed Minutes.'
    },
    freeSource: 'MCA Sec 118, 134(1) & ICSI SS-1 Para 7'
  },
  {
    id: 'CA-76',
    category: 'Companies Act & Rules',
    subtopic: 'Secretarial Audit (Sec 204) Limit per PCS & Peer Review Rules',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Big 4 / PCS Firm / Listed Company',
    interviewerPrompt:
      'Clarify the exact applicability of Secretarial Audit (Sec 204), how many Secretarial Audits one Practicing CS (PCS) can accept per year under ICSI Guidelines, and the Peer Review requirement for Listed Entities.',
    followUps: [
      'What happens if a public company has Paid-up Share Capital of Rs. 60 Crore, Turnover of Rs. 100 Crore, and zero loans—is Sec 204 Secretarial Audit mandatory?',
      'Does a Peer-Reviewed PCS firm get any extra Secretarial Audit limit beyond 10?'
    ],
    answer: {
      sectionsInvolved:
        'Section 204(1) of Companies Act, 2013; Rule 9 of Companies (Appointment & Remuneration of Managerial Personnel) Rules, 2014; SEBI LODR Reg 24A; ICSI Guidelines for Limit on Number of Secretarial Audits.',
      stepByStep: [
        '1. Check Sec 204 Applicability ("OR" test, NOT "AND"!): Mandatory if: (a) **Every Listed Company**; OR (b) Every Public Company with **PSC >= Rs. 50 Crore OR Turnover >= Rs. 250 Crore**; OR (c) Every Company (incl. Private!) with **outstanding loans/borrowings from banks/PFIs >= Rs. 100 Crore**! (So PSC 60 Cr alone triggers Sec 204!).',
        '2. Apply ICSI Cap per PCS: Each PCS in practice can accept maximum **10 Secretarial Audits per financial year**, PLUS **5 additional Secretarial Audits** ONLY if the PCS/firm is **Peer Reviewed** (total max **15** per partner/PCS — note ICSI excludes certain internal/non-204 assignments or counts per partner!).',
        '3. Check SEBI LODR Reg 24A (Listed Entities + Material Indian Subsidiaries): Must be conducted by a **Peer-Reviewed** PCS; post-Dec 2024 LODR 3rd Amendment, appointed by Shareholders at AGM for **5-year blocks** (max 1 term of 5 yrs individual / 2 terms of 5 yrs firm) with cooling-off & prohibited non-audit services!'
      ],
      amendments: [
        {
          topic: 'Note Correction: "OR" Thresholds & ICSI 10+5 Peer-Reviewed Audit Cap + Dec 2024 LODR Reg 24A',
          earlier: 'Notes often mistakenly write "PSC >= 50 Cr AND TO >= 250 Cr".',
          now: 'Rule 9 is **OR** (either PSC >= 50 Cr **OR** TO >= 250 Cr **OR** Bank/PFI borrowings >= 100 Cr!). ICSI allows 10 audits + 5 extra for Peer Reviewed units (= 15 max); Dec 2024 LODR Reg 24A mandates AGM 5-yr block appointment & rotation for Listed Entities!'
        }
      ],
      summary:
        'Sec 204 triggers at Listed OR Public Co (PSC >= 50 Cr **OR** TO >= 250 Cr) OR ANY Co (Bank/PFI borrowings >= 100 Cr). PCS limit = 10 audits/FY (+5 if Peer Reviewed = 15 max). Listed entities need Peer-Reviewed PCS appointed at AGM for 5-yr blocks (Dec 2024).',
      statutoryBasis:
        'Sec 204 | Rule 9 | ICSI Limit Guidelines | SEBI LODR Reg 24A.',
      juniorAngle:
        'Always verify Peer Review Certificate validity date AND UDIN generation before attaching MR-3 or ASCR!',
      seniorAngle:
        'Check Dec 2024 Reg 24A cooling-off & prohibited services list before pitching non-secretarial consulting/valuation/tax work to your listed Secretarial Audit clients!',
      redFlags:
        'Using "AND" instead of "OR" between Rs. 50 Cr PSC and Rs. 250 Cr Turnover; forgetting UDIN on MR-3 and ASCR.'
    },
    freeSource: 'MCA Sec 204, ICSI Peer Review & Limit Guidelines (icsi.edu) & LODR Reg 24A'
  },
  {
    id: 'CA-77',
    category: 'Companies Act & Rules',
    subtopic: 'User-Notes Quick Corrections: Private Co Shorter Notice, Bonus MGT-14, Sec 197, INC-27 & SH-4',
    level: 'Both (Multi-Level)',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Big 4 / Corporate CS / Secretarial Audit',
    interviewerPrompt:
      'Rapid-Fire Statutory Trap Check: (1) Does EGM shorter notice require 95% of members in number or majority in number + 95% capital? (2) Does Bonus Issue need MGT-14? (3) Does exceeding 11% u/s 197 need Central Govt approval? (4) What is INC-27\'s filing deadline? (5) Which SH form is Share Transfer vs ESOP Register?',
    followUps: [
      'What is the minimum offer period for a Rights Issue under Rule 12A today—15 days or 7 days?',
      'Which form is filed by a company for voluntary Strike-Off—STK-1 or STK-2?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 62(1)(a), 63, 101(1), 117, 197, 248 of Companies Act, 2013; Incorporation Rules 33, 37; Share Capital Rules 5, 11, 12, 12A; Forms INC-27, STK-2, SH-4, SH-6.',
      stepByStep: [
        '1. Shorter Notice u/s 101(1) Proviso: **AGM** = consent of **>= 95% of members entitled to vote**. **EGM** = consent of **MAJORITY IN NUMBER** of members entitled to vote **AND** representing **>= 95% of paid-up voting share capital** (NOT 95% of headcount!).',
        '2. Bonus Issue MGT-14: Under Sec 63, Bonus Issue passes by **Ordinary Resolution** (unless AOA demands SR)—so **MGT-14 is NOT required** for a normal Bonus Issue OR!',
        '3. Exceeding 11% u/s 197: **Central Government approval is NOT required** since Sept 12, 2018 (Companies Amendment Act, 2017)—**Special Resolution alone** suffices (subject to Schedule V & prior lender consent if defaulted)!',
        '4. Form INC-27 (Pvt <-> Public Conversion): File within **15 DAYS** of passing Special Resolution / authorization under Rule 33(2) (NOT 30 days—MGT-14 is 30 days, INC-27 is 15 days!).',
        '5. SH Forms & Strike-Off & Rights: Share Transfer Deed = **SH-4** (**SH-6** is ESOP Register!); Voluntary Strike-Off = **Form STK-2** to C-PACE (**STK-1** is ROC\'s notice!); Rights Issue min offer period = **7 days** u/r 12A (cut from 15 days!).'
      ],
      amendments: [
        {
          topic: 'Summary of 6 High-Risk Statutory Corrections',
          earlier: 'Outdated/typo notes often cite 95% EGM headcount, MGT-14 for Bonus, CG approval above 11%, 30 days for INC-27, 15 days for Rights, STK-1 for Strike-off, and SH-6 for Transfers.',
          now: 'Verified Law: EGM shorter notice = **majority in number + 95% PSC**; Bonus = **OR (no MGT-14)**; >11% Sec 197 = **SR only (no CG)**; INC-27 = **15 days**; Rights Issue = **7-30 days**; Strike-Off = **STK-2**; Share Transfer = **SH-4**!'
        }
      ],
      summary:
        'Rapid-fire traps fixed: EGM shorter notice = majority in number + 95% PSC; Bonus = OR (no MGT-14); >11% Sec 197 = SR only (no CG approval); INC-27 = 15 days; Rights = 7-30 days; Strike-off = STK-2; Transfer = SH-4 (ESOP = SH-6).',
      statutoryBasis:
        'Sec 62, 63, 101, 117, 197, 248 | Rules 33, 12A | Forms INC-27, STK-2, SH-4, SH-6.',
      juniorAngle:
        'Keep a 1-page "Trap Numbers Sheet" beside you on interview day—interviewers specifically probe 7 vs 15 days, 15 vs 30 days, and AND vs OR!',
      seniorAngle:
        'Pointing out 2018-2024 statutory changes confidently (like abolition of CG approval above 11% u/s 197 and Rule 12A 7-day Rights Issue) signals active, up-to-date practice.',
      redFlags:
        'Falling into any of the 6 outdated numbers above during Round 1 technical rapid-fire!'
    },
    freeSource: 'MCA Companies Act 2013 e-Book & Latest Amendment Notifications (mca.gov.in)'
  }
];
