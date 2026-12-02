// SEBI Regulations for Listed Entity Compliances
// Format: Sections/Regulations Involved -> Step-Wise Procedure -> Amendments (Earlier vs. Now) -> Summary -> Junior/Senior -> Red Flags

export const QUESTIONS_PART2 = [
  {
    id: 'SEBI-01',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 30 & Schedule III (Event Disclosures)',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Listed MNC / Big 4 / Law Firm',
    interviewerPrompt:
      'Under SEBI LODR Regulation 30 (post-2023 Materiality Amendments), what are the exact numerical materiality thresholds, and what are the three different disclosure deadlines (30 minutes, 12 hours, 24 hours) a CS must enforce?',
    followUps: [
      'When does a listed entity have to verify or deny a market rumor?',
      'What happens if a material event occurs inside an unlisted subsidiary or involves an agreement entered into by a promoter binding the listed entity?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 30, 30(11), 30A & Schedule III Part A (Para A & Para B) of SEBI (LODR) Regulations, 2015 (amended July 2023 & Dec 2024); SEBI Master Circular on LODR.',
      stepByStep: [
        'Receive escalation of potential event from KMP/Senior Management/Subsidiary.',
        'Check Schedule III Part A Para A (acquisition, fraud/default by KMP/promoter, auditor/ID resignation, winding-up): if listed in Para A, it is DEEMED MATERIAL (skip threshold test!).',
        'If it falls in Para B, apply mandatory quantitative materiality threshold (lowest of: 2% of Turnover, 2% of Net Worth, OR 5% of 3-year average absolute PAT/loss per last audited CFS).',
        'Determine exact disclosure clock: (a) 30 MINUTES from Board Meeting closure for dividends, buyback, financial results, fundraising, bonus (3 hours if closed post-trading hours & >3 hrs before next trading day); (b) 12 HOURS for events emanating WITHIN the entity; (c) 24 HOURS for external events (orders, litigation, Reg 30A promoter agreements).',
        'For Top 100/250 entities: if mainstream media rumor causes Material Price Movement (MPM), confirm/deny/clarify within 24 hours of MPM trigger (Reg 30(11)).',
        'Upload disclosure on NSE NEAPS / BSE Listing Centre AND post on company website u/r 46 within 2 working days (keep on website >= 5 years).'
      ],
      amendments: [
        {
          topic: 'Objective Quantitative Materiality & 3-Tier Timelines (LODR 2nd Amendment, July 2023 & Dec 2024)',
          earlier: 'Materiality was subjective ("in the opinion of the Board"), and Reg 30 allowed a flat 24 hours for almost all non-Board events.',
          now: 'Mandatory 2% Turnover / 2% Net Worth / 5% 3-yr avg PAT threshold introduced; flat 24-hour rule split into 30 minutes (Board outcomes, or 3 hrs after market hours per Dec 2024) / 12 hours (internal events) / 24 hours (external events); Reg 30A added for promoter agreements; Reg 30(11) rumor verification tied to Material Price Movement.'
        }
      ],
      summary:
        'Para B uses lowest of 2% Turnover, 2% Net Worth, or 5% 3-yr avg PAT; Para A is deemed material. Clocks: 30 min (Board outcome / 3 hrs after-hours), 12 hrs (internal events), 24 hrs (external events & Reg 30A).',
      statutoryBasis:
        'SEBI LODR Reg 30, 30(11), 30A & Schedule III Part A (Para A & Para B).',
      juniorAngle:
        'Track 30-min, 12-hr, and 24-hr clocks separately; remember Reg 30A gives Promoters/KMPs 2 working days to notify listed entity of control/management agreements.',
      seniorAngle:
        'Embed automated threshold trackers with Finance/Legal so tax demands, litigation, and subsidiary events trigger escalation immediately rather than discovering them at quarter-end.',
      redFlags:
        'Applying the 2%/5% quantitative test to Para A items; quoting the old uniform 24-hour timeline for internal agreements.'
    },
    freeSource: 'SEBI (LODR) Regulations 2015 & Schedule III (sebi.gov.in)'
  },
  {
    id: 'SEBI-02',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 23 (Related Party Transactions)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Listed MNC / Big 4 / Law Firm',
    interviewerPrompt:
      'Compare Related Party Transactions under SEBI LODR Regulation 23 with Section 188 of the Companies Act. Specifically explain the "subsidiary RPT" rule and why an Audit Committee of a listed holding company must approve a transaction between its unlisted subsidiary and a third party!',
    followUps: [
      'What is the materiality threshold for shareholder approval under LODR Reg 23(1)?',
      'Can a Related Party shareholder vote FOR a Material RPT resolution if it favors minority shareholders?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 2(1)(zb), 2(1)(zc), 23(1), 23(1A), 23(2), 23(4), 23(5), 23(9) of SEBI (LODR) Regulations, 2015; Sections 177 & 188 of Companies Act, 2013; Ind AS 24.',
      stepByStep: [
        'Map Related Parties broadly: Sec 2(76) + Ind AS 24 + Promoter/Promoter Group + any person/entity holding >=10% equity shares (Reg 2(1)(zb)).',
        'Check "Purpose & Effect" anti-avoidance rule (Reg 2(1)(zc)): Even a contract with an unrelated third party becomes an RPT if its purpose & effect benefits a Related Party!',
        'Check Subsidiary RPT trigger (Reg 23(2)(b)/(c)): If an unlisted subsidiary enters an RPT (exceeding 10% of the SUBSIDIARY\'s standalone turnover) where the listed parent isn\'t even a party, obtain PRIOR approval of the listed parent\'s Audit Committee!',
        'Place full Industry Standards / SEBI-prescribed RPT dossier before Audit Committee: ONLY Independent Directors on the Audit Committee vote to approve (omnibus approval valid max 1 year, <= Rs. 1 Cr if unquantified).',
        'Test Materiality (Reg 23(1) & (1A)): If transaction(s) in a FY exceed Rs. 1,000 Cr OR 10% of annual consolidated turnover (whichever is LOWER) — OR Brand/Royalty > 5% of consolidated turnover — obtain PRIOR Shareholder Approval.',
        'At GM/Postal Ballot: Enforce Reg 23(4) — NO Related Party shall vote TO APPROVE (whether related to that specific transaction or not!).',
        'Submit half-yearly RPT disclosures u/r 23(9) on the SAME day as publication of financial results (or Integrated Governance Filing post-Dec 2024).'
      ],
      amendments: [
        {
          topic: 'Rs. 1,000 Cr Materiality Cap, >=10% Shareholder = RP & Subsidiary RPTs (LODR 6th Amendment 2021, effective Apr 2022/2023)',
          earlier: 'Material RPT was purely 10% of consolidated turnover (no Rs. 1,000 Cr cap), >=10% non-promoter investors were not RPs, and subsidiary-to-third-party RPTs were outside parent Audit Committee.',
          now: 'Materiality lowered to Rs. 1,000 Cr OR 10% consolidated turnover (whichever is lower); >=10% holders are RPs; only IDs in Audit Committee can approve; subsidiary RPTs >10% of subsidiary standalone turnover need parent Audit Committee prior approval.'
        },
        {
          topic: 'Ratification up to Rs. 1 Cr & Remuneration/Retail Exclusions (LODR 3rd Amendment, Dec 2024)',
          earlier: 'No explicit LODR Audit Committee ratification clause existed.',
          now: 'Audit Committee IDs can ratify inadvertent RPTs up to Rs. 1 Cr within 3 months subject to disclosures; statutory remuneration/sitting fees and uniform retail purchases clarified as excluded.'
        }
      ],
      summary:
        'LODR Reg 23 captures >=10% holders, "purpose & effect" third-party deals, and subsidiary RPTs (>10% of subsidiary standalone turnover). Material RPTs (> Rs. 1,000 Cr or 10% consolidated TO, whichever lower) need prior GM approval where NO related party can vote in favor.',
      statutoryBasis:
        'SEBI LODR Reg 2(1)(zb), 2(1)(zc), 23 | Sec 177, 188.',
      juniorAngle:
        'Remember Reg 23(5) exemptions: transactions between listed parent & WOS, or between two WOSs whose accounts are consolidated.',
      seniorAngle:
        'Distinguish Sec 188 (only concerned RP cannot vote at all) vs LODR Reg 23(4) (ANY RP of the entity cannot vote TO APPROVE, though they can vote against).',
      redFlags:
        'Saying only the transacting Related Party is barred from voting u/r 23(4); missing the 10% standalone turnover trigger at the subsidiary level.'
    },
    freeSource: 'SEBI (LODR) Regulations 2015 Reg 23 & SEBI RPT Circulars (sebi.gov.in)'
  },
  {
    id: 'SEBI-03',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 17-25 (Board Composition & Independent Directors)',
    level: 'Both (Multi-Level)',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Listed Company / Big 4',
    interviewerPrompt:
      'What are the Board composition rules under SEBI LODR Regulation 17 (including Executive vs Non-Executive Chairpersons, Woman Independent Director, and maximum directorships), and how long does a listed company have to fill a casual vacancy of an Independent Director?',
    followUps: [
      'Can a person aged 76 be appointed as a Non-Executive Director via Ordinary Resolution?',
      'What happens if a promoter group person who is a relative of the MD is appointed as Chairperson—does the Board need 1/3rd or 1/2 Independent Directors?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 17, 17(1A), 17(1C), 17(1D), 17A, 25(2A), 25(6), 25(11) of SEBI (LODR) Regulations, 2015; Section 149 & Schedule IV of Companies Act, 2013.',
      stepByStep: [
        'Verify Minimum Strength & Gender: >= 6 directors (Top 2,000 entities); >= 50% Non-Executive Directors; >= 1 Woman Director (Top 1,000 entities: >= 1 Woman INDEPENDENT Director).',
        'Verify Independent Director Ratio (Reg 17(1)(b)): At least 1/3rd IDs if Chairperson is Non-Executive AND not a Promoter/related to Promoter or Board/senior management; otherwise at least 1/2 (50%) IDs!',
        'Verify Age & Directorship Caps: Special Resolution u/r 17(1A) before appointing/continuing NED >= 75 years; max 7 listed directorships u/r 17A (max 3 IDships if MD/WTD in any listed co).',
        'Obtain Shareholder Approval (Reg 17(1C) & 25(2A)): Next GM OR within 3 months from Board appointment (earlier) — and MANDATORY SPECIAL RESOLUTION for ID appointment, reappointment, or removal!',
        'Enforce 5-Year Continuation Rule (Reg 17(1D)): No permanent Board seat! Every director (not retiring by rotation/nominee) must get shareholder approval at least once every 5 years.',
        'Fill Casual Vacancy: Under Reg 17(1E) & 25(6), fill any ID or Board composition vacancy within 3 MONTHS (no "next board meeting" excuse!).'
      ],
      amendments: [
        {
          topic: 'Special Resolution for IDs & 3-Month Ratification (LODR 3rd Amendment 2021, effective Jan 2022)',
          earlier: 'ID appointment u/s 149 needed only an Ordinary Resolution for the first 5-year term, and casual vacancies could wait until the next GM.',
          now: 'Reg 25(2A) mandates Special Resolution even for first-term ID appointment/removal; Reg 17(1C) caps Board-appointed director ratification at 3 months or next GM (earlier); Reg 25(11) imposes 1-year cooling-off before an outgoing ID becomes ED/WTD in group!'
        },
        {
          topic: 'Ban on Permanent Board Seats (Reg 17(1D), July 2023) & Strict 3-Month Vacancy Rule (Reg 17(1E))',
          earlier: 'Promoters/founders could hold permanent non-rotational directorships via AOA.',
          now: 'Reg 17(1D) mandates shareholder approval at least once every 5 years for all directors (except Court/NCLT/RBI/Statutory nominees); Reg 17(1E) enforces hard 3-month cap to fill any Reg 17/18/19/20/21 composition vacancy.'
        }
      ],
      summary:
        '>=50% NEDs, >=1 Woman ID (Top 1,000), >=6 directors (Top 2,000), 1/3rd or 1/2 IDs depending on Chairperson link to Promoter. All appointments need ratification within 3 months; IDs need Special Resolution; vacancies must be filled within 3 months.',
      statutoryBasis:
        'SEBI LODR Reg 17, 17(1A)-(1E), 17A, 25 | Sec 149.',
      juniorAngle:
        'Check Top 2,000 Board quorum: 1/3rd or 3 directors (higher), including at least 1 Independent Director (Reg 17(2A)).',
      seniorAngle:
        'If an ID resigns, Schedule III Para A Clause 7B requires detailed reasons + ID\'s written confirmation within 7 days that there are no other material reasons.',
      redFlags:
        'Quoting 2 directors quorum instead of 3 (including 1 ID) for Top 2,000; forgetting Reg 25(2A) Special Resolution for first-term IDs or Reg 17(1D) 5-year continuation.'
    },
    freeSource: 'SEBI (LODR) Regulations 2015 Reg 17, 17A, 25 (sebi.gov.in)'
  },
  {
    id: 'SEBI-04',
    category: 'SEBI Regulations',
    subtopic: 'PIT Regulations 2015 (UPSI, SDD & Trading Window)',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Listed MNC / Big 4 / Law Firm',
    interviewerPrompt:
      'You are the Compliance Officer of a listed company. Your CFO just shared draft Q3 unaudited financial results with an external tax consultant and a Big 4 valuation team. Walk me through every SEBI (PIT) Regulations compliance step—especially Structured Digital Database (SDD), Trading Window, and Legitimate Purpose.',
    followUps: [
      'Can SDD be maintained in a password-protected Excel file on the CS\'s laptop?',
      'A Designated Person bought 1,000 shares 4 months ago and now wants to sell 500 shares after obtaining pre-clearance. Can you grant pre-clearance?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 2(1)(n), 3(2A), 3(2B), 3(5), 3(6), 4, 5, 7, 9 & Schedule B of SEBI (Prohibition of Insider Trading) Regulations, 2015.',
      stepByStep: [
        'Classify information as UPSI u/r 2(1)(n) (draft financial results are deemed UPSI) and verify sharing falls under the Board-approved "Legitimate Purpose" Policy (Reg 3(2A)).',
        'Serve formal Confidentiality / Non-Disclosure Notice u/r 3(2B) on the tax consultant & Big 4 team making them "Insiders" bound by PIT.',
        'Record entry IMMEDIATELY in internal tamper-proof Structured Digital Database (SDD) u/r 3(5): nature of UPSI, date/time, sender name/PAN, and recipient name/PAN (never Excel; never outsourced!; retain >= 8 years u/r 3(6)).',
        'Enforce Trading Window closure from end of quarter until 48 hours after declaration of financial results (Schedule B Clause 4).',
        'When any Designated Person applies for Pre-Clearance: check (a) Trading Window is open; (b) no UPSI possession; (c) value vs Code threshold; (d) NO opposite transaction (Contra-Trade) within 6 months (Schedule B Clause 10)!',
        'If an inadvertent contra-trade occurs, disgorge entire profits to SEBI Investor Protection and Education Fund (IPEF).'
      ],
      amendments: [
        {
          topic: 'SDD Compliance Certificate & Non-Tampering Mandate (2020-2022 SEBI/Exchange Circulars)',
          earlier: 'Many companies tracked UPSI sharing informally in Excel spreadsheets or Word tables.',
          now: 'SDD must be an internal tamper-proof database with timestamping & audit trails (Excel strictly fails); listed companies file quarterly SDD Compliance Certificates (verified by PCS if non-compliant) with Exchanges.'
        },
        {
          topic: 'Trading Plan Reform (SEBI PIT Amendment, June 2024 - w.e.f. Sept 2024)',
          earlier: 'Reg 5 Trading Plans had a rigid 6-month cooling-off period, 12-month minimum duration, and zero flexibility on price limits, making them virtually unused.',
          now: 'Cooling-off reduced from 6 months to 120 days; minimum 12-month plan duration & black-out overlap restrictions removed; upper/lower price limits (+-20%) permitted!'
        }
      ],
      summary:
        'Draft financials = UPSI -> check Legitimate Purpose -> serve Reg 3(2B) notice -> log immediately in internal non-Excel tamper-proof SDD (8-yr retention) -> keep Trading Window closed till 48 hrs post-results -> enforce 6-month contra-trade bar.',
      statutoryBasis:
        'SEBI (PIT) Reg 2(1)(n), 3, 4, 5, 7, 9 & Schedule B.',
      juniorAngle:
        'Remember Reg 7(2) > Rs. 10 Lakh calendar-quarter disclosure (2 trading days) is automated for equity/debt via System Driven Disclosures (SDD-2) once DP PANs are uploaded to Depositories.',
      seniorAngle:
        'ESOP exercise is exempt from contra-trade and trading window closure, BUT sale of shares acquired via ESOP triggers the 6-month contra-trade lock against buying shares!',
      redFlags:
        'Allowing Excel for SDD; waiving the 6-month contra-trade rule casually; missing IPEF disgorgement.'
    },
    freeSource: 'SEBI (PIT) Regulations 2015 & SEBI Comprehensive FAQs (sebi.gov.in)'
  },
  {
    id: 'SEBI-05',
    category: 'SEBI Regulations',
    subtopic: 'SAST 2011 (Takeover Code Triggers & Exemptions)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Tier-1 Law Firm / Big 4 M&A',
    interviewerPrompt:
      'A promoter group currently holds 28% in a listed company. During a single financial year, Promoter A buys 4% on-market, Promoter B sells 2% off-market to Promoter C (inter-se), and then Promoter D buys another 2%. Does this trigger a Mandatory Open Offer under SEBI (SAST) Regulations?',
    followUps: [
      'How is the 5% creeping acquisition limit under Regulation 3(2) calculated—net or gross?',
      'What are the key conditions to claim inter-se transfer exemption under Regulation 10(1)(a)?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 3(1), 3(2), 3(3), 4, 10(1)(a), 10(5), 10(6), 10(7), 29, 31 of SEBI (SAST) Regulations, 2011.',
      stepByStep: [
        'Check initial holding: 28% falls in the >=25% to <75% creeping acquisition band under Reg 3(2).',
        'Apply GROSS Acquisition Rule (Reg 3(2) Explanation): Sum ALL acquisitions during the FY without deducting sales/disposals (4% + 2% + 2% = 8% gross!).',
        'Test Reg 10(1)(a) Inter-Se Exemption for Promoter B -> Promoter C (2%): Valid ONLY if (a) between immediate relatives / >=3-yr named promoters / group cos; (b) price <= 25% above 60-day VWAP; (c) 4 working days PRIOR intimation u/r 10(5) filed!',
        'Recompute non-exempt gross acquisition: Even if the 2% inter-se transfer is exempt, 4% (Promoter A) + 2% (Promoter D) = 6% > 5% ceiling -> MANDATORY OPEN OFFER TRIGGERED u/r 3(2)!',
        'Check individual trigger u/r 3(3): Ensure no single promoter individually crossed 25% or 5% creeping either.',
        'File Reg 29(2) (>=2% change) within 2 working days, Reg 10(6) within 4 working days, and Reg 10(7) SEBI report within 21 working days (with fee).'
      ],
      amendments: [
        {
          topic: 'System Driven Disclosures & Promoter Encumbrance Expansion (SAST Amendments 2019 & 2021)',
          earlier: 'Reg 31 covered traditional share pledges, and Reg 29/31 relied purely on manual filings.',
          now: 'Reg 31 covers ALL encumbrances (pledge, lien, non-disposal undertaking/NDU, negative lien/covenant) + annual Reg 31(4) declaration within 7 working days of FY end + Reg 31(1)/(2) triggers if promoter encumbrance crosses 50% of promoter holding or 20% of total share capital; Reg 29 disclosures automated for SDD.'
        }
      ],
      summary:
        'YES—Open Offer is triggered! Reg 3(2) 5% creeping limit is measured on a GROSS basis (ignoring sales). Even if the 2% inter-se transfer is Reg 10(1)(a) exempt, 4% + 2% = 6% breaches the 5% cap.',
      statutoryBasis:
        'SEBI (SAST) Reg 3(1)-(3), 4, 10(1)(a), 10(5)-(7), 29, 31.',
      juniorAngle:
        'Memorize SAST clocks: Reg 29(1)/(2) = 2 working days; Reg 10(5) prior notice = 4 working days BEFORE transfer; Reg 10(6) = 4 working days post; Reg 10(7) = 21 working days; Reg 31 = 7 working days.',
      seniorAngle:
        'Before any promoter group acquisition, build a rolling FY Gross Acquisition Ledger inside Secretarial so Treasury/Promoters never accidentally breach 5% via multiple small tranches.',
      redFlags:
        'Netting off Promoter B\'s 2% sale (4% - 2% + 2% = 4%); missing the 4 working days PRIOR intimation under Reg 10(5).'
    },
    freeSource: 'SEBI (SAST) Regulations 2011 & SEBI Takeover FAQs (sebi.gov.in)'
  },
  {
    id: 'SEBI-06',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 24 (Material Subsidiary Governance)',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Listed MNC / Big 4',
    interviewerPrompt:
      'What makes a subsidiary a "Material Subsidiary" under SEBI LODR, and what are all the extra governance obligations triggered at both the parent and subsidiary level—including foreign material subsidiaries?',
    followUps: [
      'When must an Independent Director of the listed holding company be appointed on the Board of an unlisted subsidiary?',
      'Can a listed entity dispose of shares in a material subsidiary reducing its holding below 50% by just a Board Resolution?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 16(1)(c), 24(1)-(6), 24A(1), 46(2)(h) of SEBI (LODR) Regulations, 2015.',
      stepByStep: [
        'Test 10% Material Subsidiary Threshold annually from audited CFS (Reg 16(1)(c)): Income OR Net Worth > 10% of consolidated income or net worth in immediately preceding accounting year.',
        'Apply 10% Material Subsidiary Rules: (a) Disclose Policy on website u/r 46; (b) Reg 24(5): Special Resolution needed to dispose of shares reducing holding <=50% or ceasing control; (c) Reg 24(6): Special Resolution needed to sell/dispose/lease >20% of material subsidiary assets in a FY; (d) Reg 24A(1): Secretarial Audit (MR-3) mandatory if incorporated in India.',
        'Test >20% Threshold (Reg 24(1)): If unlisted subsidiary\'s income OR net worth > 20% of consolidated income/net worth, appoint at least ONE Independent Director of the listed parent onto that subsidiary\'s Board (applies to BOTH Indian AND Foreign unlisted subsidiaries!).',
        'Apply General Unlisted Subsidiary Rules (Reg 24(2)-(4) — applies to ALL unlisted subsidiaries, even <10%!): (a) Parent Audit Committee reviews financial statements & investments; (b) Subsidiary Board minutes placed before parent Board; (c) Statement of "significant transactions/arrangements" (>10% of that subsidiary\'s revenue/expense/asset/liability) placed before parent Board.'
      ],
      amendments: [
        {
          topic: 'Material Subsidiary Threshold Cut from 20% to 10% (Kotak Committee / LODR Amendment, Apr 2019)',
          earlier: 'Material Subsidiary was defined at >20% of consolidated income or net worth for all obligations.',
          now: 'Material Subsidiary threshold lowered to >10% (triggering Reg 24(5)/(6) SR and Reg 24A Indian subsidiary MR-3), while Reg 24(1) parent-ID-on-subsidiary-Board stayed at >20% (explicitly covering foreign subsidiaries too).'
        }
      ],
      summary:
        '10% of consolidated income/net worth = Material Subsidiary (Reg 24(5)/(6) SR + Reg 24A MR-3 for Indian cos). >20% = Parent ID on subsidiary Board (both Indian AND Foreign subsidiaries!).',
      statutoryBasis:
        'SEBI LODR Reg 16(1)(c), 24, 24A.',
      juniorAngle:
        'Check subsidiary financials right after Q4 CFS audit every year to update the Material Subsidiary list before Q1 Board Meeting.',
      seniorAngle:
        'Note the Reg 24(5)/(6) carve-outs: No Special Resolution needed for transfers between two WOSs or under an approved Court/NCLT scheme or IBC Resolution Plan.',
      redFlags:
        'Saying Reg 24(1) ID appointment triggers at 10% (it is >20%!); saying Reg 24(1) excludes foreign subsidiaries.'
    },
    freeSource: 'SEBI (LODR) Regulations 2015 Reg 16(1)(c), 24, 24A'
  },
  {
    id: 'SEBI-07',
    category: 'SEBI Regulations',
    subtopic: 'ICDR 2018 (Preferential Issue & Pricing / Lock-in)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Tier-1 Law Firm / Big 4 / Listed MNC',
    interviewerPrompt:
      'A listed company wants to do a Preferential Allotment of equity shares and convertible warrants to a strategic investor and its promoters. Walk me through the Chapter V ICDR conditions, Relevant Date, Floor Price formula, In-principle approval, and Lock-in periods.',
    followUps: [
      'Can a promoter who sold shares in the listed company 4 months ago subscribe to this preferential issue?',
      'What is the difference in lock-in period for Promoters versus Non-Promoters under post-2022 ICDR amendments?'
    ],
    answer: {
      sectionsInvolved:
        'Chapter V (Regulations 158-170) of SEBI (ICDR) Regulations, 2018 (amended Jan 2022); Sections 42 & 62(1)(c) of Companies Act, 2013; LODR Reg 28(1).',
      stepByStep: [
        'Check Eligibility (Reg 159-160): Ensure all existing promoter holdings are 100% demat; confirm NEITHER allottee NOR ANY promoter/promoter group entity sold/transferred shares in the 90 trading days preceding the Relevant Date!',
        'Fix Relevant Date (Reg 161): 30 days prior to the General Meeting date.',
        'Compute Floor Price (Reg 164): Higher of 90-trading-day VWAP OR 10-trading-day VWAP preceding Relevant Date. If allotment > 5% of post-issue diluted capital OR change in control, obtain Independent Registered Valuer report u/r 166A (and confirm AOA authorizes it!).',
        'Convene Board Meeting -> approve issue, Relevant Date, draft GM Notice -> obtain PCS Compliance Certificate u/r 163(2) -> file for In-Principle Approval u/r 28(1) of LODR on day of GM notice dispatch.',
        'Hold GM -> pass Special Resolution -> file MGT-14 BEFORE circulating PAS-4.',
        'Collect 100% consideration for equity (or >=25% upfront for warrants, balance 75% within 18 months) in separate bank account; allot within 15 days of SR (or 15 days from last statutory/Exchange approval).',
        'File PAS-3 (15 days), apply for Listing & Trading Approval, and confirm NSDL/CDSL Lock-in: 18 months for Promoters (up to 20% of post-issue capital; excess 6 months) and 6 months for Non-Promoters.'
      ],
      amendments: [
        {
          topic: '90/10-Day VWAP Pricing, 18m/6m Lock-in & Reg 166A Valuation (ICDR Amendment, Jan 2022)',
          earlier: 'Pricing used 26-week / 2-week average highs & lows; Promoter lock-in was 3 years (up to 20%) and Non-Promoter lock-in was 1 year; Reg 159 look-back was 6 months.',
          now: 'Pricing shifted to 90-trading-day / 10-trading-day VWAP; look-back cut to 90 trading days; lock-in halved to 18 months (Promoters up to 20%) and 6 months (Non-Promoters/excess); Reg 166A Valuation Report mandatory for >5% allotment or change in control.'
        }
      ],
      summary:
        'Relevant Date = 30 days pre-GM; 90-trading-day eligibility lookback; Floor Price = higher of 90/10-trading-day VWAP (+ Reg 166A valuer if >5% or control change); 25% upfront on warrants (18m tenure); Allot in 15 days; Lock-in = 18m Promoter / 6m Non-Promoter.',
      statutoryBasis:
        'SEBI (ICDR) Chapter V Reg 158-170 | Sec 42, 62(1)(c) | LODR Reg 28(1).',
      juniorAngle:
        'Do not forget to place the PCS Compliance Certificate u/r 163(2) before shareholders at GM AND publish it on the company website.',
      seniorAngle:
        'If ANY promoter group entity sold 1 share in the last 90 trading days, the entire promoter group is disqualified u/r 159—check DP BENPOS & SDD before touching Board agenda!',
      redFlags:
        'Quoting the deleted 26-week/2-week pricing rule or 3-year/1-year lock-in; forgetting Reg 166A Valuation Report and AOA check for >5% allotments.'
    },
    freeSource: 'SEBI (ICDR) Regulations 2018 Chapter V (sebi.gov.in)'
  },
  {
    id: 'SEBI-08',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 31A (Reclassification of Promoter to Public)',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Listed Company / Law Firm',
    interviewerPrompt:
      'An estranged co-promoter holding 6% shares has stepped down from the Board and wants to be reclassified from "Promoter" to "Public" under SEBI LODR Regulation 31A. What are the strict conditions, timeline, and continuing post-reclassification restrictions?',
    followUps: [
      'Can a promoter holding 12% voting rights be reclassified to Public?',
      'What if the outgoing promoter continues as a CEO or KMP?'
    ],
    answer: {
      sectionsInvolved:
        'Regulation 31A, Regulation 30 & Schedule III of SEBI (LODR) Regulations, 2015 (including 2021 & Dec 2024 amendments).',
      stepByStep: [
        'Receive written reclassification request from outgoing promoter with rationale and confirmation of Reg 31A(3)(b) conditions (<=10% voting rights, no control, no special rights, not Board/KMP, not wilful defaulter/fugitive economic offender).',
        'Verify Entity Readiness (Reg 31A(3)(c)): Listed entity is MPS (25%) compliant, not suspended, and has zero unpaid SEBI/Exchange/Depository dues.',
        'Disclose receipt of request to Stock Exchanges within 24 hours u/r 30.',
        'Place before Board of Directors within 60 days (earlier of next Board meeting or 2 months) to record Board views; disclose Board views within 24 hours.',
        'Follow post-Dec 2024 streamlined sequence: Apply to Stock Exchanges for NOC -> obtain Exchange NOC -> place before Shareholders for Ordinary Resolution (outgoing promoter & related persons cannot vote; exempt if holding <1% or under Open Offer/IBC!) -> disclose final status & update Reg 31 Shareholding Pattern.',
        'Enforce 3-Year Post-Reclassification Lock: Reclassified promoter must NOT acquire >10% voting rights, special rights, control, or Board/KMP role for at least 3 years post-reclassification (else reverts to Promoter!).'
      ],
      amendments: [
        {
          topic: 'Streamlined Reclassification Sequence & <1% Exemption (LODR Amendments 2021 & Dec 2024)',
          earlier: 'Companies had to get Shareholder approval BEFORE applying to Stock Exchanges, and even 0.1% outgoing promoters needed a GM.',
          now: '2021 exempted <1% outgoing promoters & Open Offer/IBC cases from Shareholder vote; Dec 2024 streamlined the workflow so Board views -> Exchange NOC -> Shareholder approval (within 60 days of NOC) reduces aborted GMs!'
        }
      ],
      summary:
        'Outgoing promoter + related persons cannot hold >10% voting rights, control, special rights, or Board/KMP seat at application AND for 3 years after reclassification. Exempt from GM vote if <1% holding or via Open Offer/IBC.',
      statutoryBasis:
        'SEBI LODR Reg 31A, Reg 30.',
      juniorAngle:
        'Remember ALL 4 Reg 30 disclosures required across the lifecycle: request receipt, Board views, Exchange application, and Exchange approval.',
      seniorAngle:
        'Check if there is a family settlement / separation agreement impacting control—it must be disclosed under Reg 30A within 24 hours!',
      redFlags:
        'Allowing >10% voting rights (12%) to reclassify; forgetting the 3-year post-reclassification bar on acting as KMP/Director.'
    },
    freeSource: 'SEBI (LODR) Regulations 2015 Reg 31A (sebi.gov.in)'
  },
  {
    id: 'SEBI-09',
    category: 'SEBI Regulations',
    subtopic: 'SEBI Buyback, SBEB & Delisting Regulations',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Big 4 / Tier-1 Law Firm',
    interviewerPrompt:
      'Compare Tender Offer Buyback versus Open Market Buyback through Stock Exchange under SEBI (Buy-Back of Securities) Regulations, 2018—and explain SEBI\'s recent phase-out of the Open Market Stock Exchange route.',
    followUps: [
      'What is the small shareholder reservation in a Tender Offer buyback?',
      'Under SEBI (Delisting) Regulations, 2021, what is the threshold for successful voluntary delisting?'
    ],
    answer: {
      sectionsInvolved:
        'SEBI (Buy-Back of Securities) Regulations, 2018 (amended Feb 2023); SEBI (Delisting of Equity Shares) Regulations, 2021 (amended Sept 2024); SEBI (SBEB & Sweat Equity) Regulations, 2021; SEBI (SAST) Reg 10(4).',
      stepByStep: [
        'Approve Buyback via Board Resolution (<=10% paid-up equity + free reserves) OR Special Resolution (<=25% total capital + free reserves) + appoint Merchant Banker.',
        'Publish Public Announcement within 2 working days; fix Record Date; open Escrow Account (25% up to Rs. 100 Cr + 10% above Rs. 100 Cr).',
        'Reserve 15% of buyback (or entitlement %, higher) for Small Shareholders (holding <= Rs. 2 Lakh value on Record Date).',
        'Dispatch Letter of Offer within 2 working days of Record Date; keep Tendering Period open 5 working days; complete payment within 5 working days of closure.',
        'Extinguish shares within 15 days of completion (and transfer nominal value to CRR u/s 69); verify SAST Reg 10(4) passive promoter increase exemption!',
        'For Delisting: Reach >=90% promoter post-offer shareholding via Reverse Book Building OR Fixed Price Delisting (2024 route).'
      ],
      amendments: [
        {
          topic: 'Complete Phase-Out of Open Market Stock Exchange Buybacks (Feb 2023 Amendment -> Effective April 1, 2025)',
          earlier: 'Companies could run 6-month Open Market Buybacks via Stock Exchanges (with min 50%/75% utilization).',
          now: 'Open Market Buybacks through Stock Exchanges were gradually reduced (66 days -> 22 days) and COMPLETELY PHASED OUT from April 1, 2025! Tender Offer is now the primary exchange buyback route.'
        },
        {
          topic: 'Fixed Price Delisting Route (SEBI Delisting Amendment, Sept 2024)',
          earlier: 'Voluntary delisting required Reverse Book Building (RBB) price discovery.',
          now: 'Frequently traded companies can now delist via a Fixed Price offer at >=15% premium over the Floor Price without RBB.'
        }
      ],
      summary:
        'Open Market Stock Exchange buybacks are phased out from April 1, 2025, making Tender Offer (15% Small Shareholder reservation, 5-day tendering) the main route. Delisting succeeds at >=90% via RBB or the 2024 Fixed Price route (>=15% premium).',
      statutoryBasis:
        'SEBI Buyback 2018 (2023 amd) | Delisting 2021 (2024 amd) | SBEB 2021.',
      juniorAngle:
        'Remember Small Shareholder = shareholder holding shares worth <= Rs. 2,00,000 as on Record Date; SBEB Trust secondary market holding capped at 5% (ESOP/SAR) / 2% (Purchase) with max 2% in a FY.',
      seniorAngle:
        'Watch SAST Reg 10(4): If a buyback pushes promoter voting power past 25% or 5% creeping, promoter must reduce excess within 90 days UNLESS they did not vote in favor of the buyback AND didn\'t increase control.',
      redFlags:
        'Advising Open Market Stock Exchange buyback post-April 2025; missing the SAST Reg 10(4) passive breach trap.'
    },
    freeSource: 'SEBI Buyback 2018, Delisting 2021 & SBEB 2021 Regulations (sebi.gov.in)'
  },
  {
    id: 'SEBI-10',
    category: 'SEBI Regulations',
    subtopic: 'LODR Routine Calendar, Integrated Filing & HVDLEs',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Listed Company / Secretarial Practice',
    interviewerPrompt:
      'Give me the quarterly, half-yearly, and annual SEBI LODR compliance calendar for an equity-listed company, and explain what triggers High Value Debt Listed Entity (HVDLE) corporate governance norms.',
    followUps: [
      'Within how many days must Q4 / Annual audited financial results be submitted under Regulation 33?',
      'What is the consequence of delaying a LODR filing—does SEBI immediately prosecute or is there an SOP fine?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 7, 13, 15(1A), 23, 24A, 27, 31, 33, 34, 44, 46, 52, 62 of SEBI (LODR) Regulations, 2015; SEBI Circular on Integrated Filing (Dec 31, 2024) & SOP Circular.',
      stepByStep: [
        'Quarterly (within 21 days — or 30 days under Integrated Filing (Governance)): Reg 13(3) Investor Grievances, Reg 27(2) Corporate Governance Report, Reg 31(1)(b) Shareholding Pattern (Note: Reconciliation of Share Capital Audit u/r 76 DP Regs in 30 days).',
        'Quarterly/Annual Financials (Reg 33): 45 days (Q1, Q2, Q3) and 60 days (Q4 & Annual Audited) — submitted with Integrated Filing (Financial) including Reg 23(9) RPTs on same day!',
        'Annual Filings: Reg 34 Annual Report (same day as AGM notice dispatch); Reg 24A ASCR (60 days of FY end); Reg 7(3) & 40(9) compliance certificates (30 days of FY end—note Reg 7(3)/40(9) rationalized under Dec 2024 amendments!).',
        'Event-Driven: Reg 44(3) Voting Results within 2 WORKING days of GM; Reg 46 Website updates within 2 WORKING days.',
        'HVDLE Check (Reg 15(1A)): Listed NCDs outstanding >= Rs. 500 Cr (raised/rationalized to Rs. 1,000 Cr under recent SEBI reforms) triggers full Chapter IV Reg 16-27 governance!'
      ],
      amendments: [
        {
          topic: 'SEBI Integrated Filing System & Compliance Rationalization (LODR Dec 2024 & Circular Dec 31, 2024)',
          earlier: 'Companies filed Investor Complaints (Reg 13(3)), CG Report (Reg 27(2)), RPTs (Reg 23(9)), and Financials (Reg 33) as separate scattered filings at 21/30/45 days.',
          now: 'SEBI consolidated them into TWO quarterly filings: Integrated Filing (Governance) within 30 days of quarter end and Integrated Filing (Financial) within 45/60 days, and omitted redundant Reg 7(3) & Reg 40(9) annual certificates!'
        },
        {
          topic: 'Reg 44(3) Voting Results & Reg 27(2) Timelines (2021 Amendments)',
          earlier: 'Voting results were due in 48 hours and CG Report in 15 days.',
          now: 'Voting results changed to 2 WORKING days, and CG Report changed from 15 to 21 days (now 30 days via Integrated Filing).'
        }
      ],
      summary:
        'Reg 33 Financials: 45 days (Q1-Q3), 60 days (Annual); Reg 24A ASCR: 60 days; Reg 44(3) Voting Results: 2 working days; Reg 31/27(2)/13(3) streamlined under Dec 2024 Integrated Filing (30/45/60 days). Delays attract SEBI SOP per-day fines & promoter demat freeze.',
      statutoryBasis:
        'SEBI LODR Reg 13, 15(1A), 23, 24A, 27, 31, 33, 34, 44, 46 | SOP Circular.',
      juniorAngle:
        'Always verify SOP fine notices immediately—unpaid fines beyond 15 days trigger freezing of ALL promoter/promoter group demat accounts!',
      seniorAngle:
        'Implement Reg 34(2)(f) BRSR (Top 1,000 entities) and BRSR Core value-chain assurance schedules with Sustainability/Operations heads early.',
      redFlags:
        'Quoting 15 days for CG Report or 48 hours for voting results; ignoring the Dec 2024 Integrated Filing consolidation.'
    },
    freeSource: 'SEBI (LODR) Regulations 2015 & SEBI SOP Circular (sebi.gov.in)'
  },
  {
    id: 'SEBI-11',
    category: 'SEBI Regulations',
    subtopic: 'Statutory Auditor Resignation & KMP Disclosures',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Listed MNC / Big 4',
    interviewerPrompt:
      'Your listed company\'s Statutory Auditor submits a resignation letter citing "pre-occupation" 10 days before the Q2 Audit Committee meeting. What does SEBI\'s Auditor Resignation Circular mandate, and can the company accept a simple "pre-occupation" letter?',
    followUps: [
      'Within what period after a quarter end must an auditor issue a Limited Review Report before resigning?',
      'What must the Audit Committee do before the resignation becomes effective?'
    ],
    answer: {
      sectionsInvolved:
        'Regulation 30 & Schedule III Part A Para A Clause 7A of SEBI (LODR) Regulations, 2015; SEBI Master Circular (incorporating CIR/CFD/CMD1/114/2019); Sections 139(8), 140(2) of Companies Act, 2013; Form ADT-3.',
      stepByStep: [
        'Reject generic "pre-occupation" resignation for listed entity: invoke SEBI Master Circular conditions immediately.',
        'Apply the 45-Day Rule: Since resignation is 10 days before Q2 Audit Committee (or within/after 45 days of quarter end): if resigned <= 45 days from quarter end, auditor MUST issue Limited Review/Audit Report for that quarter before resigning; if > 45 days, for that quarter AND the next quarter! (If signed 3 quarters of a FY, must issue full FY Audit Report!).',
        'Obtain mandatory Annexure A declaration from resigning auditor detailing exact reasons and confirming whether management denied information or restricted scope.',
        'Disclose resignation + detailed reasons to Stock Exchanges within 24 hours u/r 30 Clause 7A.',
        'Convene Audit Committee immediately to deliberate on resignation & Annexure A; submit Audit Committee\'s views to Stock Exchanges within 24 hours of AC meeting.',
        'Ensure outgoing auditor files Form ADT-3 with ROC within 30 days u/s 140(2); Board fills casual vacancy within 30 days + GM approves within 3 months u/s 139(8)(i).'
      ],
      amendments: [
        {
          topic: 'Strict Exit Conditions on Listed Company Auditors (SEBI Circular Oct 18, 2019 & LODR Para A Clause 7A)',
          earlier: 'Statutory auditors frequently quit listed companies mid-quarter citing "pre-occupation" right before adverse financial results without finishing Limited Review.',
          now: 'SEBI barred casual resignations—enforcing the 45-day / 3-quarter completion lock, mandatory Annexure A non-cooperation disclosure, and public Audit Committee review within 24 hours.'
        }
      ],
      summary:
        'NO—cannot accept vague "pre-occupation". Under SEBI Circular, auditor must sign current quarter (or current + next if >45 days; or full FY if 3 quarters signed) + submit Annexure A, and Audit Committee must report its views to Exchanges within 24 hrs.',
      statutoryBasis:
        'SEBI LODR Reg 30 Clause 7A | SEBI Master Circular | Sec 139(8), 140(2) | Form ADT-3.',
      juniorAngle:
        'Ensure incoming casual-vacancy auditor files ADT-1 within 15 days of GM ratification (within 3 months of Board recommendation).',
      seniorAngle:
        'If Annexure A flags management restriction or fraud u/s 143(12), notify NFRA/Board immediately and protect Audit Committee independence.',
      redFlags:
        'Missing the 45-day and 3-quarter completion locks; forgetting ADT-3 (30 days) and GM ratification within 3 months.'
    },
    freeSource: 'SEBI LODR Master Circular (Resignation of Statutory Auditors) & Sec 139/140'
  },
  {
    id: 'SEBI-12',
    category: 'SEBI Regulations',
    subtopic: 'Minimum Public Shareholding (MPS) & OFS / QIP Routes',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Listed MNC / Law Firm',
    interviewerPrompt:
      'An MNC acquired 82% of an Indian listed company via an Open Offer, breaching the 75% Maximum Promoter Shareholding ceiling (25% MPS rule). How much time does the MNC have to restore 25% MPS, and what are the permitted methods under SEBI circulars?',
    followUps: [
      'What penalties or freezing orders apply if the MNC misses the 12-month MPS compliance deadline?',
      'Can a newly listed company with post-issue capital > Rs. 4,000 Cr take longer than 3 years to reach 25% MPS?'
    ],
    answer: {
      sectionsInvolved:
        'Rules 19(2)(b) & 19A of Securities Contracts (Regulation) Rules, 1957 (SCRR); Regulation 38 of SEBI (LODR) Regulations, 2015; SEBI Master Circular on Achieving MPS (Feb 2023).',
      stepByStep: [
        'Identify the exact MPS restoration deadline under SCRR Rule 19A(2): 12 MONTHS from the date public shareholding fell below 25% due to Open Offer (NOT 3 years!).',
        'Evaluate permitted SEBI MPS methods (no arbitrary off-market dumping!): Offer for Sale (OFS) through Stock Exchange (fastest, T+1/T+2), Qualified Institutions Placement (QIP), Rights/Bonus Issue (promoters forego entitlement), or capped open-market sale (2%/5% conditions).',
        'Ensure 100% promoter shareholding is dematerialized and obtain Board/Shareholder approvals (if QIP/Rights).',
        'Execute OFS/QIP with Merchant Banker and notify Stock Exchanges u/r 30 & Reg 31 Shareholding Pattern.',
        'Prevent non-compliance sanctions: missing 12 months triggers Rs. 5,000/day fine (Rs. 10,000/day after 1 yr), freezing of ALL promoter demat accounts, freezing of excess voting rights/dividends, and ban on promoters/directors serving on other listed Boards!'
      ],
      amendments: [
        {
          topic: 'MPS Master Circular Expansion & Large-Cap IPO 5-Year Window (SCRR 2021 & SEBI Feb 2023 Circular)',
          earlier: 'All fresh IPOs had 3 years to reach 25% MPS, and open-market sale limits were narrow.',
          now: 'Very large IPOs (post-issue market cap > Rs. 1,00,000 Cr) get 5 years to reach 25% MPS (10% in 2 yrs); IBC Resolution Plan cos (<10% public) get 12 months for 10% & 3 years for 25%; SEBI Feb 2023 Master Circular added QIP/stock-exchange sale flexibilities.'
        }
      ],
      summary:
        'Under SCRR Rule 19A(2), Open Offer MPS breach must be cured back to 25% within 12 MONTHS via OFS, QIP, Rights/Bonus (foregone by promoter), or approved SEBI routes—else Rs. 5,000-10,000/day fines + promoter demat freeze apply.',
      statutoryBasis:
        'SCRR Rule 19(2)(b), 19A | SEBI LODR Reg 38 | SEBI MPS Master Circular.',
      juniorAngle:
        'Distinguish the 3 clocks: Fresh IPO = 3 yrs (5 yrs if >1L Cr mcap); Open Offer breach = 12 months; IBC Resolution Plan = 12m (10%) / 3 yrs (25%).',
      seniorAngle:
        'If the MNC parent actually prefers taking the company private rather than diluting below 75%, evaluate Voluntary Delisting (Reg 21) vs OFS—note SEBI allows a delisting offer or MPS dilution path within specific rules.',
      redFlags:
        'Saying promoters have 3 years after an Open Offer breach; thinking promoters can freely sell 7% on the open market without OFS/SEBI MPS route compliance.'
    },
    freeSource: 'SCRR Rule 19A, SEBI LODR Reg 38 & SEBI MPS Circular (sebi.gov.in)'
  }
];
