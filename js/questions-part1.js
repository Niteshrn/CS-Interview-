// Companies Act, 2013, MCA Rules & Secretarial Standards (SS-1 & SS-2)
// Structured for both Browser ES Modules and Node.js CommonJS/ESM

export const QUESTIONS_PART1 = [
  {
    id: 'CA-01',
    category: 'Companies Act & Rules',
    subtopic: 'Board & General Meetings (SS-1 & SS-2)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Big 4 / Corporate Law Firm / Listed MNC',
    interviewerPrompt:
      'Walk me through the complete end-to-end compliance timeline for convening and concluding a Board Meeting under the Companies Act, 2013 and Secretarial Standard-1 (SS-1), including shorter notice.',
    followUps: [
      'What happens if an Independent Director is absent at a Board Meeting convened on shorter notice?',
      'Can a director participate via video conferencing for restricted items today, or was that restriction omitted?'
    ],
    answer: {
      summary:
        'A Board Meeting requires at least 7 clear days notice in writing (plus 2 days if sent by speed post/registered post/courier under SS-1), quorum of 1/3rd of total strength or 2 directors (whichever is higher), draft minutes circulated within 15 days, and final minutes entered within 30 days.',
      statutoryBasis:
        'Section 173 & 118 of Companies Act, 2013; Companies (Meetings of Board and its Powers) Rules, 2014; ICSI Secretarial Standard-1 (SS-1). Note: Rule 4 restricting VC for approval of annual financial statements, Board report, prospectus, merger/amalgamation was omitted via MCA notification dated 15 June 2021.',
      juniorAngle:
        'Verify 7 days notice calculation (exclude date of sending and date of meeting per SS-1), maintain proof of delivery of notice and agenda, capture attendance register signatures, circulate draft minutes within 15 days from conclusion of meeting, record comments within 7 days, enter final minutes in Minutes Book within 30 days, and file MGT-14 within 30 days for Sec 179(3) items (public companies).',
      seniorAngle:
        'Ensure shorter-notice rationale is documented in the notice and minutes. Under Sec 173(3) proviso, if no Independent Director (ID) is present at a shorter-notice meeting, decisions must be circulated to all directors and are final only upon ratification by at least one ID (or majority of directors if the company is not required to have an ID, per SS-1). Also evaluate SEBI LODR Reg 29 prior intimation (2/5 working days) if the company is listed.',
      redFlags:
        'Forgetting the extra 2 days transit time under SS-1 when sending physical notice by post; wrongly claiming VC is still barred for financial statements (Rule 4 was omitted in 2021); forgetting that Sec 179(3) MGT-14 exemption applies only to private companies (subject to Sec 92/137 compliance).'
    },
    freeSource: 'MCA Companies Act 2013 e-Book (Sec 173, 118) & ICSI SS-1 (icsi.edu)'
  },
  {
    id: 'CA-02',
    category: 'Companies Act & Rules',
    subtopic: 'Private Placement vs Preferential Issue (Sec 42 & 62)',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / Tier-1 Law Firm',
    interviewerPrompt:
      'A private company wants to raise Rs. 25 Crore by issuing equity shares to 12 strategic investors. What is the exact statutory sequence under Sections 42 and 62(1)(c), and what single procedural slip makes the entire allotment void or exposes the company to massive penalties?',
    followUps: [
      'Can the company utilize the share application money as soon as it receives it in the bank?',
      'What if the company misses the 60-day allotment deadline or fails to file PAS-3 within 15 days?'
    ],
    answer: {
      summary:
        'You must comply with BOTH Sec 62(1)(c) (Preferential Basis) and Sec 42 (Private Placement): obtain Registered Valuer report, pass Board Resolution and Special Resolution (SR), file MGT-14 BEFORE issuing PAS-4 Offer Letter, open a separate bank account in a scheduled bank, receive funds strictly through banking channels (no cash), allot within 60 days, and file PAS-3 within 15 days of allotment BEFORE utilizing funds.',
      statutoryBasis:
        'Sections 42 & 62(1)(c) of Companies Act, 2013; Rule 14 of Companies (Prospectus and Allotment of Securities) Rules, 2014 (PAS Rules); Rule 13 of Companies (Share Capital and Debentures) Rules, 2014; Forms MGT-14, PAS-4, PAS-5, PAS-3.',
      juniorAngle:
        'Checklist: (1) Valuation report from Registered Valuer (not older than prescribed validity); (2) Check 200-person limit per financial year excluding QIBs & ESOP employees; (3) File MGT-14 for SR before dispatching PAS-4 (Rule 14(8)); (4) Maintain complete record in PAS-5; (5) Ensure money comes ONLY from the subscriber\'s own bank account; (6) Allot within 60 days (else refund within next 15 days, failing which 12% p.a. interest from 60th day); (7) File PAS-3 within 15 days.',
      seniorAngle:
        'Critical traps: (a) Sec 42(4) prohibits utilizing monies raised unless allotment is made AND PAS-3 is filed with ROC! Using funds prior to PAS-3 filing triggers Sec 42(10) penalties (up to amount raised or Rs. 2 Crore, whichever is lower, plus refund with 12% interest); (b) Issuing PAS-4 before MGT-14 filing is a classic ROC adjudication violation u/s 454; (c) If investors are non-residents, integrate FEMA NDI Rules pricing guidelines (CA/Merchant Banker/CMA valuation) and FC-GPR within 30 days on RBI FIRMS portal; (d) Do not advertise or use public media.',
      redFlags:
        'Confusing Sec 42 (manner of private placement) with Sec 62(1)(c) (authority for preferential issue); forgetting the PAS-3 condition precedent before fund utilization; missing the distinction between 15 days for PAS-3 u/s 42 vs 30 days for normal allotments.'
    },
    freeSource: 'MCA e-Book Sec 42 & 62 + PAS Rules 2014 (mca.gov.in)'
  },
  {
    id: 'CA-03',
    category: 'Companies Act & Rules',
    subtopic: 'Directors Disqualification, Vacation & Resignation',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / MNC / Law Firm',
    interviewerPrompt:
      'Company A failed to file its Financial Statements (AOC-4) and Annual Returns (MGT-7) for 3 consecutive financial years. Mr. X is a director in Company A, Company B, and Company C. Explain the exact legal effect on Mr. X across all three companies, and what happens if Mr. X was appointed to Company B AFTER the default occurred.',
    followUps: [
      'Does Mr. X vacate office in Company A itself where the default happened?',
      'What is the difference between resignation under Sec 168 and vacation under Sec 167?'
    ],
    answer: {
      summary:
        'Under Sec 164(2)(a), Mr. X is disqualified for 5 years from being re-appointed in Company A or appointed in any other company. Under Sec 167(1)(a) proviso, he vacates office in ALL other companies (Company B and C), EXCEPT Company A (the defaulting company), so that Company A is not left headless.',
      statutoryBasis:
        'Sections 164(2), 167(1)(a) Proviso, 168 of Companies Act, 2013; Rule 14 of Companies (Appointment and Qualification of Directors) Rules, 2014; Forms DIR-8, DIR-9, DIR-10, DIR-11, DIR-12.',
      juniorAngle:
        'Track annual DIR-8 declarations before every AGM/appointment; if a company defaults for 3 continuous years, it must file DIR-9 within 30 days of failure to file financial statements/annual return. Note that if a director resigns u/s 168, effective date is the later of receipt of notice by company or date specified by director; company files DIR-12 within 30 days, and director may optionally file DIR-11 within 30 days (mandatory if no company response/foreign company scenario).',
      seniorAngle:
        'Nuance on post-default appointment: Under Sec 164(2) proviso, when a person is appointed as a director of a company which is ALREADY in default under Sec 164(2)(a)/(b), they do NOT incur disqualification for a period of 6 months from the date of appointment—giving turnaround directors a 6-month window to cure defaults! Also advise on whether a disqualified director can file DIR-3 KYC (still required to avoid DIN deactivation unless DIN is deactivated) and NCLT/High Court writ remedies if DIN deactivation occurred without natural justice.',
      redFlags:
        'Saying Mr. X vacates office in Company A too (wrong—the 2018 Amendment added the proviso to Sec 167(1)(a) specifically keeping him in the defaulting company); missing the 6-month safe harbor for newly appointed directors in a defaulting company.'
    },
    freeSource: 'MCA Companies Act 2013 Sec 164, 167, 168 & Appointment Rules'
  },
  {
    id: 'CA-04',
    category: 'Companies Act & Rules',
    subtopic: 'Loans & Investments by Company (Sec 185 & 186)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Big 4 / MNC / Law Firm',
    interviewerPrompt:
      'An Indian holding company wants to give an interest-free corporate guarantee and a loan to its wholly-owned subsidiary (WOS), and also give a loan to a sister concern where two directors of the holding company hold 30% equity. Walk me through Sections 185 and 186.',
    followUps: [
      'Can a company give an interest-free loan under Section 186?',
      'What if the wholly-owned subsidiary uses the loan proceeds to fund a step-down subsidiary or unrelated venture?'
    ],
    answer: {
      summary:
        'Sec 185(3)(c) exempts loans/guarantees/securities given by a holding company to its Wholly-Owned Subsidiary (WOS), provided the WOS utilizes the loan for its principal business activities. For the sister concern (where directors hold >=25% voting power, making it a Sec 185(2) entity), a Special Resolution with full explanatory statement disclosures is mandatory AND the loan must be for principal business activities. Under Sec 186, loans/guarantees to WOS are exempt from the 60%/100% Special Resolution threshold (Rule 11), EXCEPT interest rate compliance u/s 186(7) unless specifically exempted.',
      statutoryBasis:
        'Sections 185 & 186 of Companies Act, 2013; Rule 11 & 13 of Companies (Meetings of Board and its Powers) Rules, 2014; Forms MGT-14, MBP-2.',
      juniorAngle:
        'Check MBP-2 register entries within 7 days of making loan/guarantee/investment; check Sec 186(2) limit (higher of 60% of paid-up share capital + free reserves + securities premium, OR 100% of free reserves + securities premium); obtain unanimous Board Resolution u/s 186(5) (not just majority!) and prior approval of Public Financial Institution if any term loan default exists.',
      seniorAngle:
        'Key traps: (1) Interest-free loan u/s 186(7): Sec 186(7) mandates interest NOT lower than prevailing yield of 1, 3, 5 or 10-year Government Security closest to the tenor of the loan! There is NO general WOS exemption from Sec 186(7) (unlike Sec 186(3) SR exemption under Rule 11(1))—though a Corporate Guarantee (which is not a loan) does not attract Sec 186(7) interest rate, Transfer Pricing / Arm\'s Length commission considerations still apply! (2) Check Sec 186(1) two-layer investment subsidiary restriction; (3) Check Sec 188 / SEBI LODR Reg 23 if listed (LODR Reg 23(5)(b) exempts WOS whose accounts are consolidated).',
      redFlags:
        'Claiming Sec 186 exempts interest-free loans to WOS (Rule 11 only exempts Sec 186(3) shareholder approval, NOT Sec 186(7) minimum G-Sec interest rate!); forgetting that Sec 186(5) requires UNANIMOUS consent of all directors present at the Board meeting.'
    },
    freeSource: 'MCA e-Book Sec 185, 186 & Meetings of Board Rules 2014'
  },
  {
    id: 'CA-05',
    category: 'Companies Act & Rules',
    subtopic: 'Related Party Transactions (Sec 188)',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / Listed MNC',
    interviewerPrompt:
      'Explain when Section 188 applies, when it does NOT apply, and how you practically establish "Ordinary Course of Business" and "Arm\'s Length Basis" during an Audit Committee review or Secretarial Audit.',
    followUps: [
      'If a transaction is at Arm\'s Length and in the Ordinary Course of Business, is Audit Committee approval under Section 177 still required?',
      'Which members cannot vote on a Section 188 Special/Ordinary Resolution?'
    ],
    answer: {
      summary:
        'Sec 188(1) covers 7 specific categories of contracts/arrangements with a Related Party (Sec 2(76)). If a transaction is BOTH in the Ordinary Course of Business AND on an Arm\'s Length Basis, Sec 188(1) Board/Shareholder approval does NOT apply; however, Audit Committee approval u/s 177(4)(iv) is STILL mandatory!',
      statutoryBasis:
        'Sections 2(76), 177(4)(iv), 188 of Companies Act, 2013; Rule 15 of Companies (Meetings of Board and its Powers) Rules, 2014; Forms AOC-2, MBP-4, MGT-14 (if SR).',
      juniorAngle:
        'Verify Sec 2(76) Related Party list at start of year using MBP-1 disclosures; check Rule 15(3) monetary thresholds (e.g. sale/purchase >=10% of turnover, leasing >=10% of turnover, services >=10% of turnover, appointment to office of profit >Rs. 2.5 lakh/month); attach Form AOC-2 to Board Report even if nil or mentioning material arm\'s length contracts; maintain MBP-4 register.',
      seniorAngle:
        'Demonstrate evidentiary governance: (a) "Ordinary Course of Business" is tested via MOA objects clause, frequency/historicity, industry practice, revenue vs capital nature; (b) "Arm\'s Length" is tested via Transfer Pricing study (OECD/Income Tax Act methods like CUP/TNMM), 3 competitive third-party quotes, or independent CA/valuation certificate; (c) Note: Under Sec 188(1) second proviso, NO member of the company who is a related party shall vote on the resolution (unless >=90% members are relatives of promoters or are related parties, per third proviso; also exempted for private companies per MCA 2015 notification).',
      redFlags:
        'Saying Audit Committee approval is not needed if it\'s arm\'s length & ordinary course (Sec 177 still applies!); citing old absolute Rs. 100 Cr / Rs. 50 Cr limits that were omitted by 2019 Rule 15 amendment (now purely 10% turnover/net worth tests except Rs. 2.5L/month for office of profit).'
    },
    freeSource: 'MCA e-Book Sec 2(76), 177, 188 & Rule 15 (mca.gov.in)'
  },
  {
    id: 'CA-06',
    category: 'Companies Act & Rules',
    subtopic: 'Managerial Remuneration & Schedule V',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'MNC / Listed Company / Big 4',
    interviewerPrompt:
      'A public company has suffered a net loss this financial year, but its Managing Director was already appointed 2 years ago on a Rs. 3 Crore annual package. Can the company continue paying him Rs. 3 Crore, and what exact steps must the CS take?',
    followUps: [
      'What if the company had defaulted on bank loan interest for 40 days earlier in the year?',
      'How is "Effective Capital" calculated under Schedule V?'
    ],
    answer: {
      summary:
        'If a public company has no profits or inadequate profits, managerial remuneration is capped by Schedule V Part II Section II slabs (based on Effective Capital). However, under Schedule V, a company CAN pay above the slab limits if approved by a Special Resolution (valid up to 3 years), provided there is no continuing default to banks/PFIs/NCD holders (or their prior approval is obtained before the GM) and NRC/Board approve.',
      statutoryBasis:
        'Sections 196, 197, 198, 200 & Schedule V of Companies Act, 2013; Rule 6 & 7 of Companies (Appointment and Remuneration of Managerial Personnel) Rules, 2014; Forms MR-1, MR-2 (for CG approval if Schedule V Part I conditions breached), MGT-14.',
      juniorAngle:
        'Check overall ceiling u/s 197 (11% of Sec 198 net profits; 5% for one MD/WTD, 10% for >1 MD/WTD; 1% for non-exec directors if MD/WTD exists, else 3%). Note that post-2018 Amendment, Central Government approval u/s 197 is no longer required for exceeding Sec 197/Schedule V limits—Special Resolution suffices! Check MR-1 filing within 60 days of appointment/reappointment.',
      seniorAngle:
        'Audit the exact safeguards: (1) Verify whether the original Special Resolution already authorized payment of Rs. 3 Cr as minimum remuneration in the event of loss/inadequacy of profits (typically valid for max 3 years under Schedule V Section II(A)); if not or if 3 years expired, pass a fresh SR with the detailed Schedule V statement (general info, info about appointee, other info, disclosures); (2) Check Sec 197(2)/(3) Proviso: If the company defaulted in payment of dues to any bank/PFI/NCD holder/secured creditor, PRIOR approval of such lender is mandatory BEFORE obtaining SR; (3) If excess remuneration was paid without approval, Sec 197(9)/(10) mandates refund within 2 years unless waived by SR within 2 years (subject to lender prior approval if defaulted).',
      redFlags:
        'Saying Central Government approval is required to pay above Schedule V Part II limits (eliminated by Companies (Amendment) Act, 2017 effective Sept 2018—CG approval via MR-2 is now only for Schedule V Part I disqualifications like age <21 or non-resident status); forgetting prior lender approval in case of default.'
    },
    freeSource: 'MCA Companies Act 2013 Sec 197, 198 & Schedule V'
  },
  {
    id: 'CA-07',
    category: 'Companies Act & Rules',
    subtopic: 'Corporate Social Responsibility (CSR - Sec 135)',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / Listed MNC',
    interviewerPrompt:
      'An MNC subsidiary crossed Rs. 5 Crore net profit in FY 2024-25. Walk me through its CSR obligations in FY 2025-26, including unspent CSR treatment, impact assessment, and set-off of excess spend.',
    followUps: [
      'When is a CSR Committee NOT required even though Section 135 applies?',
      'What is the penalty for failing to transfer unspent CSR money to the Unspent CSR Account or Schedule VII fund?'
    ],
    answer: {
      summary:
        'Sec 135 applies if in the immediately preceding FY, Net Worth >= Rs. 500 Cr, OR Turnover >= Rs. 1,000 Cr, OR Net Profit (computed u/s 198!) >= Rs. 5 Cr. The company must spend >=2% of average Sec 198 net profits of the 3 immediately preceding FYs. Unspent CSR from an "Ongoing Project" goes into a special Unspent CSR Account within 30 days of FY end (and spent within 3 FYs, else transferred to Schedule VII fund within 30 days); non-ongoing unspent CSR must be transferred to a Schedule VII fund within 6 months of FY end.',
      statutoryBasis:
        'Section 135 & Schedule VII of Companies Act, 2013; Companies (CSR Policy) Rules, 2014 (as amended in 2021 & 2022); Form CSR-1 (Implementing Agency registration) & Form CSR-2 (Annual CSR Report).',
      juniorAngle:
        'Verify Implementing Agency has active CSR-1 registration; check 5% cap on Administrative Overheads; file Form CSR-2 as an addendum to AOC-4; check if CSR obligation <= Rs. 50 Lakh (if so, Sec 135(9) waives CSR Committee requirement and Board discharges functions directly).',
      seniorAngle:
        'High-value technical points: (1) Profit trigger is Sec 198 net profit (before tax, excluding overseas branch profits & dividend from other Indian Sec 135 compliant companies), NOT PBT/PAT from financial statements directly; (2) Impact Assessment via independent agency is mandatory if average CSR obligation >= Rs. 10 Cr in 3 immediately preceding FYs, for projects with outlay >= Rs. 1 Cr completed at least 1 year prior (cost capped at 2% of total CSR expenditure or Rs. 50 Lakh, whichever is higher); (3) Excess CSR spend can be set off for up to 3 immediately succeeding FYs via Board resolution, provided excess does not arise from surplus of CSR activities; (4) Sec 135(7) penalty: twice the unspent amount or Rs. 1 Cr (whichever is less) for company, and 1/10th or Rs. 2 Lakh for officer in default!',
      redFlags:
        'Using PAT instead of Sec 198 Net Profit; confusing the 30-day timeline for Ongoing Project Unspent CSR Account with the 6-month timeline for non-ongoing unspent funds; forgetting CSR-1 registration of NGOs.'
    },
    freeSource: 'MCA Sec 135 & Companies (CSR Policy) Rules 2014 + MCA CSR FAQ'
  },
  {
    id: 'CA-08',
    category: 'Companies Act & Rules',
    subtopic: 'Annual Return, Financial Statements & Auditor Rotation',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Big 4 / Secretarial Practice / MNC',
    interviewerPrompt:
      'Give me the exact form numbers, signatories, certification thresholds, and statutory deadlines for Financial Statements (AOC-4), Annual Return (MGT-7 / MGT-7A), and Statutory Auditor appointment/rotation.',
    followUps: [
      'When is Form MGT-8 certification by a Practicing Company Secretary mandatory?',
      'Can an individual audit firm serve two consecutive terms of 5 years?'
    ],
    answer: {
      summary:
        'AOC-4 (or AOC-4 XBRL/CFS) is filed within 30 days of AGM (Sec 137). MGT-7 (or MGT-7A for OPC & Small Companies) is filed within 60 days of AGM (Sec 92). MGT-8 certification by a PCS is required for Listed companies and companies with Paid-up Share Capital >= Rs. 10 Cr OR Turnover >= Rs. 50 Cr. Individual auditors serve 1 term of 5 years; Audit Firms serve max 2 consecutive terms of 5 years (10 years) with 5-year cooling-off.',
      statutoryBasis:
        'Sections 92, 134, 137, 139 of Companies Act, 2013; Companies (Management and Administration) Rules, 2014; Companies (Accounts) Rules, 2014; Forms AOC-4, AOC-4 CFS, AOC-4 XBRL, MGT-7, MGT-7A, MGT-8, ADT-1.',
      juniorAngle:
        'Key details: (1) ADT-1 filed within 15 days of AGM for auditor appointment; (2) If AGM is NOT held, AOC-4 is filed within 30 days of last date AGM ought to have been held (with reasons), and MGT-7 within 60 days of that date; (3) Additional fee for delayed AOC-4/MGT-7 is Rs. 100 per day with NO upper cap! (4) Check XBRL applicability (Listed entities & their Indian subsidiaries, Paid-up capital >= Rs. 5 Cr, or Turnover >= Rs. 100 Cr).',
      seniorAngle:
        'Ensure MGT-7 is signed by a Director AND the Company Secretary (or PCS if no CS); for Small Company/OPC, MGT-7A is signed by CS or director if no CS. For Auditor Rotation u/s 139(2), verify applicability (Listed companies, Unlisted Public Companies with PSC >= Rs. 10 Cr, Private Companies with PSC >= Rs. 50 Cr, or any company with public borrowings >= Rs. 50 Cr) and check common partners/network firm restrictions under Rule 6.',
      redFlags:
        'Saying MGT-7A applies to all private companies (only OPC & Small Companies: PSC <= Rs. 4 Cr and Turnover <= Rs. 40 Cr); getting ADT-1 (15 days) vs AOC-4 (30 days) vs MGT-7 (60 days) timelines mixed up; forgetting that an individual CA can only do 1 term of 5 years, not 2.'
    },
    freeSource: 'MCA e-Book Sec 92, 137, 139 & Management/Accounts Rules'
  },
  {
    id: 'CA-09',
    category: 'Companies Act & Rules',
    subtopic: 'Significant Beneficial Ownership (SBO - Sec 90)',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / MNC / Law Firm',
    interviewerPrompt:
      'An Indian company is 100% owned by a Singapore holding company, which is 100% owned by a Delaware LLC, whose shares are held equally by 4 unrelated individuals (25% each). Who is the SBO under Section 90, and what if the ultimate parent is a widely-held listed company on NYSE?',
    followUps: [
      'What happens if a suspected SBO refuses to reply to the company\'s BEN-4 notice within 30 days?',
      'Which entities are exempt from SBO identification under Rule 8?'
    ],
    answer: {
      summary:
        'An SBO is an individual who, acting alone or together, holds >=10% indirect (or direct+indirect) shares, voting rights, rights on distributable dividend, or exercises significant influence/control. Each of the 4 individuals holds 25% indirectly in the Indian reporting company (>=10% threshold and majority stake in the chain test), so ALL 4 individuals must be identified as SBOs and file BEN-1, followed by BEN-2 by the company within 30 days.',
      statutoryBasis:
        'Section 90 of Companies Act, 2013; Companies (Significant Beneficial Owners) Rules, 2018 (as amended in 2019); Forms BEN-1, BEN-2, BEN-3 (Register), BEN-4 (Notice).',
      juniorAngle:
        'Company must send BEN-4 notice to every non-individual member holding >=10% shares/voting/dividend rights. SBO files BEN-1 within 90 days (initial) or 30 days of acquiring/changing SBO status. Company files BEN-2 with ROC within 30 days of receipt of BEN-1 and updates BEN-3 Register.',
      seniorAngle:
        'Explain the "Majority Stake" test in SBO Rules Explanation III: for a corporate member, an individual must hold majority stake (>50%) in the member OR in the ultimate holding company of that member. Wait—check the trap in the prompt! If 4 unrelated individuals hold 25% EACH in the Delaware LLC (ultimate holding company), NONE of them holds >50% ("majority stake") in the Delaware LLC unless they are "acting together"! Thus, strictly under the corporate majority-stake rule, if they are truly unrelated and NOT acting together, none holds a majority stake, so the Senior Managing Official (SMO) of the reporting company/holding entity is recorded (and if no SBO exists, BEN-2 reporting is evaluated carefully—check recent ROC adjudication orders like LinkedIn/Leixir where ROC scrutinized "significant influence or control" by parent CEO/directors!). If the ultimate parent is an SEC/regulated listed company or pooled investment vehicle in a FATF jurisdiction, check Rule 8 exemptions (note: foreign listed entities do NOT get a blanket Rule 8 exemption unless specific SEBI/regulated vehicle conditions apply—a huge Big 4 trap!).',
      redFlags:
        'Blindly multiplying 25% x 100% without applying the "Majority Stake (>50%)" rule for corporate chains; assuming foreign NYSE-listed parents are automatically exempt under Rule 8 (Rule 8(b) exempts Indian-government entities or SEBI-registered/FATF-regulated investment vehicles, NOT ordinary foreign listed corporations); forgetting NCLT application u/s 90(7) within 15 days if BEN-4 goes unanswered.'
    },
    freeSource: 'MCA Sec 90 & SBO Rules 2018/2019 + ROC Adjudication Orders (mca.gov.in)'
  },
  {
    id: 'CA-10',
    category: 'Companies Act & Rules',
    subtopic: 'General Meetings, Postal Ballot & E-Voting (SS-2)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Listed Company / Big 4',
    interviewerPrompt:
      'What is the notice period for an AGM/EGM, when is remote e-voting mandatory, and which items MUST be transacted only via Postal Ballot (with e-voting option)?',
    followUps: [
      'Can a listed company conduct Postal Ballot items at a regular AGM/EGM if it provides e-voting?',
      'What is the Scrutinizer\'s timeline for submitting the e-voting/poll report?'
    ],
    answer: {
      summary:
        'General Meeting requires at least 21 clear days notice (exclude date of dispatch + 2 days if by post under SS-2 + date of meeting). Remote e-voting is mandatory for every Listed company and every company having >=1,000 members (Sec 108 & Rule 20). Sec 110 & Rule 22 list 10 mandatory Postal Ballot items (e.g., alteration of object clause, shifting RO outside state, buyback, Sec 180(1)(a) sale of undertaking), EXCEPT companies required to provide e-voting u/s 108 CAN transact those items at a General Meeting with e-voting (Sec 110(1) proviso!).',
      statutoryBasis:
        'Sections 101, 102, 108, 109, 110, 121 of Companies Act, 2013; Rules 20 & 22 of Companies (Management and Administration) Rules, 2014; Secretarial Standard-2 (SS-2); Form MGT-15 (Listed AGM Report).',
      juniorAngle:
        'Key numbers: (1) Shorter notice consent: 95% of members entitled to vote for AGM; for EGM, majority in number representing >=95% of paid-up voting capital; (2) Quorum u/s 103 (Public Co): 5 (<=1,000 members), 15 (>1,000 to <=5,000), 30 (>5,000); Private Co: 2; (3) E-voting remains open for >=3 days and closes at 5:00 PM on the day preceding GM; (4) Listed company files MGT-15 within 30 days of AGM; (5) Scrutinizer submits consolidated report within 3 days of conclusion of GM (2 working days under SEBI LODR Reg 44!).',
      seniorAngle:
        'Point out the Sec 110(1) Proviso inserted in 2018: Companies that provide remote e-voting u/s 108 (like listed entities) do NOT need a separate Postal Ballot if they place the item at a General Meeting where e-voting is provided—except Ordinary Business cannot be done via Postal Ballot anyway. Also know the difference between Cut-off Date (max 7 days before GM for e-voting) and Book Closure / Record Date (LODR Reg 42: 7 working days prior notice, 3 working days for certain actions post-2024 amendments).',
      redFlags:
        'Saying listed companies cannot pass Rule 22 items in an AGM/EGM (Sec 110(1) proviso explicitly permits it when e-voting is provided); confusing 21 clear days with 21 calendar days; missing MGT-15 filing for listed companies.'
    },
    freeSource: 'MCA Sec 101-121, Management & Admin Rules 2014 & ICSI SS-2'
  },
  {
    id: 'CA-11',
    category: 'Companies Act & Rules',
    subtopic: 'Compromises, Arrangements & Fast-Track Mergers (Sec 230-233)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Big 4 M&A / Law Firm',
    interviewerPrompt:
      'A holding company wants to merge its wholly-owned subsidiary into itself. Compare the NCLT route (Sec 230-232) versus the Fast-Track Merger route (Sec 233). Why might a Big 4 still advise NCLT over Sec 233 in some cases?',
    followUps: [
      'What is the threshold of creditor and shareholder approval under Section 233 versus Section 230?',
      'Which form is used for filing the RD / NCLT merger order with ROC?'
    ],
    answer: {
      summary:
        'Sec 233 Fast-Track Merger (approved by Regional Director, no NCLT) applies only to mergers between 2+ Small Companies, Holding & Wholly-Owned Subsidiary (WOS), or Start-up companies (per Rule 25). Sec 233 requires approval of members holding >=90% of total number of shares AND creditors representing 9/10ths (90%) in value, whereas Sec 230-232 NCLT route requires majority in number representing 3/4ths (75%) in value of those present and voting.',
      statutoryBasis:
        'Sections 230, 232, 233 of Companies Act, 2013; Companies (Compromises, Arrangements and Amalgamations) Rules, 2016 (Rule 25); Forms CAA-9, CAA-10 (Solvency Declaration), CAA-11, CAA-12, INC-28.',
      juniorAngle:
        'Sec 233 sequence: (1) File CAA-9 notice inviting objections to ROC & OL (30 days); (2) File CAA-10 Declaration of Solvency before GM; (3) Convene GM (90% total shares) and Creditors meeting (90% in value, or written consent); (4) File CAA-11 with RD within 7 days of meeting; (5) RD issues confirmation in CAA-12 (note 2023 amendment timelines: 15-60 days deemed approval mechanics); (6) File INC-28 within 30 days.',
      seniorAngle:
        'Why Big 4 sometimes prefer NCLT Sec 230-232 over Sec 233: (a) Sec 233 requires 90% of TOTAL shares/creditors (not just present & voting!), making it very hard if shareholders/creditors are fragmented or unresponsive; (b) If RD receives any objection from ROC/OL or deems it not in public interest, RD refers it to NCLT u/s 233(5), wasting months; (c) Complex demergers or non-WOS group restructurings or listed entities involving SEBI NOC under LODR Reg 37 generally go through NCLT; (d) Always verify Stamp Duty implications on NCLT/RD orders across states and Income Tax Act Sec 2(1B) tax neutrality.',
      redFlags:
        'Saying Sec 233 needs 75% present & voting (wrong—Sec 233 demands 90% of total shares & 9/10ths in value of creditors!); thinking listed subsidiaries other than WOS can use Sec 233.'
    },
    freeSource: 'MCA Sec 230-233 & CAA Rules 2016'
  },
  {
    id: 'CA-12',
    category: 'Companies Act & Rules',
    subtopic: 'Buyback of Shares (Sec 68) & Reduction of Capital (Sec 66)',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / MNC / Law Firm',
    interviewerPrompt:
      'An unlisted MNC subsidiary has huge idle cash and wants to repatriate funds to its foreign parent. Compare Buyback u/s 68, Capital Reduction u/s 66, and Dividend u/s 123 from a Companies Act, timeline, and tax/FEMA perspective.',
    followUps: [
      'What is the maximum buyback limit via Board Resolution versus Special Resolution?',
      'What is the cooling-off period after a buyback under Section 68?'
    ],
    answer: {
      summary:
        'Dividend u/s 123 is fastest (Board for Interim, AGM for Final) but requires positive free reserves/current profits and triggers withholding tax. Buyback u/s 68 allows returning up to 25% of paid-up capital + free reserves (10% of paid-up equity + free reserves via Board Resolution) without NCLT, subject to 2:1 post-buyback debt-equity ratio and 1-year cooling-off. Capital Reduction u/s 66 has no 25% cap and can wipe out accumulated losses or return excess capital, but takes 4-8 months via NCLT.',
      statutoryBasis:
        'Sections 66, 68, 69, 70, 123 of Companies Act, 2013; Rule 17 of Share Capital & Debentures Rules, 2014; NCLT (Procedure for Reduction of Share Capital) Rules, 2016; Forms SH-8, SH-9, SH-10, SH-11, SH-15, MGT-14, RSC-1.',
      juniorAngle:
        'Buyback checklist: (1) AOA authorization; (2) Board/SR (max 25% in a FY); (3) File SH-8 Letter of Offer + SH-9 Declaration of Solvency (verified by affidavit) with ROC before dispatch; (4) Open separate bank account; (5) Complete buyback within 1 year of resolution; (6) Extinguish shares within 7 days of completion; (7) Transfer nominal value to CRR u/s 69; (8) File SH-11 within 30 days + SH-15 certificate signed by 2 directors (including MD) and PCS; (9) Maintain SH-10 register.',
      seniorAngle:
        'Strategic structuring points: (1) Post-Finance (No. 2) Act 2024 (effective Oct 1, 2024), buyback proceeds are taxed as deemed dividend in the hands of shareholders (with cost of acquisition treated as capital loss), completely changing MNC repatriation math compared to Dividend; (2) Under Sec 68(2)(g), NO further offer of buyback within 1 year from closure of preceding buyback, and under Sec 68(8), NO further issue of same kind of shares within 6 months (except bonus, ESOP, sweat equity, conversion); (3) Check FEMA NDI Rules pricing cap (cannot buyback from non-resident ABOVE fair market value!).',
      redFlags:
        'Forgetting that 10% Board limit is only on PAID-UP EQUITY + free reserves (whereas 25% SR limit is on total paid-up capital including preference + free reserves); missing the 6-month bar on fresh issue and 1-year bar on next buyback.'
    },
    freeSource: 'MCA Sec 66, 68, 123 & Share Capital Rules 2014'
  },
  {
    id: 'CA-13',
    category: 'Companies Act & Rules',
    subtopic: 'Charges, Deposits & IEPF (Sec 73-77, 124-125)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Big 4 / Corporate CS',
    interviewerPrompt:
      'What are the strict timelines and condonation limits for Charge registration (CHG-1), what happens when a Dividend remains unpaid for 30 days and 7 years, and when is DPT-3 required?',
    followUps: [
      'Can ROC condone delay in filing CHG-1 beyond 120 days from creation of charge?',
      'Do shares also get transferred to IEPF along with the 7-year unpaid dividend?'
    ],
    answer: {
      summary:
        'CHG-1 (creation/modification of charge) must be filed within 30 days; ROC may allow +30 days (up to 60 days) on additional fees, and further +60 days (up to 120 days total) on ad valorem fees—beyond 120 days, ROC CANNOT condone and Sec 87 Central Govt (RD) condonation via CHG-8 is required. Unpaid dividend transfers to Unpaid Dividend Account within 7 days after 30 days of declaration; after 7 years, both unpaid dividend AND underlying shares (if dividend unclaimed for 7 consecutive years) transfer to IEPF. DPT-3 is filed annually by June 30 for deposits and exempted deposits.',
      statutoryBasis:
        'Sections 73-76, 77, 87, 124, 125 of Companies Act, 2013; Companies (Registration of Charges) Rules, 2014; Companies (Acceptance of Deposits) Rules, 2014 (Rule 16); IEPF Rules, 2016; Forms CHG-1, CHG-4, CHG-8, DPT-3, IEPF-1, IEPF-2, IEPF-4, IEPF-5.',
      juniorAngle:
        'Key timelines: (1) CHG-4 (satisfaction of charge): 30 days (condonable up to 300 days by ROC u/s 82); (2) Deposit of declared dividend into separate bank account: within 5 days of declaration (Sec 123(4)); (3) Transfer to Unpaid Dividend A/c: within 7 days of expiry of 30 days; (4) IEPF-2 within 60 days of AGM; (5) IEPF-1 within 30 days of due date for transfer to IEPF; (6) DPT-3 by June 30 every year (even if only "exempted deposits" like director loans or inter-corporate borrowings exist!).',
      seniorAngle:
        'Crucial nuance on CHG-1 & Insolvency: Under Sec 77(3), an unregistered charge is VOID against the Liquidator and any creditor under IBC/winding up! Also, for IEPF-4 share transfer, if a shareholder has claimed dividend in even 1 of the 7 consecutive years, their shares are NOT transferred to IEPF. For DPT-3, watch out for "advance from customers" remaining unadjusted beyond 365 days—it automatically turns into a "Deposit" under Rule 2(1)(c)(xii), triggering severe Sec 73/76 violations!',
      redFlags:
        'Saying CHG-1 can be condoned up to 300 days (that old limit was cut to 60+60=120 days by Companies Amendment 2019; 300 days remains only for CHG-4 satisfaction!); ignoring customer advances >365 days in DPT-3.'
    },
    freeSource: 'MCA Sec 77, 82, 124, 125 & Charge/Deposit/IEPF Rules'
  },
  {
    id: 'CA-14',
    category: 'Companies Act & Rules',
    subtopic: 'Adjudication, Compounding & Strike-Off (Sec 454, 441, 248)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Big 4 / Law Firm',
    interviewerPrompt:
      'Your company missed filing MGT-14 and had a shortfall in CSR/Independent Director count last year, and has just received a Show Cause Notice from the ROC under Section 454. Explain the difference between Adjudication (Sec 454) and Compounding (Sec 441), and your strategy to minimize penalty.',
    followUps: [
      'Can an adjudication order of ROC be appealed, and before whom?',
      'When can a company invoke Section 446B (lesser penalties)?'
    ],
    answer: {
      summary:
        'Adjudication u/s 454 applies to civil "penalties" (decided by ROC as Adjudicating Officer, appealable to Regional Director within 60 days in Form ADJ). Compounding u/s 441 applies to "offences" punishable with fine (or fine/imprisonment in alternative) decided by RD (up to Rs. 25 Lakh max fine) or NCLT (above Rs. 25 Lakh). Since the 2018 & 2020 Amendments decriminalized most technical defaults into civil penalties, ROC Adjudication u/s 454 is now the primary enforcement mechanism.',
      statutoryBasis:
        'Sections 441, 446B, 454 of Companies Act, 2013; Companies (Adjudication of Penalties) Rules, 2014 (as amended, including e-Adjudication Rules 2024); Forms GNL-1, ADJ.',
      juniorAngle:
        'Respond to SCN within the stipulated timeline (typically 15-30 days); rectify the underlying non-compliance BEFORE the adjudication hearing (e.g., file overdue forms, appoint ID); check if default qualifies for zero penalty under Sec 454(3) proviso (if rectified prior to or within 30 days of SCN for specific Sec 92/137 defaults? Wait—check exact applicability of Sec 454(3) proviso!).',
      seniorAngle:
        'Strategic defense: (1) Check Sec 446B (Lesser Penalties): If the company is an OPC, Small Company, Start-up, or Producer Company, penalty CANNOT exceed 50% of prescribed penalty, subject to max Rs. 2 Lakh for company and Rs. 1 Lakh for officer in default; (2) Check Sec 454(3) Proviso: If penalty is for default in Sec 92(4) or Sec 137(1)/(2) and default is rectified PRIOR to or within 30 days of issue of notice by AO, NO penalty shall be imposed; (3) Argue Rule 3(12) mitigating factors (size of company, injury to public interest, nature of default, absence of mala fide, voluntary rectification) and identify the exact "Officer in Default" u/s 2(60) so non-executive/IDs are protected u/s 149(12)!',
      redFlags:
        'Filing a Compounding application (GNL-1 u/s 441) for a Section that only carries a "Penalty" (like Sec 117(2) or Sec 92(5))—compounding does NOT apply to civil penalties, only to criminal offences carrying "fine"!'
    },
    freeSource: 'MCA Sec 441, 446B, 454 & Adjudication of Penalties Rules'
  },
  {
    id: 'CA-15',
    category: 'Companies Act & Rules',
    subtopic: 'Secretarial Audit (Sec 204) & Board Report (Sec 134)',
    level: 'Both (Multi-Level)',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Big 4 / Listed MNC',
    interviewerPrompt:
      'When is Secretarial Audit in Form MR-3 mandatory, who appoints the Secretarial Auditor, and how does it interact with SEBI LODR Regulation 24A?',
    followUps: [
      'What must the Board of Directors do if the Secretarial Auditor gives a qualification in MR-3?',
      'What are the recent SEBI LODR changes regarding appointment and tenure of Secretarial Auditors?'
    ],
    answer: {
      summary:
        'Under Sec 204, Secretarial Audit (Form MR-3) is mandatory for: (a) Every Listed Company, (b) Every Public Company with Paid-up Share Capital >= Rs. 50 Cr OR Turnover >= Rs. 250 Cr, and (c) Every Company (including Private) having outstanding loans/borrowings from banks or PFIs >= Rs. 100 Cr. It must be conducted by a Practicing Company Secretary (PCS) appointed by the Board (and for Listed Entities under recent LODR Reg 24A amendments, approved by Shareholders at AGM for 5-year blocks!).',
      statutoryBasis:
        'Sections 134(3)(f), 179(3)(k), 204 of Companies Act, 2013; Rule 9 of Companies (Appointment and Remuneration of Managerial Personnel) Rules, 2014; SEBI LODR Reg 24A; Form MR-3, MGT-14.',
      juniorAngle:
        'Check threshold triggers as on last date of latest audited financial statements; file MGT-14 for Board Resolution appointing Secretarial Auditor (public companies u/s 179(3) + Rule 8); annex MR-3 to the Board Report; ensure Board Report gives full explanation/comments u/s 134(3)(f)(ii) for every qualification, reservation, or adverse remark in MR-3.',
      seniorAngle:
        'Explain the dual regime for Listed Entities: (1) MR-3 under Sec 204 (annexed to Board Report) + Reg 24A(1) requiring Secretarial Audit for the listed entity AND its Material Unlisted Subsidiaries incorporated in India; (2) Annual Secretarial Compliance Report (ASCR) under Reg 24A(2) specifically covering SEBI compliance, filed with Stock Exchanges within 60 days from end of FY; (3) Highlight SEBI LODR Third Amendment (Dec 2024): Listed entities must now appoint an individual PCS for max 1 term of 5 consecutive years (or PCS firm for max 2 terms of 5 consecutive years) with shareholder approval at AGM, peer-reviewed status, and cooling-off/prohibited non-audit services restrictions—mirroring Statutory Auditor rotation!',
      redFlags:
        'Forgetting the Rs. 100 Cr borrowing trigger added by Rule 9(1)(c) (which brings large private companies into Sec 204!); confusing MR-3 (annexed to Board Report) with ASCR (filed with exchanges within 60 days of FY end).'
    },
    freeSource: 'MCA Sec 204 & SEBI LODR Reg 24A (sebi.gov.in)'
  },
  {
    id: 'CA-16',
    category: 'Companies Act & Rules',
    subtopic: 'Board Committees: Audit, NRC, SRC (Sec 177-178)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Listed Company / Public Company / Big 4',
    interviewerPrompt:
      'Compare the applicability thresholds, minimum strength, and Independent Director requirements for Audit Committee and NRC under the Companies Act, 2013 versus SEBI LODR.',
    followUps: [
      'Can the Chairperson of the company be a member of NRC?',
      'Does a wholly-owned unlisted public subsidiary need an Audit Committee and NRC?'
    ],
    answer: {
      summary:
        'Under Sec 177 & 178 (Rule 6 of Meetings of Board Rules + Rule 4 of Appointment Rules), Audit Committee & NRC apply to: Listed Public Companies and Unlisted Public Companies with PSC >= Rs. 10 Cr OR Turnover >= Rs. 100 Cr OR aggregate loans/debentures/deposits > Rs. 50 Cr. Under Companies Act, Audit Committee requires >=3 directors with majority Independent Directors; NRC requires >=3 non-executive directors with >=1/2 IDs. Under SEBI LODR (Reg 18 & 19), Audit Committee & NRC require at least 2/3rds IDs and an ID Chairperson!',
      statutoryBasis:
        'Sections 177, 178 of Companies Act, 2013; Rule 4 of Appointment & Qualification of Directors Rules, 2014; Rule 6 of Meetings of Board Rules, 2014; SEBI LODR Regulations 18, 19, 20.',
      juniorAngle:
        'Remember: (1) Under Sec 178(1) Proviso, the Chairperson of the company (whether executive or non-executive) MAY be appointed as a member of NRC, but CANNOT chair NRC; (2) SRC (Stakeholders Relationship Committee) u/s 178(5) applies to any company with >1,000 shareholders, debenture-holders, deposit-holders and any other security holders at any time during a FY (chaired by a non-executive director); (3) Audit Committee Chairperson need NOT be an ID under Companies Act, but MUST be an ID under SEBI LODR Reg 18(1)(d).',
      seniorAngle:
        'Crucial Exemption Trap: Under Rule 4(2) of Appointment of Directors Rules (read with Rule 6 of Meetings of Board Rules), an unlisted public company that is a Joint Venture, Wholly-Owned Subsidiary (WOS), or Dormant Company is EXEMPT from appointing Independent Directors—and consequently exempt from constituting Audit Committee and NRC under Companies Act! Also, under SEBI LODR Reg 18/19, check the 2/3rd ID composition rule and mandatory meeting counts (Audit Committee: at least 4 times a year with max 120-day gap; NRC & SRC: at least once a year).',
      redFlags:
        'Mixing up "> Rs. 50 Cr" (strictly exceeding Rs. 50 Cr for borrowings) with ">= Rs. 10 Cr PSC / >= Rs. 100 Cr Turnover"; forgetting the WOS/JV exemption from IDs, Audit Committee, and NRC.'
    },
    freeSource: 'MCA Sec 177, 178 & SEBI LODR Reg 18-20'
  },
  {
    id: 'CA-17',
    category: 'Companies Act & Rules',
    subtopic: 'Oppression & Mismanagement (Sec 241-244)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Law Firm / Big 4 Dispute Advisory',
    interviewerPrompt:
      'A 12% minority shareholder in an unlisted joint venture company accuses the 88% majority group of siphoning funds through a promoter-owned vendor and illegally diluting him via a rights issue. What are his remedies under Sections 241-244, and how does the majority defend?',
    followUps: [
      'What is the eligibility threshold under Section 244, and can NCLT waive it?',
      'Does a single act of illegal allotment qualify as "oppression"?'
    ],
    answer: {
      summary:
        'Under Sec 241 read with Sec 244, a member holding >=1/10th of issued share capital (or 100 members or 1/10th of total number of members, whichever is less) can petition NCLT for oppression and mismanagement (or apply for a waiver under Sec 244(1) proviso, per Cyrus Investments v. Tata Sons). A rights issue done solely to dilute a minority shareholder without genuine capital need (proper purpose test) or siphoning via RPTs can be set aside by NCLT under Sec 242.',
      statutoryBasis:
        'Sections 241, 242, 244, 245 (Class Action) of Companies Act, 2013; NCLT Rules, 2016; Landmark Precedents: Needle Industries, Cyrus Investments v. Tata Sons, Dale & Carrington.',
      juniorAngle:
        'Verify Shareholding eligibility on the date of filing (10% of ISSUED share capital including preference capital, not just equity, and calls must be paid!); check if AOA has an Arbitration clause (note: statutory oppression/mismanagement remedies u/s 241-242 are generally non-arbitrable before NCLT unless dressed-up contractual dispute).',
      seniorAngle:
        'Boardroom & Litigation Strategy: (1) On Rights Issue dilution: Courts examine "proper purpose" (Needle Industries / Dale & Carrington)—did the company genuinely need funds, was the offer made fairly to all members at uniform price, and was adequate notice given? If the minority chose not to subscribe despite genuine need and fair offer, dilution is valid! (2) On Waiver u/s 244: NCLT assesses whether the applicant has an arguable case, whether the cause is substantial, and whether the shareholding was reduced by the very impugned act; (3) Advise majority on maintaining spotless Sec 188/177 paper trail, independent valuation, and fair exit/buyout options u/s 242(2).',
      redFlags:
        'Saying 10% eligibility is only 10% of equity share capital (Sec 244(1)(a) says "issued share capital of the company"); assuming an arbitration clause automatically ousts NCLT jurisdiction in a genuine Sec 241 petition.'
    },
    freeSource: 'MCA Companies Act 2013 Sec 241-245 & NCLT Orders (nclt.gov.in)'
  },
  {
    id: 'CA-18',
    category: 'Companies Act & Rules',
    subtopic: 'Postal Ballot, Circular Resolution & Inspection Rights',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Corporate Secretarial / Big 4',
    interviewerPrompt:
      'Which Board resolutions CANNOT be passed by Circulation under Section 175? And what happens if 1/3rd of the directors require a circular resolution to be decided at a physical/VC meeting?',
    followUps: [
      'Can a shareholder demand copies of Board Meeting Minutes under Section 119?',
      'What is the maximum gap permitted between two consecutive Board Meetings?'
    ],
    answer: {
      summary:
        'Any item prohibited by the Act (primarily all items under Sec 179(3) & Rule 8, plus Sec 186(5), Sec 188(1), Sec 203(3), etc.) CANNOT be passed by circulation. Under Sec 175(1) Proviso, if not less than 1/3rd of the total number of directors require that any resolution under circulation must be decided at a meeting of the Board, the Chairperson SHALL put the resolution to be decided at a meeting of the Board.',
      statutoryBasis:
        'Sections 118, 119, 173, 175, 179(3) of Companies Act, 2013; Rule 8 of Meetings of Board Rules, 2014; Secretarial Standard-1 (SS-1 Para 6).',
      juniorAngle:
        'Under SS-1 Para 6, give directors up to 7 days from date of circulation to respond to a circular resolution; it is passed when approved by a majority of directors entitled to vote; must be noted at the NEXT Board Meeting and made part of its minutes. A shareholder can inspect and obtain copies of GENERAL MEETING minutes (Sec 119), NOT Board Meeting minutes! Maximum gap between two Board Meetings: 120 days, minimum 4 meetings per calendar year (Sec 173).',
      seniorAngle:
        'Check interested directors under Sec 175: An interested director is NOT entitled to vote on a circular resolution—and note that Sec 174(3) (interested directors >=2/3rd quorum) can also prevent circular passage if the matter requires meeting deliberation. Watch out for Rule 8 items like political contributions (Sec 182), appointing internal/secretarial auditors, and taking note of MBP-1 disclosures.',
      redFlags:
        'Allowing shareholders to inspect Board minutes u/s 119 (only Directors & Statutory/Secretarial Auditors have access to Board minutes, not members!); forgetting to note circular resolutions in the subsequent Board Meeting minutes.'
    },
    freeSource: 'MCA Sec 119, 173, 175, 179 & ICSI SS-1'
  },
  {
    id: 'CA-19',
    category: 'Companies Act & Rules',
    subtopic: 'ESOPs & Sweat Equity (Sec 62(1)(b) & 54)',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / Startup / Listed MNC',
    interviewerPrompt:
      'An Indian subsidiary of a US parent and a fast-growing Indian unlisted company both want to incentivize employees. Compare issuing ESOPs under Rule 12 vs Sweat Equity under Rule 8 of Share Capital Rules, including eligibility exclusions for Promoters.',
    followUps: [
      'Can a Startup grant ESOPs to its Promoters?',
      'What is the minimum vesting period for ESOPs and lock-in period for Sweat Equity?'
    ],
    answer: {
      summary:
        'ESOPs (Sec 62(1)(b) + Rule 12) are options granted to employees/directors with minimum 1-year vesting period (no statutory lock-in post-exercise unless in scheme); Promoters and >10% shareholders are barred UNLESS the company is a DPIIT-recognized Startup (exempted for 10 years from incorporation!). Sweat Equity (Sec 54 + Rule 8) is shares issued at a discount or for non-cash consideration (know-how/IP/value additions) with a mandatory 3-year lock-in and yearly cap of 15% of existing paid-up equity (or Rs. 5 Cr, whichever is higher; overall cap 25% of paid-up equity, 50% for Startups for 10 years).',
      statutoryBasis:
        'Sections 54 & 62(1)(b) of Companies Act, 2013; Rules 8 & 12 of Companies (Share Capital and Debentures) Rules, 2014; SEBI (SBEB & Sweat Equity) Regulations, 2021 (for listed entities).',
      juniorAngle:
        'Check Special Resolution (Ordinary Resolution for Private Companies per 2015 MCA exemption!) for ESOPs; Special Resolution for Sweat Equity (all companies, valid for 12 months); Registered Valuer report required for BOTH IP/value addition AND equity share valuation in Sweat Equity; maintain SH-6 (ESOP Register) and SH-3 (Sweat Equity Register).',
      seniorAngle:
        'Critical distinctions: (1) Under Rule 12, Independent Directors CANNOT get ESOPs, whereas under Rule 8 (Sweat Equity), even a Permanent Employee or Director (including Promoter-Directors!) can receive Sweat Equity with SR approval; (2) If an unlisted company later plans an IPO, verify compliance with SEBI (ICDR) & SEBI (SBEB) norms on pre-IPO ESOP adjustments and Trust vs Direct route; (3) For MNC Indian subsidiaries granting US parent RSUs/ESOPs to Indian employees, ensure FEMA Overseas Investment Rules (OPI) / LRS and Form OPI reporting compliance—a classic MNC CS blind spot!',
      redFlags:
        'Saying Private Companies need Special Resolution for ESOPs (MCA 2015 notification changed it to Ordinary Resolution for Private Companies u/s 62(1)(b)!); forgetting the DPIIT Startup 10-year exemption for Promoters.'
    },
    freeSource: 'MCA Sec 54, 62 & Share Capital Rules 2014'
  },
  {
    id: 'CA-20',
    category: 'Companies Act & Rules',
    subtopic: 'Registers, MOA/AOA Entrenchment & Shifting RO',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Big 4 / Secretarial Firm',
    interviewerPrompt:
      'Explain the exact process and forms to shift a company\'s Registered Office from Mumbai (Maharashtra) to Gurugram (Haryana), and also how Entrenchment Provisions in Articles of Association work under Section 5.',
    followUps: [
      'When is Regional Director approval NOT required even when shifting Registered Office within the same state?',
      'Can a Public Company add an Entrenchment Provision to its existing AOA?'
    ],
    answer: {
      summary:
        'Shifting Registered Office from one State to another (Sec 13(4) + Rule 30 of Incorporation Rules) requires: Board Resolution, Special Resolution (MGT-14), Newspaper ads (INC-26) in English & vernacular at least 14 days before RD hearing, individual notice to creditors/debenture-holders, Form INC-23 application to Regional Director, RD order, and Form INC-28 + INC-22 within 30/60 days. Entrenchment (Sec 5(3)-(5)) makes specific AOA clauses harder to amend than a Special Resolution—requiring all-member consent in a Private Company or Special Resolution in a Public Company, notified via INC-2/INC-7 or MGT-14.',
      statutoryBasis:
        'Sections 5, 12, 13 of Companies Act, 2013; Rules 25, 28, 30 of Companies (Incorporation) Rules, 2014; Forms INC-22, INC-23, INC-26, INC-28, MGT-14.',
      juniorAngle:
        'Four RO shift tiers: (1) Within same city/town: BR + INC-22 (30 days); (2) Outside city limits, same ROC & same State: BR + SR (MGT-14) + INC-22 (30 days); (3) One ROC to another ROC within same State (e.g., Mumbai to Pune): BR + SR + RD approval (INC-23) + INC-28 + INC-22; (4) One State to another State: Sec 13(4) MOA alteration + RD approval (INC-23) + INC-26 + creditor consent/no objection + INC-28 + INC-22.',
      seniorAngle:
        'Watch out for Rule 30(9) traps in Inter-State shifting: RD will NOT approve shifting if any inquiry, inspection, or investigation has been initiated against the company or any prosecution is pending under the Act! Also, in JV/PE investments, investors love Entrenchment provisions in AOA for Affirmative Vote Matters (Reserved Matters) so majority founders cannot strip veto rights via a simple 75% Special Resolution.',
      redFlags:
        'Confusing inter-ROC shift within Maharashtra/Tamil Nadu (Sec 12(5) - no MOA alteration!) with inter-state shift (Sec 13(4) - MOA alteration); missing the unanimous consent rule for Private Company entrenchment amendment u/s 5(4).'
    },
    freeSource: 'MCA Sec 5, 12, 13 & Incorporation Rules 2014'
  }
];
