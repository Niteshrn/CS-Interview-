// SEBI LODR Image-Notes Corrections (SEBI-47 to SEBI-50) + Complete Round 4 HR & Situation Pack (HR-01 to HR-12)

export const QUESTIONS_PART10 = [
  // --- SEBI LODR NOTES & CORRECTIONS (SEBI-47 to SEBI-50) ---
  {
    id: 'SEBI-47',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 3 (Applicability), Reg 6 (Compliance Officer) & Reg 7 (RTA)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Listed Company / Big 4 / Secretarial Audit',
    interviewerPrompt:
      'Explain SEBI LODR Applicability (Reg 3), the strict qualification, hierarchy & 3-month vacancy rules for a Compliance Officer (Reg 6), and RTA compliance timelines under Regulation 7 (including what happened to Reg 7(3) in December 2024!).',
    followUps: [
      'Can a Compliance Officer of a listed entity be a CFO or non-CS advocate, or report 3 levels below the Board?',
      'Is the Regulation 7(3) annual compliance certificate jointly signed by CO & RTA still required after December 2024?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 3, 6(1), 6(1A), 7(1)-(4) of SEBI (LODR) Regulations, 2015 (amended June 2023 & Dec 12, 2024).',
      stepByStep: [
        '1. Check Applicability (Reg 3): Applies to entities listing Specified Securities (Main Board & SME), Non-Convertible Securities (NCDs/NCRPS), Indian Depository Receipts, Securitized Debt Instruments, and Units issued by Mutual Funds.',
        '2. Enforce Compliance Officer Qualifications (Reg 6(1) & Dec 2024 Amendment): MUST be a **Qualified Company Secretary**, in **whole-time employment** of the listed entity, designated as **KMP**, and **NOT more than ONE LEVEL below the Board of Directors**!',
        '3. Enforce Vacancy Clock (Reg 6(1A), June 2023): Any vacancy in office of Compliance Officer MUST be filled within **3 MONTHS** (NOT 6 months u/s 203(4)!) — and interim appointment cannot be someone disqualified or non-CS!',
        '4. Manage RTA Appointment & Change (Reg 7): Appoint SEBI-registered RTA (or in-house facility if >1,00,000 shareholders? Wait: in-house permitted if category-I STA registered with SEBI!) -> execute agreement within **1 month** of appointment (Reg 7(2)) -> intimate change of RTA to Stock Exchanges within **7 days** of entering new agreement (Reg 7(4))!'
      ],
      amendments: [
        {
          topic: 'Omission of Reg 7(3) Annual Certificate & Reg 6 Hierarchy Rule (LODR Dec 12, 2024)',
          earlier: 'Reg 7(3) mandated filing an annual compliance certificate signed jointly by Compliance Officer & RTA within 30 days of FY end; and Reg 6(1) did not specify reporting level.',
          now: 'Dec 12, 2024 LODR 3rd Amendment **OMITTED Reg 7(3)** (alongside Reg 40(9)) to cut redundant filings, AND expressly required the Compliance Officer (Whole-Time CS) to be **not more than 1 level below the Board of Directors**!'
        }
      ],
      summary:
        'Reg 6 requires a Whole-Time CS (KMP, <=1 level below Board) as Compliance Officer with a hard **3-month** vacancy fill limit (Reg 6(1A)). Reg 7 mandates RTA agreement within 1 month & change intimation within 7 days; **Reg 7(3) annual certificate was OMITTED in Dec 2024**!',
      statutoryBasis:
        'SEBI LODR Reg 3, 6(1), 6(1A), 7 (amended Dec 2024).',
      juniorAngle:
        'Coordinate RTA connectivity with NSDL/CDSL and file **Reg 76 Reconciliation of Share Capital Audit Report** (SEBI DP Regs 2018) within **30 days** of every quarter end.',
      seniorAngle:
        'In Dec 2024 LODR updates, verify your company\'s org-chart: if the CS/Compliance Officer reports to VP-Legal or CFO who reports to MD, check compliance with the "1 level below Board" rule (reporting directly to MD/WTD/Board satisfies it cleanly!).',
      redFlags:
        'Citing Reg 7(3) annual certificate as still mandatory without noting its Dec 2024 omission; quoting 6 months instead of **3 months** for Compliance Officer vacancy u/r 6(1A).'
    },
    freeSource: 'SEBI (LODR) Regulations 2015 Reg 3, 6, 7 (sebi.gov.in)'
  },
  {
    id: 'SEBI-48',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 17(8) CEO/CFO Certificate, Reg 25(3) Separate ID Meeting & Reg 26(3)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Listed Company / Secretarial Audit',
    interviewerPrompt:
      'Explain the CEO/CFO Compliance Certificate under Regulation 17(8), the mandatory Separate Meeting of Independent Directors under Regulation 25(3) & Schedule IV, and Annual Code of Conduct affirmations under Regulation 26(3).',
    followUps: [
      'What exact agendas must Independent Directors review at their separate meeting without management?',
      'Which 4 core assurances does the CEO/CFO Certificate (Schedule II Part B) give to the Board?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 17(8), 25(3)-(4), 26(3), 26(5) & Schedule II Part B of SEBI (LODR) Regulations, 2015; Schedule IV of Companies Act, 2013.',
      stepByStep: [
        '1. Obtain CEO/CFO Compliance Certificate (Reg 17(8) & Schedule II Part B): Placed before Board **annually** (with Q4/Annual Financial Statements — best practice also quarterly under Reg 33(2)(a)!) certifying: (a) Reviewed financial statements & cash flows — true & fair, no material misstatement/omission; (b) No fraudulent/illegal/violative transactions; (c) Responsibility for establishing & maintaining **Internal Financial Controls**; (d) Indicated significant changes in internal control/accounting policies & instances of significant fraud to Auditors & Audit Committee!',
        '2. Convene Separate Meeting of Independent Directors (Reg 25(3)-(4) & Schedule IV): At least **ONCE in a financial year** WITHOUT non-independent directors or management present! Agenda: (a) Review performance of Non-Independent Directors & Board as a whole; (b) Review performance of **Chairperson** (taking views of EDs & NEDs); (c) Assess quality, quantity & timeliness of flow of information between Management and Board!',
        '3. Collect Annual Affirmations (Reg 26(3) & (5)): Board members & Senior Management affirm compliance with Code of Conduct **annually** (CEO signs declaration in Annual Report Schedule V!); Senior Management discloses material financial/commercial transactions involving personal conflict of interest to the Board!'
      ],
      amendments: [
        {
          topic: 'Mandatory Reg 33(2)(a) Quarterly CEO/CFO Signing & Annual Reg 17(8) Alignment',
          earlier: 'Some entities obtained CEO/CFO sign-off only once a year.',
          now: 'While Reg 17(8) Schedule II Part B Certificate is annual, **Reg 33(2)(a)** mandates CEO & CFO certify every **quarterly** financial result before Board approval that results do not contain false/misleading statements!'
        }
      ],
      summary:
        'CEO/CFO certify truth of financials, internal controls & fraud reporting u/r 17(8) (annual) & 33(2)(a) (quarterly). Independent Directors meet at least once/year alone u/r 25(3) to evaluate NEDs, Board, Chairperson & info flow. Board + Senior Mgmt affirm Code of Conduct annually u/r 26(3).',
      statutoryBasis:
        'SEBI LODR Reg 17(8), 25(3)-(4), 26(3), 26(5), 33(2)(a) | Schedule II Part B | Schedule IV.',
      juniorAngle:
        'Keep signed attendance & concise minutes of the Separate ID Meeting (Reg 25(3)) in a separate confidential section/folder signed by the Lead ID, and record the fact of holding it in Corporate Governance Report!',
      seniorAngle:
        'Remember Reg 17(10) Board Evaluation: Evaluation of each Independent Director is done by the **entire Board** (excluding the ID being evaluated!), testing both performance and fulfillment of independence criteria!',
      redFlags:
        'Allowing MD, CFO, or Company Secretary to sit inside the Separate ID Meeting u/r 25(3) when IDs ask for private session; forgetting CEO declaration on Reg 26(3) in Annual Report.'
    },
    freeSource: 'SEBI (LODR) Regulations 2015 Reg 17(8), 25, 26 & Schedule II Part B'
  },
  {
    id: 'SEBI-49',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 27 (CG Report Scope Correction) & Reg 47 (Newspaper Ads Dec 2024)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Listed Company / Secretarial Practice',
    interviewerPrompt:
      'Does Regulation 27 (Quarterly Corporate Governance Report) apply only to Top 1,000 listed entities or ALL non-exempt listed entities? Also explain the December 2024 SEBI reform on Regulation 47 Newspaper Advertisements!',
    followUps: [
      'Within how many hours of Board Meeting closure must Financial Results be published in newspapers under Reg 47?',
      'Can a listed entity publish just a QR Code instead of full financial tables in newspapers post-December 2024?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 15(2), 27(2), 47(1)-(4) of SEBI (LODR) Regulations, 2015 (amended Dec 12, 2024); SEBI Integrated Filing Circular (Dec 31, 2024).',
      stepByStep: [
        '1. **Reg 27 Scope (CRITICAL CORRECTION!)**: Regulation 27 applies to **ALL equity-listed entities** EXCEPT those exempt under **Reg 15(2)** (Main Board with PSC <= 10 Cr AND NW <= 25 Cr, or SME-listed)—it is **NOT restricted to Top 1,000 entities!** (Top 1,000 applies to Woman ID, RMC Reg 21, Dividend Policy Reg 43A, D&O Reg 25(10), BRSR Reg 34(2)(f) — NOT Reg 27!).',
        '2. **Reg 27(2) Filing Clock**: Submit Quarterly CG Report within **21 days** of quarter end (**30 days** under the Dec 31, 2024 Integrated Filing - Governance framework!), signed by Compliance Officer OR CEO.',
        '3. **Reg 47 Newspaper Publication (48-Hour Clock)**: Publish Financial Results (Reg 33) in at least **1 English national daily** + **1 regional language daily** (where RO is situated) within **48 HOURS** of conclusion of Board Meeting!',
        '4. **Apply Dec 2024 QR-Code Reform (Reg 47)**: Under Dec 12, 2024 LODR 3rd Amendment, listed entities no longer need to print full financial result tables in newspapers—they may publish a **brief notice + QR Code & Web-link** directing readers to full financials on Exchange & company websites (cutting newspaper ad costs dramatically!).'
      ],
      amendments: [
        {
          topic: 'Reg 47 QR Code Option & Reg 27 Integrated Governance Filing (Dec 2024)',
          earlier: 'Reg 47 forced expensive full-page tabular newspaper ads within 48 hours of every quarterly result; Reg 27 was filed separately within 21 days.',
          now: 'Dec 2024 LODR Amendment introduced **QR Code + web-link** newspaper notices (optional full ad), deleted redundant Reg 47(1)(a)/(d) notices, and merged Reg 27(2) into **Integrated Filing (Governance) within 30 days**!'
        }
      ],
      summary:
        'Reg 27 CG Report applies to ALL non-exempt listed entities (NOT just Top 1,000!) within 21 days (30 days via Integrated Filing). Reg 47 newspaper ads are due within **48 hours** of Board conclusion—and post-Dec 2024 can publish just a **QR code + web-link**!',
      statutoryBasis:
        'SEBI LODR Reg 15(2), 27(2), 47 (amended Dec 2024).',
      juniorAngle:
        'Upload newspaper clippings of Reg 47 ads to Stock Exchanges & company website promptly and archive them for ASCR u/r 24A.',
      seniorAngle:
        'Recommend switching to the Dec 2024 Reg 47 **QR-Code notice format** to save significant annual compliance costs while staying 100% LODR-compliant.',
      redFlags:
        'Claiming Reg 27 applies only to Top 1,000 listed entities; forgetting the 48-hour Reg 47 deadline or the Dec 2024 QR-code option.'
    },
    freeSource: 'SEBI (LODR) Regulations 2015 Reg 15(2), 27, 47 (sebi.gov.in)'
  },
  {
    id: 'SEBI-50',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 23 Material RPT Slabs & Reg 21 RMC Gap Clarification',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Listed MNC / Big 4',
    interviewerPrompt:
      'Clarify the two exact numbers interviewees often mix up in SEBI LODR: (1) Under Reg 23, explain the Rs. 1,000 Cr / 10% Material RPT threshold versus the turnover-slabbed Rs. 20,000 Cr / Rs. 40,000 Cr framework; and (2) Under Reg 21(3A), what is the exact maximum gap between two Risk Management Committee meetings?',
    followUps: [
      'How often must the Listed Entity\'s RPT Policy be reviewed by the Board under Reg 23(1)?',
      'What is the quorum for a Risk Management Committee meeting under Reg 21(3B)?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 21(3A), 21(3B), 23(1) of SEBI (LODR) Regulations, 2015.',
      stepByStep: [
        '1. **Reg 23(1) Material RPT Threshold**: Existing notified Reg 23(1) caps Material RPT at **Rs. 1,000 Crore OR 10% of annual consolidated turnover (whichever is lower)** (and **>5%** for brand usage/royalty u/r 23(1A)).',
        '2. **Turnover-Slabbed Scale-Up (TYPO CORRECTION in Notes!)**: In SEBI\'s turnover-linked slabbed threshold framework for large conglomerates (fixing the common typo `"4000 crores"` -> **`40,000 crores`**!): (a) Consolidated Turnover up to **Rs. 20,000 Cr** -> **10%** of consolidated turnover; (b) **> Rs. 20,000 Cr up to Rs. 40,000 Cr** -> **Rs. 2,000 Cr + 5%** of turnover above Rs. 20,000 Cr; (c) **> Rs. 40,000 Cr** -> **Rs. 3,000 Cr + 2.5%** of turnover above Rs. 40,000 Cr (or Rs. 5,000 Cr overall cap!). *Verify effective notification status on sebi.gov.in before quoting for a live transaction!*',
        '3. **RPT Policy Review (Reg 23(1))**: Board MUST review and update the RPT Policy at least **once every 3 YEARS**!',
        '4. **Reg 21(3A) & (3B) RMC Gap & Quorum (CORRECTION!)**: Minimum **2 meetings** in a financial year with maximum gap of **210 DAYS** between two consecutive meetings (relaxed from **180 days** in July 2021!). Quorum = **2 members or 1/3rd of members** (whichever is higher), including **at least 1 Board member**!'
      ],
      amendments: [
        {
          topic: 'RMC Gap Relaxed 180 -> 210 Days (2021) & RPT Policy 3-Year Review + Turnover Slabs',
          earlier: 'Reg 21(3A) required max 180 days between RMC meetings; Reg 23(1) fixed a flat Rs. 1,000 Cr cap that burdened giant Rs. 50,000+ Cr turnover MNCs/PSUs.',
          now: 'RMC max gap relaxed to **210 days**; RPT Policy reviewed every **3 years**; and note exact **Rs. 20,000 Cr / Rs. 40,000 Cr** (not 4,000 Cr!) turnover-slab numbers!'
        }
      ],
      summary:
        'Reg 23(1) RPT Policy reviewed every 3 yrs; check Rs. 1,000 Cr / 10% cap vs turnover-slabbed scale (up to 20,000 Cr: 10%; 20,000-40,000 Cr: 2,000 Cr + 5%; >40,000 Cr: 3,000 Cr + 2.5%). RMC Reg 21(3A) max gap is **210 days** (relaxed from 180 days), quorum = 2 or 1/3rd incl. 1 director.',
      statutoryBasis:
        'SEBI LODR Reg 21(3A)-(3B), 23(1) (sebi.gov.in).',
      juniorAngle:
        'Put a recurring 3-year calendar reminder for Board review of the RPT Policy u/r 23(1) so it never slips past 36 months.',
      seniorAngle:
        'Always verify whether a newly proposed SEBI slab threshold is at consultation/board-approved stage vs notified in Official Gazette before relying on it in a live AGM Notice!',
      redFlags:
        'Misstating "40,000 crores" as "4,000 crores"; quoting 180 days instead of 210 days for RMC Reg 21(3A); forgetting the 3-year Board review cycle for RPT Policy.'
    },
    freeSource: 'SEBI (LODR) Regulations 2015 Reg 21 & 23 (sebi.gov.in)'
  },

  // --- ROUND 4: COMPLETE HR, BEHAVIORAL & SITUATION-BASED PACK (HR-01 to HR-12) ---
  {
    id: 'HR-01',
    category: 'HR, Ethics & Situation Round',
    subtopic: 'Tell Me About Yourself (Personalized CS Pitch)',
    level: 'Both (Multi-Level)',
    round: 'Round 4: Leadership & Ethics',
    firmFocus: 'Big 4 / MNC / Infrastructure & Listed Companies',
    interviewerPrompt:
      'Tell me about yourself and walk me through your CS journey so far.',
    followUps: [
      'What did you handle during your 21 months of PCS training versus your current CS role?',
      'Which areas of Companies Act or SEBI compliance are you strongest in?'
    ],
    answer: {
      sectionsInvolved:
        'ICSI Membership & CS Qualification Profile | Sections 203 & 205 Functions of a Company Secretary.',
      stepByStep: [
        '1. Opening Hook (10 sec): "Good morning/afternoon. My name is Nitesh Pal. Originally from Bihar and based in Delhi for the past 7-8 years, I am a qualified Company Secretary currently serving as the Company Secretary handling end-to-end corporate secretarial and regulatory compliance."',
        '2. Foundation & Training (15 sec): "I built my hands-on foundation through 21 months of mandatory training at a Practicing Company Secretary (PCS) firm, where I stayed on for 2 additional years as a Semi-Qualified CS. Working in a PCS setup gave me broad multi-industry exposure across incorporations, ROC filings, secretarial audits, charge registrations, and client advisory."',
        '3. Current Role & Value (15 sec): "After qualifying, I joined my current organization as Company Secretary, where I manage Board and General Meetings, SS-1/SS-2 minutes, statutory registers, MCA compliance calendars, and legal/regulatory coordination."',
        '4. Bridge to Target Role (10 sec): "I am now looking to step into a larger, professionally structured MNC / Big Firm environment where I can work closely with senior CS leadership on Board-level governance, complex corporate actions, and listed/group compliance."'
      ],
      amendments: [
        {
          topic: 'Grammar & Polish Upgrade on Your Original Draft',
          earlier: 'Original draft had minor phrasing slips ("form a PCS Firm", "stayed there as semi qualified", "joined by current company", "both secretarial and legal but at I want...").',
          now: 'Polished into crisp, confident executive English ready for Partner, General Counsel, and HR panels—highlighting 4+ years of cumulative PCS + post-qualification corporate exposure!'
        }
      ],
      summary:
        'Structure your 50-second pitch cleanly: Identity & Location (Nitesh Pal, Delhi 7-8 yrs) -> PCS Foundation (21m training + 2 yrs semi-qualified) -> Current Qualified CS Ownership -> Why this Big Firm/MNC role next.',
      statutoryBasis:
        'Sec 203, 205 of Companies Act, 2013 | ICSI Training & Practice Standards.',
      juniorAngle:
        'Speak slowly, maintain eye contact, and end with 1 concrete area you handle independently today (e.g., "end-to-end Board & AGM lifecycle and ROC/FEMA filings").',
      seniorAngle:
        'Quantify your scope smoothly ("managed compliance calendars across X entities, drafted Y Board/GM agendas & notices, supported Secretarial Audits/DD").',
      redFlags:
        'Reciting a memorized script too fast; using broken grammar ("joined by current company"); sounding apologetic about wanting to move from mixed legal/secretarial into core high-stakes Secretarial & Governance.'
    },
    freeSource: 'ICSI Placement & Interview Soft-Skills Guide (icsi.edu)'
  },
  {
    id: 'HR-02',
    category: 'HR, Ethics & Situation Round',
    subtopic: 'Why Change, Why This Firm/MNC & Why Should We Hire You?',
    level: 'Both (Multi-Level)',
    round: 'Round 4: Leadership & Ethics',
    firmFocus: 'Big 4 / Law Firm / Listed MNC',
    interviewerPrompt:
      'Answer these three linked HR questions cleanly: (1) Why are you looking for a change? (2) Why do you want to join our company/firm? (3) Why should we hire you?',
    followUps: [
      'Do you want to remain in core Secretarial compliance or move into general corporate Legal?',
      'Are you interested in listed-company / SEBI compliance, and are you comfortable with routine compliance too?'
    ],
    answer: {
      sectionsInvolved:
        'Role Alignment | Corporate Governance Frameworks (Companies Act 2013 & SEBI LODR).',
      stepByStep: [
        '1. Why Looking for a Change: "In my current role I gained solid exposure across both secretarial and general legal work, which built my commercial understanding. However, my core passion and long-term strength is **Corporate Secretarial & Governance**. I want to step into a larger, structured organization where I can work with senior CS leaders, handle Board-level governance, corporate actions, M&A/SEBI compliances, and grow steadily."',
        '2. Why Join Our Company/Firm: Tailor 1 sentence to the employer (e.g., "As a leading [infrastructure / listed MNC / Big 4 advisory] organization known for high governance standards, joining your team gives me the exact scale, complex regulatory exposure, and mentorship to build a long-term career—I am looking to build a career here, not just change jobs.")',
        '3. Why Should We Hire You: "Three reasons: First, **proven end-to-end execution** from 21 months PCS training + 2 years semi-qualified + qualified CS experience—I don\'t need hand-holding on ROC filings, SS-1/SS-2, or Board cycles. Second, **regulatory agility**—I actively track MCA & SEBI amendments so deadlines and new formats (like Rule 9B or Integrated Filing) aren\'t missed. Third, **ownership & deadline discipline**—I manage multiple filings calmly without last-minute surprises."',
        '4. Secretarial vs Legal & Routine Work Follow-Up: "Core Secretarial & Regulatory Governance (Companies Act, SEBI, FEMA) is my primary career track, while my legal drafting background makes me a sharper CS. And yes—routine compliance calendars are the backbone of zero-penalty governance, so I execute routine work systematically while thriving on complex advisory."'
      ],
      amendments: [
        {
          topic: 'Polished Executive Framing (No Criticism of Current Employer)',
          earlier: 'Avoid saying "there is no growth here" or "I don\'t want legal work".',
          now: 'Frame change positively around **specialization in core Secretarial/Governance**, **working under Senior CS mentorship**, and **long-term career stability**!'
        }
      ],
      summary:
        'Why change = focus on core high-impact Secretarial & Governance under senior mentorship; Why us = governance standards + scale + long-term commitment; Why hire = ready-to-execute PCS+CS experience + amendment agility + strict deadline ownership.',
      statutoryBasis:
        'Big 4 / Listed MNC HR Competency Matrix.',
      juniorAngle:
        'Research 2 specific facts about the target company before the interview (their latest Annual Report, listed vs unlisted status, subsidiaries, or sector regulator like RBI/SEBI/Infrastructure) and drop it naturally into "Why us"!',
      seniorAngle:
        'Emphasize both **hands-on technical accuracy** AND **stakeholder maturity** (translating law into clear action points for Directors & Business Heads).',
      redFlags:
        'Badmouthing your current employer/boss; saying "I hate routine compliance"; giving generic "your company is very big" answers with zero company-specific detail.'
    },
    freeSource: 'ICSI Career & Corporate Governance Competency Standards'
  },
  {
    id: 'HR-03',
    category: 'HR, Ethics & Situation Round',
    subtopic: 'Strengths, Weaknesses, Current Responsibilities & Biggest Achievement',
    level: 'Both (Multi-Level)',
    round: 'Round 4: Leadership & Ethics',
    firmFocus: 'Big 4 / MNC / HR Panel',
    interviewerPrompt:
      'Walk me through: (1) Your exact current responsibilities and what you enjoy vs find challenging; (2) Your strengths & an honest weakness; and (3) Your biggest professional achievement.',
    followUps: [
      'How do you prepare Board Meeting documents and plan for last-minute contingencies?',
      'What did you learn from the most challenging part of your current job?'
    ],
    answer: {
      sectionsInvolved:
        'Day-to-Day CS Operations | SS-1/SS-2 Execution | Stakeholder & Contingency Planning.',
      stepByStep: [
        '1. Current Responsibilities & Contingency Prep: "I own the end-to-end Board & GM lifecycle, MCA filings, statutory registers, RPT/director disclosures, and compliance calendars. For Board Meetings, I start 12-15 days ahead—collecting departmental approvals, finalizing notes on agenda, running quorum/interested-director checks, keeping VC backup links/standby resolutions ready for contingencies, and circulating crisp agenda packs 7+ days in advance."',
        '2. Enjoy Most vs Challenging: "I most enjoy structuring new corporate actions (allotments, restructuring, Board governance notes) where technical law meets business execution. The most challenging—and rewarding—part is aligning non-legal departments (Finance/Operations) to escalate transactions *before* execution so statutory approvals happen in sequence."',
        '3. Strengths: **Detail orientation** (catching statutory form/threshold traps early), **multi-deadline calendar discipline**, and **rapid amendment learning**.',
        '4. Honest Weakness (with Active Fix!): Never give a fake humble-brag ("I work too hard") or a fatal flaw ("I miss deadlines"). Say: "Earlier, I used to spend extra time double-checking even minor routine drafts myself before delegating or sending. Now I use standardized **Maker-Checker checklists**—which keeps my accuracy 100% while dramatically improving speed."',
        '5. Biggest Achievement (Pick 1 Specific STAR Example): e.g., "Cleared a complex multi-year compliance backlog / managed a full Secretarial Audit or cross-border equity allotment / built a zero-penalty entity-wide compliance calendar from scratch across group entities."'
      ],
      amendments: [
        {
          topic: 'STAR Method Structuring (Situation -> Task -> Action -> Result)',
          earlier: 'Unstructured answers listing duties without measurable outcomes.',
          now: 'Big 4 & MNC HR panels score heavily on concrete **STAR examples** (e.g., "Zero late fees across X entities", "Completed Sec 42/FC-GPR within 15/30 days without error").'
        }
      ],
      summary:
        'Pair concrete current CS duties + contingency prep (12-15 days early, VC/standby backup) with STAR-framed achievements and a real, non-fatal weakness paired with a concrete system fix (Maker-Checker checklists).',
      statutoryBasis:
        'STAR Behavioral Interview Framework | CS Core Competencies.',
      juniorAngle:
        'Prepare 2 real specific examples from your PCS training or current job (one technical filing/audit win, one stakeholder coordination win) so you never freeze when asked for examples.',
      seniorAngle:
        'Frame achievements in terms of **risk eliminated, penalties saved, and governance systems institutionalized** across the organization.',
      redFlags:
        'Saying "I have no weaknesses"; giving a fatal CS weakness like "I struggle with details or deadlines"; talking vaguely without specific examples.'
    },
    freeSource: 'Big Firm & MNC Behavioral Interview Guide'
  },
  {
    id: 'HR-04',
    category: 'HR, Ethics & Situation Round',
    subtopic: 'Handling Pressure, 5 Urgent Tasks Due Same Day & Repetitive Work',
    level: 'Both (Multi-Level)',
    round: 'Round 4: Leadership & Ethics',
    firmFocus: 'Big 4 / Listed MNC',
    interviewerPrompt:
      'You have 5 urgent tasks due on the exact same day (e.g., an Exchange Reg 30 disclosure, a Board Notice, an AOC-4 filing, a bank search report, and an internal query). How do you handle pressure, prioritize, and stay motivated during repetitive routine work?',
    followUps: [
      'Which of those 5 tasks goes first—and why?',
      'How do you avoid burnout or careless mistakes during peak AGM / quarter-end crunch weeks?'
    ],
    answer: {
      sectionsInvolved:
        'Risk-Based Compliance Triage | SEBI Reg 30 / MCA Deadline Matrix | Compliance Calendar Discipline.',
      stepByStep: [
        '1. Apply Statutory Risk-First Triage (Do NOT go by who shouts loudest!): (a) **Priority 1 (Minute/Hour Statutory Clocks)**: SEBI Reg 30 30-min/12-hr/24-hr disclosures or Trading Window locks (irreversible market/SOP fines); (b) **Priority 2 (Hard Statutory Day Deadlines)**: AOC-4/MGT-7/PAS-3/FC-GPR due today (unlimited Rs. 100/day fee or Sec 42 invalidity!); (c) **Priority 3 (Time-Bound Governance)**: Board Notice dispatch (7 clear days rule); (d) **Priority 4 (Commercial / Internal)**: Bank report & internal query (communicate realistic same-day EOD ETA proactively!).',
        '2. Time-Block & Execute Calmly: Knock out quick high-risk items first, delegate/prep supporting attachments in parallel if a team exists, and use pre-built checklists to prevent errors under speed.',
        '3. Communicate Early: Never stay silent—update stakeholders/Manager on exact order and realistic delivery time.',
        '4. Repetitive Work Mindset: "Routine filings (AOC-4, MGT-7, DPT-3, quarterly LODR) are what protect the Company\'s license to operate and prevent Rs. 100/day or SOP fines. I automate tracking via compliance calendars and templates so routine work becomes fast, accurate, and stress-free."'
      ],
      amendments: [
        {
          topic: 'Statutory Risk Triage Over "First-Come-First-Served"',
          earlier: 'Junior candidates often say "I do the easiest/first email first".',
          now: 'Big 4 & MNCs specifically test whether a CS prioritizes **irreversible statutory clocks (Reg 30 / PAS-3 / Clear-Day Notices)** over internal emails!'
        }
      ],
      summary:
        'Triage by **statutory risk & hard clocks** (Exchange Reg 30 / Statutory filing due dates -> Clear-day notices -> Commercial/internal queries), communicate ETAs proactively, and treat routine compliance as the zero-penalty foundation automated via templates & calendars.',
      statutoryBasis:
        'SEBI LODR Reg 30 | MCA Filing Penalty Hierarchy.',
      juniorAngle:
        'Always mention **checking clear-day notice windows & Exchange clocks** first before internal requests.',
      seniorAngle:
        'Explain how you prevent 5-task pileups in the first place using a 30-day rolling compliance calendar with T-10 / T-5 early-warning triggers.',
      redFlags:
        'Saying "I stay up all night doing everything blindly" without explaining prioritization criteria, or dismissing routine compliance as boring.'
    },
    freeSource: 'Big 4 Workload & Risk Prioritization Methodology'
  },
  {
    id: 'HR-05',
    category: 'HR, Ethics & Situation Round',
    subtopic: 'Handling Your Own Mistake, Colleague\'s Serious Error & Junior\'s Repeated Mistakes',
    level: 'Both (Multi-Level)',
    round: 'Round 4: Leadership & Ethics',
    firmFocus: 'Big 4 / MNC / Team Leadership',
    interviewerPrompt:
      'Answer these three accountability scenarios: (1) Tell me about a mistake you made and how you handled it; (2) A colleague makes a serious compliance error—what do you do? (3) A junior repeatedly makes the same mistake—how do you handle it?',
    followUps: [
      'How do you respond to harsh criticism from a Partner or Director?',
      'When correcting a colleague\'s mistake, how do you fix the compliance without creating office politics?'
    ],
    answer: {
      sectionsInvolved:
        'Professional Accountability | Maker-Checker Controls | Team Coaching & Root-Cause Analysis.',
      stepByStep: [
        '1. Own Mistake (Own -> Fix -> Prevent): Never hide or blame others. Immediately accept ownership, assess the statutory cure (e.g., defective form -> mark defective / file revised form or condonation), inform your senior *with the solution already drafted*, and build a checklist step so it never repeats. (Prepare 1 honest, minor past example from early training where you caught & fixed a filing/date error before deadline!).',
        '2. Colleague\'s Serious Compliance Mistake: Prioritize **protecting the Company** calmly without public shaming—speak privately with the colleague first to understand facts, assess statutory impact & cure deadline, and ensure it is escalated transparently to the CS Head/Manager with a joint remediation plan.',
        '3. Junior Repeatedly Making Same Mistake: Don\'t just scold or take the work away forever—diagnose **why** (unclear template? rushed timeline? missing concept?), walk them through the *statutory reason behind the rule*, introduce a mandatory **pre-submission checklist**, review their next 2-3 drafts together, and set clear accountability.',
        '4. Responding to Criticism: Listen without defensiveness, separate tone from technical merit, take notes, fix any valid gap immediately, and thank them for catching it before a regulator/Board saw it.'
      ],
      amendments: [
        {
          topic: 'Constructive Remediation Over Blame Culture',
          earlier: 'Candidates either deny ever making mistakes or sound overly harsh toward juniors/colleagues.',
          now: 'MNCs & Big 4 evaluate **psychological maturity**: zero cover-up, rapid remediation, and building systemic checklists!'
        }
      ],
      summary:
        'Own mistakes immediately and bring a solution; fix a colleague\'s serious error privately/constructively and escalate remediation; coach repeating juniors via root-cause training + mandatory checklists; take criticism objectively without ego.',
      statutoryBasis:
        'ICSI Professional Ethics & Leadership Standards.',
      juniorAngle:
        'Keep a real, small training-era mistake ready (e.g., initially miscounting clear days or missing an attachment during early PCS days, catching it in self-review, and building a personal pre-filing checklist!).',
      seniorAngle:
        'Show how you turn individual mistakes into **team-wide SOP improvements** so the whole department gets stronger.',
      redFlags:
        'Claiming "I have never made a mistake"; covering up a colleague\'s serious statutory breach to avoid conflict; firing or screaming at a junior on first coaching attempt.'
    },
    freeSource: 'Big 4 & MNC Competency Interview Guide'
  },
  {
    id: 'HR-06',
    category: 'HR, Ethics & Situation Round',
    subtopic: 'Handling Disagreements with Boss / Senior / Difficult Colleagues',
    level: 'Both (Multi-Level)',
    round: 'Round 4: Leadership & Ethics',
    firmFocus: 'Big 4 / MNC / General Counsel Office',
    interviewerPrompt:
      'What would you do if (a) your Senior CS or Boss disagrees with your legal interpretation, (b) Management asks you to skip a statutory step, or (c) you have to work with a difficult, uncooperative colleague in Finance/Sales?',
    followUps: [
      'Have you ever disagreed with your boss in the past? How did you resolve it?',
      'When do you accept your senior\'s view vs escalate further?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 203 & 205 of Companies Act, 2013 | Statutory Interpretation & Stakeholder Influence.',
      stepByStep: [
        '1. Senior Disagrees on Interpretation: Stay respectful and open-minded—first check if there\'s a nuance/exemption you missed. Present the exact **Section, Rule, Notification, or ICSI Guidance Note** calmly in writing ("Sir/Ma\'am, let\'s check Rule X proviso together..."). If it\'s a grey-area commercial judgment call (within law), respect senior\'s call; if it\'s a clear statutory breach exposing the Company/CS to liability, politely place your written compliance note on record and seek external PCS/Counsel opinion if needed.',
        '2. Management Pressures to Skip Approval: Start by understanding *what business goal and timeline* they are trying to hit -> explain exact statutory requirement + personal/corporate penalty consequences (e.g., void allotment u/s 42, fine/jail) -> **offer a fast lawful alternative** (e.g., shorter-notice VC Board meeting, circular resolution if permitted, or ratification mechanics)!',
        '3. Difficult Colleagues (e.g., Finance delaying RPT/CSR data): Stay calm and professional, never take friction personally, align on shared goal ("we both want zero audit qualifications"), send clear bulleted requests with reasonable lead times, and follow up courteously via email so expectations are documented.'
      ],
      amendments: [
        {
          topic: 'Solution-Oriented Pushback ("Yes, Here Is How We Do It Lawfully")',
          earlier: 'Purely saying "No, the law forbids it" makes business teams bypass the CS.',
          now: 'Top MNCs hire CS professionals who combine **firm statutory boundaries** with **creative lawful alternatives** (e.g., shorter-notice VC meetings instead of skipping Board approval!).'
        }
      ],
      summary:
        'Anchor disagreements in exact bare-act/rule text rather than ego; respect seniors on grey-area judgment calls while keeping clean written records on hard legal limits; win over resistant colleagues by understanding their business deadline and offering the fastest lawful path.',
      statutoryBasis:
        'Sec 205 | Statutory Interpretation & Corporate Stakeholder Management.',
      juniorAngle:
        'When approaching your boss with a disagreement, always carry the exact printed/highlighted Section, Rule, or MCA Circular—never argue from memory.',
      seniorAngle:
        'In C-suite disagreements, frame compliance risk in terms of **Directors\' personal liability & Audit Committee scrutiny** so MD/CFO immediately appreciate why you\'re protecting them.',
      redFlags:
        'Sounding confrontational/arrogant toward your boss, OR folding completely on an illegal act just because a senior asked.'
    },
    freeSource: 'Corporate Secretarial Leadership & Governance Best Practices'
  },
  {
    id: 'HR-07',
    category: 'HR, Ethics & Situation Round',
    subtopic: 'Ethics & Crisis: Backdating, Hiding Defaults & Late DIR-12 / Old Non-Compliance',
    level: 'Both (Multi-Level)',
    round: 'Round 4: Leadership & Ethics',
    firmFocus: 'Big 4 / Law Firm / Listed MNC',
    interviewerPrompt:
      'Rapid-Fire Crisis Round: (1) Your manager asks you to backdate a document; (2) A director asks you to hide a compliance default; (3) You discover an unfiled non-compliance from 5 years ago; (4) DIR-12 was filed late. How do you handle each?',
    followUps: [
      'Why does backdating fail instantly in today\'s MCA V3 / digital environment?',
      'How do you decide whether an old 5-year default needs simple late filing, ROC Adjudication (Sec 454), or Compounding (Sec 441)?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 118, 205, 441, 447, 448, 454, 460 of Companies Act, 2013; ICSI Code of Conduct.',
      stepByStep: [
        '1. Backdating a Document: **Absolute, polite refusal.** Explain Sec 448/449 criminal liability, DSC/MCA V3 timestamp exposure, and ICSI license risk—and offer **Current-Dated Ratification Resolution** or honest delayed filing with additional fee as the lawful solution!',
        '2. Director Asks to Hide a Compliance Default: Refuse to conceal statutory non-compliance (concealment turns a curable civil penalty into Sec 447/448 fraud and destroys Secretarial Audit integrity!). Advise Director that curing + disclosing/adjudicating proactively attracts lower penalties u/r 3(12) & protects the Board.',
        '3. Discovering a 5-Year-Old Non-Compliance: (a) Identify exact Section & default period; (b) Check if curable by filing overdue forms with additional fees (AOC-4/MGT-7/DIR-12); (c) Check whether the Section carries civil **Penalty** (wait/prepare for ROC Adjudication u/s 454, or cure within 30 days where Sec 454(3) shield applies) OR criminal **Fine** (file **Compounding u/s 441** in Form GNL-1 before RD/NCLT!); (d) Brief Audit Committee/Board and fix internal calendar controls so it never recurs.',
        '4. Late DIR-12 Filing: File `DIR-12` immediately with prescribed additional fees (2x to 12x slab fees—note continuous delay risk!), verify DIN/master data updates on MCA V3, note delay transparently in Compliance Calendar / Secretarial Audit working papers, and if ROC issues Sec 454 notice, submit proof of voluntary rectification.'
      ],
      amendments: [
        {
          topic: 'Correcting 5-Year Old Defaults: Adjudication (Sec 454) vs Compounding (Sec 441)',
          earlier: 'Almost all historical defaults went to Sec 441 Compounding.',
          now: 'Post-2019/2020 decriminalization, check whether the 5-year-old section carries a **Fine** (Compounding u/s 441) or **Penalty** (ROC Adjudication u/s 454 / Sec 446B 50% cap for Small Cos!) — curing first BEFORE any ROC notice is the strongest mitigation!'
        }
      ],
      summary:
        'Never backdate or hide defaults (Sec 448/447). Propose Ratification for backdating requests; cure 5-yr old defaults via late forms + Sec 441 Compounding (fines) or Sec 454 mitigation (penalties); file late DIR-12 immediately with additional fees and tighten preventive calendars.',
      statutoryBasis:
        'Sec 118, 441, 446B, 448, 454, 460 | ICSI Code of Conduct.',
      juniorAngle:
        'Never forget: confidential Board information (UPSI, draft financials, M&A) must stay strictly on a **need-to-know basis** inside SDD/password-controlled folders!',
      seniorAngle:
        'When presenting a 5-year-old legacy non-compliance to a new Board or PE buyer, always pair the problem statement with a **2-column Cure & Cost Estimate Matrix** (Exact Filing + Additional Fee / Compounding Cost + Timeline).',
      redFlags:
        'Agreeing to hide a small default; applying for Sec 441 Compounding on a civil Penalty section.'
    },
    freeSource: 'MCA Sec 441, 448, 454 & ICSI Code of Conduct'
  },
  {
    id: 'HR-08',
    category: 'HR, Ethics & Situation Round',
    subtopic: 'Career Vision (3-5 Yrs), Team Management, Delegation & Work Style',
    level: 'Both (Multi-Level)',
    round: 'Round 4: Leadership & Ethics',
    firmFocus: 'Big 4 / MNC / HR Panel',
    interviewerPrompt:
      'Where do you see yourself in 3-5 years? Do you prefer individual contributor or team-management roles, how do you delegate work, and how would your colleagues describe you?',
    followUps: [
      'Have you managed a team before? What motivates or demotivates you at work?',
      'Are you an introvert or an extrovert, and do you prefer working alone or in a team?'
    ],
    answer: {
      sectionsInvolved:
        'Career Progression (Executive CS -> Manager/AVP -> Company Secretary & Head of Compliance / KMP).',
      stepByStep: [
        '1. 3-5 Year Vision: "In the next 3-5 years, I see myself growing into a **Senior Company Secretary / Governance Lead** inside this organization—owning end-to-end Board, Committee, and Listed/Group entity compliances, advising senior leadership on corporate actions & regulatory strategy, and mentoring junior CS team members."',
        '2. Individual vs Team & Work Style (Balanced Ambivert Answer!): "I am comfortable both executing independently on deep technical drafting/research AND collaborating closely across Finance, Legal, and Board stakeholders. As I grow, I enjoy managing and mentoring juniors—delegating clearly by matching task complexity to capability, giving context/templates, setting milestone check-ins, and doing final Maker-Checker review rather than micromanaging."',
        '3. How Colleagues Describe Me: "Dependable under deadlines, thorough with statutory checks, calm in urgent situations, and easy to work with across departments."',
        '4. What Motivates vs Demotivates: **Motivates**: Clean execution of complex Board/M&A/SEBI deliverables, learning new amendments, and being trusted by leadership on governance. **Demotivates** (frame constructively!): "Unnecessary firefighting caused purely by lack of advance planning—which is why I build proactive compliance calendars and early cross-team checklists!"'
      ],
      amendments: [
        {
          topic: 'Aligning Career Goals with Role Stability',
          earlier: 'Candidates sometimes say "In 3 years I want to start my own PCS practice" (instant rejection in corporate/MNC HR rounds!).',
          now: 'Keep your 3-5 year goal firmly anchored **inside the corporate/Big 4 growth ladder**—never tell a corporate recruiter you plan to quit and open a PCS practice!'
        }
      ],
      summary:
        '3-5 yrs = Senior CS / Governance Lead advising leadership & mentoring juniors; balanced ambivert comfortable both hands-on and leading/delegating via templates + Maker-Checker reviews; motivated by clean governance execution & proactive calendars.',
      statutoryBasis:
        'Leadership & Team Management Competency Guide.',
      juniorAngle:
        'Even if you haven\'t managed a large formal team yet, highlight supervising articles/trainees during your 2 years as Semi-Qualified CS or coordinating cross-department contributors!',
      seniorAngle:
        'Show structured delegation: Define **RACI** (Who prepares, who reviews, who signs/files) + standardized checklists + weekly 15-min compliance huddles.',
      redFlags:
        'Saying you want to start your own PCS firm in 2-3 years; saying "I hate teamwork" or "I get demotivated by managers who check my work".'
    },
    freeSource: 'Corporate Secretarial Leadership Interview Framework'
  },
  {
    id: 'HR-09',
    category: 'HR, Ethics & Situation Round',
    subtopic: 'Salary Expectations, Notice Period, Lower Offer & Retention Questions',
    level: 'Both (Multi-Level)',
    round: 'Round 4: Leadership & Ethics',
    firmFocus: 'HR Final Round (Big 4 / MNC)',
    interviewerPrompt:
      'How do you answer: (1) Current salary & salary expectations; (2) What if we offer less than your expectation? (3) How soon can you join? (4) Are you interviewing elsewhere? (5) Why should we believe you\'ll stay—what if another company offers more after 6 months?',
    followUps: [
      'Are you flexible on compensation if the learning and role exposure are strong?',
      'How will you ensure a smooth handover at your current company during notice period?'
    ],
    answer: {
      sectionsInvolved:
        'Compensation Negotiation | Notice Period & Joining Ethics.',
      stepByStep: [
        '1. Current Salary & Expectations: State current CTC transparently; give a researched **range** rather than a rigid number: "Based on my PCS + post-qualification CS experience and market benchmarks for this role, I am looking at [X to Y LPA / ~25-35% hike], and I am open to discussing total compensation structure."',
        '2. What If Offer Is Lower: "Compensation matters, of course, but I am equally evaluating role quality, senior CS mentorship, and long-term growth. If the total package is close and includes clear performance review milestones, I am open to discussing it constructively."',
        '3. Joining Time / Notice Period: State your exact contractual notice period honestly (e.g., "30 / 60 days — I will complete a clean handover of statutory registers and calendars, and I can check if early release is mutually possible once confirmed").',
        '4. Interviewing Elsewhere: Be honest yet poised: "I am actively exploring a few relevant CS roles where I can add strong secretarial value, though this role is my top priority because of [company/firm governance scale]."',
        '5. Retention / Better Offer in 6 Months: "Leaving in 6 months for a minor hike hurts my own credibility and learning curve—I am looking to invest at least 3-5 years to master complex Board/listed/group work here, just as I stayed nearly 4 years total at my previous PCS firm!"'
      ],
      amendments: [
        {
          topic: 'Using Your Past 4-Year PCS Tenure as Proof of Loyalty',
          earlier: 'Generic promises like "I promise I will stay".',
          now: 'Back it with **proof**: "I completed 21 months training AND stayed another 2 years as Semi-Qualified CS at the same PCS firm—my track record shows stability when learning and trust exist!"'
        }
      ],
      summary:
        'Give a polite market-aligned range; stay flexible for high-growth roles; respect notice period handover; be transparent without sounding desperate on other interviews; prove loyalty using your nearly 4-year PCS stint.',
      statutoryBasis:
        'HR Negotiation & Employment Ethics.',
      juniorAngle:
        'Never lie about current CTC (HR verifies payslips/Form 16 during background check!), and never badmouth your current company while discussing notice period.',
      seniorAngle:
        'Factor variable pay, medical/D&O coverage, and annual appraisal cycle when evaluating total CTC rather than looking solely at fixed base.',
      redFlags:
        'Saying "Money doesn\'t matter at all" (sounds fake) OR "Give me 60% hike or I won\'t talk" (sounds inflexible); promising to abscond without serving notice period.'
    },
    freeSource: 'HR Final Round Negotiation Best Practices'
  },
  {
    id: 'HR-10',
    category: 'HR, Ethics & Situation Round',
    subtopic: 'CS Value Proposition: Compliance Officer vs Business Adviser & Smart Questions to Ask',
    level: 'Both (Multi-Level)',
    round: 'Round 4: Leadership & Ethics',
    firmFocus: 'Big 4 Partner / MNC General Counsel / Board Chair',
    interviewerPrompt:
      'Answer these decisive closing questions: (1) What does a good CS bring to management? (2) Is the CS a Compliance Officer or a Business Adviser? (3) What is more important—business or compliance? (4) Do you have any questions for us?',
    followUps: [
      'Give an example where a CS helped business move faster WITHOUT compromising statutory compliance.',
      'What smart questions should you ask a Big 4 Partner vs an MNC General Counsel at the end of the interview?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 203, 205 of Companies Act, 2013 | ICSI Governance Philosophy (Governance Professional as Strategic Conscience Keeper).',
      stepByStep: [
        '1. What a Good CS Brings to Management: **Zero-surprise governance, Boardroom readiness, risk foresight, and clean execution**—letting Promoters/Directors focus on growing the business without regulatory headaches, penalties, or deal-blocking due-diligence defects.',
        '2. Compliance Officer vs Business Adviser: "A modern CS is **both**—compliance is our non-negotiable statutory anchor (Sec 205), and business advisory is *how* we deliver it: instead of just saying \'No\', we show management the **compliant path** (e.g., structuring an RPT, ESOP, or Sec 233 merger cleanly) that achieves the commercial objective safely."',
        '3. Business vs Compliance: "They aren\'t opposites—**sustainable business depends on compliance**. Short-term revenue gained by skipping law creates long-term regulatory shutdowns, valuation haircuts during PE/IPO due diligence, and personal Director disqualifications. Compliance protects the longevity of the business."',
        '4. Smart Questions to Ask at the End (Pick 2!): (a) "What are the top 2 compliance or governance priorities for the Secretarial team over the next 6-12 months?" (b) "How is the Secretarial team structured across group entities / client engagements, and what does success look like in the first 90 days?" (c) "Are there upcoming corporate actions—restructuring, demat Rule 9B, or SEBI Integrated Filing automation—that this role will own?"'
      ],
      amendments: [
        {
          topic: 'Modern CS Positioning: "Enabler of Sustainable Business"',
          earlier: 'Traditional view treated CS as a back-office form-filer who just says "No".',
          now: 'Big 4 Partners & MNC GCs look for a CS who acts as a **trusted Board adviser**—protecting integrity while structuring lawful commercial solutions!'
        }
      ],
      summary:
        'A CS is a **statutory anchor AND commercial enabler**—sustainable business relies on compliance. Never say "No questions" at the end: ask about 90-day priorities, team structure, and upcoming corporate/regulatory initiatives.',
      statutoryBasis:
        'Sec 203, 205 of Companies Act, 2013 | ICSI Vision.',
      juniorAngle:
        'Asking 2 thoughtful questions at the end immediately sets you apart from 80% of candidates who say "No, everything was clear".',
      seniorAngle:
        'Never ask about salary, leaves, or Saturday off in a Technical/Partner round—save compensation/benefits strictly for the HR round!',
      redFlags:
        'Saying "Business is more important than compliance" (fails ethics instantly!) OR "Compliance only, business is not my job" (sounds rigid!); saying "No questions for you" at the close.'
    },
    freeSource: 'ICSI Governance & Strategic CS Guide (icsi.edu)'
  }
];
