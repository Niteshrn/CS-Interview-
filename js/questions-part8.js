// SEBI Advanced & Cross-Law / MNC / Big Firm Practical Scenarios — Part 8 (SEBI-39 to SEBI-46, MNC-11 to MNC-16)
// Covers LODR Reg 17(6), 31B, 32, 39/40/IEPF-5, 28, ICDR Anchor/Fast-Track FPO, PIT Reg 4 Exemptions,
// Proxy Advisory, FEMA Downstream Investment (Form DI), FEMA ODI 2022 (Form FC/APR), Secretarial Audit Sampling,
// POSH Act + Board Report, CCI Deal Value Threshold Rs. 2,000 Cr (Sept 2024), and Live Resolution Drafting.

export const QUESTIONS_PART8 = [
  {
    id: 'SEBI-39',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 17(6) — Promoter Executive & Non-Executive Remuneration Caps',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Listed MNC / Big 4 / Proxy Advisory Defense',
    interviewerPrompt:
      'Even if a Listed Company is well within Section 197\'s 5%/11% profit ceilings, when does SEBI LODR Regulation 17(6) STILL force a Special Resolution for Promoter Executive Directors or a Non-Executive Director?',
    followUps: [
      'What are the exact Rs. 5 Crore / 2.5% and 5% triggers under Reg 17(6)(e)?',
      'When does a Non-Executive Director\'s remuneration trigger a Special Resolution under Reg 17(6)(ca)?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 17(6)(a), 17(6)(ca), 17(6)(e) of SEBI (LODR) Regulations, 2015; Sections 197, 198 of Companies Act, 2013; Form MGT-14.',
      stepByStep: [
        '1. Check Board/Shareholder Approval for NEDs (Reg 17(6)(a)): All fees/compensation (other than statutory sitting fees within Rs. 1L/meeting!) paid to Non-Executive Directors (incl. IDs) MUST be recommended by Board and approved by Shareholders in GM.',
        '2. Check Single-NED 50% Trigger (Reg 17(6)(ca)): Obtain **Special Resolution EVERY YEAR** if annual remuneration payable to a **SINGLE Non-Executive Director** exceeds **50%** of the total annual remuneration payable to ALL Non-Executive Directors!',
        '3. Check Promoter Executive Director Trigger (Reg 17(6)(e)): Obtain **Special Resolution** (valid till expiry of term!) if fees/compensation payable to Executive Directors who are **Promoters or Promoter Group members** exceeds: (a) **Rs. 5 Crore** OR **2.5% of net profits** (whichever is higher) for **ONE** such promoter ED; OR (b) **5% of net profits** in **aggregate** where there is **>1** such promoter ED!',
        '4. Note Exclusion: Sitting fees within Companies Act limits are generally excluded when testing Sec 197, though check exact Reg 17(6)(e) compensation scope & disclose in Corporate Governance Report (Schedule V)!',
        '5. File MGT-14 within 30 days of passing Special Resolution.'
      ],
      amendments: [
        {
          topic: 'Reg 17(6)(ca) & Reg 17(6)(e) Caps Inserted (Kotak Committee / LODR Amendment, April 1, 2019)',
          earlier: 'Listed companies could pay Promoter EDs up to 5%/10% u/s 197 with Ordinary Resolution and pay 80-90% of NED commission to a single Promoter Non-Executive Chairman via Ordinary Resolution.',
          now: 'SEBI inserted Reg 17(6)(e) (Rs. 5 Cr / 2.5% / 5% SR trigger for Promoter EDs) and Reg 17(6)(ca) (annual SR if 1 NED takes >50% of total NED pay)!'
        }
      ],
      summary:
        'Even within Sec 197 limits, LODR Reg 17(6) forces a Special Resolution if: (1) 1 Promoter ED > Rs. 5 Cr or 2.5% of net profits (higher); (2) >1 Promoter EDs together > 5% of net profits; or (3) 1 Non-Executive Director > 50% of all NED remuneration (annual SR!).',
      statutoryBasis:
        'SEBI LODR Reg 17(6)(a), (ca), (e) | Sec 197, 198 | Form MGT-14.',
      juniorAngle:
        'Remember: Reg 17(6)(ca) (>50% single NED) requires **ANNUAL Special Resolution**, whereas Reg 17(6)(e) (Promoter ED) stays valid until expiry of their appointment term!',
      seniorAngle:
        'Independent Directors CANNOT receive Stock Options under Reg 17(6)(d) & Sec 149(9)—if you give ESOPs to an ID, you instantly destroy their independence!',
      redFlags:
        'Using Ordinary Resolution for a Promoter MD earning Rs. 6 Cr (even if within 5% of net profit!) when 2.5% of profit is lower than Rs. 6 Cr; forgetting annual renewal of Reg 17(6)(ca).'
    },
    freeSource: 'SEBI (LODR) Regulations 2015 Reg 17(6) (sebi.gov.in)'
  },
  {
    id: 'SEBI-40',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 31B — Special Rights to Shareholders (5-Year Sunset)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Tier-1 Law Firm / Listed PE Deals',
    interviewerPrompt:
      'A Pre-IPO Private Equity investor or Founder has Board Nomination and Affirmative Veto Rights written into the AOA of a newly listed company. Does SEBI LODR allow permanent special rights after listing? Explain Regulation 31B.',
    followUps: [
      'How often must Special Rights under Regulation 31B be approved by Shareholders?',
      'Which entities are EXEMPT from Regulation 31B?'
    ],
    answer: {
      sectionsInvolved:
        'Regulation 31B & Regulation 30A of SEBI (LODR) Regulations, 2015 (inserted July 14, 2023); Section 14 of Companies Act, 2013.',
      stepByStep: [
        '1. Identify Covered Special Rights (Reg 31B): Any special right granted to ANY shareholder of a listed entity (e.g., Board Seat / Nominee Director nomination right, Veto / Affirmative Vote on reserved matters, quorum presence requirement, ROFR) in AOA or agreements.',
        '2. Enforce Mandatory **5-Year Special Resolution**: Every such special right MUST be approved by shareholders in a General Meeting by way of a **SPECIAL RESOLUTION** at least **ONCE EVERY 5 YEARS** starting from the date of grant (and existing pre-July 2023 rights within 5 years from July 14, 2023)!',
        '3. Check Exemption (Reg 31B Proviso): Does **NOT** apply to special rights made available by a listed entity to an **RBI-regulated Financial Institution** (under lending agreement) OR a **SEBI-registered Debenture Trustee** (under subscription agreement) if they become shareholders pursuant to loan/debt conversion!',
        '4. Disclose Simultaneously u/r 30A: Any SHA/agreement binding management/control must be disclosed to Exchanges within 24 hours u/r 30A + hosted on website!'
      ],
      amendments: [
        {
          topic: 'Insertion of Reg 31B Abolishing Perpetual Special Rights (LODR 2nd Amendment, July 14, 2023)',
          earlier: 'Founders & Pre-IPO PE investors kept permanent Board-seat & veto rights inside post-IPO AOAs indefinitely.',
          now: 'Reg 31B enforces democratic accountability: ALL special shareholder rights require **Special Resolution every 5 years** (unless held by RBI-regulated lender or SEBI Debenture Trustee post-debt conversion!).'
        }
      ],
      summary:
        'Under LODR Reg 31B (July 2023), any special right (nominee director/veto/etc.) granted to a shareholder in a listed entity requires **Special Resolution once every 5 years**—exempt ONLY for RBI-regulated lending institutions or SEBI Debenture Trustees.',
      statutoryBasis:
        'SEBI LODR Reg 31B, 30A (inserted July 2023) | Sec 14.',
      juniorAngle:
        'Track the 5-year renewal calendar for every AOA Part-B special right alongside Reg 17(1D)\'s 5-year director continuation rule!',
      seniorAngle:
        'In Pre-IPO SHA negotiations, advise PE investors & Promoters upfront that post-IPO AOA rights survive ONLY 5 years without fresh 75% Special Resolution—and proxy advisors routinely oppose renewing founder vetoes unless commercial governance checks pass!',
      redFlags:
        'Thinking pre-IPO AOA special rights survive perpetually after IPO without 5-year Special Resolution; missing the lender/debenture trustee carve-out.'
    },
    freeSource: 'SEBI (LODR) Regulations 2015 Reg 31B (sebi.gov.in)'
  },
  {
    id: 'SEBI-41',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 32 (Statement of Deviation/Variation) & Monitoring Agency',
    level: 'Junior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Listed Company / IPO & QIP Compliance',
    interviewerPrompt:
      'After completing an IPO, Rights Issue, Preferential Allotment, or QIP, what are the listed company\'s ongoing quarterly obligations under SEBI LODR Regulation 32 until funds are fully utilized?',
    followUps: [
      'When is appointing a Credit Rating Agency as a Monitoring Agency mandatory under ICDR?',
      'What approval is required if the company wants to divert IPO/Preferential proceeds to a different object?'
    ],
    answer: {
      sectionsInvolved:
        'Regulation 32(1)-(7) of SEBI (LODR) Regulations, 2015; Regulations 41, 82, 162A, 173A of SEBI (ICDR) Regulations, 2018; Section 13(8) & 27 of Companies Act, 2013.',
      stepByStep: [
        '1. Appoint Monitoring Agency (ICDR Reg 41/82/162A/173A): Mandatory for **IPO / Rights / Preferential Issue / QIP > Rs. 100 Crore** (only a **SEBI-registered Credit Rating Agency** can act as Monitoring Agency post-2022!).',
        '2. Quarterly Audit Committee Review (Reg 32(2)): Place Statement of Deviation/Variation (even if NIL deviation!) + Monitoring Agency Report before the **Audit Committee** every quarter UNTIL 100% of issue proceeds are utilized!',
        '3. File with Stock Exchanges (Reg 32(1) & (6)): Submit Statement of Deviation/Variation (Format per SEBI Circular) within **45 days** of Q1-Q3 / **60 days** of Q4 (alongside Reg 33 Financials / Integrated Filing!) AND file Monitoring Agency Report within **45 days** from end of each quarter!',
        '4. Annual Auditor Confirmation (Reg 32(5)): Prepare annual statement of funds utilized for purposes other than stated in offer document, certified by Statutory Auditors and placed before Audit Committee.',
        '5. Changing Objects of Issue (Sec 13(8) & 27 / ICDR Reg 59): Requires **Special Resolution** via Postal Ballot/e-voting + 2 newspaper ads + **Dissenting Shareholders Exit Offer** by Promoters (if deviation >= 10% or unutilized IPO funds)!'
      ],
      amendments: [
        {
          topic: 'Credit Rating Agency as Monitoring Agency & Expansion to Preferential/QIP > Rs. 100 Cr (ICDR 2022)',
          earlier: 'Monitoring Agency applied only to IPO/FPO/Rights > Rs. 100 Cr (using Scheduled Commercial Banks/PFIs) — Preferential Issues & QIPs > Rs. 100 Cr had NO Monitoring Agency!',
          now: '2022 ICDR Amendments replaced banks with **SEBI-registered Credit Rating Agencies (CRAs)** as Monitoring Agencies AND extended mandatory Monitoring Agency to **Preferential Issues & QIPs > Rs. 100 Crore**!'
        }
      ],
      summary:
        'Reg 32 requires quarterly Audit Committee review & Stock Exchange filing (with Reg 33 results) until 100% proceeds are spent—even when deviation is NIL! Issues > Rs. 100 Cr (IPO, Rights, Pref, QIP) need a CRA Monitoring Agency (report due in 45 days). Changing objects triggers Sec 27 Special Resolution + Dissenting Exit Offer.',
      statutoryBasis:
        'SEBI LODR Reg 32 | SEBI ICDR Reg 41, 82, 162A, 173A | Sec 13(8), 27.',
      juniorAngle:
        'Do NOT stop filing Reg 32 until the **100% utilization** milestone is formally reported—even a Rs. 1 Crore unspent FD balance keeps Reg 32 alive every quarter!',
      seniorAngle:
        'Ensure temporary parking of unutilized proceeds strictly matches the exact instruments disclosed in the Offer Document (usually Scheduled Bank FDs/Liquid Debt MFs)—parking in risky equities/ICDs triggers immediate Monitoring Agency adverse qualification!',
      redFlags:
        'Saying only IPOs > Rs. 100 Cr need a Monitoring Agency (Pref Issues & QIPs > Rs. 100 Cr also need CRA Monitoring Agency since 2022!); stopping Reg 32 when deviation is Nil.'
    },
    freeSource: 'SEBI LODR Reg 32 & SEBI ICDR Monitoring Agency Rules (sebi.gov.in)'
  },
  {
    id: 'SEBI-42',
    category: 'SEBI Regulations',
    subtopic: 'Physical Shareholder KYC (ISR Forms), Demat & IEPF-5 Nodal Officer',
    level: 'Junior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Listed Company / RTA / Investor Services',
    interviewerPrompt:
      'What are SEBI\'s KYC & ISR Form norms for physical shareholders of listed companies, and what is the Nodal Officer\'s statutory duty & timeline for IEPF-5 share/dividend claims?',
    followUps: [
      'Can a physical shareholder receive dividend or lodge a service request if their PAN, KYC, or Bank details are missing?',
      'Within how many days must the Company\'s Nodal Officer submit the online Verification Report for Form IEPF-5?'
    ],
    answer: {
      sectionsInvolved:
        'SEBI Master Circular for RTAs (May 2024 / Nov 2021 KYC Circular); Regulations 39, 40 of SEBI (LODR); IEPF Rules, 2016 (Rule 7); Forms ISR-1, ISR-2, ISR-3, ISR-4, SH-13, IEPF-5.',
      stepByStep: [
        '1. Physical Shareholder KYC Mandate: Physical holders must furnish PAN, KYC, Bank Details, Specimen Signature & Choice of Nomination using **Form ISR-1** (KYC/PAN/Bank), **Form ISR-2** (Banker signature attestation), **Form SH-13** (Nomination) or **ISR-3** (Opt-out), and **Form ISR-4** (Service requests for duplicate/transmission/consolidation).',
        '2. Electronic Dividend-Only Rule (April 1, 2024 onward!): For folios without PAN/KYC/Bank/Specimen Signature, dividend is **withheld and paid ONLY electronically** once KYC is updated (no physical dividend warrants/DDs! Note: SEBI removed the Dec 2023 hard "Suspense Escrow" freezing penalty for non-KYC folios, keeping electronic dividend hold instead!).',
        '3. Issue Letter of Confirmation (ISR-4): Process valid duplicate/transmission requests within 30 days -> issue Letter of Confirmation (valid 120 days for Demat credit).',
        '4. IEPF-5 Verification by Nodal Officer (Rule 7): Appoint CS/Director as **IEPF Nodal Officer** (disclose on website + Form IEPF-2). When claimant files **Form IEPF-5** online + sends indemnity/documents -> Nodal Officer MUST verify and submit online Verification Report within **30 DAYS** of receipt of claim (failing which penalty Rs. 50/day up to Rs. 2,500 on company & officer -> or Deputy Nodal Officers assist!).'
      ],
      amendments: [
        {
          topic: 'SEBI Nov 2023 Relaxation on Folio Freezing & April 2024 Electronic Dividend Only',
          earlier: 'SEBI originally threatened to freeze all non-KYC physical folios by Oct 2023 / Dec 2023 and push them to Suspense Escrow Account.',
          now: 'SEBI circular (Nov 2023 / May 2024) **did away with automatic folio freezing**—instead, any service request requires ISR-1/2 KYC first, and dividend from April 1, 2024 is paid **purely electronically** upon KYC completion!'
        }
      ],
      summary:
        'Physical holders update KYC via ISR-1/ISR-2/SH-13/ISR-4; since April 2024 dividends are paid ONLY electronically once KYC is complete. IEPF Nodal Officer must verify & file IEPF-5 Verification Report within **30 days** of receiving claimant documents.',
      statutoryBasis:
        'SEBI RTA Master Circular | LODR Reg 39, 40 | IEPF Rule 7 | Forms ISR-1 to ISR-4, IEPF-5.',
      juniorAngle:
        'Memorize the ISR forms cleanly: `ISR-1` (KYC/Bank), `ISR-2` (Banker attestation of signature), `ISR-3` (Opt-out of nomination), `ISR-4` (Demat service requests like duplicate/transmission).',
      seniorAngle:
        'Appoint at least 1-2 **Deputy Nodal Officers** alongside the CS as Nodal Officer so high-volume IEPF-5 claims never breach the 30-day statutory clock.',
      redFlags:
        'Claiming non-KYC physical folios are still compulsorily moved to Suspense Escrow Account (SEBI scrapped that freezing mandate in Nov 2023!); missing the 30-day IEPF-5 verification clock.'
    },
    freeSource: 'SEBI RTA Master Circular (sebi.gov.in) & MCA IEPF Rules (iepf.gov.in)'
  },
  {
    id: 'SEBI-43',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 28 (In-Principle Approval) & Revocation of Suspension',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Listed Company / Secretarial Practice',
    interviewerPrompt:
      'When MUST a listed company obtain In-Principle Approval from Stock Exchanges under Regulation 28 before issuing securities, and when is it NOT required? Also explain how a suspended company gets trading revoked.',
    followUps: [
      'Is Reg 28 In-Principle Approval required before issuing Non-Convertible Debentures (NCDs) or ESOPs?',
      'Within how many days after allotment must a listed company apply for Final Listing Approval?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 28, 108, 109 of SEBI (LODR) Regulations, 2015; SEBI Master Circular on Listing / Revocation of Suspension; ICDR Schedule XIX.',
      stepByStep: [
        '1. Apply for Reg 28(1) Prior In-Principle Approval: Mandatory **BEFORE issuing/allotting** ANY securities on Stock Exchanges—specifically Rights Issue, Preferential Allotment, QIP, Bonus Issue, ESOP Scheme (apply once for the entire ESOP pool before first grant!), or Listed NCDs!',
        '2. Check Reg 28(2) Exception: Separate In-Principle Approval u/r 28(1) is **NOT required** if securities are issued pursuant to a **Scheme of Arrangement** that already obtained Exchange Observation Letter / NOC under **Reg 37**!',
        '3. Obtain Final Listing & Trading Approval (ICDR Schedule XIX): Within **20 days** of allotment (or T+2 for Bonus / T+3 for IPO / 4 working days for Preferential!), apply with PAS-3, NSDL/CDSL credit confirmation, and lock-in certificate -> receive Listing Approval -> Trading Approval!',
        '4. Revocation of Suspension (SOP Circular): Cure ALL pending LODR defaults (Reg 31/33/27(2)/13(3)), pay all pending Exchange annual listing fees + SOP fines, obtain Secretarial Auditor compliance certificate -> apply for In-Principle Revocation -> Exchanges lock promoter shareholding for **3 months** post-revocation & resume trading!'
      ],
      amendments: [
        {
          topic: 'Strict ICDR Schedule XIX Penalty for Delayed Listing Approval (SEBI Circular Aug 2019)',
          earlier: 'Companies occasionally took weeks after PAS-3 allotment to file Listing applications with BSE/NSE.',
          now: 'Delay in filing Final Listing Application beyond 20 days of allotment attracts mandatory **Rs. 20,000 per day** fine (no discretionary waiver!) under ICDR Schedule XIX!'
        }
      ],
      summary:
        'Reg 28(1) In-Principle Approval is mandatory BEFORE issuing Bonus, Rights, Pref, QIP, ESOP pool, or NCDs (exempt u/r 28(2) ONLY if covered by Reg 37 Scheme NOC). Delayed Listing application beyond 20 days triggers Rs. 20,000/day penalty under ICDR Schedule XIX.',
      statutoryBasis:
        'SEBI LODR Reg 28 | ICDR Schedule XIX | SEBI SOP Circular.',
      juniorAngle:
        'For ESOPs, file Reg 28 In-Principle Approval for the **entire ESOP scheme pool** right after Shareholder approval—then each exercise batch only needs Listing Approval!',
      seniorAngle:
        'Never allot Preferential/QIP/Bonus shares before receiving written In-Principle Approval from ALL Stock Exchanges where shares are listed—allotting first forces cancellation/refund or regulatory enforcement!',
      redFlags:
        'Allotting ESOP or Preferential shares without Reg 28 In-Principle Approval; forgetting the Rs. 20,000/day Schedule XIX listing delay fine.'
    },
    freeSource: 'SEBI LODR Reg 28 & ICDR Schedule XIX (sebi.gov.in)'
  },
  {
    id: 'SEBI-44',
    category: 'SEBI Regulations',
    subtopic: 'ICDR 2018 — Anchor Investors (Schedule XIII) & Fast-Track FPO (Reg 155)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Tier-1 Law Firm / Capital Markets',
    interviewerPrompt:
      'In a Main Board Book-Built IPO, explain the Anchor Investor allocation limits, bidding date, and 30/90-day lock-in rules under Schedule XIII of ICDR. Also list the conditions for a Fast-Track FPO under Regulation 155.',
    followUps: [
      'Can a Promoter or Merchant Banker\'s associate apply as an Anchor Investor?',
      'How did SEBI change the Anchor Investor lock-in period from 30 days to 30/90 days?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 129, 155 & Schedule XIII of SEBI (ICDR) Regulations, 2018.',
      stepByStep: [
        '1. Anchor Investor Allocation (Schedule XIII): Up to **60%** of the QIB portion may be allocated on a discretionary basis to **Anchor Investors** (min application Rs. 10 Crore on Main Board; Rs. 2 Cr SME).',
        '2. Anchor Bidding Timing & Minimum Count: Bidding opens **1 WORKING DAY before** the IPO opens to public; minimum **2** anchors (if <= Rs. 250 Cr), **5-15** anchors (up to Rs. 250 Cr+), and >= 1/3rd of Anchor portion reserved for domestic **Mutual Funds**!',
        '3. Check Anchor Disqualifications: Promoters, Promoter Group, Book Running Lead Managers (BRLMs), and their associates CANNOT apply as Anchor Investors (except MFs/Insurance/Pension/Banks under SEBI-compliant Chinese walls).',
        '4. Enforce Split Lock-In (Schedule XIII, w.e.f. April 2022): **50%** of Anchor shares locked in for **30 DAYS** from allotment, and remaining **50%** locked in for **90 DAYS** from allotment!',
        '5. Fast-Track FPO Eligibility (Reg 155): Skip SEBI DRHP vetting if equity listed >= **3 years**, average public market cap >= **Rs. 1,000 Crore**, annualized trading turnover >= 2%, >=95% investor complaint redressal, and clean compliance/no pending SCN/prosecution.'
      ],
      amendments: [
        {
          topic: 'Anchor Lock-In Extended from 30 Days to Split 30 / 90 Days (ICDR Amendment, Jan 2022)',
          earlier: '100% of Anchor Investor shares unlocked after just **30 days**, causing sharp post-listing volatility.',
          now: 'From April 1, 2022, only **50%** unlocks at **30 days** and the remaining **50%** stays locked in for **90 days**!'
        }
      ],
      summary:
        'Anchor Investors get up to 60% of QIB portion (1/3rd reserved for domestic MFs), bid 1 working day before IPO opens, exclude Promoters/BRLMs, and face split lock-in: **50% for 30 days & 50% for 90 days**. Fast-Track FPO u/r 155 requires 3-yr listing & Rs. 1,000 Cr public mcap.',
      statutoryBasis:
        'SEBI (ICDR) Reg 155 & Schedule XIII (amended Jan 2022).',
      juniorAngle:
        'Remember: If the discovered IPO Issue Price turns out HIGHER than the Anchor Allocation Price, Anchors must pay the **difference**; if LOWER, the difference is NOT refunded to Anchors!',
      seniorAngle:
        'Distinguish Fast-Track **FPO** public mcap threshold (**Rs. 1,000 Cr** u/r 155) from Fast-Track **Rights Issue** public mcap threshold (**Rs. 250 Cr** u/r 99)!',
      redFlags:
        'Saying 100% of Anchor shares unlock in 30 days (50% is 30 days, 50% is 90 days since 2022!); mixing up Rs. 1,000 Cr (FPO) vs Rs. 250 Cr (Rights).'
    },
    freeSource: 'SEBI (ICDR) Regulations 2018 Reg 155 & Schedule XIII'
  },
  {
    id: 'SEBI-45',
    category: 'SEBI Regulations',
    subtopic: 'PIT 2015 — Trading Window Closure Exemptions (Schedule B Clause 4(3))',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Listed MNC / Compliance Officer',
    interviewerPrompt:
      'During the quarterly Trading Window closure (April 1 until 48 hrs after Q4 results), a Designated Person wants to exercise ESOPs, tender shares in a Buyback/Open Offer, and pledge shares for a bank loan. Which transactions are PERMITTED during Trading Window closure?',
    followUps: [
      'Can a Designated Person sell the shares acquired via ESOP exercise while the Trading Window is closed?',
      'Is an off-market inter-se transfer between two Designated Persons allowed during Trading Window closure?'
    ],
    answer: {
      sectionsInvolved:
        'Schedule B Clause 4(3) & Regulation 4(1) Proviso of SEBI (PIT) Regulations, 2015; SEBI PIT Comprehensive FAQs.',
      stepByStep: [
        '1. Apply General Rule (Schedule B Clause 4(1)-(2)): Trading Window is MANDATORILY closed for all Designated Persons & Immediate Relatives from end of every quarter till 48 hours after results declaration (and whenever UPSI exists).',
        '2. Check Schedule B Clause 4(3) Permitted Transactions During Closure: (a) **Exercise of ESOPs** (ALLOWED — though **SALE** of ESOP shares is STRICTLY BARRED during closure!); (b) **Reg 4(1) Proviso transactions**: Off-market inter-se transfer between Insiders possessing same UPSI, Block Deal between Insiders, Statutory/Regulatory obligation, Bona fide **Pledge creation** (ONLY if pre-cleared u/r 4(1) proviso & Schedule B!), and Approved Reg 5 **Trading Plan**; (c) **Tendering in Open Offer / Buyback / Delisting / Bonus / Rights Issue** (including Rights subscription/renunciation per SEBI Circulars/exemptions!).',
        '3. Enforce Pre-Clearance & Reporting: Even for exempted Pledge or Off-market inter-se transfer during closure, require written application, compliance officer verification, and Reg 7 disclosure where triggered!'
      ],
      amendments: [
        {
          topic: 'Explicit Buyback / Open Offer / Rights / Pledge Carve-Outs (PIT Amendments 2019-2020)',
          earlier: 'Clause 4 lacked crystal-clear enumeration of corporate actions (Rights, Buyback, Open Offer, Delisting) during trading window closures.',
          now: 'SEBI amended Schedule B Clause 4(3) to expressly exempt **off-market inter-se transfers**, **Block Deals**, **statutory obligations**, **bona fide Pledges**, **ESOP exercises**, **Trading Plans**, and **tendering/subscribing in Open Offers, Buybacks, Rights & Delistings** (subject to conditions)!'
        }
      ],
      summary:
        'During Trading Window closure: **ESOP exercise** is ALLOWED (selling ESOP shares is BARRED); **Buyback/Open Offer/Delisting/Rights** tendering/subscription, **approved Trading Plan**, **off-market/block deals** u/r 4(1), and **pre-cleared bona fide Pledge** are ALLOWED.',
      statutoryBasis:
        'SEBI (PIT) Reg 4(1) Proviso & Schedule B Clause 4(3).',
      juniorAngle:
        'Memorize the golden ESOP rule: **Exercise = Allowed** during Trading Window closure & exempt from contra-trade; **Sale of ESOP shares = Barred** during closure AND triggers 6-month contra-trade clock against buying!',
      seniorAngle:
        'Be ultra-careful with **Pledge Invocation**: while *creation* of a bona fide pledge with pre-clearance during closure has a narrow carve-out, *invocation/sale* by a lender while DP holds UPSI requires demonstrating genuine pre-existing pledge mechanics without DP trading instruction.',
      redFlags:
        'Saying Designated Persons can sell ESOP shares during Trading Window closure; blocking a DP from tendering into a statutory Open Offer or Buyback.'
    },
    freeSource: 'SEBI (PIT) Regulations 2015 Schedule B Clause 4(3) & SEBI FAQs'
  },
  {
    id: 'SEBI-46',
    category: 'SEBI Regulations',
    subtopic: 'Proxy Advisory Firms, Stewardship Code & Shareholder Engagement (LODR Reg 4)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Listed MNC / Corporate Governance Advisory',
    interviewerPrompt:
      'Two weeks before your listed company\'s AGM, institutional proxy advisors (IiAS / ISS / InGovern) publish a "Vote AGAINST" report on your MD\'s remuneration and an RPT resolution. How does a Senior CS manage Proxy Advisors & Institutional Investors lawfully under LODR & PIT?',
    followUps: [
      'Can a listed company privately share unpublished quarterly numbers with an institutional fund manager to win their vote?',
      'What are SEBI\'s procedural guidelines for Proxy Advisors (Research Analysts Regs)?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 4(2)(a), 4(2)(e), 30 of SEBI (LODR) Regulations, 2015; Regulation 3 of SEBI (PIT) Regulations, 2015; SEBI Circular on Procedural Guidelines for Proxy Advisors (Aug 2020); SEBI Stewardship Code.',
      stepByStep: [
        '1. Check Proxy Advisor Draft Sharing (SEBI Aug 2020 Circular): Proxy advisors MUST share their voting recommendation report simultaneously with **clients AND the listed company**—giving the company a fair window to respond/clarify factual errors (and must publish the company\'s rebuttal/addendum!).',
        '2. Audit & Fact-Check Immediately: If the report contains factual errors (e.g., misreading Schedule V Effective Capital, ignoring peer benchmarking, or miscounting ID tenure), send a concise, data-backed written clarification to the Proxy Advisor within 24-48 hours.',
        '3. Protect Against Selective UPSI Disclosure (PIT Reg 3): When engaging Mutual Funds/FPIs/Insurance companies before AGM, **NEVER** share any UPSI (unpublished Q1/Q2 trends or upcoming M&A)! Share ONLY published AGM Notice data, historical Annual Reports, and public governance justifications.',
        '4. Publish Public Clarifications (LODR Reg 30): If releasing a new supplementary investor presentation or Board clarification for institutional voters, upload it to Stock Exchanges & Website FIRST so ALL shareholders have symmetric information (Reg 4(2)(e))!',
        '5. If Defeat Appears Likely: Evaluate whether to withdraw/defer the agenda item (if permitted) or present enhanced commitment/cap (e.g., capping variable pay/royalty) via proper Board/Explanatory addendum.'
      ],
      amendments: [
        {
          topic: 'SEBI Procedural Guidelines for Proxy Advisors & Stewardship Code (2019-2020)',
          earlier: 'Proxy advisors published "Against" reports abruptly right before AGMs with zero company notice or grievance forum.',
          now: 'SEBI mandated Proxy Advisors (under Research Analysts Regs) to share reports with companies simultaneously, allow factual rebuttals, disclose conflict-of-interest policies, and institutional MFs/Insurer/AIF Stewardship Codes require public voting rationales!'
        }
      ],
      summary:
        'Use SEBI\'s Aug 2020 Proxy Advisor guidelines to issue immediate factual clarifications, NEVER share selective UPSI with institutional funds during engagement (PIT Reg 3), publish any new clarifying materials on Stock Exchanges u/r 30/4(2)(e), and engage Stewardship teams early.',
      statutoryBasis:
        'SEBI LODR Reg 4(2), 30 | SEBI PIT Reg 3 | SEBI Proxy Advisor Circular (Aug 2020).',
      juniorAngle:
        'Proactively scan institutional shareholding >1% (Reg 31) and track AGM notice dispatch early (21+ days) so Proxy Advisors have complete, unambiguous Sec 102 Explanatory Statements.',
      seniorAngle:
        'Pre-empt negative recommendations BEFORE dispatching the AGM Notice by stress-testing every promoter RPT, ESOP dilution (>2-5%), non-independent NRC/AC structure, and executive pay spike against published IiAS/ISS voting policies!',
      redFlags:
        'Calling a top Mutual Fund manager privately to share unpublished Q3 revenue trends to persuade them to vote in favor (severe PIT Reg 3 violation!).'
    },
    freeSource: 'SEBI Proxy Advisor Circular (Aug 2020), LODR Reg 4 & PIT Reg 3'
  },

  // --- CROSS-LAW, FEMA, CCI, POSH, AUDIT & DRAFTING SCENARIOS (MNC-11 to MNC-16) ---
  {
    id: 'MNC-11',
    category: 'MNC & Boardroom Strategy',
    subtopic: 'FEMA Downstream Investment (FOCC Rules & Form DI)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Big 4 FEMA / Tier-1 Law Firm / MNC',
    interviewerPrompt:
      'An Indian Private Limited company is 60% owned by a Singapore parent and 40% owned by Indian founders. Now this Indian company wants to buy 100% of another Indian startup. Why does FEMA treat this Indian-to-Indian acquisition as "Downstream Investment", and what strict conditions & Form DI filings apply?',
    followUps: [
      'Can this Foreign Owned or Controlled Company (FOCC) borrow money from an Indian bank to fund the acquisition?',
      'Within how many days must Form DI and ES reporting be filed?'
    ],
    answer: {
      sectionsInvolved:
        'Rule 23 of FEMA (Non-debt Instruments) Rules, 2019 (Downstream Investment / FOCC); RBI Master Direction on Foreign Investment in India; Forms DI, ES / FIRMS.',
      stepByStep: [
        '1. Identify FOCC Status (Rule 23 Explanation): Because >50% equity/control is held by non-residents (60% Singapore parent), the Indian company is a **Foreign Owned or Controlled Company (FOCC)**!',
        '2. Classify Acquisition as Downstream Investment (DI): Any investment made by an FOCC into capital instruments of another Indian company (the startup) is **Indirect Foreign Investment (Downstream Investment)**—and MUST obey ALL FDI sectoral caps, entry routes (Govt approval if applicable!), pricing guidelines (CA/Merchant Banker/CMA valuation!), and Press Note 3 checks!',
        '3. Enforce **NO Domestic Borrowed Funds Rule** (Rule 23(4)): An FOCC **CANNOT use funds borrowed in the domestic Indian market** (Indian bank loans/domestic NCDs) to make Downstream Investments! Funds MUST come ONLY from **internal accruals** OR **fresh inward foreign remittance**!',
        '4. Obtain Statutory Auditor Certificate: Obtain annual Statutory Auditor certificate confirming full Downstream Investment compliance (disclosed in Board Report / Director\'s Report!).',
        '5. Complete Dual Reporting: (a) Notify **FIFP / DPIIT portal** (where applicable) and file **Form DI** on RBI FIRMS portal within **30 DAYS** of allotment/acquisition of the startup\'s shares (plus target company reports if required); (b) Update Annual FLA Return by July 15!'
      ],
      amendments: [
        {
          topic: 'FEMA NDI Rules 2019 Rule 23 Codification & 30-Day Form DI on FIRMS (2019-2024)',
          earlier: 'Downstream investment reporting used paper Form DI/FIPB filings and lacked unified FIRMS digital tracking.',
          now: 'FEMA NDI Rules 2019 (Rule 23) + RBI FIRMS portal standardized **Form DI within 30 days** (with RBI Late Submission Fee if delayed); note also 2024-2025 RBI/FEMA NDI clarifications on share swaps & deferred consideration!'
        }
      ],
      summary:
        'A >50% foreign-owned/controlled Indian company (FOCC) investing in another Indian company triggers **Downstream Investment (Rule 23 FEMA NDI)**: must comply with FDI pricing/caps, CANNOT use domestic Indian borrowed funds (only internal accruals or foreign funds), requires Statutory Auditor certificate, and files **Form DI within 30 days** on FIRMS!',
      statutoryBasis:
        'FEMA (NDI) Rules 2019 Rule 23 | RBI Master Direction on Foreign Investment | Form DI.',
      juniorAngle:
        'Check who is filing Form DI: The **FOCC making the downstream investment** (NOT the target startup!) files Form DI on FIRMS within 30 days!',
      seniorAngle:
        'Even if an Indian subsidiary is <50% foreign-owned (e.g., 40% equity) BUT the foreign investor holds **Control** (right to appoint majority directors or control management/policy via SHA/AOA!), it STILL becomes an **FOCC** under Rule 23!',
      redFlags:
        'Treating an Indian-to-Indian acquisition by a 60%-foreign-owned Indian company as purely domestic without FEMA DI; allowing the FOCC to take an Indian bank term loan to buy the target!'
    },
    freeSource: 'RBI Master Direction on Foreign Investment & FEMA NDI Rules 2019 Rule 23 (rbi.org.in)'
  },
  {
    id: 'MNC-12',
    category: 'MNC & Boardroom Strategy',
    subtopic: 'FEMA Overseas Direct Investment (ODI Rules 2022 — Form FC & APR)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Big 4 FEMA / MNC / Law Firm',
    interviewerPrompt:
      'An Indian company wants to incorporate a wholly-owned subsidiary in the US / Singapore to expand globally. Walk me through the FEMA (Overseas Investment) Rules & Directions, 2022—including the 400% Net Worth limit, Form FC, APR, and the relaxed "Round-Tripping" rule!',
    followUps: [
      'Can an Indian company invest in a foreign subsidiary that in turn has an Indian subsidiary ("Round-Tripping") under the 2022 Rules?',
      'What is the annual compliance form and due date for an Indian company holding ODI?'
    ],
    answer: {
      sectionsInvolved:
        'FEMA (Overseas Investment) Rules, 2022 & FEMA (Overseas Investment) Regulations & Directions, 2022 (Aug 22, 2022); Forms FC, OPI, APR (due Dec 31), FLA (due July 15).',
      stepByStep: [
        '1. Check Eligibility & NOC (OI Rules 2022): Indian entity must NOT be NPA, wilful defaulter, or under CBI/ED/SFIO investigation (else obtain bank/agency NOC within 60 days!). Ensure foreign entity is engaged in a **bona fide business activity** (real estate/gambling barred).',
        '2. Test Financial Commitment Limit (Schedule I Para 3): Total financial commitment (equity + loans + 100% guarantees + 50% performance guarantees!) <= **400% of Net Worth** as per last audited Balance Sheet (within 18 months).',
        '3. Check **2-Layer Subsidiary Limit** for Round-Tripping (Rule 19(3)): Under the 2022 OI Rules, an Indian entity CAN invest in a foreign entity that has/makes investments in India (FDI -> ODI "round-tripping") **PROVIDED the structure does NOT result in more than TWO LAYERS of subsidiaries** (no automatic RBI prior approval needed if <= 2 layers!!).',
        '4. Obtain Valuation & Remit via Designated AD Bank: Submit **Form FC** (with Board Resolution, valuation per internationally accepted pricing methodology, and UIN generation) to AD Category-I Bank -> AD Bank allots **Unique Identification Number (UIN)**!',
        '5. Ongoing Compliance: Receive share certificates within **6 months**; file **Annual Performance Report (APR)** in Form FC Part III by **December 31** every year (based on foreign entity\'s audited financials) + **FLA Return** by **July 15**! Note: NO further ODI allowed until pending APRs/LSFs are cleared!'
      ],
      amendments: [
        {
          topic: 'FEMA Overseas Investment (OI) Rules, 2022 Overhaul (Aug 22, 2022)',
          earlier: 'Under old FEMA 120 Regulations, ANY foreign subsidiary investing back into India ("Round-Tripping") was practically barred without rare prior RBI compounding/approval, and ODI/OPI lacked unified rules.',
          now: 'Aug 2022 OI Rules replaced FEMA 120: **Permitted Round-Tripping up to 2 layers of subsidiaries** under Automatic Route; introduced Form FC (replacing Form ODI); defined **ODI vs OPI** (<10% listed foreign equity without control = OPI!); barred further remittances if APR/LSF is overdue!'
        }
      ],
      summary:
        'ODI under 2022 OI Rules: <=400% Net Worth financial commitment cap, Form FC via AD Bank (UIN), bona fide business, share certificates within 6 months, Annual **APR by Dec 31** & **FLA by July 15**. Round-tripping is now ALLOWED automatically up to **2 layers of subsidiaries**!',
      statutoryBasis:
        'FEMA (Overseas Investment) Rules & Regs 2022 | Forms FC, APR, FLA, OPI.',
      juniorAngle:
        'Never confuse the two RBI annual deadlines: **FLA Return = July 15** (for both inward FDI & outward ODI); **APR (Annual Performance Report) = December 31** (for each ODI UIN)!',
      seniorAngle:
        'Under 2022 OI Rules, **Late Submission Fee (LSF)** caps belated APR/Form FC regularization cleanly up to 3 years—if you miss 3 years, RBI Compounding is mandatory and blocks all future outward remittances!',
      redFlags:
        'Saying Round-Tripping is still completely banned under FEMA (relaxed up to 2 layers in Aug 2022!); mixing up Dec 31 APR with July 15 FLA.'
    },
    freeSource: 'RBI FEMA (Overseas Investment) Rules & Master Direction 2022 (rbi.org.in)'
  },
  {
    id: 'MNC-13',
    category: 'MNC & Boardroom Strategy',
    subtopic: 'Secretarial Audit (MR-3) & ASCR (24A) Sampling, Working Papers & Qualifications',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 Secretarial Practice / PCS Firm',
    interviewerPrompt:
      'You are managing a Secretarial Audit (Form MR-3) and Annual Secretarial Compliance Report (ASCR u/r 24A) for a Top-200 listed conglomerate. How do you plan the audit, sample records, maintain working papers, and decide between an "Observation / Emphasis" vs a "Qualification"?',
    followUps: [
      'What is the exact difference in scope between Form MR-3 and ASCR (Reg 24A)?',
      'What does ICSI Auditing Standard CSAS-1 to CSAS-4 require?'
    ],
    answer: {
      sectionsInvolved:
        'Section 204 & Rule 9 of Companies Act, 2013; Regulation 24A of SEBI (LODR) Regulations, 2015; ICSI Auditing Standards (CSAS-1, CSAS-2, CSAS-3, CSAS-4); Form MR-3.',
      stepByStep: [
        '1. Follow ICSI CSAS-1 to CSAS-4 Framework: Obtain Board Appointment Letter -> issue Formal Engagement Letter -> check Independence & Conflict of Interest (esp. prohibited non-audit services under Dec 2024 Reg 24A!) -> sign **Management Representation Letter**.',
        '2. Distinguish Scope Clearly: **Form MR-3 (Sec 204)** covers 5 Core Laws (Companies Act, SCRA, Depositories Act, FEMA, SEBI Regulations) PLUS **Sector-Specific Laws** (e.g., RBI/IRDAI/Drugs/Factories/Environmental/Labour laws per management systems) — annexed to Board Report. **ASCR (Reg 24A(2))** covers **SEBI Act, SCRA, Depositories Act & ALL SEBI Regulations/Circulars** ONLY — filed directly with Stock Exchanges within 60 days of FY end!',
        '3. Risk-Based Audit Sampling (100% vs Sample): Test **100%** of Board/Committee/GM Minutes, Capital Allotments (PAS-3/ICDR), Related Party approvals, SDD logs, Reg 30 Event Disclosures & SOP Fines; use **statistical/risk sampling** for routine register entries, investor grievances, and plant-level labor/EHS certificates.',
        '4. Maintain Audit Working Papers (CSAS-2): Index permanent file (MOA/AOA/Policies/COI) + current year file (checklists, MCA challans, Exchange acknowledgments, SDD screenshots, Board responses) for **8 years**!',
        '5. Draft Qualification vs Emphasis of Matter (CSAS-4): Issue a **Qualification** for non-trivial statutory breaches, missed mandatory approvals (e.g., RPT without Audit Committee, missed ID vacancy >3m, SOP fines, unspent CSR default); use **Emphasis of Matter / Observation** for minor technicalities or matters already disclosed/pending court orders without breach.'
      ],
      amendments: [
        {
          topic: 'Mandatory Peer-Review, 5-Year Rotation & Prohibited Services for Secretarial Auditors (Dec 2024 LODR)',
          earlier: 'CSAS-1 to CSAS-4 became mandatory from April 1, 2021, while listed entity Secretarial Auditor tenure remained annual.',
          now: 'Dec 2024 LODR Reg 24A mandates **Peer-Reviewed** PCS appointed by Shareholders at AGM for 5-year blocks (max 1x5 individual / 2x5 firm) with strict **Prohibited Non-Audit Services** list!'
        }
      ],
      summary:
        'Follow CSAS-1 to CSAS-4: test 100% of governance/capital/RPT/PIT/Reg 30 items and sample routine compliance; keep working papers 8 yrs; qualify material statutory breaches & SOP penalties (never sugarcoat!). Distinguish MR-3 (5 laws + sector laws, in Board Report) from ASCR (SEBI laws only, Exchange filing in 60 days).',
      statutoryBasis:
        'Sec 204 | LODR Reg 24A | ICSI CSAS-1 to CSAS-4 | Form MR-3.',
      juniorAngle:
        'Before signing MR-3/ASCR, cross-check Stock Exchange "Corporate Announcements / Fines" page independently—clients often "forget" to mention SOP penalty letters!',
      seniorAngle:
        'Discuss every draft Qualification with the Audit Committee Chair & CS transparently BEFORE finalizing MR-3/ASCR, ensuring factual accuracy while strictly refusing management pressure to drop genuine statutory defaults.',
      redFlags:
        'Omitting Stock Exchange SOP fines from ASCR u/r 24A; certifying sector-specific laws without testing the compliance system or obtaining functional certificates.'
    },
    freeSource: 'ICSI Auditing Standards (CSAS 1-4) (icsi.edu) & SEBI LODR Reg 24A'
  },
  {
    id: 'MNC-14',
    category: 'MNC & Boardroom Strategy',
    subtopic: 'POSH Act (2013) + Board\'s Report Disclosure & MNC Workplace Governance',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'MNC / Big 4 / Listed Company',
    interviewerPrompt:
      'Why are Company Secretaries frequently quizzed on the POSH Act (Sexual Harassment of Women at Workplace Act, 2013)? Explain the Internal Committee (IC) composition, 90-day inquiry timeline, Annual Report filing, and mandatory Companies Act Board\'s Report disclosure.',
    followUps: [
      'At what employee headcount does constituting an Internal Committee (IC) become mandatory—and does it apply branch-wise?',
      'What exact statement must appear in the Board\'s Report under Companies (Accounts) Rules?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 4, 9, 11, 13, 19, 21, 22, 26 of Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 (POSH Act); Rule 8(5)(x) of Companies (Accounts) Rules, 2014 (inserted July 31, 2018); SEBI LODR Reg 34 / BRSR.',
      stepByStep: [
        '1. Constitute Internal Committee (Sec 4): Mandatory for every workplace/office/branch employing **>= 10 employees** (incl. contractual/interns!). Composition (>=4 members, **at least 50% women!**): (a) **Presiding Officer** = senior-level woman employee; (b) >=2 employee members committed to women\'s cause/legal knowledge; (c) **1 External Member** from NGO/association or person familiar with sexual harassment issues. Term <= **3 years**!',
        '2. Handle Complaints & Timelines: Aggrieved woman files written complaint within **3 months** (extendable +3 months by IC); Conciliation allowed ONLY on complainant\'s request (never monetary settlement!); Inquiry completed within **90 DAYS** -> Inquiry Report to Employer within **10 days** -> Employer acts within **60 days**!',
        '3. File Annual Report (Sec 21 & 22): IC submits Annual Report to Employer AND **District Officer** (typically by Jan 31 each year) showing complaints filed, disposed, pending >90 days, and workshops conducted.',
        '4. Mandatory Companies Act Board\'s Report Disclosure (Accounts Rule 8(5)(x), July 2018!): EVERY company (other than OPC/Small Co under Rule 8A, though best practice for all!) MUST include a statement confirming **compliance with constitution of Internal Committee under POSH Act** (and listed/BRSR cos disclose complaint numbers in CG Report Schedule V & BRSR)!',
        '5. Penalty Risk (Sec 26): Failure to constitute IC / submit report = fine up to **Rs. 50,000** (2nd offence = **twice penalty + cancellation of business license/registration**!) + ROC adjudication u/s 134 if Board Report statement is missing/false!'
      ],
      amendments: [
        {
          topic: 'Mandatory POSH IC Statement in Board\'s Report (Accounts Rule 8(5)(x), July 31, 2018) & SHe-Box 2.0 (2024)',
          earlier: 'POSH compliance sat purely inside HR with no statutory verification inside Companies Act Board\'s Report or Secretarial Audit.',
          now: 'July 2018 MCA amendment made POSH IC compliance a mandatory **Board\'s Report statement** (tested by Secretarial Auditors u/s 204!); in 2024, Ministry of Women & Child Development launched centralized **SHe-Box 2.0** portal tracking IC constitution nationwide!'
        }
      ],
      summary:
        'POSH IC is mandatory at every office/branch with >=10 employees (>=50% women, Senior Woman Presiding Officer, >=2 internal, 1 External NGO/expert, 3-yr max term). Inquiry completes in 90 days + 60 days employer action; Annual Report goes to District Officer; Companies Act Rule 8(5)(x) mandates POSH IC disclosure in Board\'s Report!',
      statutoryBasis:
        'POSH Act 2013 Sec 4, 9, 11, 21, 26 | Accounts Rule 8(5)(x) | LODR Schedule V.',
      juniorAngle:
        'Always verify whether a company with multiple branches (>=10 staff in Mumbai, Bengaluru, Delhi) has constituted IC at **each office/branch** (or explicitly covered regional offices properly u/s 4(1) proviso) before checking "Yes" on Rule 8(5)(x)!',
      seniorAngle:
        'For MNCs, harmonize global "Speak-Up / Ethics Hotline" investigations with Indian statutory IC requirements—a global US HR investigation CANNOT substitute for a legally constituted Indian IC inquiry u/s 11!',
      redFlags:
        'Saying POSH IC applies only if >=10 *women* work there (it is >=10 *total employees* of any gender!); skipping the Rule 8(5)(x) Board\'s Report statement for all-male or small teams without checking Small Company status.'
    },
    freeSource: 'Ministry of Women & Child Dev POSH Act 2013 & MCA Accounts Rule 8(5)(x)'
  },
  {
    id: 'MNC-15',
    category: 'MNC & Boardroom Strategy',
    subtopic: 'Competition Act (CCI Merger Control) & Rs. 2,000 Cr Deal Value Threshold',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Big 4 M&A / Tier-1 Law Firm',
    interviewerPrompt:
      'When you advise on a large Merger, Acquisition, or JV as a Senior CS, when does the transaction require PRIOR approval of the Competition Commission of India (CCI)—and what is the new Rs. 2,000 Crore "Deal Value Threshold" enforced in September 2024?',
    followUps: [
      'What happens if parties close a notifiable M&A deal BEFORE getting CCI approval ("Gun-Jumping")?',
      'What is the Small Target (De Minimis) Exemption under the Competition Act?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 5, 6, 43A of Competition Act, 2002 (as amended by Competition (Amendment) Act, 2023); CCI (Combinations) Regulations, 2024 (effective Sept 10, 2024); Forms I, II & Green Channel.',
      stepByStep: [
        '1. Test Traditional Asset/Turnover Thresholds (Sec 5, revised upward in March 2024): Does combined Parties or Group exceed India/Worldwide asset or turnover thresholds (e.g., Combined India Assets > Rs. 2,500 Cr or Turnover > Rs. 7,500 Cr)?',
        '2. Test **NEW Deal Value Threshold (DVT — Sec 5(d), effective Sept 10, 2024!)**: Even if target has tiny assets/turnover (e.g., a tech/AI/pharma startup!), CCI notification is MANDATORY if: (a) **Value of Transaction > Rs. 2,000 Crore**; AND (b) Target has **"Substantial Business Operations in India (SBOI)"** (>=10% of global users/subscribers/GMV/turnover in India, OR India turnover > Rs. 500 Cr / GMV > Rs. 500 Cr)!',
        '3. Check De Minimis (Small Target) Exemption (revised March 2024): Target\'s India Assets <= **Rs. 450 Crore** AND India Turnover <= **Rs. 1,250 Crore** -> Exempt from Sec 5 asset/turnover tests (**WAIT: De Minimis Exemption does NOT protect against the new Rs. 2,000 Cr Deal Value Threshold!**).',
        '4. File Prior Notification (Suspensory Regime!): File **Form I** (or Form II if combined market share >15% horizontal / >25% vertical — or **Green Channel** automatic deemed approval on filing if zero overlaps!). Wait for CCI approval (150-day outer clock, cut from 210 days!) BEFORE closing!',
        '5. Avoid "Gun-Jumping" (Sec 43A): Closing or exercising pre-closing operational control BEFORE CCI clearance triggers penalty up to **1% of total turnover/assets OR 1% of transaction value** (whichever is higher)!'
      ],
      amendments: [
        {
          topic: 'Deal Value Threshold > Rs. 2,000 Cr & 150-Day Clock (Effective Sept 10, 2024)',
          earlier: 'High-value digital/tech startup acquisitions (where target revenue was below Rs. 1,000/1,250 Cr De Minimis threshold) escaped CCI review completely; CCI review clock was 210 days.',
          now: 'From **Sept 10, 2024**, ANY deal > **Rs. 2,000 Crore** where target has **SBOI in India** MUST get prior CCI approval regardless of De Minimis exemption; review timeline cut from 210 to **150 days** (with 30-day prima facie view)!'
        }
      ],
      summary:
        'Prior CCI approval triggers if traditional Asset/Turnover caps exceed OR (since Sept 10, 2024) Deal Value > **Rs. 2,000 Crore** + Target has Substantial Business Operations in India (even if Target passes the Rs. 450 Cr/1,250 Cr De Minimis test!). Never close before CCI approval ("Gun-Jumping" = 1% penalty u/s 43A).',
      statutoryBasis:
        'Competition Act Sec 5, 6, 43A (2023 Amendment) | CCI Combinations Regs Sept 2024.',
      juniorAngle:
        'Make CCI applicability check a mandatory Day-1 Condition Precedent in every M&A / JV / NCLT Merger checklist alongside SEBI Reg 37 & FEMA!',
      seniorAngle:
        'Watch out for **"Interconnected Transactions"** & **"Gun-Jumping"** during interim covenants between signing and closing: buyer cannot force target to stop competing or take pricing/customer decisions prior to CCI clearance!',
      redFlags:
        'Relying on the Rs. 450 Cr/1,250 Cr De Minimis exemption when Deal Value exceeds Rs. 2,000 Crore; closing a Green Channel deal without verifying zero horizontal/vertical/complementary overlaps.'
    },
    freeSource: 'CCI Competition Act 2002 & Combinations Regulations 2024 (cci.gov.in)'
  },
  {
    id: 'MNC-16',
    category: 'MNC & Boardroom Strategy',
    subtopic: 'Live Resolution, Minutes & Explanatory Statement Drafting Mastery',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / Tier-1 Law Firm / Corporate CS',
    interviewerPrompt:
      'In Big 4 & Law Firm practical rounds, you are often asked to draft a Board/Special Resolution and Section 102 Explanatory Statement on the spot. What are the 7 essential legal ingredients of an airtight Special Resolution, Explanatory Statement, and Board Minutes?',
    followUps: [
      'What happens if a material fact or Director\'s interest is omitted from a Section 102 Explanatory Statement?',
      'What must NEVER be left vague in an Authorization / Borrowing / Allotment Resolution?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 102, 114, 118, 179(3) of Companies Act, 2013; ICSI Secretarial Standards SS-1 & SS-2; SEBI LODR Reg 30 / ICDR / RPT disclosure rules.',
      stepByStep: [
        '1. Title & Statutory Anchor: Begin with exact **Resolution Type** ("SPECIAL RESOLUTION" / "ORDINARY RESOLUTION") and cite ALL enabling Sections, Rules, AOA Article, and SEBI Regulations ("Pursuant to Sections 42, 62(1)(c) and all other applicable provisions... and Article [X] of AOA...").',
        '2. Clear Operative Mandate ("RESOLVED THAT..."): State exact transaction, **exact upper monetary/share/price limits** (never open-ended!), **exact allottee/counterparty/tenure**, and any **conditions precedent** (e.g., "subject to approval of Stock Exchanges / RBI / RD...").',
        '3. Specific Delegation Clause ("RESOLVED FURTHER THAT..."): Name exact authorized signatories by designation/name (e.g., MD, CFO, CS), authorize execution of agreements/affidavits/e-forms (`MGT-14`, `PAS-3`, `INC-23`) **severally**, and cover Common Seal (if applicable).',
        '4. Airtight Sec 102 Explanatory Statement: State (a) **Nature of concern or interest** (financial or otherwise) of every Director, Manager, KMP & their Relatives (mandatory even if NIL — state "None of the Directors/KMPs... are concerned or interested"!); (b) **All material facts** enabling members to understand meaning, scope & implications (valuation report details, price, objects, shareholding pre/post!); (c) **Inspection clause** (where/when documents are open for inspection!); (d) **>2% holding disclosure** u/s 102(2) if business affects another company!',
        '5. SS-1 / SS-2 Minutes Hygiene: Record serial number, date, time (start AND conclusion!), venue/VC mode, attendance/quorum, leave of absence, Chairman, **noting of conflict/recusal** (interested directors absent during Sec 184(2)/188 discussion!), **reason/rationale for major decisions** (not just "Resolved that", record deliberation summary!), proposer/seconder (if practiced), and Chairperson signature with date & place!'
      ],
      amendments: [
        {
          topic: 'Strict Sec 102(4)-(5) & SEBI Reg 163 / RPT Circular Granular Disclosure Standard (2018-2024)',
          earlier: 'Brief 1-paragraph Explanatory Statements sufficed in many unlisted & listed notices.',
          now: 'Under Sec 102(4), if any promoter/director/KMP receives undue benefit due to non-disclosure in Explanatory Statement, they MUST **hold such benefit in trust and compensate the company**! For listed entities, SEBI ICDR Reg 163 & RPT Circulars mandate tabular 10+ point disclosures inside GM Notices!'
        }
      ],
      summary:
        'Airtight drafting pairs: (1) Exact statutory/AOA citation; (2) Specific quantitative/time caps; (3) Clear several authorization to named officers/CS; (4) Complete Sec 102 Explanatory Statement (material facts, valuation, inspection timing, KMP/Director/Relative interest & >2% holding); and (5) SS-1/SS-2 Minutes showing attendance, recusal, deliberation, start/end times & signed pages.',
      statutoryBasis:
        'Sec 102, 114, 118, 179(3) | SS-1 & SS-2 | SEBI ICDR/RPT Notice Norms.',
      juniorAngle:
        'Always verify **"Conclusion Time"** in Board Minutes—under SEBI LODR Reg 30, the **30-minute disclosure clock** starts from the exact minute of Board Meeting conclusion recorded in the Exchange intimation & Minutes!',
      seniorAngle:
        'When drafting controversial RPT, M&A, or Sec 185/186 resolutions, record a crisp 3-line **Commercial Rationale & Arm\'s Length / Proper Purpose Summary** in the Minutes—courts & regulators rely heavily on contemporaneous Board deliberation records!',
      redFlags:
        'Omitting the mandatory "None of the Directors, KMPs or their relatives are interested..." clause in Sec 102; forgetting Board Meeting start & end times; leaving monetary/allotment limits blank or unlimited.'
    },
    freeSource: 'MCA Sec 102, 118 & ICSI Guidance Notes on SS-1 & SS-2 (icsi.edu)'
  }
];
