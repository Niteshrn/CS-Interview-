// Companies Act, 2013, MCA Rules & Secretarial Standards (SS-1 & SS-2)
// Format: Sections Involved -> Step-Wise Procedure -> Amendments (Earlier vs. Now) -> Summary -> Junior/Senior -> Red Flags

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
      sectionsInvolved:
        'Sections 173, 174, 179(3), 118, 117(3)(g) of Companies Act, 2013; Rules 3, 4 (omitted) & 8 of Companies (Meetings of Board and its Powers) Rules, 2014; ICSI Secretarial Standard-1 (SS-1); Form MGT-14.',
      stepByStep: [
        'Draft Notice, Agenda, and Notes on Agenda in consultation with Chairperson/MD; obtain consent of directors if convening at shorter notice (< 7 days).',
        'Dispatch Notice + Agenda at least 7 clear days before meeting (add 2 extra days if sent by speed post/registered post/courier under SS-1; exclude date of dispatch and date of meeting).',
        'Verify Quorum at commencement and throughout meeting: 1/3rd of total strength or 2 directors, whichever is higher (Interested directors excluded u/s 174(3) except private companies with MBP-1 disclosure).',
        'Record Video Conferencing (VC/OAVM) roll call and safeguard proceedings under Rule 3 if directors join electronically.',
        'If shorter-notice meeting has no Independent Director present, circulate decisions to all directors and obtain ratification of at least 1 ID (Sec 173(3) proviso).',
        'Circulate Draft Minutes to all directors within 15 days from conclusion of meeting; collect comments within 7 days.',
        'Enter final Minutes in Minutes Book within 30 days from conclusion of meeting; get Minutes signed by Chairperson of same or next meeting; file MGT-14 within 30 days for Sec 179(3) / Rule 8 items (Public Companies).'
      ],
      amendments: [
        {
          topic: 'Video Conferencing Restricted Items (Rule 4 Omission, June 15, 2021)',
          earlier: 'Rule 4 barred VC/OAVM participation for approving annual financial statements, Board Report, prospectus, Audit Committee accounts consideration, and M&A/amalgamation.',
          now: 'Rule 4 was completely omitted by MCA Notification dated 15 June 2021; directors can participate via VC for ALL Board agenda items.'
        },
        {
          topic: 'MGT-14 Exemption for Private Companies (2015 MCA Exemption)',
          earlier: 'Even private companies had to file Form MGT-14 for Sec 179(3) Board resolutions.',
          now: 'Private companies are exempt from filing MGT-14 u/s 117(3)(g) for Sec 179(3) Board resolutions (subject to compliance u/s 92 & 137).'
        }
      ],
      summary:
        'A Board Meeting requires at least 7 clear days notice (+2 days if by post under SS-1), quorum of 1/3rd or 2 directors (higher), draft minutes circulated within 15 days, and final minutes entered within 30 days.',
      statutoryBasis:
        'Sec 173, 174, 118, 179(3) | Rules 3 & 8 | SS-1 | Form MGT-14 (30 days).',
      juniorAngle:
        'Maintain proof of dispatch of Notice/Agenda/Draft Minutes for 3-8 years as per SS-1; capture attendance register signatures; ensure serial numbering of Board Meetings and proper page numbering of loose-leaf Minutes Books.',
      seniorAngle:
        'Document urgent rationale for shorter notice in both Notice and Minutes. For listed entities, integrate SEBI LODR Reg 29 prior intimation (2 working days / 5 clear days for financial results) and Reg 30 30-minute outcome disclosure.',
      redFlags:
        'Forgetting the extra 2 days transit time under SS-1 for physical post; wrongly claiming Rule 4 still restricts VC for approving financial statements.'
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
      sectionsInvolved:
        'Sections 42, 62(1)(c), 117, 56(4) of Companies Act, 2013; Rule 14 of Companies (PAS) Rules, 2014; Rule 13 of Companies (Share Capital and Debentures) Rules, 2014; Forms MGT-14, PAS-4, PAS-5, PAS-3, SH-1.',
      stepByStep: [
        'Check AOA authorization and Authorized Share Capital adequacy (increase u/s 61 + SH-7 if needed); verify 200-person annual cap (excluding QIBs and ESOP employees).',
        'Obtain Valuation Report from a Registered Valuer (plus FEMA DCF/valuation certificate if any investor is non-resident).',
        'Convene Board Meeting to approve offer, list of identified persons (recorded in Form PAS-5), valuation price, draft PAS-4, and call EGM.',
        'Send 21 clear days EGM notice (or shorter notice with 95% consent); pass Special Resolution u/s 42 & 62(1)(c) (valid 12 months under Rule 13).',
        'CRITICAL STEP: File Form MGT-14 with ROC BEFORE dispatching Form PAS-4 Offer Letter to any investor (Rule 14(8)).',
        'Open a separate bank account in a scheduled bank; dispatch serially numbered PAS-4 (within 30 days of recording names); receive subscription money ONLY from each subscriber\'s own bank account.',
        'Allot shares via Board Resolution within 60 days of receiving application money (else refund within next 15 days, or pay 12% p.a. interest from 60th day).',
        'File Return of Allotment in Form PAS-3 within 15 days of allotment — DO NOT utilize funds until allotment is made AND PAS-3 is filed (Sec 42(4)); issue share certificates/demat credit (Rule 9B!) within 2 months.'
      ],
      amendments: [
        {
          topic: 'Fund Utilization Bar & MGT-14 Pre-Condition (Companies Amendment Act, 2017 / 2018 Rules)',
          earlier: 'Earlier, Form PAS-4 had to be filed with ROC within 30 days of circulation alongside PAS-5, and PAS-3 deadline was 30 days.',
          now: 'PAS-4 filing with ROC was removed, but MGT-14 MUST be filed BEFORE circulating PAS-4; PAS-3 deadline was cut from 30 days to 15 days; and Sec 42(4) strictly bars using funds until BOTH allotment and PAS-3 filing are completed.'
        },
        {
          topic: 'Mandatory Demat Issue for Non-Small Private Companies (PAS Rule 9B, Oct 2023)',
          earlier: 'Private companies could freely issue physical share certificates (Form SH-1) on private placement.',
          now: 'Private companies other than Small Companies (and ALL subsidiaries/holding companies!) must obtain ISIN and issue securities ONLY in demat form under Rule 9B.'
        }
      ],
      summary:
        'Comply with both Sec 62(1)(c) and Sec 42: Valuation -> Board & Special Resolution -> MGT-14 BEFORE PAS-4 -> Separate Bank Account -> Allot within 60 days -> File PAS-3 within 15 days BEFORE utilizing funds.',
      statutoryBasis:
        'Sec 42, 62(1)(c) | PAS Rule 14 & Rule 9B | Share Capital Rule 13 | Forms MGT-14, PAS-4, PAS-5, PAS-3.',
      juniorAngle:
        'Double-check bank statements to verify subscription money came solely from the allottee\'s own bank account (never cash or third-party account); keep PAS-5 complete record in company custody.',
      seniorAngle:
        'Using funds before PAS-3 filing triggers Sec 42(10) penalty up to amount raised or Rs. 2 Cr (whichever is lower) plus refund with 12% interest. For foreign investors, synchronize the 60-day FEMA NDI allotment clock and file FC-GPR within 30 days.',
      redFlags:
        'Circulating PAS-4 before filing MGT-14; spending share application money right after allotment without waiting for PAS-3 filing; ignoring Rule 9B demat requirement.'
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
      sectionsInvolved:
        'Sections 164(2), 167(1)(a) Proviso, 168 of Companies Act, 2013; Rule 14 of Companies (Appointment and Qualification of Directors) Rules, 2014; Forms DIR-8, DIR-9, DIR-10, DIR-11, DIR-12.',
      stepByStep: [
        'Check whether Company A defaulted in filing Financial Statements OR Annual Returns for ANY continuous period of 3 financial years u/s 164(2)(a).',
        'On completion of the 3rd year default, Company A must file Form DIR-9 with ROC within 30 days reporting names/DINs of defaulting directors.',
        'Mr. X becomes disqualified u/s 164(2) for 5 years from being re-appointed in Company A or appointed in any other company.',
        'Apply Sec 167(1)(a) Proviso: Mr. X immediately vacates office in Company B and Company C (file DIR-12 in B and C), EXCEPT in Company A (the defaulting company) so Company A can cure its defaults.',
        'Check appointment timing for Company B: If Mr. X was appointed to a company ALREADY in default u/s 164(2), Sec 164(2) Proviso grants a 6-month cooling/grace period before disqualification attaches.',
        'Verify DIR-8 annual declarations before every AGM/appointment; file DIR-10 if applying for removal of disqualification after 5 years.'
      ],
      amendments: [
        {
          topic: 'Non-Vacation in Defaulting Company & 6-Month Grace Period (Companies Amendment Act, 2017)',
          earlier: 'Before 2018, Sec 167(1)(a) caused directors to vacate office in ALL companies including the defaulting company, leaving defaulting companies with zero directors; and incoming directors immediately inherited disqualification.',
          now: 'Sec 167(1)(a) Proviso keeps the director in the defaulting company (Company A) while vacating other companies (B & C); Sec 164(2) Proviso gives newly appointed directors 6 months from appointment to cure existing defaults.'
        }
      ],
      summary:
        'Mr. X is disqualified for 5 years u/s 164(2) and vacates office in Company B & C u/s 167(1)(a) proviso, EXCEPT in Company A (the defaulting company). A new director appointed to an already-defaulting company gets a 6-month safe harbor.',
      statutoryBasis:
        'Sec 164(2), 167(1)(a), 168 | Appointment Rules Rule 14 | Forms DIR-8, DIR-9, DIR-10, DIR-11, DIR-12.',
      juniorAngle:
        'Collect DIR-8 before every annual Board/AGM cycle; remember resignation u/s 168 takes effect on the later of receipt date or specified date (DIR-12 within 30 days by company; DIR-11 optional for resident director).',
      seniorAngle:
        'If ROC deactivates DIN under Rule 11 or flags Sec 164(2) wrongly despite pending condonation/stay, evaluate High Court writ petitions or NCLT revival u/s 252 if struck off. Ensure DIR-3 KYC is kept active where eligible.',
      redFlags:
        'Saying Mr. X vacates office in Company A too; missing the 6-month safe harbor for newly appointed turnaround directors in a defaulting company.'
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
      sectionsInvolved:
        'Sections 185, 186, 179(3)(f), 117, 188 of Companies Act, 2013; Rules 11 & 13 of Companies (Meetings of Board and its Powers) Rules, 2014; SEBI LODR Reg 23; Forms MGT-14, MBP-2.',
      stepByStep: [
        'Test WOS Loan & Guarantee u/s 185(3)(c): Exempt from Sec 185 restriction ONLY if WOS utilizes the loan for its principal business activities (ensure end-use undertaking!).',
        'Test Sister Concern Loan u/s 185(2): Because 2 directors hold >=25% voting power (30%), it is a Sec 185(2) entity -> pass Special Resolution with full explanatory statement + confirm utilization for principal business activities + file MGT-14.',
        'Compute Sec 186(2) limit: Higher of 60% of (Paid-up Share Capital + Free Reserves + Securities Premium) OR 100% of (Free Reserves + Securities Premium). Note Rule 11(1): Loans/guarantees to WOS are excluded from the Sec 186(3) Special Resolution ceiling!',
        'Convene Board Meeting and pass UNANIMOUS Board Resolution of all directors present u/s 186(5) (not majority!).',
        'Obtain prior approval of Public Financial Institution (if any term loan is subsisting AND default exists or limit exceeded).',
        'Check Sec 186(7) interest rate: Loan interest MUST NOT be lower than prevailing 1, 3, 5 or 10-year G-Sec yield closest to tenor (Corporate Guarantee is not a loan, so G-Sec rate does not apply, though Transfer Pricing / RPT arm\'s length applies!).',
        'Update Form MBP-2 Register within 7 days of making loan/guarantee/investment.'
      ],
      amendments: [
        {
          topic: 'Sec 185 Complete Overhaul (Companies Amendment Act, 2017)',
          earlier: 'Sec 185 imposed an absolute ban on loans/guarantees to entities in which directors were interested (exempting only WOS/subsidiary banking loans via Rule 10).',
          now: 'New Sec 185(2) PERMITS loans/guarantees/securities to entities in which directors are interested (except direct loans to directors/relatives/partner firms u/s 185(1)) via Special Resolution + principal business utilization.'
        }
      ],
      summary:
        'WOS loan/guarantee is exempt u/s 185(3)(c) & Rule 11 (from SR ceiling), provided it is used for principal business; Sister concern needs SR u/s 185(2); ALL Sec 186 transactions need unanimous Board consent u/s 186(5) and G-Sec minimum interest u/s 186(7).',
      statutoryBasis:
        'Sec 185, 186 | Meetings of Board Rules Rule 11, 13 | Forms MGT-14, MBP-2.',
      juniorAngle:
        'Verify MBP-2 register entries within 7 days; attach end-use certificate from WOS and sister concern confirming principal business activity utilization.',
      seniorAngle:
        'Watch the two huge traps: (1) Rule 11 only exempts WOS from Sec 186(3) SR limit, NOT from Sec 186(7) minimum G-Sec interest rate (so an interest-free loan to WOS still violates Sec 186(7)!); (2) Check Sec 186(1) max two layers of investment subsidiaries.',
      redFlags:
        'Claiming Sec 186 permits interest-free loans to WOS; forgetting that Sec 186(5) requires UNANIMOUS consent of all directors present at the Board meeting.'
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
      sectionsInvolved:
        'Sections 2(76), 177(4)(iv), 184, 188, 134(3)(h) of Companies Act, 2013; Rule 15 of Companies (Meetings of Board and its Powers) Rules, 2014; Forms MBP-1, MBP-4, AOC-2, MGT-14.',
      stepByStep: [
        'Collect MBP-1 at first Board Meeting of each FY and update master Related Party list u/s 2(76).',
        'Identify whether transaction falls under the 7 contracts listed in Sec 188(1)(a)-(g).',
        'Obtain PRIOR Audit Committee approval u/s 177(4)(iv) (or omnibus approval up to 1 year under Rule 6A) — mandatory EVEN IF arm\'s length & ordinary course!',
        'Test Ordinary Course of Business (MOA objects, frequency, business necessity) AND Arm\'s Length (Transfer Pricing CUP/TNMM study, 3 third-party quotes, independent valuation).',
        'If EITHER test fails, obtain Board approval u/s 188(1) (interested director absent during discussion u/s 184(2) & Rule 15(2)).',
        'Check Rule 15(3) thresholds (e.g., >=10% turnover for sale/purchase/services/leasing, >Rs. 2.5L/month office of profit): if crossed AND not arm\'s length/ordinary course, obtain prior Ordinary Resolution of members (where related-party members cannot vote u/s 188(1) second proviso!).',
        'Enter particulars in Form MBP-4 Register and disclose in Form AOC-2 annexed to Board Report.'
      ],
      amendments: [
        {
          topic: 'Rule 15(3) Threshold Simplification (Nov 2019 Amendment) & Omnibus Ratification',
          earlier: 'Rule 15(3) had dual caps: ">=10% of turnover OR Rs. 100 Crore (whichever is lower)" for goods/services/leasing.',
          now: 'The absolute Rs. 100 Cr / Rs. 50 Cr caps were deleted in Nov 2019—thresholds are now purely 10% of turnover/net worth (except > Rs. 2.5 Lakh/month for office or place of profit).'
        },
        {
          topic: 'Audit Committee Ratification (Companies Amendment Act, 2017)',
          earlier: 'Sec 177 did not explicitly allow Audit Committee ratification of minor inadvertent RPTs.',
          now: 'Sec 177(4)(iv) Proviso allows Audit Committee to ratify RPTs <= Rs. 1 Crore within 3 months (else voidable at Audit Committee\'s option); note Omnibus approval cannot cover sale/disposal of undertaking.'
        }
      ],
      summary:
        'Sec 188(1) Board/Shareholder approval is exempt ONLY when a transaction is BOTH in Ordinary Course AND at Arm\'s Length; however, Audit Committee approval u/s 177(4)(iv) is ALWAYS required.',
      statutoryBasis:
        'Sec 2(76), 177(4)(iv), 188 | Meetings of Board Rule 15 & 6A | Forms AOC-2, MBP-4.',
      juniorAngle:
        'Attach AOC-2 to Board Report for material arm\'s length contracts as well as non-arm\'s length contracts; ensure MBP-4 register is signed at next Board meeting.',
      seniorAngle:
        'Under Sec 188(1) third proviso, if >=90% members are relatives of promoters or related parties, all members CAN vote (and private companies are fully exempt from voting restriction per 2015 MCA notification). Compare this sharply with SEBI LODR Reg 23 where ALL RPs are barred from voting to approve!',
      redFlags:
        'Claiming Audit Committee approval is not needed if arm\'s length & ordinary course; citing deleted Rs. 100 Cr / Rs. 50 Cr limits in Rule 15(3).'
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
      sectionsInvolved:
        'Sections 196, 197, 198, 200, Schedule V (Part I & Part II) of Companies Act, 2013; Rules 6 & 7 of Companies (Appointment and Remuneration of Managerial Personnel) Rules, 2014; Forms MR-1, MR-2, MGT-14.',
      stepByStep: [
        'Compute Net Profits u/s 198 (not book PAT!) to confirm whether profits are nil/inadequate against the 5% / 10% / 11% Sec 197 ceilings.',
        'Check existing appointment resolution: Did the Special Resolution passed 2 years ago expressly authorize Rs. 3 Cr as minimum remuneration in case of loss/inadequacy of profits (valid max 3 years under Schedule V Part II Sec II)?',
        'Verify whether any default occurred in payment of dues to any bank, PFI, NCD holder, or secured creditor: if YES, obtain PRIOR written approval of such lender BEFORE passing the Special Resolution (Sec 197(2)/(3) Proviso).',
        'Obtain NRC recommendation and Board approval for minimum remuneration (or fresh Special Resolution if 3 years expired / SR didn\'t cover loss scenario).',
        'Draft Explanatory Statement u/s 102 + Schedule V Section II(B) disclosures (general info, appointee profile, comparative industry data, reasons for loss, steps taken for turnaround).',
        'Pass Special Resolution at GM and file MGT-14 within 30 days (Note: Form MR-2 Central Govt approval is NOT needed for exceeding Schedule V Part II monetary limits!).',
        'If excess remuneration was paid without valid approval, initiate recovery within 2 years u/s 197(9) unless waived by Special Resolution within 2 years u/s 197(10).'
      ],
      amendments: [
        {
          topic: 'Abolition of Central Government Approval for Excess Remuneration (Companies Amendment Act, 2017 - w.e.f. Sept 12, 2018)',
          earlier: 'Paying above Sec 197 / Schedule V Part II limits required mandatory Central Government approval in Form MR-2.',
          now: 'Central Government approval u/s 197 is completely abolished; a Special Resolution (valid up to 3 years) + prior lender approval (if defaulted) suffices. MR-2 is now only for Schedule V Part I disqualifications (e.g., non-resident or age < 21).'
        },
        {
          topic: 'Non-Executive Directors Minimum Remuneration (Companies Amendment Act, 2020 - w.e.f. Mar 18, 2021)',
          earlier: 'Schedule V Part II Section II covered only Managing Directors / Whole-Time Directors / Managers; Non-Executive Directors (including IDs) could not be paid remuneration during loss/inadequate profits (only sitting fees).',
          now: 'Sec 197(3) & Schedule V were amended to allow paying minimum remuneration to Non-Executive Directors & Independent Directors too during loss/inadequate profits (Rs. 12L to Rs. 24L+ slabs, or higher by SR).'
        }
      ],
      summary:
        'Yes, Rs. 3 Cr can continue if covered by a valid Special Resolution (max 3-year tenure) under Schedule V Part II, subject to prior approval of banks/PFIs/NCD holders if any default occurred.',
      statutoryBasis:
        'Sec 196, 197, 198, Schedule V | Forms MR-1 (60 days), MR-2 (Part I only), MGT-14.',
      juniorAngle:
        'Know the exact Sec 197 ceilings (11% overall; 5% one MD/WTD; 10% >1 MD/WTD; 1% NEDs if MD/WTD exists else 3%) and sitting fees cap (max Rs. 1 Lakh per Board/Committee meeting under Rule 4, excluded from 11%).',
      seniorAngle:
        'Remember Effective Capital formula: Paid-up Share Capital (excl. share application money) + Reserves & Surplus (excl. revaluation reserve) + Long-Term Loans/Deposits repayable after 1 year MINUS Investments (except investment companies), Accumulated Losses & Preliminary Expenses.',
      redFlags:
        'Saying Central Government approval (MR-2) is required to pay above Schedule V Part II limits; forgetting that NEDs/IDs can now also receive minimum remuneration during loss post-2021 amendment.'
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
      sectionsInvolved:
        'Section 135, Section 198 & Schedule VII of Companies Act, 2013; Companies (CSR Policy) Rules, 2014 (amended 2021 & 2022); Forms CSR-1 & CSR-2.',
      stepByStep: [
        'Verify applicability from preceding FY: Net Worth >= Rs. 500 Cr OR Turnover >= Rs. 1,000 Cr OR Net Profit (computed u/s 198!) >= Rs. 5 Cr.',
        'Constitute CSR Committee (3+ directors incl. 1 ID; 2 directors if private/no ID needed) — SKIP if annual CSR obligation <= Rs. 50 Lakh (Sec 135(9) Board discharges directly).',
        'Compute 2% of average Sec 198 Net Profits of 3 immediately preceding FYs; approve Annual Action Plan.',
        'If implementing via NGO/Section 8/Trust/Society, verify active MCA Form CSR-1 registration; cap Administrative Overheads at 5% of total CSR expenditure.',
        'Before FY end (March 31), spend obligation or identify "Ongoing Projects" (max 3 FYs + year of commencement) and set off any prior excess spend (up to 3 FYs via Board resolution).',
        'Within 30 days of FY end (by April 30): transfer unspent Ongoing Project funds to a special "Unspent CSR Account" in a scheduled bank (if still unspent after 3 FYs, transfer to Schedule VII fund within 30 days of 3rd FY end).',
        'Within 6 months of FY end (by Sept 30): transfer unspent NON-ongoing CSR funds directly to a Schedule VII fund.',
        'Obtain CFO certification on CSR utilization, conduct Impact Assessment (if avg CSR obligation >= Rs. 10 Cr for projects >= Rs. 1 Cr completed >=1 yr ago), annex CSR Report to Board Report, and file Form CSR-2.'
      ],
      amendments: [
        {
          topic: 'Mandatory Transfer & Heavy Civil Penalties (2021 CSR Rules Amendment, Jan 22, 2021)',
          earlier: 'Prior to Jan 2021, CSR followed a "comply or explain" model—unspent CSR merely had to be explained in the Board Report without mandatory bank transfer or monetary penalty.',
          now: 'Mandatory transfer to Unspent CSR Account (30 days) or Schedule VII Fund (6 months); Sec 135(7) imposes penalty of TWICE the unspent amount or Rs. 1 Crore (whichever is less) on Company, and 1/10th or Rs. 2 Lakh on Officer in Default.'
        },
        {
          topic: 'CSR-1 Registration & CSR-2 Standalone Filing (2021-2022 Amendments)',
          earlier: 'No central MCA registration for NGOs and no separate e-form CSR-2.',
          now: 'NGOs/agencies must hold CSR-1 registration; Companies must file Form CSR-2 annually as an addendum to AOC-4 (or standalone within prescribed due dates).'
        }
      ],
      summary:
        'Sec 135 triggers at Net Worth >= 500 Cr / TO >= 1,000 Cr / Sec 198 Net Profit >= 5 Cr. Ongoing unspent CSR moves to Unspent CSR Account within 30 days (3-year spend window); non-ongoing unspent moves to Schedule VII fund within 6 months.',
      statutoryBasis:
        'Sec 135, 198, Schedule VII | CSR Policy Rules 2014 (amended 2021/2022) | Forms CSR-1, CSR-2.',
      juniorAngle:
        'Confirm NGO\'s CSR-1 SRN before releasing grants; track the April 30 (30-day) and September 30 (6-month) transfer deadlines strictly.',
      seniorAngle:
        'Remember Sec 135 profit is Sec 198 Net Profit (excluding overseas branch profits & dividend from Sec 135-compliant Indian companies). Also note 2022 CSR Rules change: if a company ceases to meet thresholds for 3 consecutive years? Wait — earlier Rule 3(2) exempted after 3 years, which was OMITTED in Sept 2022? Actually: in Sept 2022 amendment, Rule 3(2) was omitted, meaning if a company has ANY balance in its Unspent CSR Account, it must STILL maintain a CSR Committee and comply with Sec 135(2)-(6) until spent, while applicability itself is tested purely on the immediately preceding FY!',
      redFlags:
        'Using book PAT instead of Sec 198 Net Profit; saying CSR is still "comply or explain" without mandatory transfer; forgetting CSR-1.'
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
      sectionsInvolved:
        'Sections 92, 134, 137, 139, 140 of Companies Act, 2013; Companies (Management and Administration) Rules, 2014; Companies (Accounts) Rules, 2014; Companies (Audit and Auditors) Rules, 2014; Forms AOC-4, MGT-7, MGT-7A, MGT-8, ADT-1.',
      stepByStep: [
        'Board approves Financial Statements u/s 134 (signed by Chairperson if authorized OR 2 directors incl. MD + CEO + CFO + CS).',
        'Hold AGM within 6 months of FY end (by Sept 30); appoint Statutory Auditor u/s 139 (Individual: 1 term of 5 yrs; Audit Firm: max 2 terms of 5 yrs where rotation applies).',
        'Within 15 days of AGM: file Form ADT-1 for Statutory Auditor appointment.',
        'Within 30 days of AGM: file Form AOC-4 / AOC-4 CFS / AOC-4 XBRL (if Listed/Indian subsidiary of listed/PSC >= 5 Cr/TO >= 100 Cr); file MGT-15 if Listed.',
        'Within 60 days of AGM: file Form MGT-7 (or MGT-7A for OPC & Small Company), signed by Director + CS (or PCS if no CS); obtain MGT-8 certification from PCS if Listed OR PSC >= Rs. 10 Cr OR TO >= Rs. 50 Cr.',
        'If AGM not held by due date: file AOC-4 within 30 days and MGT-7 within 60 days of the last date AGM ought to have been held.'
      ],
      amendments: [
        {
          topic: 'Form MGT-7A & Small Company Threshold Expansion (2021 & Sept 2022 Amendments)',
          earlier: 'Small Company limit was PSC <= Rs. 50L/2 Cr & TO <= Rs. 2 Cr/20 Cr, and all companies used MGT-7.',
          now: 'Small Company limit raised to Paid-up Capital <= Rs. 4 Crore AND Turnover <= Rs. 40 Crore (excluding holding/subsidiary/Sec 8/special Act cos); OPC & Small Companies file abridged Form MGT-7A.'
        },
        {
          topic: 'Mandatory Audit Trail & Daily Server Backup (Accounts Rules 2021-2023)',
          earlier: 'Electronic books of account had no mandatory edit-log (audit trail) or daily backup rule.',
          now: 'Accounting software MUST maintain uneditable Audit Trail (edit log) for every transaction (from April 1, 2023), and electronic books must be backed up daily on servers physically located in India.'
        }
      ],
      summary:
        'ADT-1 in 15 days, AOC-4 in 30 days, MGT-7/7A in 60 days of AGM (delayed AOC-4/MGT-7 attracts Rs. 100/day unlimited additional fee). MGT-8 applies to Listed or PSC >= 10 Cr or TO >= 50 Cr.',
      statutoryBasis:
        'Sec 92, 134, 137, 139 | Forms ADT-1, AOC-4, MGT-7/7A, MGT-8, MGT-15.',
      juniorAngle:
        'Check Auditor Rotation applicability: Listed cos, Unlisted Public (PSC >= 10 Cr), Private (PSC >= 50 Cr), or any company with public borrowings >= 50 Cr (5-year cooling-off after 1/2 terms).',
      seniorAngle:
        'Ensure MGT-7 discloses full CSR/RPT/penalty/remuneration details consistently with Board Report & AOC-4; verify no common partner/network firm breach under Audit Rule 6.',
      redFlags:
        'Saying MGT-7A applies to all private companies; confusing ADT-1 (15 days) vs AOC-4 (30 days) vs MGT-7 (60 days); saying individual CA can do 2 terms of 5 years.'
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
      sectionsInvolved:
        'Section 90 of Companies Act, 2013; Companies (Significant Beneficial Owners) Rules, 2018 (amended Feb 2019); Forms BEN-1, BEN-2, BEN-3, BEN-4.',
      stepByStep: [
        'Identify all non-individual members holding >=10% of shares, voting rights, or right to receive distributable dividend in the Indian reporting company.',
        'Send mandatory Form BEN-4 notice to every such corporate/LLP/trust member (even if parent is foreign or listed!).',
        'Apply the Corporate Chain "Majority Stake" test (Rule 2(1)(h) Explanation III): trace up to the individual(s) holding >50% (majority stake) in the member OR in the ultimate holding company, acting alone or together.',
        'Check "Significant Influence or Control" test independently: Even if no individual holds >50% equity (like 4 unrelated 25% owners), verify whether any individual exercises control or significant influence (e.g., parent CEO/board control per recent ROC orders!).',
        'Receive declaration in Form BEN-1 from SBO within 30 days of acquisition/change.',
        'File Form BEN-2 with ROC within 30 days of receipt of BEN-1 and update Form BEN-3 Register.',
        'If member fails to reply to BEN-4 within 30 days (or gives unsatisfactory reply), apply to NCLT u/s 90(7) within 15 days for freezing voting/dividend/transfer rights.'
      ],
      amendments: [
        {
          topic: 'SBO Rules Overhaul (Feb 8, 2019 Amendment) & ROC Enforcement Wave (2024)',
          earlier: 'Original 2018 SBO Rules triggered at 10% indirect multiplication cleanly without an explicit >50% "Majority Stake" corporate chain rule, and lacked clarity on BEN-4 mandatory trigger.',
          now: '2019 Rules introduced the >50% Majority Stake test in the member/ultimate holding company + mandatory BEN-4 notice to >=10% non-individual members; 2024 ROC Adjudication Orders (e.g., LinkedIn/Leixir) strictly penalized companies for failing to examine "control / significant influence" of foreign parent executives!'
        }
      ],
      summary:
        'In a corporate chain, an individual generally needs Majority Stake (>50%) in the member/ultimate holding company—so 4 truly unrelated 25% owners fail the equity majority test UNLESS acting together OR exercising significant influence/control; foreign listed parents are NOT exempt under Rule 8.',
      statutoryBasis:
        'Sec 90 | SBO Rules 2018/2019 | Forms BEN-1, BEN-2, BEN-3, BEN-4.',
      juniorAngle:
        'Track the strict 30-day clocks: SBO -> Company (BEN-1 in 30 days); Company -> ROC (BEN-2 in 30 days); NCLT application u/s 90(7) within 15 days if BEN-4 unanswered.',
      seniorAngle:
        'Rule 8 exemption does NOT cover ordinary foreign NYSE/NASDAQ listed corporations (only Indian Govt entities, SEBI/FATF-regulated pooled investment vehicles, etc.). Always document written Board/CS SBO analysis when recording "No SBO identified" or SMO details.',
      redFlags:
        'Blindly multiplying 25% x 100% without testing the >50% Majority Stake rule; assuming foreign listed parents are exempt under Rule 8; forgetting NCLT application u/s 90(7) within 15 days.'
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
      sectionsInvolved:
        'Sections 96, 100, 101, 102, 103, 108, 109, 110, 121 of Companies Act, 2013; Rules 20 & 22 of Companies (Management and Administration) Rules, 2014; Secretarial Standard-2 (SS-2); Form MGT-15.',
      stepByStep: [
        'Approve Notice & Explanatory Statement (Sec 102), fix Cut-off Date (max 7 days before GM) and E-voting period (>= 3 days, closing at 5:00 PM on day prior to GM), and appoint Scrutinizer.',
        'Dispatch Notice at least 21 clear days prior to GM (+2 days if sent by post under SS-2; exclude dispatch day & meeting day). Shorter notice consent: 95% voting members for AGM; majority in number + >=95% paid-up voting capital for EGM.',
        'Publish newspaper advertisement (English + vernacular) at least 21 days prior to GM (Rule 20/22).',
        'Check Quorum at commencement u/s 103 (Public Co: 5 / 15 / 30 based on <=1,000 / <=5,000 / >5,000 members; Private Co: 2).',
        'Conduct meeting (physical or VC/OAVM per MCA circulars); allow insta-poll/e-voting at venue.',
        'Scrutinizer submits consolidated report within 3 days of conclusion (or within 2 working days for listed entity under SEBI LODR Reg 44(3)).',
        'Enter Minutes within 30 days; file MGT-14 (if SR) and MGT-15 (Listed AGM Report) within 30 days.'
      ],
      amendments: [
        {
          topic: 'Postal Ballot Items Allowed at GM with E-Voting (Companies Amendment Act, 2017 - Sec 110(1) Proviso)',
          earlier: 'Rule 22\'s 10 mandatory Postal Ballot items (object clause change, RO shift outside state, buyback, Sec 180(1)(a) sale of undertaking) could ONLY be passed by Postal Ballot, never at an AGM/EGM.',
          now: 'Under Sec 110(1) Proviso, companies required to provide e-voting u/s 108 (listed cos & >=1,000 members) CAN transact all Rule 22 Postal Ballot items at a General Meeting where e-voting is provided.'
        },
        {
          topic: 'VC/OAVM AGMs & EGMs + Electronic Postal Ballot (MCA Circulars 2020-2024/2025)',
          earlier: 'Physical meetings and physical postal ballot forms were strictly required.',
          now: 'MCA General Circulars permit holding AGMs/EGMs via VC/OAVM and conducting Postal Ballots purely via remote e-voting without physical ballot dispatch (extended periodically through Sept 2025+ circulars).'
        }
      ],
      summary:
        'GM requires 21 clear days notice (+2 days if by post under SS-2). Remote e-voting is mandatory for Listed cos & >=1,000 members; Rule 22 Postal Ballot items CAN be done at a GM if e-voting u/s 108 is provided.',
      statutoryBasis:
        'Sec 101-121 | Management & Admin Rules 20, 22 | SS-2 | Form MGT-15.',
      juniorAngle:
        'Verify Scrutinizer register & e-voting unblock only in presence of 2 independent witnesses; post voting results on company website & Exchange.',
      seniorAngle:
        'Ensure Explanatory Statement u/s 102 discloses all director/KMP/relative financial interests and inspection timings; avoid bundling unrelated items.',
      redFlags:
        'Saying listed companies cannot pass Rule 22 items at an AGM/EGM; confusing 21 clear days with 21 calendar days; missing MGT-15 for listed companies.'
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
      sectionsInvolved:
        'Sections 230, 232, 233 of Companies Act, 2013; Rule 25 of Companies (CAA) Rules, 2016; Forms CAA-9, CAA-10, CAA-11, CAA-12, INC-28.',
      stepByStep: [
        'Verify eligibility u/s 233: Merger must be between 2+ Small Companies, Holding & Wholly-Owned Subsidiary (WOS), or Start-up cos (Rule 25).',
        'Draft Scheme of Amalgamation, obtain Board approval, and file Form CAA-9 notice inviting objections/suggestions with ROC and Official Liquidator (30 days window).',
        'File Declaration of Solvency in Form CAA-10 with ROC of each merging company BEFORE convening meetings.',
        'Convene General Meeting (approve by members holding >=90% of TOTAL number of shares) and Creditors Meeting (approve by majority representing 9/10ths in value — or written consent of 90% in value).',
        'Within 7 days of meeting conclusion, file Scheme & meeting results in Form CAA-11 with Regional Director (RD), ROC, and OL.',
        'Wait for RD confirmation order in Form CAA-12 (under 2023 Rule 25 amendment: RD acts within strict 15/60-day deemed approval timeline unless referring to NCLT).',
        'File RD Confirmation Order (or NCLT Order u/s 232) with ROC in Form INC-28 within 30 days, and complete Stamp Duty adjudication.'
      ],
      amendments: [
        {
          topic: 'Fast-Track Merger Deemed Approval Timelines (CAA Rules Amendment, May 15, 2023)',
          earlier: 'RD had open-ended time to process CAA-11 or raise objections, causing Sec 233 fast-track mergers to stall for 8-14 months.',
          now: 'Rule 25 amended w.e.f. June 15, 2023: If no ROC/OL objections within 30 days and RD doesn\'t refer to NCLT within 60 days of receipt of CAA-11, the Scheme is DEEMED approved and RD must issue CAA-12!'
        },
        {
          topic: 'Start-up Eligibility Expansion (CAA Rules 2021 Amendment)',
          earlier: 'Sec 233 applied only to 2+ Small Companies or Holding + WOS.',
          now: 'Rule 25 expanded Sec 233 to mergers between 2+ Start-ups OR 1+ Start-up with 1+ Small Company.'
        }
      ],
      summary:
        'Sec 233 (RD route) skips NCLT for WOS/Small/Start-up mergers but demands 90% of TOTAL shares & 90% in value of creditors, whereas Sec 230-232 (NCLT) needs majority in number + 3/4ths in value of those PRESENT & VOTING.',
      statutoryBasis:
        'Sec 230, 232, 233 | CAA Rules 2016 Rule 25 | Forms CAA-9 to CAA-12, INC-28.',
      juniorAngle:
        'Track the exact 7-day CAA-11 filing deadline after meeting and 30-day INC-28 filing after CAA-12 order.',
      seniorAngle:
        'Big 4 still chooses NCLT Sec 230-232 when: (a) getting 90% of TOTAL creditors/members is impractical; (b) demerger or non-WOS structuring is involved; (c) RD might refer to NCLT u/s 233(5) on tax/public interest concerns; (d) listed parent requires LODR Reg 37 SEBI NOC.',
      redFlags:
        'Saying Sec 233 needs 75% present & voting; missing the May 2023 deemed approval timeline amendment.'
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
      sectionsInvolved:
        'Sections 66, 68, 69, 70, 123 of Companies Act, 2013; Rule 17 of Share Capital & Debentures Rules, 2014; NCLT (Reduction of Share Capital) Rules, 2016; Forms SH-8, SH-9, SH-10, SH-11, SH-15, MGT-14, RSC-1.',
      stepByStep: [
        'Compare route feasibility: Dividend (fastest, needs profits/reserves), Buyback (<=25% cap, 2:1 debt-equity, 1-yr cooling off, no NCLT), Capital Reduction (no 25% cap, 4-8 months NCLT + creditor/RD/ROC notices).',
        'For Buyback u/s 68: Verify AOA authorization; pass Board Resolution (<=10% of paid-up equity + free reserves) OR Special Resolution (<=25% of total paid-up capital + free reserves) + MGT-14.',
        'File Form SH-8 (Letter of Offer) and Form SH-9 (Declaration of Solvency verified by affidavit) with ROC BEFORE dispatching Letter of Offer (within 20 days of filing SH-8).',
        'Keep offer open 15-30 days; verify acceptances within 15 days; open separate bank account and pay consideration within 7 days of verification.',
        'Physically destroy/extinguish bought-back shares within 7 days of completion; transfer nominal value to Capital Redemption Reserve (CRR) u/s 69.',
        'File Form SH-11 within 30 days of completion + Form SH-15 compliance certificate signed by 2 directors (incl. MD) & PCS; update SH-10 Register; ensure FEMA valuation cap compliance (cannot buyback from foreign parent ABOVE fair value!).'
      ],
      amendments: [
        {
          topic: 'Buyback Taxation Shift (Finance (No. 2) Act, 2024 - w.e.f. Oct 1, 2024)',
          earlier: 'Under Sec 115QA of Income Tax Act, the Indian company paid ~23.296% Buyback Tax and proceeds were tax-exempt in shareholders\' hands (creating big tax arbitrage over Dividends).',
          now: 'From Oct 1, 2024, Buyback proceeds are taxed as DEEMED DIVIDEND in the hands of shareholders (with cost of shares treated as capital loss), eliminating the tax advantage of buyback over dividend.'
        }
      ],
      summary:
        'Buyback u/s 68 is capped at 25% (10% via Board) with 2:1 debt-equity & 1-yr cooling-off; Capital Reduction u/s 66 has no 25% cap but takes 4-8 months via NCLT; Dividend u/s 123 is fastest. Post-Oct 2024, buyback is taxed as dividend in shareholders\' hands.',
      statutoryBasis:
        'Sec 66, 68, 69, 70, 123 | Share Capital Rule 17 | Forms SH-8, SH-9, SH-10, SH-11, SH-15, RSC-1.',
      juniorAngle:
        'Master the 7-day extinguishment, 30-day SH-11, CRR transfer u/s 69, and 6-month bar on fresh issue of same kind of shares u/s 68(8).',
      seniorAngle:
        'Under FEMA NDI Rules, share buyback from a non-resident cannot exceed Fair Market Value certified by CA/Merchant Banker/CMA; check DTAA withholding rates on dividend vs buyback.',
      redFlags:
        'Forgetting 10% Board limit is on PAID-UP EQUITY + free reserves (not preference); claiming buyback is still tax-exempt for shareholders post-Oct 2024.'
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
      sectionsInvolved:
        'Sections 73-77, 82, 87, 123(4), 124, 125 of Companies Act, 2013; Registration of Charges Rules, 2014; Acceptance of Deposits Rules, 2014 (Rule 16); IEPF Rules, 2016; Forms CHG-1, CHG-4, CHG-8, DPT-3, IEPF-1, IEPF-2, IEPF-4.',
      stepByStep: [
        'Charges (CHG-1): File within 30 days of creation/modification; ROC can condone +30 days (up to 60 days) on additional fees, and +60 days (up to 120 days total) on ad valorem fees. Beyond 120 days, apply to RD in Form CHG-8 u/s 87.',
        'Satisfaction of Charge (CHG-4): File within 30 days (ROC can condone up to 300 days u/s 82; beyond 300 days, CHG-8 to RD).',
        'Dividend & IEPF: Deposit declared dividend in separate scheduled bank account within 5 days; pay within 30 days; transfer unpaid dividend to "Unpaid Dividend Account" within 7 days of expiry of 30 days.',
        'After 7 consecutive years in Unpaid Dividend Account: transfer both money (IEPF-1 within 30 days) AND underlying shares (IEPF-4 within 30 days after newspaper/individual notice; only if unclaimed for ALL 7 consecutive years!).',
        'Deposits (DPT-3): File annual return by June 30 every year covering both Deposits AND Exempted Deposits (director loans, ICDs, bank loans, unadjusted customer advances).'
      ],
      amendments: [
        {
          topic: 'CHG-1 Condonation Cut from 300 Days to 120 Days (Companies Amendment Act, 2019)',
          earlier: 'ROC could condone CHG-1 creation/modification delays up to 300 days from creation.',
          now: 'For charges created on/after Nov 2, 2018, ROC condonation is capped at 60 + 60 = 120 days total! Beyond 120 days, CHG-8 to Central Govt (RD) is mandatory (300 days remains ONLY for CHG-4 satisfaction).'
        },
        {
          topic: 'Mandatory DPT-3 for Exempted Deposits (2019 Deposit Rules Amendment)',
          earlier: 'DPT-3 applied only to companies accepting public/member deposits.',
          now: 'Rule 16 mandates EVERY company (except Govt cos) having any outstanding receipt of money NOT considered a deposit (e.g., bank loans, ICDs, director loans) to file annual DPT-3 by June 30.'
        }
      ],
      summary:
        'CHG-1 has 30-day normal + max 120-day ROC condonation (CHG-8 beyond 120 days); Dividend unpaid >30 days goes to Unpaid A/c within 7 days and after 7 years both money & shares go to IEPF; DPT-3 is due June 30.',
      statutoryBasis:
        'Sec 77, 82, 87, 124, 125 | Charge/Deposit/IEPF Rules | Forms CHG-1, CHG-4, CHG-8, DPT-3, IEPF-1/2/4.',
      juniorAngle:
        'Remember IEPF-2 must be filed within 60 days of AGM; customer advances remaining unadjusted > 365 days automatically become Deposits under Rule 2(1)(c)(xii)!',
      seniorAngle:
        'Under Sec 77(3), an unregistered charge is VOID against the Liquidator and any creditor in winding up/IBC—zero security priority!',
      redFlags:
        'Quoting 300 days for CHG-1; forgetting customer advances >365 days turn into unlawful deposits.'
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
      sectionsInvolved:
        'Sections 441, 446B, 454, 460 of Companies Act, 2013; Companies (Adjudication of Penalties) Rules, 2014 (amended 2024); Forms GNL-1, ADJ.',
      stepByStep: [
        'Classify the defaulting Section: Does it prescribe a civil "Penalty" (goes to ROC Adjudication u/s 454) or a criminal "Fine" / "Fine or Imprisonment" (goes to Compounding u/s 441 via GNL-1 before RD <= Rs. 25L or NCLT > Rs. 25L)?',
        'Immediately cure the underlying default BEFORE responding (file overdue MGT-14, appoint ID, transfer unspent CSR) — rectification is essential to mitigate penalties.',
        'Check zero-penalty & reduced-penalty shields: Sec 454(3) Proviso (no penalty if Sec 92(4)/137 default cured before or within 30 days of notice) and Sec 446B (50% cap up to Rs. 2L Co / Rs. 1L Officer for Small Co/OPC/Start-up/Producer Co).',
        'File comprehensive written reply on MCA e-Adjudication portal citing Rule 3(12) mitigating factors and identifying exact "Officer in Default" u/s 2(60) to shield IDs/NEDs u/s 149(12).',
        'Attend virtual/physical hearing before ROC Adjudicating Officer; pay penalty online within timeframe.',
        'If aggrieved by ROC Adjudication Order, file Appeal before Regional Director in Form ADJ within 60 days of receipt.'
      ],
      amendments: [
        {
          topic: 'Decriminalization & Shift to E-Adjudication (Amendment Acts 2019/2020 & E-Adjudication Rules Aug 2024)',
          earlier: 'Dozens of routine defaults (MGT-14, AGM delay, AOC-4, CSR, Sec 188) carried criminal "fine/imprisonment" requiring physical Compounding petitions u/s 441, and ROC hearings were physical.',
          now: '2019 & 2020 Amendments converted 40+ procedural offences into civil penalties handled by ROC u/s 454; and Companies (Adjudication of Penalties) Amendment Rules 2024 mandated an online E-Adjudication platform from Sept 16, 2024!'
        }
      ],
      summary:
        'Sec 454 Adjudication covers civil Penalties (ROC -> Appeal to RD in Form ADJ within 60 days); Sec 441 Compounding covers criminal Fines (RD up to Rs. 25L, NCLT above). Cure defaults first and invoke Sec 446B / Rule 3(12) mitigation.',
      statutoryBasis:
        'Sec 441, 446B, 454 | Adjudication Rules 2014 & E-Adjudication Rules 2024 | Forms GNL-1, ADJ.',
      juniorAngle:
        'Never miss the 15-30 day SCN reply window or the 60-day Form ADJ appeal deadline; keep DIN/MCA emails updated so e-Adjudication notices aren\'t missed.',
      seniorAngle:
        'Separate liability carefully u/s 2(60) & Sec 149(12) so Independent/Non-Executive Directors are excluded from penalty orders where actions occurred without their knowledge or consent.',
      redFlags:
        'Filing a Compounding application (Sec 441) for a Section carrying a civil "Penalty"; forgetting the 2024 E-Adjudication portal workflow.'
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
      sectionsInvolved:
        'Sections 134(3)(f), 179(3)(k), 204 of Companies Act, 2013; Rule 9 of Companies (Appointment & Remuneration of Managerial Personnel) Rules, 2014; SEBI LODR Reg 24A; Forms MR-3, MGT-14.',
      stepByStep: [
        'Check applicability on last date of latest audited financials: Listed Co | Public Co (PSC >= Rs. 50 Cr OR TO >= Rs. 250 Cr) | Any Co incl. Private (Bank/PFI loans/borrowings >= Rs. 100 Cr).',
        'Appoint a Practicing Company Secretary (PCS) via Board Resolution (file MGT-14 within 30 days for public cos) — and for Listed Entities post-Dec 2024 LODR amendment, obtain AGM Shareholder approval for 5-year block!',
        'Provide complete statutory records, minutes, registers, SDD logs, and filings to the PCS.',
        'Obtain Form MR-3 Secretarial Audit Report and annex it to the Board Report u/s 204(1).',
        'If MR-3 contains any qualification, reservation, or adverse remark, Board MUST give full explanations/comments in the Board Report u/s 134(3)(f)(ii).',
        'For Listed Entities: ensure Material Unlisted Indian Subsidiaries also get MR-3 attached to parent Board Report, and file Annual Secretarial Compliance Report (ASCR u/r 24A(2)) with Stock Exchanges within 60 days of FY end.'
      ],
      amendments: [
        {
          topic: 'Secretarial Auditor Rotation & AGM Appointment for Listed Entities (SEBI LODR 3rd Amendment, Dec 2024)',
          earlier: 'Secretarial Auditors for listed companies were appointed purely by the Board year-on-year with no tenure cap or mandatory AGM shareholder approval.',
          now: 'From FY 2025-26 onward, listed entities must appoint a Peer-Reviewed PCS at the AGM for max 1 term of 5 consecutive years (individual) or max 2 terms of 5 consecutive years (firm), with 5-year cooling-off and prohibited non-audit services—mirroring Statutory Auditors!'
        },
        {
          topic: 'Rs. 100 Crore Borrowing Trigger (Rule 9 Amendment, Jan 2020)',
          earlier: 'Sec 204 applied only to Listed Cos and Public Cos meeting Rs. 50 Cr PSC / Rs. 250 Cr TO—Private Companies were outside Sec 204.',
          now: 'Rule 9(1)(c) brought EVERY company (including Private Companies!) with outstanding bank/PFI borrowings >= Rs. 100 Cr under mandatory MR-3 Secretarial Audit.'
        }
      ],
      summary:
        'MR-3 applies to Listed Cos, Public Cos (PSC >= 50 Cr / TO >= 250 Cr), and ANY Co with bank/PFI borrowings >= 100 Cr. Listed entities also need Material Indian Subsidiary MR-3, ASCR within 60 days, and AGM 5-year block appointment post-Dec 2024.',
      statutoryBasis:
        'Sec 134(3)(f), 204 | Rule 9 | SEBI LODR Reg 24A | Forms MR-3, MGT-14.',
      juniorAngle:
        'Distinguish MR-3 (annexed to Board Report covering Companies Act + SEBI + sector laws) from ASCR (filed with Exchanges within 60 days covering SEBI laws only).',
      seniorAngle:
        'Draft crisp, non-defensive Board explanations u/s 134(3)(f)(ii) showing exact corrective action taken; ensure Secretarial Auditor does not provide prohibited non-audit services under amended Reg 24A.',
      redFlags:
        'Forgetting the Rs. 100 Cr borrowing trigger bringing Private Companies into MR-3; missing the Dec 2024 LODR Reg 24A 5-year AGM appointment & rotation rule.'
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
      sectionsInvolved:
        'Sections 177, 178, 149(4) of Companies Act, 2013; Rule 4 of Appointment & Qualification of Directors Rules, 2014; Rule 6 of Meetings of Board Rules, 2014; SEBI LODR Regulations 18, 19, 20.',
      stepByStep: [
        'Test Companies Act applicability (Rule 4 / Rule 6): Listed Public Co OR Unlisted Public Co with PSC >= Rs. 10 Cr OR TO >= Rs. 100 Cr OR aggregate loans/debentures/deposits > Rs. 50 Cr (strictly exceeding 50 Cr!).',
        'Check WOS/JV/Dormant Exemption (Rule 4(2)): Unlisted public company that is a Joint Venture, Wholly-Owned Subsidiary, or Dormant Co is EXEMPT from IDs, Audit Committee, and NRC!',
        'Audit Committee composition: Companies Act = >=3 directors with majority IDs; SEBI LODR Reg 18 = >=3 directors with at least 2/3rds IDs (100% IDs for SR equity cos) + ID Chairperson + >=4 meetings/year (max gap 120 days).',
        'NRC composition: Companies Act = >=3 non-executive directors with >=1/2 IDs (Chairperson of company may be member, NOT Chair); SEBI LODR Reg 19 = >=3 NEDs with at least 2/3rds IDs + ID Chairperson + >=1 meeting/year.',
        'SRC composition (Sec 178(5) & LODR Reg 20): Triggered at >1,000 security holders (Companies Act) or all Listed Cos (LODR); >=3 directors incl. 1 ID + NED Chairperson + >=1 meeting/year.'
      ],
      amendments: [
        {
          topic: 'NRC 2/3rds IDs & Audit Committee Quorum (SEBI LODR Amendments 2021-2022)',
          earlier: 'Under LODR Reg 19, NRC originally required 50% Independent Directors (matching Sec 178).',
          now: 'SEBI raised NRC Independent Director requirement from 50% to at least 2/3rds Independent Directors (effective Jan 1, 2022), aligning it with Audit Committee.'
        }
      ],
      summary:
        'Companies Act requires majority IDs in Audit Committee & 50% IDs in NRC (exempt for unlisted WOS/JV/Dormant public cos); SEBI LODR mandates at least 2/3rds IDs and an ID Chairperson in BOTH Audit Committee and NRC.',
      statutoryBasis:
        'Sec 177, 178 | Appointment Rule 4 | Board Meetings Rule 6 | SEBI LODR Reg 18, 19, 20.',
      juniorAngle:
        'Remember Audit Committee quorum under LODR Reg 18(2)(b): 2 members or 1/3rd of members (whichever is greater), with at least 2 Independent Directors!',
      seniorAngle:
        'Ensure Chairperson of Audit Committee, NRC, and SRC attends the AGM (Sec 178(7) / LODR Reg 18(1)(d)/19(3)/20(3)) to answer shareholder queries.',
      redFlags:
        'Saying "> Rs. 50 Cr" is ">= 50 Cr"; forgetting WOS/JV exemption under Rule 4(2); quoting 50% IDs for Listed Entity NRC.'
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
      sectionsInvolved:
        'Sections 241, 242, 244, 245 of Companies Act, 2013; NCLT Rules, 2016; Precedents: Needle Industries, Dale & Carrington, Cyrus Investments v. Tata Sons.',
      stepByStep: [
        'Test Sec 244 eligibility on filing date: >=1/10th of ISSUED share capital (incl. preference shares, calls paid!) OR 100 members OR 1/10th of total members, whichever is less (here 12% >= 10%, so directly eligible!).',
        'If diluted below 10% by the impugned allotment itself, file a Waiver Application u/s 244(1) Proviso (tested on arguable case, substantial cause, and causation per Cyrus Investments).',
        'Minority files Sec 241 petition in NCLT (Form NCLT-1) seeking Sec 242 reliefs: setting aside improper rights issue, forensic audit of promoter-vendor RPTs, and fair-value buyout.',
        'Majority defense preparation: (a) Prove "Proper Purpose" for rights issue (genuine working-capital/capex need, pro-rata offer to all members at same price, valid 15-30 day notice); (b) Prove all promoter-vendor RPTs had Sec 188/177 approvals and arm\'s length pricing.',
        'Assess whether dispute is purely contractual SHA breach (arbitrable) vs statutory oppression/mismanagement (non-arbitrable, exclusive NCLT jurisdiction).'
      ],
      amendments: [
        {
          topic: 'Statutory Waiver u/s 244 & Class Action Rules (Companies Act 2013 & 2019 NCLT Rules)',
          earlier: 'Under Companies Act 1956 (Sec 399), CLB had no general waiver power to entertain petitions below the 10%/100-member threshold (only Central Govt authorization u/s 399(4)).',
          now: 'Sec 244(1) Proviso directly empowers NCLT to waive eligibility thresholds in deserving cases; and Sec 245 (with 2019 Rule 84 thresholds: 5%/2% for listed cos) operationalized Class Action suits.'
        }
      ],
      summary:
        'At 12% (>=10% of issued share capital), the minority directly qualifies u/s 244 to petition NCLT u/s 241-242; the majority defends via the "proper purpose" test (Needle Industries) and spotless Sec 188/177 RPT records.',
      statutoryBasis:
        'Sec 241, 242, 244, 245 | NCLT Rules 2016.',
      juniorAngle:
        'Keep proof of dispatch of Rights Offer Letter (Sec 62(1)(a)(i)), Board minutes justifying capital need, and MBP-4/AOC-2 registers spotless.',
      seniorAngle:
        'Under Dale & Carrington, even a single act of share allotment made solely to alter shareholding control without genuine corporate need constitutes continuing oppression.',
      redFlags:
        'Saying 10% eligibility is only of equity share capital (Sec 244 says "issued share capital"); assuming an arbitration clause automatically blocks a genuine Sec 241 petition.'
    },
    freeSource: 'MCA Companies Act 2013 Sec 241-245 & NCLT Orders (nclt.gov.in)'
  },
  {
    id: 'CA-18',
    category: 'Companies Act & Rules',
    subtopic: 'Circular Resolution & Inspection Rights (Sec 175, 119)',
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
      sectionsInvolved:
        'Sections 118, 119, 173, 175, 179(3) of Companies Act, 2013; Rule 8 of Meetings of Board Rules, 2014; Secretarial Standard-1 (SS-1 Para 6 & Illustrative List).',
      stepByStep: [
        'Check negative list: Exclude all Sec 179(3) & Rule 8 items (approving financial statements/Board report, political contributions u/s 182, appointing internal/secretarial auditors, borrowing, investing, diversifying) plus Sec 186(5), Sec 188(1), Sec 203(3).',
        'Circulate draft resolution + necessary papers to ALL directors (including interested directors) at registered Indian addresses by hand/post/email.',
        'Allow up to 7 days from circulation date for directors to respond (SS-1 Para 6.2).',
        'Monitor 1/3rd rule (Sec 175(1) Proviso): If >= 1/3rd of TOTAL number of directors require decision at a meeting, Chairperson MUST put the resolution before a Board Meeting instead.',
        'Record date of passing: resolution passes when approved by majority of directors entitled to vote (exclude interested directors!).',
        'Note the passed circular resolution at the NEXT Board Meeting and incorporate it in that meeting\'s Minutes (Sec 175(2)).'
      ],
      amendments: [
        {
          topic: 'SS-1 Illustrative List & 7-Day Response Window (ICSI SS-1 Revision)',
          earlier: 'Companies Act 1956 Sec 289 lacked structured circulation timelines and standardized noting requirements.',
          now: 'SS-1 Para 6 fixes max 7 days response time, mandates recording the exact effective date of passing, and provides an exhaustive illustrative list of items barred from circular passage.'
        }
      ],
      summary:
        'Sec 179(3), Rule 8, Sec 186(5), and Sec 188(1) items cannot pass by circulation. If >=1/3rd of total directors demand a meeting, Chairperson must move it to a Board Meeting. Shareholders can inspect ONLY General Meeting minutes u/s 119, never Board minutes.',
      statutoryBasis:
        'Sec 119, 173, 175, 179(3) | Rule 8 | SS-1 Para 6.',
      juniorAngle:
        'Remember: Max gap between 2 Board Meetings is 120 days, minimum 4 meetings/calendar year (OPC/Small/Dormant/Sec 8: 1 meeting per half-year, min 90-day gap).',
      seniorAngle:
        'Even if a circular resolution is urgent, never force Sec 179(3) items through circulation—use shorter-notice VC Board Meeting instead (since Rule 4 is omitted!).',
      redFlags:
        'Letting shareholders inspect Board minutes u/s 119; forgetting to note circular resolutions in the subsequent Board Meeting minutes.'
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
      sectionsInvolved:
        'Sections 54, 62(1)(b) of Companies Act, 2013; Rules 8 & 12 of Companies (Share Capital & Debentures) Rules, 2014; SEBI (SBEB & Sweat Equity) Regulations, 2021; Forms MGT-14, PAS-3, SH-3, SH-6.',
      stepByStep: [
        'For ESOPs (Rule 12): Draft ESOP Scheme -> Board approval -> Shareholder approval (Special Resolution for Public Cos; Ordinary Resolution for Private Cos per 2015 exemption!).',
        'Verify eligibility: Exclude Independent Directors, Promoters/promoter group, and >10% directors (UNLESS DPIIT-recognized Startup within 10 years of incorporation!).',
        'Grant options -> enforce minimum 1-year vesting period -> upon exercise, allot shares (demat if Rule 9B applies), file PAS-3, and update SH-6 Register.',
        'For Sweat Equity (Rule 8): Obtain TWO Registered Valuer reports (one for IP/know-how/value addition, one for share price) -> pass Special Resolution (valid 12 months) + MGT-14 -> enforce 3-year lock-in -> file PAS-3 -> update SH-3 Register.',
        'Respect Sweat Equity caps: Yearly <= 15% of existing paid-up equity or Rs. 5 Cr (higher); Overall <= 25% of paid-up equity (50% for DPIIT Startups for 10 years).'
      ],
      amendments: [
        {
          topic: 'DPIIT Startup 10-Year ESOP & 50% Sweat Equity Relaxation (2016-2020 Rules Amendments)',
          earlier: 'Promoters and >10% directors were strictly barred from ESOPs in all companies, and Sweat Equity overall cap was 25% for all.',
          now: 'DPIIT-recognized Startups can grant ESOPs to Promoters & >10% directors for 10 years from incorporation, and issue Sweat Equity up to 50% of paid-up capital for 10 years.'
        },
        {
          topic: 'Private Company Ordinary Resolution for ESOPs (MCA Notification June 5, 2015)',
          earlier: 'Private companies also required Special Resolution u/s 62(1)(b).',
          now: 'Private companies need only an Ordinary Resolution for ESOPs u/s 62(1)(b).'
        }
      ],
      summary:
        'ESOPs need min 1-year vesting (Private Co: OR; Promoters barred except 10-yr Startup); Sweat Equity allows Promoters/Directors, needs 2 valuation reports + SR, has 3-year lock-in, and is capped at 15%/yr & 25% overall (50% for Startups).',
      statutoryBasis:
        'Sec 54, 62(1)(b) | Share Capital Rules 8, 12 | Forms SH-3, SH-6, PAS-3, MGT-14.',
      juniorAngle:
        'Always verify DPIIT recognition certificate before letting a Startup promoter participate in an ESOP pool.',
      seniorAngle:
        'For US parent RSUs/ESOPs granted to Indian subsidiary employees, check FEMA Overseas Investment Rules (OPI) / LRS and Form OPI half-yearly reporting.',
      redFlags:
        'Saying Private Companies need Special Resolution for ESOPs; forgetting the 2 separate valuation requirements for Sweat Equity.'
    },
    freeSource: 'MCA Sec 54, 62 & Share Capital Rules 2014'
  },
  {
    id: 'CA-20',
    category: 'Companies Act & Rules',
    subtopic: 'Shifting Registered Office (One State to Another)',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / Tier-1 Law Firm / Secretarial Practice',
    interviewerPrompt:
      'What is the complete process for shifting of registered office from one state to another state? State all sections involved, every step in sequence, and latest amendments.',
    followUps: [
      'When is Regional Director approval NOT required even when shifting Registered Office within the same state?',
      'What happens if a creditor objects to the shifting, or if an inquiry/inspection is pending against the company?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 12, 13(4), 13(5), 13(7), 102, 117(3)(a), 110 (Postal Ballot/E-voting if applicable) of Companies Act, 2013; Rule 30 (and Rule 27/28) of Companies (Incorporation) Rules, 2014; SEBI LODR Reg 30 (if listed); Forms MGT-14, INC-26, INC-23, INC-28, INC-22.',
      stepByStep: [
        '1. Convene Board Meeting: Pass Board Resolution approving shifting of Registered Office from State A to State B, consequential alteration of Situation Clause (Clause II) of MOA, draft EGM Notice + Explanatory Statement u/s 102, and authorizing CS/Director to file RD application.',
        '2. Dispatch GM Notice & Hold EGM: Dispatch 21 clear days Notice (or Postal Ballot/e-voting u/s 110/108); pass Special Resolution u/s 13(4) approving MOA Situation Clause alteration.',
        '3. File Form MGT-14: File Special Resolution + altered MOA + Notice/Explanatory Statement with ROC within 30 days of passing Special Resolution (Sec 117).',
        '4. Prepare List of Creditors & Debenture-Holders: Draw up list verified by affidavit (of MD/2 Directors + CS) as of a date NOT more than 1 month prior to filing INC-23 (showing name, address, nature, and amount due).',
        '5. Publish Newspaper Advertisement (Form INC-26): At least 14 days (and not more than 30 days!) before the RD hearing/filing per Rule 30(5), publish notice in Form INC-26 in 1 English daily + 1 vernacular daily circulating in the district where existing RO is situated.',
        '6. Serve Individual Notices: By registered post/speed post with acknowledgement due, serve individual notice on every debenture-holder and creditor of the company, AND serve copy of application + enclosures on ROC and SEBI (if listed) / sectoral regulator (RBI/IRDAI, etc.).',
        '7. File Form INC-23 with Regional Director (RD): Attach altered MOA, Board & Special Resolutions, MGT-14 SRN, verified list of creditors/debenture-holders, proof of newspaper ads (INC-26), proof of individual dispatch, and affidavit verifying no employee retrenchment/pending inquiry.',
        '8. RD Hearing & Order: Address any creditor objections (RD ensures consent, discharge, or sufficient security u/s 13(5)); RD disposes of application within 60 days (or after hearing if objections received) and issues Confirmation Order.',
        '9. File Form INC-28 with Both ROCs: File certified copy of RD Order in Form INC-28 within 30 days from receipt of certified copy of RD order.',
        '10. File Form INC-22 for New Address: File Form INC-22 within 30 days of RD confirmation/shift (attaching rent agreement/ownership deed, NOC from owner, and utility bill <= 2 months old + exterior/interior photo with Director!).',
        '11. Receive Fresh Certificate of Incorporation: ROC of the new State registers the shift and issues a Fresh Certificate of Incorporation reflecting the new CIN (State code changes!).',
        '12. Post-Shift Updates: Update company name board outside new RO, letterheads, invoices, seals, statutory registers (MGT-1/CHG-7 etc. moved to new RO), PAN/TAN/GST/Bank/EPFO/ESIC, and file SEBI LODR Reg 30 disclosure (if listed).'
      ],
      amendments: [
        {
          topic: 'Authority Transfer: CLB/NCLT to Central Govt (Regional Director) & 60-Day Cap',
          earlier: 'Under Companies Act, 1956 (Sec 17), inter-state RO shifting required petitioning the Company Law Board (CLB), which often took 6-12 months.',
          now: 'Under Companies Act, 2013 Sec 13(4)-(5), power is vested in the Central Government (delegated to Regional Director via Form INC-23), and RD must dispose of the application within 60 days.'
        },
        {
          topic: 'Pending Inquiry / Prosecution Bar (Rule 30(9) Incorporation Amendment, 2017/2018)',
          earlier: 'Companies facing ROC inspections or inquiries could still shift states to delay regulatory scrutiny.',
          now: 'Rule 30(9) strictly PROHIBITS shifting if any inquiry, inspection, or investigation has been initiated against the company or any prosecution is pending under the Act (though permitted once completed/settled or on specific RD satisfaction post-2018).'
        },
        {
          topic: 'Form INC-22 Verification Photo & V3 Portal Changes (2019-2024)',
          earlier: 'INC-22 required only address proof (lease/utility bill) without mandatory photographic verification.',
          now: 'Post-ACTIVE (INC-22A) & MCA V3 norms, INC-22 requires a photograph of the Registered Office showing external building & inside office with at least one Director/KMP whose DIN/PAN is affixed.'
        }
      ],
      summary:
        'Inter-state RO shift u/s 13(4) & Rule 30 requires Board Resolution -> Special Resolution -> MGT-14 (30 days) -> Verified Creditors List (<=1 month old) -> INC-26 Newspaper Ads + Individual Notices to Creditors/ROC -> Form INC-23 to RD -> RD Order -> INC-28 (30 days) -> INC-22 (30 days) -> Fresh COI with new State CIN.',
      statutoryBasis:
        'Sec 12, 13(4)-(7), 117 | Incorporation Rule 30 | Forms MGT-14, INC-26, INC-23, INC-28, INC-22.',
      juniorAngle:
        'Watch the 4 RO shift tiers: (1) Same city: BR + INC-22; (2) Outside city, same ROC/State: BR + SR (MGT-14) + INC-22; (3) Different ROC, same State (Sec 12(5) e.g., Mumbai to Pune): BR + SR + RD (INC-23) + INC-28 + INC-22 (no MOA alteration!); (4) Different State (Sec 13(4)): Full MOA alteration + INC-26 + creditors + INC-23 + INC-28 + INC-22.',
      seniorAngle:
        'Check Rule 30(9) pending prosecution/inquiry BEFORE starting (it will get INC-23 rejected at RD stage!); manage objecting creditors proactively by offering bank guarantee or early settlement so RD passes order without delay; remember CIN changes after fresh COI, requiring updates across banks, GST, RBI FIRMS, and Stock Exchanges.',
      redFlags:
        'Confusing inter-ROC shift within same State (Sec 12(5) - no MOA alteration, no INC-26!) with inter-State shift (Sec 13(4) - MOA alteration + INC-26 + RD!); forgetting Rule 30(9) bar on pending inquiry/prosecution.'
    },
    freeSource: 'MCA Sec 12, 13 & Incorporation Rules 2014 Rule 30 (mca.gov.in)'
  }
];
