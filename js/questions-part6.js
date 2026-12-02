// Comprehensive SEBI Regulations — Part 6 (SEBI-25 to SEBI-38)
// Covers LODR Reg 15(2) SME/Small-Cap Exemptions, Reg 31/39/40, Reg 34/36, Reg 44/Webcast, Reg 46 Website,
// ICDR QIP, SME IPO & Migration, SEBI Bonus & OFS, SAST Competing/Voluntary/Withdrawal, Compulsory Delisting,
// PIT Chinese Walls & UPSI Scope, SEBI Buyback Cooling-Off, Social Stock Exchange / IGP, and SCORES 2.0 / SMART ODR.

export const QUESTIONS_PART6 = [
  {
    id: 'SEBI-25',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 15(2) Corporate Governance Exemptions (SME & Small Listed Cos)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Listed Company / Secretarial Practice',
    interviewerPrompt:
      'Which equity-listed companies are EXEMPT from Corporate Governance provisions (Regulations 17 to 27) under SEBI LODR Regulation 15(2)? And what happens the moment an exempted company crosses the threshold—or drops below it?',
    followUps: [
      'If an exempted small listed company crosses Rs. 25 Crore Net Worth on March 31, within how many months must it comply with Reg 17-27?',
      'Are SME-listed companies exempt from Regulation 30 Event Disclosures and PIT Regulations?'
    ],
    answer: {
      sectionsInvolved:
        'Regulation 15(2), 15(3) of SEBI (LODR) Regulations, 2015; Regulation 23(9), 24A, 27(2).',
      stepByStep: [
        '1. Check Reg 15(2)(a) Dual-Cap Exemption: Corporate Governance (Reg 17-27, Reg 46(2)(b)-(i) & Schedule V Paras C, D, E) does NOT apply to a listed entity having **Paid-up Equity Share Capital <= Rs. 10 Crore AND Net Worth <= Rs. 25 Crore** as on last day of previous FY (BOTH conditions must be satisfied simultaneously!).',
        '2. Check Reg 15(2)(b) SME Exemption: Applies to entities whose specified securities are listed on **SME Exchange** (BSE SME / NSE Emerge) — completely exempt from Reg 17-27 regardless of Net Worth/PSC!',
        '3. Check Crossing-Above Clock: Once Paid-up Capital > Rs. 10 Cr **OR** Net Worth > Rs. 25 Cr, Reg 17-27 become mandatory within **6 MONTHS** from the date of crossing (i.e., from March 31)!',
        '4. Check Dropping-Below Sunset Lock (Reg 15(2)(a) Proviso): Once Reg 17-27 become applicable, they CONTINUE to apply until both PSC <= Rs. 10 Cr AND Net Worth <= Rs. 25 Cr remain below threshold for **3 CONSECUTIVE FINANCIAL YEARS**!',
        '5. Verify Non-Exempt Clauses: Even Reg 15(2) exempt entities MUST comply with Reg 6 (Compliance Officer), Reg 13 (Investor Complaints), Reg 30 (Event Disclosures), Reg 31 (Shareholding Pattern), Reg 33 (Financial Results — half-yearly for SME!), Reg 34, Reg 42, Reg 44, and **SEBI (PIT) + SDD**!'
      ],
      amendments: [
        {
          topic: '3-Consecutive-Year Sunset Lock & Reg 23(9)/24A Exclusion (LODR Amendments 2021-2024)',
          earlier: 'Companies dipping below Rs. 25 Cr Net Worth for 1 year argued immediate exit from Reg 17-27.',
          now: 'Reg 15(2)(a) proviso enforces a strict **3-consecutive-year** stay below threshold before exemption resumes; and Dec 2024 aligned SME & Reg 15(2) corporate governance boundaries cleanly.'
        }
      ],
      summary:
        'Reg 17-27 CG norms do NOT apply to (a) Main Board cos with BOTH PSC <= Rs. 10 Cr AND Net Worth <= Rs. 25 Cr, and (b) SME-listed cos. Crossing either cap triggers compliance within 6 months; falling back below takes 3 consecutive FYs to exit. Reg 30, 31, 33, PIT & SDD STILL apply!',
      statutoryBasis:
        'SEBI LODR Reg 15(2), 15(3).',
      juniorAngle:
        'File a Non-Applicability Certificate (stating exact PSC & Net Worth as on March 31) with Stock Exchanges instead of Reg 27(2) Corporate Governance Report every quarter!',
      seniorAngle:
        'Remind SME-listed Promoters that being exempt from Reg 17-27 does NOT exempt them from Companies Act Sec 177/178 (Audit Comm/NRC if public co PSC >= 10 Cr / TO >= 100 Cr / loans > 50 Cr) or SEBI (PIT) SDD!',
      redFlags:
        'Using "OR" instead of "AND" for PSC <= 10 Cr AND Net Worth <= 25 Cr (if PSC is 8 Cr and Net Worth is 30 Cr, exemption is LOST!); saying SME entities don\'t need SDD or Reg 30.'
    },
    freeSource: 'SEBI (LODR) Regulations 2015 Reg 15(2) (sebi.gov.in)'
  },
  {
    id: 'SEBI-26',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 31 (Shareholding Pattern), Reg 39 (Unclaimed Suspense) & Reg 40',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Listed Company / RTA Operations',
    interviewerPrompt:
      'Explain the 3 tables in Regulation 31 Shareholding Pattern (including within 10 days of capital restructuring!), how Unclaimed Shares move to Unclaimed Suspense Account (Reg 39(4) Schedule VI), and Regulation 40 share transfer restrictions.',
    followUps: [
      'When must a listed entity file Regulation 31 Shareholding Pattern OTHER than quarterly?',
      'How many reminders must be sent before transferring unclaimed shares to the Unclaimed Suspense Account?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 31(1)(a)-(c), 39(4), 40 & Schedule VI of SEBI (LODR) Regulations, 2015; SEBI RTA Master Circular (May 2024).',
      stepByStep: [
        '1. File Reg 31 Shareholding Pattern at 3 triggers: (a) 1 day prior to listing (Reg 31(1)(a)); (b) Quarterly within **21 days** of quarter end (Reg 31(1)(b)); (c) Within **10 days** of ANY capital restructuring causing change > **2%** of total paid-up share capital (Reg 31(1)(c) — e.g., bonus, rights, pref allotment, buyback, ESOP!).',
        '2. Format Breakdown: Table I (Summary), Table II (Promoter & Promoter Group — incl. pledged/encumbered & locked-in %), Table III (Public — Institutions + Non-Institutions + >=1% holders), Table IV (Non-Promoter Non-Public — Employee Trusts / GDR Custodians), Table V (SBO details u/s 90!).',
        '3. Unclaimed Suspense Account (Reg 39(4) & Schedule VI): For unclaimed shares (e.g., returned undelivered IPO/bonus/split certificates), send at least **3 reminders** to last known address -> if still unclaimed, dematerialize & credit into a single **"Unclaimed Suspense Account"** demat account (voting rights remain **FROZEN** till rightful owner claims; dividends go to Unpaid Dividend A/c -> IEPF after 7 years!).',
        '4. Reg 40 Transfer Rule: From April 1, 2019, physical transfer of shares is **COMPLETELY BARRED** (except transmission/transposition!); all investor service requests (duplicate, name deletion, transmission) issue **Letter of Confirmation** (valid 120 days) for Demat credit!'
      ],
      amendments: [
        {
          topic: 'Ban on Physical Transfers (Apr 2019), Letter of Confirmation (Jan 2022) & Table V SBO / Pledge Freezing',
          earlier: 'Investors could lodge physical SH-4 share transfers at listed companies indefinitely, and physical certificates were re-issued for transmission/duplicate requests.',
          now: 'Physical share transfers barred since April 1, 2019; Jan 2022 mandated Demat-only "Letter of Confirmation" (120 days validity -> else move to Suspense Escrow Demat Account!); Reg 31 requires SBO Table V & 100% Promoter Demat.'
        }
      ],
      summary:
        'Reg 31 due 1 day pre-listing, 21 days quarterly, AND within 10 days of >2% capital restructuring. Unclaimed shares (Reg 39(4) Sch VI) need 3 reminders -> Unclaimed Suspense Demat A/c (voting frozen). Reg 40 bans physical transfers & uses 120-day Letter of Confirmation.',
      statutoryBasis:
        'SEBI LODR Reg 31, 39(4), 40 & Schedule VI.',
      juniorAngle:
        'Reconcile RTA BENPOS with Reg 31, PAS-3/ESOP allotments, and Unclaimed Suspense balances before uploading XBRL to BSE/NSE.',
      seniorAngle:
        'Remember that if an investor fails to submit Letter of Confirmation to their DP within 120 days, the RTA transfers those shares to the **"Suspense Escrow Demat Account"**!',
      redFlags:
        'Forgetting the 10-day Reg 31(1)(c) filing trigger on >2% capital change; forgetting voting rights in Unclaimed Suspense Account are frozen.'
    },
    freeSource: 'SEBI (LODR) Regulations 2015 Reg 31, 39, 40 & Schedule VI'
  },
  {
    id: 'SEBI-27',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 34 (Annual Report Contents) & Reg 36 (Dispatch)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Listed Company / Secretarial Practice',
    interviewerPrompt:
      'What are the mandatory contents of a Listed Company\'s Annual Report under SEBI LODR Regulation 34 and Schedule V, and what are the exact dispatch rules under Regulation 36?',
    followUps: [
      'When must the Annual Report be submitted to the Stock Exchanges?',
      'Is printing and posting hard-copy Annual Reports mandatory for shareholders who haven\'t registered their email?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 34, 36 & Schedule V of SEBI (LODR) Regulations, 2015 (amended Dec 2024); Section 134 & 136 of Companies Act, 2013.',
      stepByStep: [
        '1. Assemble Mandatory Annual Report Contents (Reg 34 & Schedule V + Sec 134): (a) Audited Standalone & Consolidated Financial Statements + Auditor Report; (b) Board\'s Report + Sec 204 MR-3 + MGT-7 web-link u/s 92(3) + AOC-2; (c) **Management Discussion and Analysis (MD&A)** (industry structure, risks, internal controls, significant >=25% changes in 8 key financial ratios!); (d) **Corporate Governance Report** (Schedule V Para C + CEO/CFO Compliance Certificate + PCS CG Compliance Certificate!); (e) **BRSR** u/r 34(2)(f) (Top 1,000); (f) RPT Schedule V Para A disclosures.',
        '2. Submit to Stock Exchanges (Reg 34(1)(a)): Upload Annual Report + AGM Notice to Stock Exchanges **NOT LATER THAN the day of commencement of dispatch** to shareholders!',
        '3. Dispatch to Shareholders (Reg 36 & Sec 136): At least **21 clear days** before AGM: (a) Soft copy via email to members with registered emails; (b) Under **Dec 2024 LODR Amendment**, instead of full bulky physical books to non-email shareholders, listed entities may send a **letter providing exact web-link** where full Annual Report is hosted (sending full physical copy ONLY on specific request!).',
        '4. Post-AGM Modification (Reg 34(1)(b)): If shareholders modify Annual Report/Financials at AGM, file revised copy within **48 hours** of AGM.'
      ],
      amendments: [
        {
          topic: 'Web-Link Letter Replacing Bulky Hard-Copy Dispatch (LODR Dec 12, 2024 & MCA Circulars)',
          earlier: 'Reg 36(1)(b) required dispatching hard-copy Annual Reports (or abridged statements) to all shareholders without registered email IDs once temporary COVID exemptions ended.',
          now: 'Dec 2024 LODR Amendment permanently replaced mandatory physical Annual Report printing for non-email holders with a simple **web-link letter** (full physical copy sent only upon request)—saving crores in printing & postage!'
        }
      ],
      summary:
        'Reg 34 + Schedule V mandate Financials, Board Report + MR-3, MD&A (with >=25% ratio-change explanation), CG Report + PCS/CEO-CFO certificates, and BRSR (Top 1,000). File with Exchanges on/before dispatch day (21 clear days pre-AGM); Dec 2024 allows web-link letter instead of full hard copy.',
      statutoryBasis:
        'SEBI LODR Reg 34, 36, Schedule V | Sec 134, 136.',
      juniorAngle:
        'Verify that MD&A explains >=25% variance in all 8 Schedule V financial ratios (Debtors Turnover, Inventory Turnover, Interest Coverage, Current Ratio, Debt-Equity, Operating Margin, Net Profit Margin, Return on Net Worth)!',
      seniorAngle:
        'Ensure zero mismatch between Board Report, Corporate Governance Report (Schedule V), and MGT-7 (especially director attendance, KMP remuneration, RPTs, and penalties!).',
      redFlags:
        'Saying Annual Report is submitted to Exchanges 21 days *after* AGM (it is on/before dispatch BEFORE AGM!); missing the Dec 2024 web-link letter amendment.'
    },
    freeSource: 'SEBI (LODR) Regulations 2015 Reg 34, 36 & Schedule V'
  },
  {
    id: 'SEBI-28',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 44 (E-Voting, Top 100 AGM 5-Month Rule & Live Webcast)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Listed Company / Secretarial Practice',
    interviewerPrompt:
      'What are the special AGM & E-Voting rules under SEBI LODR Regulation 44 for listed companies—especially for the Top 100 listed entities?',
    followUps: [
      'By what date must a Top 100 listed company (March 31 FY) hold its AGM?',
      'Within how many days must voting results be filed with Stock Exchanges under Reg 44(3)?'
    ],
    answer: {
      sectionsInvolved:
        'Regulation 44(1)-(6) of SEBI (LODR) Regulations, 2015; Section 96, 108 of Companies Act, 2013.',
      stepByStep: [
        '1. Check AGM Outer Deadline: Companies Act Sec 96 gives 6 months from FY end (Sept 30). HOWEVER, under **LODR Reg 44(5)**, **Top 100 listed entities** MUST hold their AGM within **5 MONTHS** from close of FY (i.e., by **August 31**)!',
        '2. Provide One-Way Live Webcast (Reg 44(6)): **Top 100 listed entities** MUST provide one-way live webcast of the entire proceedings of the AGM!',
        '3. Provide Remote E-Voting (Reg 44(1)): Mandatory for ALL equity-listed entities (incl. Demat-linked e-voting via NSDL/CDSL APIs for individual demat holders!).',
        '4. Submit Voting Results (Reg 44(3)): Within **2 WORKING DAYS** of conclusion of GM, submit XBRL Voting Results (resolution-wise: Promoter/Public Institutions/Public Non-Institutions votes in favor/against) + Scrutinizer\'s Report to Stock Exchanges (and post on website!).'
      ],
      amendments: [
        {
          topic: '5-Month Top 100 AGM Deadline, Live Webcast (2019) & 2-Working-Day Results (2021)',
          earlier: 'All listed companies had until Sept 30 (6 months) to hold AGM, no webcast rule existed, and Reg 44(3) gave 48 hours for voting results.',
          now: 'Top 100 entities must hold AGM by **August 31** (5 months) with **live one-way webcast**; Reg 44(3) changed from 48 hours to **2 WORKING DAYS** (helping when GM falls on Friday/before holidays!).'
        }
      ],
      summary:
        'Top 100 listed entities must hold AGM within 5 months of FY end (Aug 31) and provide one-way live webcast. All listed entities provide remote e-voting and file XBRL voting results + Scrutinizer Report within 2 working days of GM conclusion.',
      statutoryBasis:
        'SEBI LODR Reg 44(1)-(6) | Sec 96, 108.',
      juniorAngle:
        'Always verify Top 100 market-cap list published by NSE/BSE as of Dec 31 (post-Dec 2024 market-cap determination date!) so you don\'t miss the Aug 31 AGM cutoff!',
      seniorAngle:
        'Note Dec 2024 LODR update: Market capitalization ranking date for Top 100/250/1000/2000 shifted from March 31 to **average market cap from July 1 to December 31**, giving companies 3+ months lead time before April 1!',
      redFlags:
        'Saying Top 100 companies have until Sept 30 for AGM (Aug 31!); quoting 48 hours instead of 2 working days for Reg 44(3).'
    },
    freeSource: 'SEBI (LODR) Regulations 2015 Reg 44 (sebi.gov.in)'
  },
  {
    id: 'SEBI-29',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 46 & Reg 62 (Mandatory Website Disclosures)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Listed Company / Secretarial Audit (ASCR)',
    interviewerPrompt:
      'Regulation 46 website non-compliance is one of the top observations in Secretarial Compliance Reports (ASCR u/r 24A). List the mandatory items required on a listed entity\'s website and the exact update timeline.',
    followUps: [
      'Within how many days must any change in website content under Reg 46 be updated?',
      'For how many years must event disclosures made under Regulation 30 stay hosted on the website?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 46(1)-(3), 30(8), 62 (Debt-listed) of SEBI (LODR) Regulations, 2015 (including Dec 2024 updates).',
      stepByStep: [
        '1. Maintain Functional Website Section (Reg 46(1)): Dedicated "Investors" section with direct navigation, updated within **2 WORKING DAYS** from any change in content (Reg 46(3)).',
        '2. Host Mandatory Reg 46(2) Items: (a) Details of business; (b) Terms & conditions of appointment of IDs; (c) Composition of Board Committees; (d) Code of Conduct for Board & Senior Mgmt; (e) Vigil Mechanism / Whistleblower Policy; (f) Criteria of payments to NEDs; (g) RPT Policy; (h) Material Subsidiary Policy; (i) Familiarization programmes imparted to IDs (hours & details); (j) Grievance redressal email & Nodal Officer; (k) Notice of Board Meetings (where financials discussed), Financials, Shareholding Pattern, Analysts/Investor call audio/video recordings (within 24 hrs) & transcripts (within 5 working days); (l) Annual Return u/s 92(3) (MGT-7); (m) Credit ratings; (n) All Reg 30 disclosures (hosted minimum **5 YEARS**, then archived per Archival Policy!); (o) **Dec 2024 additions**: MOA/AOA, Employee Benefit Scheme documents (post-shareholder approval, redacted if confidential)!',
        '3. Debt-Listed Entities: Follow parallel checklist under **Reg 62** (updated within 2 working days).'
      ],
      amendments: [
        {
          topic: 'Audio/Video Analyst Call Recordings (2021) & MOA/AOA/ESOP Hosting (Dec 2024)',
          earlier: 'Website checklist lacked strict timelines for investor/analyst call recordings and did not mandate hosting MOA/AOA or ESOP schemes.',
          now: 'Must upload analyst/investor call audio/video recordings before next trading day (or 24 hrs) & written transcripts within 5 working days; Dec 2024 LODR added mandatory hosting of MOA/AOA, brief profiles of directors/KMPs, and ESOP scheme documents!'
        }
      ],
      summary:
        'Website u/r 46 (equity) / Reg 62 (debt) must be updated within 2 working days of any change. Reg 30 disclosures stay >=5 years; analyst call recordings go up in 24 hrs & transcripts in 5 working days; Dec 2024 added MOA/AOA & ESOP schemes.',
      statutoryBasis:
        'SEBI LODR Reg 30(8), 46, 62 (amended Dec 2024).',
      juniorAngle:
        'Keep a quarterly Website Audit Checklist screenshot log so your PCS Secretarial Auditor can verify Reg 46 compliance effortlessly for ASCR u/r 24A.',
      seniorAngle:
        'Remember Reg 46(2)(o): Never share UPSI during investor/analyst calls unless disclosed simultaneously—upload presentations BEFORE the call u/r 30 Schedule III Para A Clause 15!',
      redFlags:
        'Saying website update timeline is 7 days (it is **2 working days**!); forgetting the 5-year mandatory hosting rule for Reg 30 disclosures.'
    },
    freeSource: 'SEBI (LODR) Regulations 2015 Reg 46 & 62 (sebi.gov.in)'
  },
  {
    id: 'SEBI-30',
    category: 'SEBI Regulations',
    subtopic: 'ICDR 2018 — Qualified Institutions Placement (QIP - Chapter VI)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Tier-1 Law Firm / Big 4 Capital Markets',
    interviewerPrompt:
      'Why do listed companies prefer QIP (Chapter VI of ICDR) over Preferential Allotment or FPO to raise Rs. 1,000 Crore quickly? Explain QIP eligibility, Relevant Date, 5% Floor Price Discount, Allottee limits, and Lock-in.',
    followUps: [
      'Who can subscribe to a QIP, and can a Promoter-affiliated QIB subscribe?',
      'What is the cooling-off period between two consecutive QIPs?'
    ],
    answer: {
      sectionsInvolved:
        'Chapter VI (Regulations 171-180) of SEBI (ICDR) Regulations, 2018; Section 42 & 62(1)(c) of Companies Act, 2013; LODR Reg 28, 29, 30.',
      stepByStep: [
        '1. Check Eligibility (Reg 172): Equity shares of same class listed on nationwide Stock Exchange for >= **1 year** (exempt if transferee post-NCLT merger where transferor was listed >=1 yr!); Special Resolution valid for **365 days** (not 15 days like Pref Issue!).',
        '2. Identify Investors: ONLY **Qualified Institutional Buyers (QIBs)** (MFs, FPIs, Banks, Insurance, AIFs, NBFCs) — Promoters and persons related to Promoters CANNOT participate (except specific SEBI/govt institution carve-outs)!',
        '3. Fix Relevant Date (Reg 171(b)): Date of meeting in which Board (or authorized Committee) decides to **OPEN the QIP issue**!',
        '4. Compute Floor Price (Reg 176): Average of weekly high & low of closing prices during **2 weeks** preceding Relevant Date. Company MAY offer up to **5% discount** to Floor Price if authorized by Special Resolution!',
        '5. Enforce Allocation & Allottee Rules (Reg 179-180): Minimum **2 allottees** (if issue <= Rs. 250 Cr) or minimum **5 allottees** (if issue > Rs. 250 Cr); NO single allottee > **50%** of total issue size; >= **10%** reserved for Mutual Funds (if unsubscribed, flows to other QIBs); QIBs cannot withdraw bids after closure!',
        '6. File Preliminary Placement Document (PPD) with Exchanges (NO SEBI vetting!), close issue, file Placement Document, allot, file PAS-3 (15 days), list immediately! NO 6-month/18-month lock-in (except 1-yr lock-in if sold off-market, i.e., freely tradable on Stock Exchange!).'
      ],
      amendments: [
        {
          topic: 'Reduced Cooling-Off Between QIPs (ICDR Amendment 2020)',
          earlier: 'Companies had to wait **6 months** between two consecutive QIPs.',
          now: 'Cooling-off period between two QIPs was slashed from 6 months to just **2 WEEKS** (from date of allotment of prior QIP)!'
        }
      ],
      summary:
        'QIP (1-yr listed, SR valid 365 days) targets QIBs only (no promoters) with NO SEBI pre-vetting: Floor Price = 2-week avg (max 5% discount with SR), Relevant Date = Board/Committee opening date, min 2/5 allottees (<=50% each), 10% MF reservation, ZERO on-exchange lock-in, and 2-week gap between QIPs.',
      statutoryBasis:
        'SEBI (ICDR) Chapter VI Reg 171-180 | Sec 42, 62(1)(c).',
      juniorAngle:
        'Notice the huge Relevant Date difference: Preferential Allotment = 30 days BEFORE GM; QIP = Date Board/Committee opens the issue!',
      seniorAngle:
        'Because QIP relies on Sec 42 private placement under Companies Act (QIBs are excluded from the 200-person cap!), still ensure separate bank account, MGT-14 before circulating PPD, and PAS-3 within 15 days BEFORE utilizing funds!',
      redFlags:
        'Saying QIP has a 6-month lock-in on Stock Exchange (QIP shares are freely tradable on Exchange—1-yr lock-in applies only to *off-exchange* sales!); quoting 6-month cooling-off between QIPs (now 2 weeks!).'
    },
    freeSource: 'SEBI (ICDR) Regulations 2018 Chapter VI (sebi.gov.in)'
  },
  {
    id: 'SEBI-31',
    category: 'SEBI Regulations',
    subtopic: 'ICDR 2018 — SME IPO (Chapter IX) & Main Board Migration',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / SME Advisory / Law Firm',
    interviewerPrompt:
      'Explain the eligibility criteria for an SME IPO under Chapter IX of SEBI (ICDR) Regulations, 2018, the compulsory Market Making & Underwriting rules, and how an SME-listed company migrates to the Main Board.',
    followUps: [
      'What is the maximum post-issue paid-up capital permitted for an SME IPO?',
      'For how many years is Market Making mandatory after an SME IPO?'
    ],
    answer: {
      sectionsInvolved:
        'Chapter IX (Regulations 227-281) of SEBI (ICDR) Regulations, 2018 (including 2024/2025 SME tightening norms); NSE Emerge / BSE SME Guidelines.',
      stepByStep: [
        '1. Check Capital Size (Reg 229): Post-issue **Face Value paid-up capital <= Rs. 25 Crore** (if <= Rs. 10 Cr -> MUST list on SME Exchange; if > Rs. 10 Cr and <= Rs. 25 Cr -> option to list on SME or Main Board; > Rs. 25 Cr -> MUST go Main Board!).',
        '2. Verify Profitability / Track Record (2024-2025 SEBI SME reforms): Must meet Exchange track-record norms (operating profit >= Rs. 1 Cr in >=2 of 3 preceding FYs under strengthened SEBI SME rules + OFS capped at <=20% of issue size & promoter OFS capped!).',
        '3. Comply with Special SME Issue Rules: (a) **100% Underwritten** (at least 15% by Merchant Banker on its own book u/r 260!); (b) Compulsory **Market Making** for minimum **3 YEARS** from listing (Reg 261); (c) Minimum application & lot size >= **Rs. 1,00,000** (raised/standardized to Rs. 2L+ / 2 lots under 2024-2025 SEBI SME reforms); (d) Minimum **50 allottees**; (e) Draft Offer Document vetted by Stock Exchange (NOT SEBI directly!).',
        '4. Migration to Main Board (Reg 276-277): Mandatory migration if post-issue paid-up capital exceeds Rs. 25 Cr; voluntary migration allowed after minimum **2-3 years** on SME Exchange (with >= Rs. 10 Cr paid-up capital, profitability/net-worth norms, and Special Resolution where **Public Shareholders voting in favor >= 2x Public Shareholders voting against**!).'
      ],
      amendments: [
        {
          topic: 'SEBI SME IPO Tightening: Operating Profit, OFS Cap & Promoter Lock-In (2024-2025 Reforms)',
          earlier: 'SME IPOs had light profitability checks, unlimited OFS exits, and minimal cooling-off on promoter shares above MPC.',
          now: 'SEBI introduced strict **operating profit >= Rs. 1 Cr (2 of 3 yrs)** criteria, **20% cap on OFS**, **related-party/working-capital fund use checks**, **minimum 2-lot retail application (~Rs. 2L+)**, and **phased 1-yr/2-yr release of promoter excess holding** beyond MPC!'
        }
      ],
      summary:
        'SME IPO: Post-issue face-value capital <= Rs. 25 Cr, vetted by BSE SME/NSE Emerge, 100% underwritten (15% by MB), 3-year compulsory Market Making, >=50 allottees. Migration to Main Board needs Special Resolution with 2:1 public shareholder majority!',
      statutoryBasis:
        'SEBI (ICDR) Chapter IX Reg 227-281 | BSE SME / NSE Emerge Rules.',
      juniorAngle:
        'Remember: SME-listed entities file **half-yearly** (not quarterly!) financial results u/r 33(5) and are exempt from Reg 17-27 Corporate Governance u/r 15(2)(b)!',
      seniorAngle:
        'Note the special **2:1 Public Shareholder vote** (Reg 277): To migrate from SME to Main Board, votes cast BY public shareholders in favor must be at least **TWICE** the votes cast by public shareholders against!',
      redFlags:
        'Saying SEBI vets SME DRHP directly (Exchange vets it!); forgetting 100% underwriting & 3-year mandatory Market Making.'
    },
    freeSource: 'SEBI (ICDR) Regulations 2018 Chapter IX (sebi.gov.in)'
  },
  {
    id: 'SEBI-32',
    category: 'SEBI Regulations',
    subtopic: 'ICDR Bonus Issue (Chapter XI) & Offer for Sale (OFS) Mechanism',
    level: 'Junior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Listed Company / Big 4',
    interviewerPrompt:
      'What are the SEBI (ICDR) Chapter XI timelines for a Listed Company Bonus Issue (including the 2024 T+2 trading reform!), and how does Offer for Sale (OFS) through Stock Exchange work?',
    followUps: [
      'Within how many days must a Listed Bonus Issue be completed if NO shareholder approval is needed vs when shareholder approval is needed?',
      'What is the minimum size and cooling-off period for an Offer for Sale (OFS)?'
    ],
    answer: {
      sectionsInvolved:
        'Chapter XI (Regulations 292-295) of SEBI (ICDR) Regulations, 2018; SEBI Circular on T+2 Bonus Trading (Sept 16, 2024); SEBI Master Circular on OFS via Stock Exchange; Section 63 of Companies Act, 2013.',
      stepByStep: [
        '1. Listed Bonus Issue Conditions (Reg 293): AOA authorizes capitalization; NO default in interest/principal on fixed deposits/debt or statutory employee dues; all partly-paid shares made fully paid; promoter holding 100% Demat; reservation for outstanding FCDs/CCDs/ESOPs/Warrants (Reg 293(3))!',
        '2. Bonus Completion Clocks (Reg 295): Implement Bonus Issue within **15 DAYS** of Board approval (if AOA does NOT require shareholder approval) OR within **2 MONTHS** of Board approval (if shareholder approval is required!). Once announced by Board, CANNOT be withdrawn!',
        '3. T+2 Bonus Trading (SEBI Circular Sept 16, 2024): Bonus shares MUST be available for trading on Stock Exchanges on **T+2 day** (where T = Record Date)!',
        '4. Offer for Sale (OFS) via Stock Exchange: Available to Top 200 companies (and expanded to non-promoter >=10% shareholders + all >=Rs. 1,000 Cr mcap cos per 2023 SEBI Circular) to sell existing shares cleanly over a 2-day Exchange window (T day: Non-Retail; T+1 day: Retail >=10% reservation!); announce by 5:00 PM on T-1 day; 2-week (or 12-week depending on route) cooling-off!'
      ],
      amendments: [
        {
          topic: 'T+2 Trading of Bonus Shares (SEBI Circular Sept 16, 2024 - w.e.f. Oct 1, 2024)',
          earlier: 'After Record Date, newly allotted Bonus Shares took 1-2 weeks to receive ISIN credit and trading permission, creating artificial float shortages.',
          now: 'From Oct 1, 2024, SEBI mandated T+2 trading: Bonus shares are allotted via deemed allotment & credited to demat directly for trading within **2 working days from Record Date**!'
        }
      ],
      summary:
        'Listed Bonus Issue u/r 295 completes within 15 days (no GM) or 2 months (with GM) of Board approval, reserves proportionately for convertibles/ESOPs, cannot be withdrawn, and starts trading at **T+2 from Record Date** (Oct 2024). OFS runs on T (Institutional) + T+1 (Retail >=10%).',
      statutoryBasis:
        'SEBI (ICDR) Reg 292-295 | Sept 2024 T+2 Circular | SEBI OFS Master Circular.',
      juniorAngle:
        'Remember Reg 293(3): Never forget to reserve Bonus Shares for pending ESOP options / Warrants / CCDs—failure freezes conversion parity!',
      seniorAngle:
        'Check PIT Trading Window before announcing OFS: promoters selling via OFS CANNOT hold UPSI and must observe SEBI\'s OFS pre-announcement/cooling-off restrictions.',
      redFlags:
        'Forgetting the 15-day vs 2-month completion distinction in Reg 295; missing the Oct 2024 T+2 Bonus Trading circular.'
    },
    freeSource: 'SEBI (ICDR) Reg 292-295 & Sept 2024 T+2 Circular (sebi.gov.in)'
  },
  {
    id: 'SEBI-33',
    category: 'SEBI Regulations',
    subtopic: 'SAST 2011 — Voluntary Offer (Reg 6), Competing Offer (Reg 20) & Withdrawal (Reg 23)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Tier-1 Law Firm / Big 4 M&A',
    interviewerPrompt:
      'Explain Voluntary Open Offers (Reg 6), Competing Offers (Reg 20), and the extremely narrow grounds on which an Acquirer can WITHDRAW an Open Offer under Regulation 23 of SEBI (SAST) Regulations, 2011.',
    followUps: [
      'Within how many working days from Detailed Public Statement (DPS) can a rival bidder launch a Competing Offer?',
      'Can an Acquirer withdraw an Open Offer if a Commercial Condition fails or the target\'s share price crashes?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 6, 7(2), 20, 23 of SEBI (SAST) Regulations, 2011; Supreme Court Precedents (Nirma Industries v. SEBI, Jyoti Ltd.).',
      stepByStep: [
        '1. Voluntary Open Offer (Reg 6): Available ONLY to an existing shareholder holding >= **25%** (with PACs) who has NOT acquired any shares in the preceding 52 weeks without attracting Open Offer -> must offer for at least **10%** of target shares (cannot breach 75% MPS cap!) + barred from further open-market acquisitions for 6 months post-offer.',
        '2. Competing Offer (Reg 20): Any third party may make a Competing Open Offer within **15 WORKING DAYS** from date of Detailed Public Statement (DPS) of the first acquirer -> offer size must equal/exceed first acquirer\'s target holding; original acquirer can revise offer price/size upward up to 1 working day before tendering opens!',
        '3. Withdrawal of Open Offer (Reg 23(1) — Ultra-Strict!): Once Public Announcement is made, an Open Offer CANNOT be withdrawn EXCEPT on 4 narrow grounds: (a) **Statutory approvals** required for Open Offer/underlying acquisition were finally refused; (b) Acquirer (being a natural person) **died**; (c) Specific Condition Precedent in underlying agreement (expressly disclosed in PA & DPS!) failed for reasons **outside control of acquirer**; OR (d) Such exceptional circumstances as SEBI deems fit (rare!).',
        '4. Target Board Conduct (Reg 26): During Offer Period, Target Board CANNOT alienate material assets, issue fresh shares, or enter buyback (unless approved by Special Resolution via Postal Ballot after PA!).'
      ],
      amendments: [
        {
          topic: 'Strict "Impossibility" Interpretation of Reg 23 Withdrawal (SC in Nirma Industries & SEBI Orders)',
          earlier: 'Acquirers sometimes tried withdrawing Open Offers claiming discovery of target fraud/material adverse change (MAC) during post-PA diligence.',
          now: 'Supreme Court (*Nirma Industries v. SEBI*) held Reg 23(1)(c)/(d) requires virtual **legal/statutory impossibility**, NOT mere commercial hardship, target fraud discovered late, or stock price crash!'
        }
      ],
      summary:
        'Voluntary Offer (Reg 6): >=25% holder, min 10% size, clean 52-week prior record. Competing Offer (Reg 20): within 15 working days of DPS. Withdrawal (Reg 23): strictly barred except statutory approval refusal, natural-person acquirer death, or failed disclosed CP outside acquirer control.',
      statutoryBasis:
        'SEBI (SAST) Reg 6, 7(2), 20, 23, 26.',
      juniorAngle:
        'Remember Reg 24: Target\'s Board appoints a **Committee of Independent Directors (IDC)** to publish reasoned recommendations on the Open Offer at least 2 working days before tendering opens!',
      seniorAngle:
        'When drafting an SPA/SHA for a listed acquisition, draft Conditions Precedent explicitly in PA & DPS—any CP not disclosed in PA/DPS CANNOT justify Reg 23 withdrawal later!',
      redFlags:
        'Saying an acquirer can withdraw an Open Offer due to target\'s financial downturn or share price drop; quoting 15 calendar days instead of 15 working days for Competing Offer.'
    },
    freeSource: 'SEBI (SAST) Regulations 2011 Reg 6, 20, 23, 24, 26'
  },
  {
    id: 'SEBI-34',
    category: 'SEBI Regulations',
    subtopic: 'Compulsory Delisting (Chapter V) & Small Co Delisting Exemption (Reg 35)',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Law Firm / Listed Company / Big 4',
    interviewerPrompt:
      'Contrast Voluntary Delisting with Compulsory Delisting by a Stock Exchange under Chapter V of SEBI (Delisting) Regulations, 2021—including the severe consequences on Promoters and the Small Company exemption under Regulation 35.',
    followUps: [
      'Can a compulsorily delisted company or its promoters access the capital market again?',
      'What are the criteria for Small Company Delisting Exemption (no Reverse Book Building)?'
    ],
    answer: {
      sectionsInvolved:
        'Chapter V (Regulations 32-34) & Regulation 35 of SEBI (Delisting of Equity Shares) Regulations, 2021.',
      stepByStep: [
        '1. Compulsory Delisting Triggers (Reg 32 & SCRR Rule 21): Stock Exchange (through Delisting Panel) may compulsorily delist a company for prolonged suspension (>6 months), continuous non-compliance with LODR/MPS, untraceable promoters, or failure to pay listing fees.',
        '2. Procedural Safeguards (Reg 32): Opportunity of being heard + 15-day public notice inviting representations -> independent valuer determines **Fair Value Exit Price**.',
        '3. Severe Consequences on Promoters (Reg 33-34): (a) Promoters MUST buy remaining public shares at Fair Value determined by Exchange valuer; (b) Company, Whole-Time Directors, Promoters & group entities are **DEBARRED from accessing the securities market / listing any company for 10 YEARS**!; (c) Promoter demat accounts remain frozen until public exit is paid!',
        '4. Small Company Voluntary Exemption (Reg 35): Exempt from Reverse Book Building (RBB) if Paid-up Capital <= Rs. 10 Cr AND Net Worth <= Rs. 25 Cr (plus low trading < 10% & not suspended for non-compliance) -> Promoter writes to all public shareholders offering exit price (>= valuer price) and obtains >= **90% positive consent**!'
      ],
      amendments: [
        {
          topic: 'Delisting Overhaul 2021 & Fixed Price / Counter-Offer Thresholds (2021 & Sept 2024)',
          earlier: 'Under 2009 Delisting Regs, promoters faced Rigid RBB with zero Fixed-Price option and unclear counter-offer rules.',
          now: '2021 Regulations streamlined timelines, introduced clear **Counter-Offer** mechanics (if 90% reached at higher RBB price), and Sept 2024 Amendment introduced **Fixed Price Delisting** (>=15% premium over floor price) for frequently traded shares!'
        }
      ],
      summary:
        'Compulsory Delisting (Reg 32-34) bars company, WTDs & promoters from securities markets for **10 YEARS** and forces Fair Value buyout of public shareholders. Small Cos (Reg 35: PSC <= 10 Cr & NW <= 25 Cr, thinly traded) can delist without RBB via >=90% public written consent.',
      statutoryBasis:
        'SEBI (Delisting) Regulations 2021 Reg 32-35.',
      juniorAngle:
        'In Voluntary Delisting (Reg 11), remember Special Resolution needs **Public Shareholder votes in favor >= 2x Public Shareholder votes against**!',
      seniorAngle:
        'Note the 2024 Delisting Amendment special regime for **Investment Holding Companies (IHCs)** (>=75% assets in listed shares) allowing proportionate transfer of underlying listed shares + cash for delisting!',
      redFlags:
        'Confusing Voluntary Delisting consequences with Compulsory Delisting (10-year market debarment + promoter exit mandate!).'
    },
    freeSource: 'SEBI (Delisting of Equity Shares) Regulations 2021 (sebi.gov.in)'
  },
  {
    id: 'SEBI-35',
    category: 'SEBI Regulations',
    subtopic: 'PIT 2015 — Chinese Walls, Institutional Investors & UPSI Scope',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Big 4 / MNC / Financial Services',
    interviewerPrompt:
      'Explain how "Chinese Walls" work under SEBI (PIT) Regulations Schedule B/C, how Private Equity due diligence (Reg 3(3)) shares UPSI legally without breaching PIT, and what events count as Deemed UPSI u/r 2(1)(n).',
    followUps: [
      'When can UPSI be shared during M&A / Due Diligence under Regulation 3(3)?',
      'What are the two sub-clauses of Regulation 3(3) (Open Offer vs Non-Open Offer transactions)?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 2(1)(n), 3(3), 3(4), 9 & Schedules B & C of SEBI (PIT) Regulations, 2015.',
      stepByStep: [
        '1. Deemed UPSI List (Reg 2(1)(n)): Any unpublished information likely to materially affect price upon becoming generally available—specifically including (i) financial results, (ii) dividends, (iii) change in capital structure, (iv) mergers/demergers/acquisitions/delistings/disposals/expansion, and (v) changes in KMP (plus SEBI\'s expansion aligning material Reg 30 Para A events!).',
        '2. M&A / PE Due Diligence Carve-Out (Reg 3(3)): UPSI CAN be communicated for an M&A/investment ONLY if Board forms an informed opinion that sharing is in the **best interests of the company**, AND: (a) If transaction triggers SAST Open Offer -> permitted freely with NDA + standstill; (b) If transaction does NOT trigger Open Offer -> UPSI MUST be **made generally available at least 2 TRADING DAYS** before transaction is effected!',
        '3. Mandatory NDA & Standstill (Reg 3(4)): Execute confidentiality & standstill agreements (barring buyer from trading until UPSI becomes public) AND log every VDR viewer in **SDD**!',
        '4. Chinese Walls (Schedule B & C): Segregate "Insider Areas" (Deal Team, Finance, Secretarial, M&A) from "Public Areas" (Sales, Broking, Research); crossing the wall requires formal Compliance Officer pre-approval & immediate Restricted List / SDD entry!'
      ],
      amendments: [
        {
          topic: 'Alignment of UPSI Definition with LODR Reg 30 Material Events (SEBI Consultation / 2024-2025 Amendments)',
          earlier: 'Reg 2(1)(n) listed 5 core UPSI categories (omitting items like major regulatory orders, fraud/forensic audits, credit rating downgrades, or material contracts unless assessed case-by-case).',
          now: 'SEBI moved to explicitly align Reg 2(1)(n) UPSI with key material events under LODR Reg 30 Schedule III Para A (rating changes, fundraising, KMP/auditor resignations, fraud, forensic audits, regulatory orders) so SDD captures them systematically!'
        }
      ],
      summary:
        'Reg 3(3) permits VDR UPSI sharing ONLY if Board deems it in company\'s best interest + NDA/Standstill u/r 3(4) + SDD logging (and if no Open Offer triggers, UPSI must be published >=2 trading days before transaction execution!). Chinese Walls segregate Deal/Finance teams from trading/research teams.',
      statutoryBasis:
        'SEBI (PIT) Reg 2(1)(n), 3(3), 3(4), 9 & Schedules B/C.',
      juniorAngle:
        'Never grant VDR access to a prospective investor/M&A buyer before Board "best interest" resolution, signed NDA/Standstill, and SDD entry!',
      seniorAngle:
        'Beware of "aborted deals": if a non-Open Offer PE deal fails after UPSI sharing, no 2-trading-day public disclosure occurs—so keep standstill active until UPSI turns stale/public (e.g., after next quarterly results)!',
      redFlags:
        'Sharing VDR financials in a non-Open Offer PIPE/preferential deal without making UPSI public 2 trading days before signing/allotment u/r 3(3)(ii)!'
    },
    freeSource: 'SEBI (PIT) Regulations 2015 Reg 2(1)(n), 3(3)-(4) & Schedules B/C'
  },
  {
    id: 'SEBI-36',
    category: 'SEBI Regulations',
    subtopic: 'SEBI Buyback 2018 — Post-Buyback Restrictions & 1-Year Fresh Issue Bar',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Listed MNC / Big 4',
    interviewerPrompt:
      'After completing a Listed Company Tender Offer Buyback under SEBI (Buy-Back of Securities) Regulations, 2018, what post-buyback restrictions bind the company, its Promoters, and its future fundraising?',
    followUps: [
      'Can a company do a QIP or Preferential Allotment 4 months after completing a Buyback?',
      'Within how many days must bought-back shares be extinguished?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 4(iv)-(vii), 11, 24(i)(f), 24(ii) of SEBI (Buy-Back of Securities) Regulations, 2018 (amended Feb 2023); Section 68(8) of Companies Act, 2013.',
      stepByStep: [
        '1. Extinguishment (Reg 11): Extinguish and physically destroy bought-back certificates / demat debit within **15 DAYS** of completion (Companies Act Sec 68(7) says 7 days from last date of completion — follow stricter **7-day** extinguishment to satisfy BOTH laws!) and submit PCS/Statutory Auditor confirmation to Exchanges & Depositories within 7 days of extinguishment.',
        '2. 1-Year Fresh Capital Bar (SEBI Buyback Reg 24(i)(f)): A listed company SHALL NOT raise further capital for **1 YEAR** from expiry of buyback period (except in discharge of **subsisting obligations** like ESOPs, sweat equity, bonus, or pre-existing convertible warrants/debentures!). Note: Stricter than Companies Act Sec 68(8)\'s 6-month bar!',
        '3. 1-Year Next Buyback Bar (Sec 68(2)(g) & Reg 4(vii)): No new buyback offer within 1 year from closure of preceding buyback.',
        '4. Promoter Sale Lock (Reg 24(i)(e)): Promoters/PACs CANNOT deal in company shares from date of Board/SR resolution until closure of buyback (except tendering in Tender Offer!).',
        '5. Post-Buyback Public Advertisement: Publish within **2 working days** of completion; file Merchant Banker final compliance report with SEBI within **15 days**.'
      ],
      amendments: [
        {
          topic: 'Tightened Extinguishment & Tender Offer Speed (SEBI Buyback Amendment, Feb 2023)',
          earlier: 'Tender Offer tendering period was 10 working days and payment took longer, with Open Market route allowed alongside.',
          now: 'Tendering period halved to **5 working days**, payment within 5 working days, Open Market Exchange buyback phased out completely by April 1, 2025, and maximum price upward revision allowed up to 1 working day before tendering opens!'
        }
      ],
      summary:
        'Listed Buyback triggers a **1-YEAR** SEBI prohibition on fresh capital raises u/r 24(i)(f) (stricter than Companies Act\'s 6 months, except ESOP/bonus/subsisting convertibles), 1-year bar on next buyback, 7-day extinguishment (strictest of Sec 68 & Reg 11), and promoter trading freeze during buyback.',
      statutoryBasis:
        'SEBI (Buy-Back) Reg 4, 11, 24 | Sec 68(7)-(8).',
      juniorAngle:
        'Always follow the stricter **7-day extinguishment** clock of Sec 68(7) rather than waiting 15 days under SEBI Reg 11!',
      seniorAngle:
        'If a listed company plans a QIP or Preferential Issue within 12 months, advise against doing a Buyback now—Reg 24(i)(f) blocks all fresh equity fundraising for a full 1 year!',
      redFlags:
        'Quoting 6 months (Companies Act Sec 68(8)) for a Listed Company\'s fresh issue bar instead of SEBI Buyback Reg 24(i)(f)\'s **1-YEAR** prohibition!'
    },
    freeSource: 'SEBI (Buy-Back of Securities) Regulations 2018 (sebi.gov.in)'
  },
  {
    id: 'SEBI-37',
    category: 'SEBI Regulations',
    subtopic: 'Social Stock Exchange (SSE) & Innovators Growth Platform (IGP)',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 ESG / Law Firm / Startup Advisory',
    interviewerPrompt:
      'What is the Social Stock Exchange (SSE) framework under SEBI (ICDR) & (LODR) Regulations, and how does the Innovators Growth Platform (IGP) help tech startups list?',
    followUps: [
      'What instruments can a Not-for-Profit Organization (NPO) issue on the Social Stock Exchange?',
      'What are the key eligibility criteria for a startup to list on the Innovators Growth Platform (IGP)?'
    ],
    answer: {
      sectionsInvolved:
        'Chapter X (Reg 282-291 - IGP) & Chapter X-A (Reg 292A-292P - SSE) of SEBI (ICDR) Regulations, 2018; Chapter IX-A (Reg 91A-91F) of SEBI (LODR) Regulations, 2015.',
      stepByStep: [
        '1. Social Stock Exchange (SSE — ICDR Chapter X-A & LODR Chapter IX-A): Enables Social Enterprises (NPOs — Section 8 Cos/Trusts/Societies — and For-Profit Social Enterprises) demonstrating **Social Intent** (>=67% revenue/expenditure/beneficiary focus on 16 eligible social activities!) to raise funds on BSE/NSE SSE segment.',
        '2. SSE Instruments: NPOs register on SSE and raise funds via **Zero Coupon Zero Principal (ZCZP) Instruments** (minimum issue size cut to **Rs. 50 Lakh** & min application cut to **Rs. 10,000** in 2023/2024!), Social Impact Funds, or Donations; For-Profit Social Enterprises list Equity/Debt under normal ICDR/NCS.',
        '3. Annual Impact Report (AIR - LODR Reg 91E): Every listed/registered Social Enterprise must file an **Annual Impact Report** audited by a **Social Audit Firm** employing certified Social Auditors within 90 days of FY end!',
        '4. Innovators Growth Platform (IGP - ICDR Chapter X): Dedicated platform for intensive tech/IP/data startups where at least **25%** of pre-issue capital is held for >= **1 year** by QIBs / Family Trusts (NW > Rs. 500 Cr) / Accredited Investors / Foreign Portfolio Investors; min application Rs. 2 Lakh; 6-month lock-in; fast migration to Main Board after 1 year!'
      ],
      amendments: [
        {
          topic: 'SSE Accessibility Boost (SEBI Dec 2023 / 2024 Amendments)',
          earlier: 'Minimum ZCZP issue size was Rs. 1 Crore and minimum application size was Rs. 2 Lakh, deterring retail philanthropy.',
          now: 'SEBI halved ZCZP minimum issue size to **Rs. 50 Lakh** and slashed minimum application size from Rs. 2 Lakh to **Rs. 10,000** (further eased in 2024 to Rs. 1,000!), and simplified NPO registration!'
        }
      ],
      summary:
        'SSE (ICDR Ch X-A, LODR Ch IX-A) lets eligible NPOs (incl. Sec 8 Cos) raise funds via ZCZP instruments (min Rs. 50L issue) with mandatory Annual Impact Report audited by a Social Auditor. IGP (ICDR Ch X) lets tech startups with >=25% 1-yr institutional/accredited backing list & migrate to Main Board in 1 year.',
      statutoryBasis:
        'SEBI (ICDR) Ch X & X-A | SEBI (LODR) Ch IX-A.',
      juniorAngle:
        'Remember: For NPOs on SSE, **80G tax exemption** and **CSR-1 eligibility** make ZCZP instruments highly attractive to corporate CSR budgets!',
      seniorAngle:
        'Advise corporate CSR foundations (Sec 8 Cos) that funding ZCZP instruments on SSE unlocks structured social-audit-verified impact reporting under Sec 135.',
      redFlags:
        'Thinking NPOs issue equity shares on SSE (NPOs issue non-return ZCZP instruments, Mutual Fund Social Units, or Donations; only For-Profit Social Enterprises issue equity!).'
    },
    freeSource: 'SEBI (ICDR) Chapters X & X-A and (LODR) Chapter IX-A (sebi.gov.in)'
  },
  {
    id: 'SEBI-38',
    category: 'SEBI Regulations',
    subtopic: 'SCORES 2.0, SMART ODR & Investor Grievance Redressal (LODR Reg 13)',
    level: 'Junior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Listed Company / RTA / Compliance Officer',
    interviewerPrompt:
      'Explain how investor complaints are handled under SEBI LODR Regulation 13, SEBI\'s new SCORES 2.0 portal timelines, and the mandatory SMART ODR (Online Dispute Resolution) mechanism.',
    followUps: [
      'Within how many calendar days must a listed entity resolve a complaint on SCORES 2.0?',
      'What happens automatically on SCORES 2.0 if the listed entity fails to submit an Action Taken Report (ATR) in time?'
    ],
    answer: {
      sectionsInvolved:
        'Regulation 13(1)-(4) of SEBI (LODR) Regulations, 2015; SEBI Circular on SCORES 2.0 (Sept 2023, live April 2024); SEBI Master Circular on SMART ODR (July/Aug 2023).',
      stepByStep: [
        '1. Register & Monitor SCORES 2.0 (Reg 13(2)): Every listed entity MUST register on SEBI **SCORES 2.0** (launched April 1, 2024) and track complaints daily with RTA.',
        '2. Resolve Within **21 Calendar Days** (SCORES 2.0): Entity/RTA must review, resolve, and upload **Action Taken Report (ATR)** within **21 calendar days** of receipt of complaint.',
        '3. Automatic Two-Tier Review (SCORES 2.0): If investor is unsatisfied (15 days to seek review) OR entity misses 21-day ATR -> complaint **AUTO-ESCALATES** to Designated Body (BSE/NSE/Depository) for First Review (21 days), and if still unresolved -> Second Review by **SEBI**!',
        '4. Escalate Unresolved Disputes to **SMART ODR Portal**: Under SEBI Master Circular (2023), disputes between investors and listed entities/RTAs go through online **Conciliation** (21 days) -> failing which, online **Arbitration** on SMART ODR (note: listed entity MUST mention SMART ODR link on website and in investor communications!).',
        '5. Quarterly Filing (Reg 13(3)-(4)): File Statement of Investor Complaints within **21 days** of quarter end (or 30 days under Integrated Governance Filing) and place quarterly before **Board of Directors**!'
      ],
      amendments: [
        {
          topic: 'Launch of SCORES 2.0 (21-Day Auto-Escalation) & SMART ODR Portal (2023-2024)',
          earlier: 'Original SCORES allowed 30 days for ATR with manual SEBI follow-up and physical Stock Exchange IGRC arbitration.',
          now: 'SCORES 2.0 (effective April 1, 2024) slashed ATR deadline from **30 days to 21 calendar days** with automatic routing, auto-escalation to Exchange/Depository Designated Bodies, and seamless integration into **SMART ODR** online conciliation/arbitration!'
        }
      ],
      summary:
        'SCORES 2.0 requires Action Taken Report (ATR) within **21 calendar days** (cut from 30 days in April 2024), auto-escalates to Exchange/SEBI if delayed/unsatisfied, and unresolved disputes route through **SMART ODR** (21-day conciliation + arbitration). Place Reg 13(3) statement before Board quarterly.',
      statutoryBasis:
        'SEBI LODR Reg 13 | SEBI SCORES 2.0 Circular (2023/2024) | SMART ODR Master Circular.',
      juniorAngle:
        'Check SCORES 2.0 & SMART ODR dashboards weekly with RTA so zero complaints miss the 21-day clock or trigger Exchange SOP penalties!',
      seniorAngle:
        'Remember Reg 13(4): Place the quarterly Investor Complaints Statement before the **Board of Directors** (not just SRC!), and display SMART ODR awareness on website & AGM notices.',
      redFlags:
        'Quoting the old 30-day SCORES timeline instead of **21 calendar days** under SCORES 2.0; forgetting SMART ODR online conciliation/arbitration.'
    },
    freeSource: 'SEBI LODR Reg 13, SCORES 2.0 & SMART ODR Circulars (sebi.gov.in)'
  }
];
