// Multi-Dimensional, MNC Subsidiary, Cross-Law & Senior Boardroom Strategy Questions
// Format: Sections/Regulations Involved -> Step-Wise Procedure -> Amendments (Earlier vs. Now) -> Summary -> Junior/Senior -> Red Flags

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
      sectionsInvolved:
        'Sections 7, 10A, 42, 62, 149(3), 90 of Companies Act, 2013; FEMA (Non-debt Instruments) Rules, 2019; RBI Master Direction on Reporting under FEMA; PAS Rule 9B; Forms SPICe+, INC-20A, PAS-3, FC-GPR, FLA, BEN-2.',
      stepByStep: [
        'At Incorporation: Ensure at least ONE Director is a Resident Director u/s 149(3) (stayed in India >=182 days in FY; pro-rated in year of incorporation) — two German residents sitting in Munich CANNOT incorporate alone!',
        'Apostille/Legalize German parent\'s Board resolution, COI, MOA/AOA subscriber sheets & foreign director KYC (Hague Apostille for Germany); file SPICe+ & obtain COI/PAN/TAN.',
        'Obtain ISIN / Demat readiness u/r 9B of PAS Rules (a subsidiary is NEVER a Small Company u/s 2(85)!) and file Form INC-20A (Commencement of Business) within 180 days of incorporation BEFORE starting business or borrowing.',
        'For Rs. 50 Cr Equity Infusion: Verify Automatic Route sectoral cap & Press Note 3 (land-bordering country check); obtain Valuation Certificate (DCF/internationally accepted method by CA/Merchant Banker/CMA — issue price >= Fair Value!).',
        'Receive inward remittance in Indian bank via SWIFT; obtain FIRC & AD Bank KYC Report of remitter.',
        'Allot equity shares via Board Resolution WITHIN 60 DAYS of receiving funds (both Sec 42 & FEMA NDI Rules enforce 60 days!); file Form PAS-3 (15/30 days) and credit shares in Demat.',
        'Within 30 days of allotment: file RBI Form FC-GPR on FIRMS portal (if delayed, pay RBI Late Submission Fee / Compounding!). Also file Annual FLA Return by July 15 every year and BEN-2 (SBO) within 30 days of BEN-1.'
      ],
      amendments: [
        {
          topic: 'Mandatory Demat for ALL Subsidiaries (PAS Rule 9B, Oct 2023) & Resident Director Pro-Rata (2017/2020)',
          earlier: 'Small foreign-owned private subsidiaries issued physical share certificates (SH-1), and Sec 149(3) tested 182 days in the "previous calendar year" (creating impossibility for newly incorporated cos!).',
          now: 'Sec 149(3) tests 182 days in the current FY (proportionately in year of incorporation); and Rule 9B forces EVERY Indian subsidiary (regardless of tiny capital) to obtain ISIN, open foreign parent\'s Demat account, and issue/transfer shares strictly in Demat + file half-yearly PAS-6!'
        },
        {
          topic: 'Press Note 3 Security Clearance (2020) & RBI LSF Formula Rationalization (Sept 2022)',
          earlier: 'Automatic FDI applied regardless of parent country, and minor FC-GPR delays required lengthy RBI Compounding.',
          now: 'Press Note 3 mandates prior Govt approval if beneficial owner is from a land-bordering country; RBI Master Direction introduced standardized Late Submission Fee (LSF) on FIRMS for delayed FC-GPR/FLA up to 3 years.'
        }
      ],
      summary:
        'Need >=1 Resident Director u/s 149(3), INC-20A within 180 days, Rule 9B Demat/ISIN (subsidiaries are never Small Cos), FEMA Valuation >= Fair Value, allotment within 60 days, PAS-3 + RBI FC-GPR within 30 days, and Annual FLA by July 15.',
      statutoryBasis:
        'Sec 10A, 42, 62, 149(3), 90 | FEMA NDI Rules 2019 | PAS Rule 9B | Forms SPICe+, INC-20A, PAS-3, FC-GPR, FLA, PAS-6.',
      juniorAngle:
        'Warn foreign parents early: opening an Indian Demat account for a German parent requires PAN + KYC + Depository Participant onboarding (3-6 weeks) BEFORE share allotment!',
      seniorAngle:
        'Coordinate the dual 60-day clock (FEMA + Companies Act): missing 60 days triggers BOTH ROC Adjudication u/s 42 AND RBI FEMA compounding.',
      redFlags:
        'Saying two German directors can run an Indian subsidiary with no Resident Director; forgetting INC-20A (180 days) or FEMA Valuation even for a 100% WOS.'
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
      sectionsInvolved:
        'Regulations 23(1A), 23(2), 23(4) of SEBI (LODR) Regulations, 2015; Sections 177(4)(iv), 188 of Companies Act, 2013; Income Tax Act Sec 92 (Transfer Pricing); FEMA Current Account Rules.',
      stepByStep: [
        'HALT Execution Immediately: Inform US GC/CFO in writing that under Indian law (LODR Reg 23(2) & Sec 177), signing an RPT with US Parent WITHOUT prior Audit Committee (Independent Directors only!) approval is an immediate statutory violation regardless of arm\'s length pricing.',
        'Insert "Indian Regulatory Condition Precedent" clause in Global MSA making Indian obligations effective ONLY upon Indian Audit Committee (and Shareholder, if material) approval.',
        'Test 5% Brand/Royalty Threshold (Reg 23(1A)): Note that while 3% royalty alone is below 5%, aggregate ALL brand/royalty payments to related parties across the FY against 5% of annual consolidated turnover (and aggregate ALL US Parent RPTs against Rs. 1,000 Cr / 10% consolidated TO!).',
        'Compile Evidence Dossier for Independent Directors & Proxy Advisors: Big 4 Transfer Pricing study (CUP/TNMM), cost-allocation keys, quantifiable ROI/revenue uplift in India, and peer MNC royalty benchmarks.',
        'Obtain PRIOR Audit Committee ID approval -> if Material RPT or >5% Royalty, seek Shareholder approval where US Parent & ALL Related Parties are barred from voting TO APPROVE (Reg 23(4)).',
        'If Audit Committee rejects ratification of an unapproved contract <= Rs. 1 Cr (or > Rs. 1 Cr): contract is voidable at Audit Committee\'s option u/s 177(4)(iv), and directors involved face indemnification liability.'
      ],
      amendments: [
        {
          topic: '5% Royalty Shareholder Trigger (Reg 23(1A), 2019) & Rs. 1 Cr Ratification Cap (Dec 2024)',
          earlier: 'Brand/Royalty payments followed the general 10% materiality threshold, and no LODR ratification cap existed.',
          now: 'Reg 23(1A) triggers mandatory shareholder vote (no RP voting in favor!) whenever brand/royalty payments exceed 5% of consolidated turnover; Dec 2024 LODR amendment permits ID ratification ONLY up to Rs. 1 Cr within 3 months!'
        }
      ],
      summary:
        'Never allow US Parent signing before Indian Audit Committee ID pre-approval. Brand/Royalty >5% of consolidated turnover triggers Shareholder approval u/r 23(1A) where US Parent cannot vote in favor. Defuse proxy advisors with TP benchmarking and commercial ROI proof.',
      statutoryBasis:
        'SEBI LODR Reg 23(1A), 23(2), 23(4) | Sec 177, 188 | Income Tax Sec 92.',
      juniorAngle:
        'Assemble full SEBI Industry Standards RPT checklist (tenure, % of parent & subsidiary turnover, valuation/TP report, CFO/CEO interest certification) before Audit Committee notice.',
      seniorAngle:
        'Bridge US HQ expectations by educating global legal/tax early in the fiscal year so omnibus Audit Committee approvals cover recurring global IT/royalty allocations seamlessly.',
      redFlags:
        'Quoting only the general 10%/Rs. 1,000 Cr threshold and missing the special 5% Royalty rule u/r 23(1A); letting US Parent vote in favor of its own Material RPT.'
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
      sectionsInvolved:
        'Sections 143(12), 177(9)-(10), 203, 205, 447 of Companies Act, 2013; Rule 13 of Audit & Auditors Rules, 2014 (Form ADT-4); SEBI LODR Reg 4(2)(f), 22, 30 & Schedule III Para A Clauses 6 & 17; SEBI (PIT) Reg 2015.',
      stepByStep: [
        'Refuse Unlawful Instruction Politely & Document Everything: As statutory KMP u/s 203 & 205, your duty is to the Board/Audit Committee—never suppress or delete whistleblower records.',
        'Escalate Directly to Audit Committee Chairperson (Vigil Mechanism u/s 177(9) & LODR Reg 22); protect whistleblower identity and ensure MD/CFO are recused from investigation oversight.',
        'Close Trading Window IMMEDIATELY under PIT Code of Conduct & log potential UPSI access inside SDD (Reg 3(5)).',
        'Audit Committee appoints Independent Forensic Auditor; on initiation of forensic audit, disclose to Stock Exchanges within 24 hours under LODR Schedule III Para A Clause 17 (with reasons & forensic firm name) — and disclose final forensic report upon receipt!',
        'Coordinate with Statutory Auditor u/s 143(12) + Rule 13: If fraud >= Rs. 1 Crore is suspected, Auditor reports to Board/Audit Committee within 2 days -> seeks Board reply within 45 days -> files Form ADT-4 with Central Government within 15 days thereafter (if < Rs. 1 Cr, report to Audit Committee in 2 days & disclose in Board Report).',
        'Once prima facie KMP/Director fraud is established, disclose under LODR Schedule III Para A Clause 6 (no materiality rupee threshold!), notify D&O insurer, and initiate Board corrective/recovery steps.'
      ],
      amendments: [
        {
          topic: 'Mandatory Forensic Audit Disclosure (LODR Schedule III Para A Clause 17, Oct 2020)',
          earlier: 'Listed companies kept internal forensic audits confidential until completion (or avoided disclosing altogether).',
          now: 'Para A Clause 17 mandates Stock Exchange disclosure BOTH upon INITIATION of any forensic audit (to detect fraud/misappropriation/financial irregularities) AND upon receipt of final forensic audit report with key findings!'
        }
      ],
      summary:
        'Report directly to Audit Committee Chair, recuse MD/CFO, seal Trading Window/SDD immediately, disclose forensic audit initiation u/r 30 Clause 17 (within 24 hrs) and KMP fraud u/r 30 Clause 6, and support Statutory Auditor\'s Sec 143(12) ADT-4 timeline.',
      statutoryBasis:
        'Sec 143(12), 177(9), 205, 447 | Audit Rule 13 (ADT-4) | LODR Reg 22, 30 Clauses 6 & 17.',
      juniorAngle:
        'Memorize Sec 143(12) numbers: >= Rs. 1 Crore -> 2 days to Board/AC -> 45 days for reply -> 15 days to Central Govt (Form ADT-4).',
      seniorAngle:
        'Keep every communication with the Audit Committee Chair and Lead ID in writing to establish clean KMP governance diligence under Sec 205 & Sec 447.',
      redFlags:
        'Asking the accused MD/CFO to handle the inquiry; waiting until the forensic audit finishes to make the first Reg 30 disclosure; forgetting immediate Trading Window closure.'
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
      sectionsInvolved:
        'Sections 14, 17, 23, 30, 31 of Insolvency and Bankruptcy Code, 2016; SEBI LODR Regulations 15(2A), 15(2B) & Schedule III Para A Clause 16; MCA General Circular 08/2020; Form INC-28.',
      stepByStep: [
        'Recognize Legal Shift on Insolvency Commencement Date: Under IBC Sec 17, Board powers are SUSPENDED and vest in IRP/RP—HOWEVER, the company remains a going concern and ALL statutory ROC/SEBI compliances CONTINUE (Sec 17(2)(e))!',
        'File NCLT CIRP Admission Order with ROC in Form INC-28 (MCA Circular 08/2020) linking the IRP/RP as authorized signatory on MCA V3 portal.',
        'Disclose CIRP Admission & Milestones under LODR Schedule III Para A Clause 16 within 24 hours (IRP/RP appointment, CoC meeting counts, resolution plans received/approved/rejected).',
        'Apply LODR Reg 15(2A) & (2B) Governance Exemptions during CIRP: Reg 17 (Board composition), Reg 18 (Audit Committee), Reg 19 (NRC), Reg 20 (SRC), and Reg 21 (RMC) do NOT apply during CIRP (RP discharges those roles).',
        'Continue Mandatory Filings: Reg 30 disclosures, Reg 31 Shareholding Pattern, Reg 33 Financial Results, Reg 13(3), AOC-4, and MGT-7 (signed by IRP/RP + CS).',
        'Upon NCLT Resolution Plan Approval u/s 31: Execute fast-track exemptions (SAST Reg 10(1)(da) Open Offer exemption, LODR Reg 31A(9) reclassification, SCRR Rule 19A MPS 12m/3yr cure).'
      ],
      amendments: [
        {
          topic: 'LODR Reg 15(2A)-(2B) & Schedule III Clause 16 (SEBI CIRP Amendments 2018 & 2021)',
          earlier: 'Listed companies in CIRP technically defaulted on Reg 17-21 Board/Committee rules and SOP fines piled up because suspended Boards could not meet.',
          now: 'SEBI inserted Reg 15(2A)-(2B) exempting Reg 17-21 during CIRP while requiring strict Schedule III Para A Clause 16 disclosure of every CoC/Resolution Plan step.'
        }
      ],
      summary:
        'NO—Sec 14 Moratorium does NOT stop ROC/SEBI filings! Board powers vest in IRP/RP (signed AOC-4/MGT-7 via INC-28); Reg 17-21 Board/Committee rules are exempt u/r 15(2A)/(2B) during CIRP, while Reg 30/31/33 & Clause 16 milestones remain mandatory.',
      statutoryBasis:
        'IBC Sec 14, 17, 31 | SEBI LODR Reg 15(2A)-(2B), Clause 16 | MCA Circular 08/2020 (INC-28).',
      juniorAngle:
        'File INC-28 immediately upon NCLT order so the IRP/RP\'s DSC is registered on MCA V3 before AOC-4/MGT-7 deadlines.',
      seniorAngle:
        'Coordinate post-NCLT Resolution Plan restructuring carefully—Sec 31 IBC carries deemed shareholder approval for capital reduction/fresh allotment without separate Sec 66/62 delays!',
      redFlags:
        'Claiming Sec 14 Moratorium freezes ROC/SEBI filings; missing the Reg 15(2A)/(2B) exemption scope.'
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
      sectionsInvolved:
        'Sections 100, 115, 169 of Companies Act, 2013; Rules 17 & 23 of Management & Administration Rules, 2014; SEBI LODR Reg 17(1C), 25(2A), 30; Cases: LIC v. Escorts, Invesco v. Zee.',
      stepByStep: [
        'Verify Requisition Validity u/s 100(2): Check BENPOS/MGT-1 to confirm requisitionists hold >=1/10th (here 11% >= 10%) of paid-up voting share capital on date of receipt, and requisition states matters clearly & is signed by requisitionists (Rule 17).',
        'Advise Board Against Rejection: Per LIC v. Escorts & Invesco v. Zee, Board CANNOT sit in judgment over commercial wisdom of shareholders or refuse a numerically valid requisition unless resolution is patently unlawful/impossible.',
        'Enforce 21-Day / 45-Day Statutory Clock (Sec 100(4)): Board MUST proceed within 21 DAYS of receipt of valid requisition to call EGM on a date NOT later than 45 DAYS from receipt!',
        'Handle Special Notice (Sec 115 & 169): Since removal u/s 169 needs Special Notice (received >=14 days before GM), send notice of resolution + director\'s written representation to members at least 7 days before GM (or publish/read at meeting).',
        'Warn of Sec 100(4)/(6) Consequence: If Board fails to act within 21 days, requisitionists themselves may call & hold EGM within 3 MONTHS of requisition date—and recover all reasonable expenses from defaulting directors\' remuneration!',
        'Note Voting Thresholds: Removal u/s 169 needs Ordinary Resolution (>50%, UNLESS removing a re-appointed 2nd-term ID, which needs Special Resolution u/s 169(1) proviso!); appointing a new ID in a listed company needs Special Resolution u/r 25(2A).'
      ],
      amendments: [
        {
          topic: 'Special Resolution to Remove Re-Appointed ID (Companies Amendment Act, 2017 - Sec 169(1) Proviso)',
          earlier: 'ALL directors could be removed by simple Ordinary Resolution u/s 169.',
          now: 'An Independent Director re-appointed for a SECOND 5-year term u/s 149(10) can ONLY be removed by a SPECIAL RESOLUTION (75%) after giving opportunity of being heard!'
        }
      ],
      summary:
        'Board cannot reject a valid >=10% Sec 100 requisition: must act within 21 days to hold EGM within 45 days (else requisitionists hold it within 3 months at defaulting directors\' cost). Sec 169 removal needs Special Notice (Sec 115) + OR (or SR if 2nd-term ID).',
      statutoryBasis:
        'Sec 100, 115, 169 | Management Rules 17, 23 | LODR Reg 25(2A), 30.',
      juniorAngle:
        'Note exclusions from Sec 169 removal: directors appointed by Proportional Representation (Sec 163) or by NCLT (Sec 242).',
      seniorAngle:
        'In a listed company, disclose receipt of valid Sec 100 requisition u/r 30, maintain neutral access to Register of Members / e-voting agency, and prepare proxy defense communication transparently.',
      redFlags:
        'Mixing up 21-day Board action deadline with 45-day EGM deadline; claiming all director removals require Special Resolution.'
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
      sectionsInvolved:
        'Sections 42, 56, 62, 77, 90, 135, 164, 185, 186, 188 of Companies Act, 2013; PAS Rules 9A & 9B; Indian Stamp Act, 1899; FEMA NDI Rules 2019.',
      stepByStep: [
        'Pull independent MCA V3 Master Data, Index of Charges, and Signatory details directly from MCA portal to verify against VDR disclosures.',
        'Reconcile Share Capital Chain (Authorized -> Issued -> Paid-up): Cross-check MOA, PAS-3/SH-7, Financial Statements, MGT-7, and Register of Members (MGT-1) for 100% tie-out.',
        'Audit Top 8 Red Flags: (1) Sec 42 defects (PAS-4 before MGT-14, funds used before PAS-3); (2) Unpaid Stamp Duty on SH-4 transfers/certificates; (3) Unregistered Charges u/s 77; (4) Breached Sec 185/186 or unapproved Sec 188 RPTs; (5) Disqualified directors u/s 164(2) signing actions; (6) Missing FEMA FC-GPR / FLA filings; (7) Non-compliance with Rule 9A/9B Demat; (8) Unspent CSR liabilities u/s 135(7) & missing BEN-2.',
        'Classify Findings into Deal Mechanics: (a) Condition Precedent (CP - fix BEFORE Closing money moves): defective title/missing stamp duty, Rule 9B ISIN/demat conversion, lender NOCs, curing Sec 185 or overdue FC-GPR/LSF; (b) Condition Subsequent (CS - 30-90 days post-Closing): DIR-12 for investor nominees, register updates, FC-TRS; (c) Specific Indemnity: historical CSR/ROC adjudication penalties.'
      ],
      amendments: [
        {
          topic: 'Mandatory Demat Rule 9B (Private Cos) & Uniform Stamp Duty via Depositories (2020 & 2023-2025)',
          earlier: 'Private companies transferred shares physically on SH-4 with varying State Stamp Acts, and unlisted public/private cos had no demat mandate.',
          now: 'Rule 9A (Unlisted Public) & Rule 9B (Non-Small Private Cos, deadline extended to June 30, 2025) mandate ISIN & demat transfers; Indian Stamp Act 2019 amendments (w.e.f. July 2020) standardized uniform Stamp Duty (0.015% transfer / 0.005% issue) collected through Depositories/RTA!'
        }
      ],
      summary:
        'Check capital reconciliation, Sec 42 traps, SH-4 stamp duty, Sec 77 charges, Sec 185/188 approvals, Sec 164(2), FEMA FC-GPR/FLA, and Rule 9B Demat. Put title/voidability defects as CPs, routine filings as CSs, and historical penalties under Specific Indemnities.',
      statutoryBasis:
        'Sec 42, 56, 77, 135, 164, 185, 186, 188 | PAS Rules 9A/9B | Indian Stamp Act.',
      juniorAngle:
        'Inspect physical Minutes Books for sequential page numbering, Chairperson signatures with date/place (SS-1/SS-2), and unfiled MGT-14s.',
      seniorAngle:
        'Never bury a fatal title defect (like an unregistered/unstamped past share transfer or void Sec 42 allotment) in an Indemnity—make curing it a hard Condition Precedent before Closing!',
      redFlags:
        'Treating all DD defects identically; forgetting PAS Rule 9B demat compliance before PE share transfer/subscription.'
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
      sectionsInvolved:
        'SEBI (Settlement Proceedings) Regulations, 2018 (Reg 3, 4, 5, Schedule II); Sections 15A-15HB, 15JB, 15T of SEBI Act, 1992; SEBI (Adjudication) Rules, 1995; SEBI LODR Reg 30 Schedule III Para A Clause 20.',
      stepByStep: [
        'Disclose SCN Immediately: Check LODR Schedule III Para A Clause 20 (material regulatory SCN/actions/penalties must be disclosed within 24 hours!).',
        'Assess Reg 5 Exclusions: Verify violation does NOT have market-wide impact, uncompensated investor loss, serious fraud, or repetitive default barring settlement.',
        'Evaluate Contest vs Settle: Contest on merits (inspect relied-upon documents -> written reply -> AO hearing -> SAT appeal within 45 days u/s 15T) if strong statutory defense exists; opt for Settlement to cap exposure & avoid adverse findings (settled WITHOUT admission or denial of guilt!).',
        'File Settlement Application within 60 DAYS of SCN receipt (extendable +60 days with 25% higher fee) along with processing fee.',
        'Appear before Internal Committee (IC) -> High Powered Advisory Committee (HPAC) -> Panel of Whole-Time Members (WTMs) -> pay Indicative Settlement Amount (Schedule II formula: Base Amount x Proceeding Conversion Factor x Aggravating/Mitigating factors).',
        'Implement agreed non-monetary terms (if any, e.g. system audit/training) and disclose final Settlement Order u/r 30.'
      ],
      amendments: [
        {
          topic: 'Shortened 60-Day Window & Voluntary Pre-SCN Discount (SEBI Settlement Regs 2018 & 2022 Amendments)',
          earlier: 'Settlement applications had wider filing windows without sharp escalation multipliers post-SCN.',
          now: 'Hard 60-day clock from SCN receipt (+60 days condonable at +25% fee, barred once AO/WTM proceedings conclude or narrow exceptions); Schedule II strongly rewards suo motu/pre-SCN applications with lower Proceeding Conversion Factors!'
        }
      ],
      summary:
        'File Settlement Application within 60 days of SCN receipt (unless Reg 5 barred). Settlement resolves proceedings WITHOUT admitting or denying guilt—ideal for technical/inadvertent Reg 30 or PIT Code lapses.',
      statutoryBasis:
        'SEBI (Settlement Proceedings) Reg 2018 | SEBI Act Sec 15HB, 15JB, 15T | LODR Clause 20.',
      juniorAngle:
        'Track the two 60-day / 45-day clocks: 60 days from SCN for Settlement; 45 days from Adjudication Order to appeal before SAT u/s 15T.',
      seniorAngle:
        'Whenever you discover an inadvertent technical breach internally BEFORE SEBI notices, consider a suo motu pre-SCN Settlement Application to slash the Schedule II multiplier!',
      redFlags:
        'Thinking Settlement equals admitting guilt; missing the 60-day SCN deadline; forgetting Reg 30 Clause 20 disclosure of the SCN.'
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
      sectionsInvolved:
        'Sections 2(85), 29(1A), 56 of Companies Act, 2013; Rule 9B (and Rule 9A) of Companies (PAS) Rules, 2014; Forms PAS-6, SH-4.',
      stepByStep: [
        'Test Small Company Exemption u/s 2(85): Small Company = Private Co with PSC <= Rs. 4 Cr AND TO <= Rs. 40 Cr—EXCEPT Holding Company, Subsidiary Company, Sec 8 Co, or Special Act Co. Therefore, EVERY Indian MNC subsidiary is covered by Rule 9B!',
        'Amend AOA (if AOA restricts depository/demat holding) via Special Resolution + MGT-14.',
        'Appoint RTA (Registrar & Share Transfer Agent) and execute Tripartite Agreement with NSDL and/or CDSL.',
        'Obtain ISIN for every class of security (Equity, Preference, Debentures).',
        'Facilitate Dematerialization: Ensure all Promoters, Directors, and KMPs convert 100% of their holdings into Demat BEFORE any fresh issue, buyback, bonus, or rights offer (note foreign parent needs Indian PAN + KYC + DP account!).',
        'Enforce Transfer Lock: Once Rule 9B applies, NO physical share transfer (SH-4) can be registered—all transfers happen purely in Demat form.',
        'File half-yearly Reconciliation of Share Capital Audit Report in Form PAS-6 within 60 days of each half-year end (May 30 & Nov 29), certified by PCS or PCA.'
      ],
      amendments: [
        {
          topic: 'Extension of Rule 9B Compliance to June 30, 2025 (MCA Notification Feb 12, 2025)',
          earlier: 'PAS Rule 9B (inserted Oct 27, 2023) originally set Sept 30, 2024 as the deadline for all non-small private companies to obtain ISIN and dematerialize.',
          now: 'MCA extended the compliance deadline for existing private companies (other than producer companies) from Sept 30, 2024 to June 30, 2025 via PAS Amendment Rules, Feb 2025—while newly incorporated/threshold-crossing companies get 18 months from FY end.'
        }
      ],
      summary:
        'YES—an Indian MNC subsidiary MUST comply with Rule 9B regardless of small turnover because Sec 2(85) excludes ALL holding/subsidiary companies from "Small Company" status. Obtain ISIN, demat promoter/director/KMP holdings, bar physical transfers, and file PAS-6 half-yearly.',
      statutoryBasis:
        'Sec 2(85), 29(1A) | PAS Rule 9B (amended Feb 2025) | Form PAS-6.',
      juniorAngle:
        'Remember PAS-6 due dates: within 60 days of Sept 30 (by Nov 29) and March 31 (by May 30), certified by PCS/PCA.',
      seniorAngle:
        'Start foreign parent Demat/PAN onboarding months ahead of any M&A closing or rights issue—foreign corporate KYC with Indian DPs is the #1 deal-closing bottleneck!',
      redFlags:
        'Saying a tiny Rs. 1 Lakh subsidiary of a foreign MNC is a "Small Company"; forgetting half-yearly Form PAS-6.'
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
      sectionsInvolved:
        'Sections 118, 205, 447, 448, 449 of Companies Act, 2013; Company Secretaries Act, 1980 (Code of Conduct); Secretarial Standard-1.',
      stepByStep: [
        'Draw an Absolute, Calm Line: Refuse backdating unambiguously—explain that altering dates on Board Resolutions/Minutes is a criminal offence u/s 448/449 (false statement/evidence) & Sec 447, invalidates filings, and threatens CS ICSI license.',
        'Reframe as Risk Protection: Position your refusal as protecting the MD, CFO, Directors, and Firm from personal criminal prosecution and rendering the underlying investment contract voidable.',
        'Offer Lawful Commercial Alternative #1 (Ratification): Pass a current-dated Board Resolution expressly taking note of, confirming, and RATIFYING the execution of the investment agreement on the earlier date (and check if an existing general PoA/delegation u/s 179(3) already covered signing!).',
        'Offer Lawful Alternative #2 (Honest Delay Cure): If a filing deadline passed, file transparently with additional fees/condonation rather than committing forgery.',
        'Maintain Written Audit Trail: Send crisp, professional email summarizing statutory risk & approved Ratification solution to stakeholders / Audit Chair.'
      ],
      amendments: [
        {
          topic: 'Digital Audit Trails & MCA V3 / SDD Timestamp Enforcement (2021-2024)',
          earlier: 'Physical signed resolutions were harder for regulators to timestamp-check.',
          now: 'With DSC timestamps on MGT-14/PAS-3, electronic Board meeting logs, uneditable Accounting Audit Trails, and SDD timestamps, any backdated resolution is immediately exposed during ROC/SEBI/NFRA scrutiny!'
        }
      ],
      summary:
        'Never backdate (criminal offence u/s 448/449 & ICSI misconduct). Draw an absolute line while protecting leadership—and solve the commercial need lawfully via a current-dated **Ratification** Board Resolution or existing delegation check.',
      statutoryBasis:
        'Sec 118, 205, 447, 448, 449 | ICSI Code of Conduct | SS-1.',
      juniorAngle:
        'Never sign or upload a backdated MGT-14/PAS-3 even if pressured by seniors—escalate calmly in writing to your CS Head / Partner / Audit Chair.',
      seniorAngle:
        'Partners & GCs test two traits here: unshakeable statutory integrity AND problem-solving commercial maturity (bringing "Ratification" to the table immediately!).',
      redFlags:
        'Saying "If it\'s only 10 days I\'d check with the MD"; failing to propose **Ratification** as the lawful fix.'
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
      sectionsInvolved:
        'Section 134(5)(f) (Directors Responsibility Statement) & Section 205 of Companies Act, 2013; SEBI LODR Regulation 17(3) (Board Compliance Review).',
      stepByStep: [
        'Days 1-30 (Diagnostic & Risk Triage): Pull MCA V3 Master Data, Index of Charges, and Exchange compliance status for all 35 entities; build Master Entity Matrix (CIN, RO, PSC, Turnover, Borrowings, Resident Director, ISIN/RTA, FEMA, AGM dates).',
        'Prioritize Overdue Cures by Risk Tier: Tier 1 Red (Listed LODR/PIT/SDD, Sec 164(2) 3-yr default risk, FEMA FC-GPR/FLA); Tier 2 Amber (AOC-4/MGT-7/DPT-3/PAS-6/CSR); Tier 3 Green (internal statutory registers/minutes updates).',
        'Days 31-60 (Rectify & Standardize): Clear the 4 overdue entities (file returns / prepare adjudication or LSF defenses); standardize SS-1/SS-2 agenda, notice, and minutes templates across all 35 entities; audit Rule 9B Demat & SBO (BEN-2) status.',
        'Days 61-90 (Automate & Assure): Implement Compliance Management Software with automated alerts + Maker-Checker sign-offs across Finance (RPTs/CSR/FEMA), HR (ESOPs/POSH/DP list), and Legal (Reg 30 litigation); launch quarterly Traffic-Light Compliance Certificate Dashboard for Board u/r 17(3) & Sec 134(5)(f).'
      ],
      amendments: [
        {
          topic: 'MCA V3 Portal & System-Driven Exchange Compliance (2023-2025)',
          earlier: 'Spreadsheets sufficed when filings were annual and penalties were modest.',
          now: 'With MCA V3 role-based business user logins, automated SOP Exchange fines, daily backup/audit trail rules, and SDD-2 automation, manual spreadsheet tracking breaks down across multi-entity groups.'
        }
      ],
      summary:
        'Execute a 30-60-90 Day Risk-Based Plan: Days 1-30 Diagnostic & Red/Amber/Green Triage -> Days 31-60 Cure Overdues & Standardize Templates -> Days 61-90 Automate Cross-Functional Maker-Checker Dashboards tied to Sec 134(5)(f) & LODR Reg 17(3).',
      statutoryBasis:
        'Sec 134(5)(f), 205 | SEBI LODR Reg 17(3).',
      juniorAngle:
        'Show mastery of an entity-wise Compliance Tracker tracking threshold triggers (CSR, MR-3, MGT-8, XBRL, Audit Comm, Rule 9B) proactively.',
      seniorAngle:
        'Anchor your framework to the Board\'s Directors Responsibility Statement u/s 134(5)(f) and quarterly Reg 17(3) compliance assurance.',
      redFlags:
        'Giving a generic answer without risk triage (Listed PIT/LODR & Sec 164(2) risks MUST be cured first!) or cross-functional Finance/HR integration.'
    },
    freeSource: 'MCA Sec 134(5)(f), 205 & SEBI LODR Reg 17(3)'
  }
];
