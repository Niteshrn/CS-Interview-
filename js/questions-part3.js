// Multi-Dimensional, MNC Subsidiary, Cross-Law & Senior Boardroom Strategy Questions
// Covers Round 2, Round 3 (Partner / GC), and Round 4 (Leadership & Ethics)

export const QUESTIONS_PART3 = [
  {
    id: 'MNC-01',
    category: 'MNC & Boardroom Strategy',
    subtopic: 'MNC Indian Subsidiary Governance & FEMA Interplay',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / MNC',
    interviewerPrompt:
      'A German parent company is incorporating a wholly-owned Indian subsidiary (Private Limited) with 2 German directors sitting in Munich. What Companies Act and FEMA rules apply at Day 1, and what happens when the German parent infuses Rs. 50 Crore equity?',
    followUps: [
      'Can both directors be foreign nationals residing in Germany?',
      'What happens if the Indian subsidiary misses filing Form FC-GPR within 30 days of allotment?'
    ],
    answer: {
      summary:
        'At incorporation (SPICe+), at least ONE director MUST be a "Resident Director" u/s 149(3) (stayed in India >=182 days during the financial year; pro-rated in year of incorporation), and foreign subscribers/directors need apostilled/notarized KYC & DSC (or DIR-3). Upon equity infusion: (1) File INC-20A (Commencement of Business) within 180 days BEFORE commencing business/borrowing; (2) Comply with FEMA NDI Rules 2019 (sector cap, pricing guideline—fair value >= DCF/internationally accepted method certified by CA/Merchant Banker/CMA); (3) Issue shares within 60 days u/s 42/62 (and FEMA 60 days!); (4) File PAS-3 within 15/30 days AND RBI Form FC-GPR on FIRMS portal within 30 days of allotment!',
      statutoryBasis:
        'Sections 10A, 149(3), 42, 62 of Companies Act, 2013; FEMA (Non-debt Instruments) Rules, 2019; RBI Master Direction on Reporting under FEMA; Forms SPICe+, INC-20A, PAS-3, FC-GPR, FLA.',
      juniorAngle:
        'Operational MNC checklist: (1) Apostille/Consularize MOA/AOA subscriber sheets & Board resolution of German parent (Hague Convention apostille for Germany!); (2) Obtain KYC & DSC for foreign directors; (3) File INC-20A within 180 days of incorporation; (4) Get KYC report of remitter from AD Category-I bank before filing FC-GPR; (5) File Annual FLA (Foreign Liabilities and Assets) Return with RBI by July 15 every year (mandatory even if no fresh FDI came during the year!).',
      seniorAngle:
        'Multi-dimensional MNC traps: (a) Dual 60-day clock: Under FEMA NDI Rules, shares must be allotted within 60 days of receipt of remittance (else refunded within 15 days without prior RBI approval!); under Companies Act Sec 42, 60 days also applies—if missed, you risk compounding under BOTH FEMA (RBI) and ROC Adjudication! (b) If FC-GPR is filed after 30 days, RBI charges Late Submission Fee (LSF) as a formula based on amount and delay days (if not paid/ineligible, RBI Compounding applies); (c) Check Press Note 3 (PN3) declaration if any beneficial owner is from a land-bordering country (Security Clearance required!); (d) Ensure Sec 90 SBO assessment & BEN-2 filing within 30 days of parent structure review.',
      redFlags:
        'Forgetting the Resident Director requirement u/s 149(3) or thinking a German resident who visits India for 10 days qualifies; missing INC-20A (180 days) or RBI Annual FLA Return (July 15); forgetting FEMA Valuation Certificate even for a 100% WOS!'
    },
    freeSource: 'MCA Sec 10A, 149(3) & RBI Master Direction on Foreign Investment (rbi.org.in)'
  },
  {
    id: 'MNC-02',
    category: 'MNC & Boardroom Strategy',
    subtopic: 'Cross-Border RPT, Transfer Pricing & Global Policy Conflicts',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Listed MNC / Big 4',
    interviewerPrompt:
      'Your listed Indian company pays a 3% annual brand royalty and global IT shared-services cost-allocation fee to its US Parent. Minority institutional shareholders (proxy advisors) challenge it before the AGM, and the US Parent insists on signing without Indian Audit Committee pre-approval. How do you handle this as Head of Secretarial?',
    followUps: [
      'When does a royalty payment to a related party trigger mandatory shareholder approval under SEBI LODR even if below Rs. 1,000 Cr?',
      'What happens to the contract if the Audit Committee rejects ratification?'
    ],
    answer: {
      summary:
        'Two hard statutory triggers govern this: (1) Under SEBI LODR Reg 23(1A), payments for brand usage or royalty to a related party exceeding 5% of annual consolidated turnover are DEEMED MATERIAL and require prior shareholder approval (with ALL related parties, including the US Parent, barred from voting in favor!); (2) Under Reg 23(2), EVERY RPT (even 3% royalty or IT cost allocation!) requires PRIOR approval of ONLY Independent Directors on the Audit Committee—regardless of whether it is Arm\'s Length or in the Ordinary Course of Business! Signing first without prior Audit Committee approval violates LODR Reg 23(2) and Sec 177.',
      statutoryBasis:
        'SEBI LODR Regulations 23(1A), 23(2), 23(4); Sections 177(4)(iv) & 188 of Companies Act, 2013; Income Tax Act Transfer Pricing (Sec 92); FEMA Current Account Rules.',
      juniorAngle:
        'Prepare the mandatory RPT dossier for Audit Committee (per SEBI Industry Standards Forum / Master Circular RPT disclosure format): nature/tenure/value of contract, % of consolidated & standalone turnover, justification of why it benefits the listed entity, Transfer Pricing benchmarking report (OECD/TNMM/CUP), and certification from CFO/CEO that terms are in interest of the listed entity.',
      seniorAngle:
        'Executive negotiation with Global HQ & Proxy Advisors: (1) Explain clearly to US GC/CFO that Indian law imposes personal liability on KMPs/CS and Exchange fines/enforcement if executed without prior ID approval—global master service agreements (MSAs) MUST include an "Indian Regulatory Condition Precedent" clause making effectivity subject to Audit Committee / Shareholder approval; (2) Address proxy advisor scrutiny proactively by documenting quantifiable commercial benefit to India (revenue growth, R&D access, global enterprise software savings), capping royalty, and presenting independent Big 4 benchmarking; (3) Note Dec 2024 LODR amendment: Audit Committee IDs may ratify an inadvertent RPT up to Rs. 1 Cr within 3 months subject to strict disclosures, NOT multi-crore planned parent MSAs!',
      redFlags:
        'Citing the general 10%/Rs. 1,000 Cr threshold and forgetting the special 5% consolidated turnover threshold for Brand/Royalty under Reg 23(1A); allowing the US Parent to vote in favor of its own Material RPT.'
    },
    freeSource: 'SEBI LODR Reg 23(1A) & 23(2) (sebi.gov.in)'
  },
  {
    id: 'MNC-03',
    category: 'MNC & Boardroom Strategy',
    subtopic: 'Whistleblower / Fraud Investigation & KMP Liability',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Listed MNC / Big 4 Forensic / Law Firm',
    interviewerPrompt:
      'An anonymous whistleblower email reaches the Audit Committee Chairperson alleging that the Managing Director and CFO inflated Q2 revenue using circular vendor invoices. As Company Secretary (and KMP u/s 203), what is your exact legal duty under Companies Act, SEBI LODR, and PIT—especially if the MD orders you to suppress the email or delay disclosure?',
    followUps: [
      'When must a fraud or forensic audit initiation be disclosed under SEBI LODR Regulation 30?',
      'What is the statutory auditor\'s reporting duty under Section 143(12) if fraud >= Rs. 1 Crore is suspected?'
    ],
    answer: {
      summary:
        'As CS & Compliance Officer, you report directly to the Board / Audit Committee on governance and cannot obey an unlawful instruction from the MD. Immediately: (1) Place the whistleblower complaint before the Audit Committee Chairperson (Vigil Mechanism u/s 177(9) & LODR Reg 22); (2) Lock down Trading Window under PIT Reg 9 / Schedule B (potential UPSI!); (3) Initiate an independent forensic investigation supervised solely by Independent Directors on the Audit Committee; (4) Comply with SEBI LODR Schedule III Para A Clause 17 (mandating disclosure of initiation of forensic audit & final forensic report!) and Clause 6 (fraud/default by promoter/director/KMP).',
      statutoryBasis:
        'Sections 143(12), 177(9)-(10), 203, 205, 447 of Companies Act, 2013; Rule 13 of Companies (Audit and Auditors) Rules, 2014 (Form ADT-4); SEBI LODR Reg 4(2)(f), 22, 30 & Schedule III Para A Clauses 6 & 17; SEBI (PIT) Reg 2015.',
      juniorAngle:
        'Key thresholds & disclosures: (1) Under Sec 143(12) + Rule 13, if Auditor suspects fraud involving >= Rs. 1 Crore by officers/employees, Auditor reports to Board/Audit Committee within 2 days -> seeks reply within 45 days -> reports to Central Government in Form ADT-4 within 15 days thereafter (for < Rs. 1 Cr, report to Audit Committee within 2 days and disclose in Board Report); (2) Under LODR Schedule III Para A Clause 17, initiation of forensic audit (by whatever name called) to detect misappropriation/fraud/financial irregularities MUST be disclosed within 24 hours (12 hours if internal decision? Wait—Clause 17 says within 24 hours of initiation/receipt of final report with reasons & entity conducting audit).',
      seniorAngle:
        'KMP & CS Personal Protection Strategy: (a) Document every communication in writing to the Audit Committee Chairperson & Lead Independent Director—never verbally absorb pressure from MD/CFO; (b) Under Sec 205, the CS\'s statutory duty is to report to the Board about compliance with the Act and ensure Board/Committee adherence to Secretarial Standards; (c) Ensure the MD & CFO recuse themselves from Audit Committee oversight of the investigation and have NO access to whistleblower identity or forensic working papers; (d) Check D&O liability insurance notification timelines; (e) Note that under LODR Reg 30 Para A Clause 6, fraud by KMP/Director/Promoter is DEEMED material (no rupee threshold!)—assess whether credible prima facie evidence exists vs unverified allegation before Exchange filing, while keeping SDD/Trading Window sealed immediately.',
      redFlags:
        'Asking the MD/CFO to investigate a complaint against themselves; waiting until the forensic audit finishes to disclose (Clause 17 mandates disclosure upon INITIATION of forensic audit as well as final report!); forgetting immediate Trading Window closure under PIT.'
    },
    freeSource: 'MCA Sec 143(12), 177(9), 205 & SEBI LODR Schedule III Para A Clause 6 & 17'
  },
  {
    id: 'MNC-04',
    category: 'MNC & Boardroom Strategy',
    subtopic: 'IBC Interplay & Moratorium Effects on CS Compliances',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Big 4 Restructuring / Law Firm',
    interviewerPrompt:
      'A listed company has just been admitted into Corporate Insolvency Resolution Process (CIRP) under Section 7 of IBC, and an Interim Resolution Professional (IRP) is appointed. As the Company Secretary, do Board powers, ROC filings, SEBI LODR compliances, and AGM requirements stop during Moratorium (Sec 14)?',
    followUps: [
      'Which SEBI LODR Board/Committee provisions are exempted during CIRP under Regulation 15(2A) and (2B)?',
      'Who signs AOC-4 and MGT-7 while the company is under CIRP?'
    ],
    answer: {
      summary:
        'NO—statutory filings and listed compliance do NOT stop during CIRP! Under Sec 17 of IBC, the powers of the Board of Directors are SUSPENDED and vest in the IRP/RP, who manages the company as a going concern and must ensure compliance with all applicable laws (Sec 17(2)(e)). Under SEBI LODR Reg 15(2A) & (2B), Reg 17 (Board composition), 18 (Audit Committee), 19 (NRC), 20 (SRC), and 21 (RMC) do NOT apply during CIRP because the RP exercises Board/Committee powers—HOWEVER, Reg 30 event disclosures (including CIRP admission, CoC meetings, resolution plan filing), Reg 33 financial results, Reg 31 shareholding pattern, and ROC filings (AOC-4, MGT-7, INC-28) MUST continue!',
      statutoryBasis:
        'Sections 14, 17, 23, 30, 31 of Insolvency and Bankruptcy Code, 2016; SEBI LODR Regulations 15(2A), 15(2B) & Schedule III Para A Clause 16; MCA General Circular 08/2020 (Filing by IRP/RP in INC-28).',
      juniorAngle:
        'Day-1 CIRP CS checklist: (1) File NCLT Admission Order in Form INC-28 with ROC (linking IRP/RP as authorized signatory in MCA V3 portal so they can file AOC-4/MGT-7); (2) Disclose CIRP admission & Schedule III Para A Clause 16 milestones (appointment of IRP/RP, number of CoC meetings, resolution plans received/approved/rejected) within 24 hours; (3) Continue Reg 31, Reg 33, Reg 27(2) (noting CIRP exemption for Board/Committees), and Reg 13(3); (4) Note that Sec 14 Moratorium bars suits/recovery/execution against corporate debtor, NOT statutory ROC/SEBI compliances!',
      seniorAngle:
        'Critical traps: (1) Once NCLT approves a Resolution Plan u/s 31 of IBC, note that SEBI ICDR / SAST / LODR give specific fast-track exemptions (e.g., SAST Reg 10(1)(da) Open Offer exemption, LODR Reg 31A(9) Promoter Reclassification exemption, SCRR Rule 19A MPS 10%-in-12-months / 25%-in-3-years timeline, and Companies Act Sec 230/62 deemed shareholder approval for Resolution Plan restructuring!); (2) What if an ID resigns during CIRP? They still must comply with Clause 7B confirmation, though Board powers remain suspended; (3) Remember the CS continues as KMP assisting the RP as a going concern unless terminated.',
      redFlags:
        'Assuming Section 14 Moratorium suspends AOC-4, MGT-7, or SEBI Reg 30/33 filings (it does NOT—RP faces personal penalties & IBBI disciplinary action for non-compliance!); forgetting LODR Reg 15(2A)/(2B) exemptions for Board & Committees during CIRP.'
    },
    freeSource: 'IBBI IBC 2016 (ibbi.gov.in) & SEBI LODR Reg 15(2A)-(2B) & Schedule III Clause 16'
  },
  {
    id: 'MNC-05',
    category: 'MNC & Boardroom Strategy',
    subtopic: 'Shareholder Requisition (Sec 100) & Director Removal (Sec 169)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Law Firm / Listed Company / Big 4',
    interviewerPrompt:
      'An activist shareholder holding 11% of paid-up share capital serves a valid requisition u/s 100(2) to call an EGM to remove two Promoter Directors u/s 169 and appoint two nominees. The Board wants to ignore or reject the requisition. Advise the Board on exact statutory timelines, special notice rules, and legal consequences.',
    followUps: [
      'Can the Board legally decline a valid Section 100 requisition?',
      'What happens if the Board fails to call the EGM within 21 days of receiving the requisition?'
    ],
    answer: {
      summary:
        'The Board CANNOT reject a valid requisition meeting Sec 100(2) criteria (>=1/10th of paid-up share capital carrying voting rights). Under Sec 100(4), the Board MUST proceed within 21 days from receipt of valid requisition to call an EGM on a day NOT later than 45 days from receipt of requisition! If the Board fails to do so within 21 days, the requisitionists themselves may call and hold the EGM within 3 months from the date of requisition (at the company\'s expense, recoverable from defaulting directors u/s 100(6)!). Removal of a director u/s 169 requires Special Notice (Sec 115) at least 14 days before the meeting and Ordinary Resolution (plus opportunity of being heard!).',
      statutoryBasis:
        'Sections 100, 115, 169 of Companies Act, 2013; Rule 17 & 23 of Companies (Management and Administration) Rules, 2014; Secretarial Standard-2; Landmark Case: LIC v. Escorts Ltd. (Supreme Court) & Invesco v. Zee (Bombay HC).',
      juniorAngle:
        'Track the exact Sec 100 + Sec 115 + Sec 169 clocks: (1) Verify requisitionists hold >=10% paid-up voting capital as on date of receipt and requisition is signed by all requisitionists (Rule 17); (2) Board meets & calls EGM within 21 days (EGM date <= 45 days from requisition); (3) Send notice of Special Notice (Sec 115) & director\'s written representation to members at least 7 days before meeting (or read out at meeting); (4) Note: A director appointed by Proportional Representation (Sec 163) or NCLT (Sec 242) CANNOT be removed u/s 169!',
      seniorAngle:
        'Case-law & Boardroom Strategy (Invesco v. Zee / LIC v. Escorts): The Board has NO power to sit in judgment over the commercial wisdom or legality of a shareholder\'s requisition at the threshold—unless the proposed resolution is patently illegal or impossible under law! In a listed entity: (a) Immediately assess SEBI LODR Reg 30 disclosure on receipt of valid requisition; (b) Note that under SEBI LODR Reg 17(1C) / 25(2A), if the activist proposes appointing an Independent Director, that requires a SPECIAL Resolution (75%), whereas removal of a director u/s 169 needs only an ORDINARY Resolution (>50%); (c) Ensure the company provides the Register of Members / e-voting platform cooperation if requisitionists call the EGM u/s 100(4), as blocking e-voting/venue invites strict NCLT/HC injunctions.',
      redFlags:
        'Confusing the 21-day Board action deadline with the 45-day outer EGM date; claiming removal of a director u/s 169 requires a Special Resolution (it requires Ordinary Resolution + Special Notice u/s 115—except removing an Independent Director re-appointed for a SECOND 5-year term u/s 149(10), which requires a Special Resolution u/s 169(1) first proviso!).'
    },
    freeSource: 'MCA Sec 100, 115, 169 & Management Rules 2014'
  },
  {
    id: 'MNC-06',
    category: 'MNC & Boardroom Strategy',
    subtopic: 'Due Diligence (Secretarial / Legal DD) for Big 4 & Law Firms',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / Tier-1 Law Firm',
    interviewerPrompt:
      'You are leading the Corporate Secretarial Due Diligence (DD) of an Indian target company before a Rs. 500 Crore Private Equity acquisition. What are your Top 8 Deal-Breaker Red Flags across MCA records, Share Capital, Board Minutes, and Contracts?',
    followUps: [
      'How do you classify a finding as a "Condition Precedent (CP)" versus a "Condition Subsequent (CS)" or "Indemnity" in the Share Purchase Agreement?',
      'What is a common Section 42 / Stamp Duty defect found in startup & mid-market cap tables?'
    ],
    answer: {
      summary:
        'A sharp Secretarial DD focuses on title to shares, validity of past corporate actions, and hidden statutory liabilities. Top deal-breakers: (1) Sec 42 Private Placement defects (PAS-4 issued before MGT-14, funds used before PAS-3, missing Registered Valuer report); (2) Unpaid Stamp Duty on share certificates/transfers (Indian Stamp Act / State Stamp Acts—unstamped share transfers are void/inadmissible u/s 56(1)!); (3) Unregistered Charges u/s 77 or hidden pledges; (4) Breached Sec 185/186 limits or missing Sec 188/177 RPT approvals; (5) Disqualified directors u/s 164(2) signing resolutions/financials; (6) Missing FEMA FC-GPR / FLA filings on past foreign investments; (7) Non-dematerialization of shares (Rule 9A / 9B); (8) Pending ROC Adjudication / Sec 135 unspent CSR liabilities.',
      statutoryBasis:
        'Rule 9A & 9B of PAS Rules (Demat for Unlisted Public & Non-Small Private Companies!); Sections 42, 56, 77, 135, 164, 185, 186, 188 of Companies Act, 2013; Indian Stamp Act, 1899.',
      juniorAngle:
        'How to run the VDR (Virtual Data Room) check: Reconcile Authorized -> Issued -> Paid-up Capital across MOA, PAS-3/SH-7, Financial Statements, MGT-7, and Register of Members (MGT-1); verify original signed Minutes Books (SS-1/SS-2 page numbering, signatures, date of signing); pull MCA Master Data, Index of Charges, and Signatory details directly from MCA V3 portal to cross-verify against VDR files.',
      seniorAngle:
        'Structuring findings into Transaction Documents (SPA/SHA): (a) Condition Precedent (CP - must be cured BEFORE Closing/money moves): Defective title/missing SH-4/stamp duty on seller\'s shares, demat conversion u/r 9B (mandatory for private companies other than small companies!), obtaining lender NOC u/s 180/loan agreements, rectifying Sec 185 violations or filing overdue FC-GPR/LSF; (b) Condition Subsequent (CS - post-closing 30-90 days): Updating statutory registers, filing DIR-12 for investor nominee directors, post-closing FC-TRS within 60 days; (c) Specific Indemnity: Historical unspent CSR penalties, legacy ROC adjudication exposure, or past tax/FEMA compounding costs.',
      redFlags:
        'Treating all DD errors as equal instead of separating Void/Title defects (CPs) from minor procedural delays; forgetting Rule 9B (effective Sept 30, 2024—every Private Company other than a Small Company MUST dematerialize its securities and issue/transfer securities ONLY in demat form!).'
    },
    freeSource: 'MCA PAS Rules (Rule 9A, 9B), Companies Act 2013 & ICSI Secretarial Audit Manual'
  },
  {
    id: 'MNC-07',
    category: 'MNC & Boardroom Strategy',
    subtopic: 'SEBI Adjudication, Show Cause Notice & Settlement Regulations',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Law Firm / Listed MNC / Big 4',
    interviewerPrompt:
      'Your listed company and its Compliance Officer received a Show Cause Notice (SCN) from SEBI under Section 15HB / Rule 4 of SEBI Adjudication Rules alleging delayed Reg 30 disclosure and an inadvertent PIT Code of Conduct breach. Should you contest on merits, or opt for SEBI Settlement Proceedings?',
    followUps: [
      'Within how many days from receipt of SCN must a Settlement Application be filed?',
      'Are all SEBI violations compoundable/settleable under the Settlement Regulations, 2018?'
    ],
    answer: {
      summary:
        'Under SEBI (Settlement Proceedings) Regulations, 2018, a Settlement Application must be filed within 60 days of receipt of the SCN (extendable up to another 60 days by Panel/WTM on sufficient cause with 25% extra fee). Settlement lets the entity/KMP resolve civil enforcement proceedings WITHOUT admitting or denying findings of fact or guilt—crucial for protecting reputation, avoiding director disqualification worries, and capping monetary exposure—UNLESS the violation has market-wide impact, caused investor loss not made good, or involves serious fraud/repetitive defaults (Reg 5 exclusions).',
      statutoryBasis:
        'SEBI (Settlement Proceedings) Regulations, 2018 (Reg 3, 4, 5, Schedule II); Sections 15A to 15HB & 15JB of SEBI Act, 1992; SEBI (Procedure for Holding Inquiry and Imposing Penalties) Rules, 1995.',
      juniorAngle:
        'Know the dual procedure: (1) Litigation track: Request inspection of relied-upon documents -> file detailed written reply to SCN -> attend personal hearing before Adjudicating Officer (AO) -> appeal AO order before SAT (Securities Appellate Tribunal) within 45 days u/s 15T; (2) Settlement track: File Settlement Application with processing fee within 60 days of SCN -> appear before Internal Committee (IC) -> High Powered Advisory Committee (HPAC) -> Panel of WTMs -> pay Indicative Settlement Amount (computed via Schedule II formula factoring Base Amount x Proceeding Conversion Factor x Aggravating/Mitigating factors!).',
      seniorAngle:
        'Decision matrix for GC / Board: (a) Contest on merits if there is a strong statutory defense (e.g., information was not UPSI/material under objective criteria, no trading occurred during window, or SEBI\'s SCN relies on retrospective interpretation); (b) Settle early (even suo motu BEFORE SCN! Under Schedule II, voluntary/pre-SCN settlement gives a lower Proceeding Conversion Factor, slashing the settlement amount vs post-SCN or post-appeal); (c) Beware Reg 5(2) non-settleable defaults (insider trading involving unlawful gains > certain gravity/market-wide fraud/failure to comply with previous SEBI orders) and verify mandatory disclosure of SCN/Settlement Order under LODR Reg 30 Schedule III Para A Clause 20!',
      redFlags:
        'Thinking Settlement means "admitting guilt" (Settlement Orders are explicitly "without admission or denial of guilt"); missing the 60-day window from SCN receipt; forgetting LODR Reg 30 Clause 20 disclosure of regulatory SCN/penalties!'
    },
    freeSource: 'SEBI (Settlement Proceedings) Regulations 2018 & SEBI Act 1992 (sebi.gov.in)'
  },
  {
    id: 'MNC-08',
    category: 'MNC & Boardroom Strategy',
    subtopic: 'Dematerialization for Private Companies (Rule 9B) & Share Transfers',
    level: 'Junior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / MNC Subsidiary / Secretarial Practice',
    interviewerPrompt:
      'Explain Rule 9B of the PAS Rules (Dematerialization of securities for Private Companies). Does an Indian wholly-owned subsidiary of a foreign MNC—even if its turnover is small—have to dematerialize its shares?',
    followUps: [
      'Why does a subsidiary or holding company NEVER qualify as a "Small Company" under Section 2(85)?',
      'What happens if a private company covered under Rule 9B tries to issue bonus/rights shares or register a share transfer without ISIN / demat?'
    ],
    answer: {
      summary:
        'YES! Under Section 2(85) proviso of the Companies Act, 2013, a "Holding Company or a Subsidiary Company" CANNOT be a Small Company—regardless of how tiny its paid-up capital or turnover is! Therefore, EVERY Indian subsidiary (including a 100% MNC WOS, unless it is a Section 8 company or Govt company) is covered by Rule 9B of PAS Rules, 2014 (mandatory from Sept 30, 2024 / extended timeline up to June 30, 2025 via MCA notification): it MUST obtain ISIN, facilitate dematerialization of all existing securities, ensure all promoter/director/KMP holdings are dematerialized before any fresh issue/buyback, and file half-yearly Form PAS-6 within 60 days of each half-year!',
      statutoryBasis:
        'Section 2(85) & Section 29(1A) of Companies Act, 2013; Rule 9B of Companies (Prospectus and Allotment of Securities) Rules, 2014 (inserted Oct 27, 2023, extended to June 30, 2025 for existing private cos); Form PAS-6.',
      juniorAngle:
        'Step-by-step execution: (1) Amend AOA if AOA restricts demat/depositories; (2) Appoint RTA (Registrar & Share Transfer Agent) and execute Tripartite Agreement with NSDL/CDSL; (3) Obtain ISIN for every class of security (Equity, Preference, Debentures); (4) Ensure foreign parent / shareholders open Demat Accounts in India (note: foreign corporate shareholders need PAN + KYC + Depository Participant onboarding, which takes 3-6 weeks!); (5) File Form PAS-6 half-yearly (within 60 days of Sept 30 and March 31, certified by PCS/PCA).',
      seniorAngle:
        'MNC & Big 4 advisory point: (1) Why foreign parents miss this: Many MNCs assume "private company with Rs. 1 Lakh capital = Small Company"—catching the Sec 2(85) subsidiary exclusion immediately prevents blocked capital infusions, blocked share transfers, and Sec 450 penalties! (2) Even if a shareholder doesn\'t convert physical shares to demat, the company STILL must get ISIN and cannot register any transfer (except transmission) or make any fresh issue/buyback/bonus until that subscriber/promoter/director/KMP\'s entire holding is in demat; (3) Also note Share Warrants issued prior to 2013 had to be converted/dematted under Rule 9(2)!',
      redFlags:
        'Assuming a tiny Rs. 1 Lakh subsidiary of a US/German MNC is a "Small Company" (Sec 2(85) explicitly excludes ALL holding and subsidiary companies!); forgetting Form PAS-6 half-yearly filing.'
    },
    freeSource: 'MCA Sec 2(85), Sec 29 & PAS Rules Rule 9B (mca.gov.in)'
  },
  {
    id: 'MNC-09',
    category: 'MNC & Boardroom Strategy',
    subtopic: 'Boardroom Leadership, Stakeholder Conflict & Ethics',
    level: 'Senior CS',
    round: 'Round 4: Leadership & Ethics',
    firmFocus: 'Big 4 Partner / MNC General Counsel / HR',
    interviewerPrompt:
      'In a Big 4 client engagement or an MNC Boardroom, two senior stakeholders (say, the Tax Partner / CFO and the Business Head) want to backdate a Board Resolution by 10 days to match an investment agreement date. How do you handle this without burning bridges—or when do you draw an absolute hard line?',
    followUps: [
      'What are your personal liabilities as Company Secretary if a backdated resolution is filed in MGT-14 or relied upon in an NCLT/SEBI proceeding?',
      'Give a structured alternative that solves the commercial objective legally without backdating.'
    ],
    answer: {
      summary:
        'Backdating a statutory Board Resolution or Minutes is forgery/false statement u/s 448 & 449 of the Companies Act, 2013, violates Secretarial Standard-1, and exposes the CS to personal criminal liability, imprisonment/fine, and ICSI professional misconduct cancellation of membership! You draw an absolute, calm, non-negotiable line against backdating—and immediately offer lawful commercial alternatives such as **Ratification** (passing a current-dated Board Resolution expressly ratifying prior actions taken by officers/authorized signatories) or **Effective Date** mechanics.',
      statutoryBasis:
        'Sections 118, 205, 447, 448, 449 of Companies Act, 2013; ICSI Company Secretaries Act, 1980 (Code of Conduct); Secretarial Standard-1.',
      juniorAngle:
        'How to respond professionally even as a Junior CS: Never sign or upload a backdated MGT-14/PAS-3 or tamper with the Minutes Book. Escalate immediately to your Senior CS / Partner / Audit Chair with clear statutory facts ("Under Sec 448 and SS-1, dates on resolutions and digital signatures/SDD/ROC timestamps cannot be altered—doing so invalidates the filing and exposes the Directors and Company to Sec 448/447 action").',
      seniorAngle:
        'Executive Maturity Framework (3-step Big 4 / GC answer): (1) **Protect the Business & Directors**: Frame your refusal not as "I want to be difficult", but as "I am protecting the MD, Board, and Firm from personal Sec 448 prosecution and making the underlying transaction legally challengeable"; (2) **Provide the Lawful Fix**: Explain *Ratification* (Board passes resolution today taking note of and ratifying the execution of the agreement on the earlier date, or validating execution under existing general delegation of authority u/s 179(3) / Power of Attorney!)—plus disclose any technical delay honestly if a form deadline passed and pay standard/adjudication fee rather than committing fraud; (3) **Document Audit Trail**: Keep clear written advice on record.',
      redFlags:
        'Saying "If it\'s only 10 days and no one gets hurt, I would check with the MD" (instant rejection in any Big 4/MNC ethics round!); failing to propose **Ratification** as the practical commercial alternative.'
    },
    freeSource: 'MCA Sec 448, 449 & ICSI Code of Conduct (icsi.edu)'
  },
  {
    id: 'MNC-10',
    category: 'MNC & Boardroom Strategy',
    subtopic: 'Managing High-Volume Multi-Entity Compliance & Automation',
    level: 'Both (Multi-Level)',
    round: 'Round 4: Leadership & Ethics',
    firmFocus: 'Big 4 / MNC Group Secretarial',
    interviewerPrompt:
      'Suppose you join our MNC / Big 4 team and inherit 35 Indian group companies (1 listed, 12 unlisted public, 22 private subsidiaries) where compliance tracking is currently in scattered spreadsheets and 4 entities have overdue filings. Walk me through your 30-60-90 Day Action Plan.',
    followUps: [
      'How do you prioritize which non-compliances to cure first?',
      'What KPIs and controls do you put in place so the Board/Audit Committee has zero surprises?'
    ],
    answer: {
      summary:
        'A structured 30-60-90 Day Risk-Based Governance Plan: **Days 1-30 (Diagnostic & Triage)**: Pull MCA V3 Master Data, Index of Charges, and Stock Exchange portal status for all 35 entities; classify overdue items by severity (Red: Listed LODR/PIT/SDD & Sec 164(2) disqualification risks & FEMA FC-GPR; Amber: AOC-4/MGT-7/DPT-3/PAS-6; Green: internal registers). **Days 31-60 (Cure & Standardize)**: Clear overdue filings/condonations/adjudication prep, centralize statutory calendars & standardized SS-1/SS-2 templates, verify SDD & Demat Rule 9B readiness. **Days 61-90 (Automate & Assure)**: Implement unified Compliance Management System/dashboards, quarterly Compliance Certificates from functional heads to Board (Reg 17(3)), and pre-audit health checks.',
      statutoryBasis:
        'SEBI LODR Regulation 17(3) (Board periodic review of compliance reports & rectification steps); Section 134(5)(f) (Directors Responsibility Statement on proper systems to ensure compliance); Section 205 (Functions of CS).',
      juniorAngle:
        'Show operational ownership: Create an entity-wise Master Compliance Tracker (CIN, Registered Office, Paid-up Capital, Turnover, Borrowings, Resident Director status, Statutory/Secretarial Auditor dates, AGM due dates, ISIN/RTA details, FEMA/SEBI applicability) so every threshold-based trigger (CSR, MGT-8, Sec 204, XBRL, Audit Committee, Rule 9B) is visible at a glance.',
      seniorAngle:
        'Show C-suite & Partner polish: Tie compliance directly to the Board\'s Directors Responsibility Statement u/s 134(5)(f) and SEBI LODR Reg 17(3). Implement a Maker-Checker sign-off workflow across Finance (RPTs, CSR, DPT-3, FEMA), HR (ESOPs, POSH Act annual return, KMP/DP changes), and Legal (litigation u/r 30), feeding into a quarterly "Traffic-Light Compliance Dashboard" presented to the Audit Committee.',
      redFlags:
        'Giving a vague answer like "I will read all files and work hard" without risk-prioritization (Listed PIT/LODR & Sec 164(2) disqualification risks MUST come before routine register updates!) or without tying back to Sec 134(5)(f) & LODR Reg 17(3).'
    },
    freeSource: 'MCA Sec 134(5)(f), 205 & SEBI LODR Reg 17(3)'
  }
];
