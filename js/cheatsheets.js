// Verified 100% Free Official Sources & High-Yield CS Interview Cheat Sheets

export const FREE_SOURCES = [
  {
    name: 'MCA Companies Act, 2013 E-Book & Rules',
    org: 'Ministry of Corporate Affairs (Govt. of India)',
    url: 'https://www.mca.gov.in/content/mca/global/en/acts-and-rules/ebooks.html',
    cost: '100% Free Official',
    bestFor: 'Exact bare text of all Sections, Schedules, Rules, Notifications & Circulars updated continuously.'
  },
  {
    name: 'India Code — Companies Act, 2013 & SEBI Act',
    org: 'Legislative Dept., Ministry of Law & Justice',
    url: 'https://www.indiacode.nic.in/',
    cost: '100% Free Official',
    bestFor: 'Authoritative statutory text with amendment history and subordinate legislation links.'
  },
  {
    name: 'SEBI Regulations, Master Circulars & FAQs',
    org: 'Securities and Exchange Board of India',
    url: 'https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=1&ssid=3&smid=0',
    cost: '100% Free Official',
    bestFor: 'Updated SEBI LODR 2015, PIT 2015, SAST 2011, ICDR 2018, Buyback, Delisting, SBEB & Informal Guidance.'
  },
  {
    name: 'ICSI Secretarial Standards (SS-1 to SS-4) & Study Material',
    org: 'Institute of Company Secretaries of India (ICSI)',
    url: 'https://www.icsi.edu/home/academics/',
    cost: '100% Free Official',
    bestFor: 'SS-1 (Board), SS-2 (General Meetings), Guidance Notes, CS Professional Corporate Governance & Restructuring modules.'
  },
  {
    name: 'RBI Master Directions (FEMA / FDI / ODI / ECB)',
    org: 'Reserve Bank of India',
    url: 'https://www.rbi.org.in/Scripts/BS_ViewMasterDirections.aspx',
    cost: '100% Free Official',
    bestFor: 'FEMA NDI Rules, FC-GPR, FC-TRS, Annual FLA Return, Late Submission Fee (LSF) & Compounding rules for MNCs.'
  },
  {
    name: 'NCLT / NCLAT / SAT / IBBI Orders & Laws',
    org: 'Tribunals & IBBI',
    url: 'https://nclt.gov.in/',
    cost: '100% Free Official',
    bestFor: 'Real merger, oppression/mismanagement (Sec 241), CIRP, and SEBI appellate precedents (sat.gov.in, ibbi.gov.in).'
  },
  {
    name: 'MCA Adjudication Orders (Sec 454)',
    org: 'Ministry of Corporate Affairs',
    url: 'https://www.mca.gov.in/content/mca/global/en/data-and-reports/rd-roc-info/roc-adjudication-orders.html',
    cost: '100% Free Official',
    bestFor: 'Real ROC penalty orders on SBO (Sec 90), Sec 42, MGT-14, Sec 149(3), and CSR—goldmine for Big 4 interviews!'
  }
];

export const CHEAT_SHEETS = [
  {
    id: 'thresholds',
    title: 'Companies Act & LODR Threshold Matrix',
    rows: [
      { item: 'Secretarial Audit (Form MR-3, Sec 204)', rule: 'Listed Co. | Public Co.: PSC >= Rs. 50 Cr OR Turnover >= Rs. 250 Cr | Any Co.: Loans/Borrowings from Banks/PFIs >= Rs. 100 Cr' },
      { item: 'Form MGT-8 Certification (Sec 92(2))', rule: 'Listed Co. | Any Co. with PSC >= Rs. 10 Cr OR Turnover >= Rs. 50 Cr' },
      { item: 'Audit Committee & NRC (Sec 177/178)', rule: 'Listed Public Co. | Unlisted Public Co. (excl. WOS/JV/Dormant): PSC >= Rs. 10 Cr OR Turnover >= Rs. 100 Cr OR Loans/Deb/Deposits > Rs. 50 Cr' },
      { item: 'CSR Applicability (Sec 135)', rule: 'Preceding FY: Net Worth >= Rs. 500 Cr OR Turnover >= Rs. 1,000 Cr OR Sec 198 Net Profit >= Rs. 5 Cr (No CSR Committee if <= Rs. 50 Lakh)' },
      { item: 'Whole-Time CS / KMP (Sec 203)', rule: 'Every Listed Co. | Every Public Co. with PSC >= Rs. 10 Cr | Every Private Co. with PSC >= Rs. 10 Cr (Rule 8A)' },
      { item: 'Internal Auditor (Sec 138)', rule: 'Listed Co. | Unlisted Public: PSC >= 50 Cr / TO >= 200 Cr / Loans > 100 Cr / Dep >= 25 Cr | Private: TO >= 200 Cr / Loans > 100 Cr' },
      { item: 'Rule 9B Demat (Private Companies)', rule: 'Every Private Co. EXCEPT Small Co. (PSC <= Rs. 4 Cr & TO <= Rs. 40 Cr). Note: Holding/Subsidiary is NEVER a Small Co.!' },
      { item: 'LODR Material Subsidiary (Reg 16/24)', rule: '10% of Consolidated Income or Net Worth -> Reg 24(5)/(6) SR + Reg 24A MR-3 | >20% -> Listed Entity ID on Subsidiary Board (India & Abroad)' }
    ]
  },
  {
    id: 'lodr-timelines',
    title: 'SEBI LODR Reg 30 & Routine Filing Clocks',
    rows: [
      { item: 'Reg 30: Board Outcome (Div, Buyback, Results, Fundraise)', rule: 'Within 30 MINUTES of Board Meeting closure (or 3 hours if closed post-trading hours & >3 hrs before next trading day)' },
      { item: 'Reg 30: Event Emanating WITHIN Listed Entity', rule: 'Within 12 HOURS from occurrence of event/information' },
      { item: 'Reg 30: Event NOT Emanating Within Entity (Orders/Litigation)', rule: 'Within 24 HOURS from occurrence / receipt of information' },
      { item: 'Reg 30(11): Rumor Verification (Top 100/250)', rule: 'Within 24 HOURS of trigger of Material Price Movement (MPM)' },
      { item: 'Reg 29: Prior Intimation of Board Meeting', rule: '2 Working Days (Financial results: 5 clear days; Post-2024 uniform 2 working days for most other items except Results 5 days!)' },
      { item: 'Reg 31 / 27(2) / 13(3) Quarterly Filings', rule: 'Within 21 DAYS of quarter end (or 30 days under Integrated Governance Filing)' },
      { item: 'Reg 33 Financial Results', rule: '45 DAYS (Q1, Q2, Q3) | 60 DAYS (Q4 & Annual Audited)' },
      { item: 'Reg 24A Annual Secretarial Compliance Report (ASCR)', rule: 'Within 60 DAYS from end of Financial Year' },
      { item: 'Reg 44(3) Voting Results & Scrutinizer Report', rule: 'Within 2 WORKING DAYS of conclusion of General Meeting' }
    ]
  },
  {
    id: 'mca-forms',
    title: 'High-Frequency MCA & RBI Forms & Deadlines',
    rows: [
      { item: 'INC-20A (Commencement of Business)', rule: 'Within 180 DAYS of incorporation (before starting business/borrowing)' },
      { item: 'ADT-1 (Auditor Appointment)', rule: 'Within 15 DAYS of AGM (ADT-3 resignation by Auditor within 30 days)' },
      { item: 'AOC-4 / XBRL / CFS (Financial Statements)', rule: 'Within 30 DAYS of AGM (Rs. 100/day unlimited additional fee if delayed!)' },
      { item: 'MGT-7 / MGT-7A (Annual Return)', rule: 'Within 60 DAYS of AGM (MGT-15 Listed AGM report within 30 days)' },
      { item: 'MGT-14 (SR & Sec 179(3) Resolutions)', rule: 'Within 30 DAYS of passing resolution (MUST file BEFORE issuing PAS-4!)' },
      { item: 'PAS-3 (Return of Allotment)', rule: '15 DAYS (u/s 42 Private Placement—BEFORE using funds!) | 30 DAYS (other allotments)' },
      { item: 'CHG-1 (Charge Creation/Mod) & CHG-4 (Satisfaction)', rule: '30 DAYS (CHG-1 max 120 days via ROC; CHG-4 max 300 days via ROC)' },
      { item: 'DIR-12 (Director/KMP Change) & DIR-3 KYC', rule: 'DIR-12: 30 DAYS | DIR-3 KYC: By 30th SEPTEMBER every year' },
      { item: 'DPT-3 (Deposits / Exempted Deposits)', rule: 'Annually by 30th JUNE (for position as on March 31)' },
      { item: 'PAS-6 (Demat Reconciliation - Unlisted Public/Pvt)', rule: 'Half-yearly within 60 DAYS of Sept 30 and March 31' },
      { item: 'RBI FC-GPR & Annual FLA Return', rule: 'FC-GPR: 30 DAYS from share allotment | FLA Return: By 15th JULY annually' }
    ]
  },
  {
    id: 'notes-corrections',
    title: 'Corrections & Trap Alerts Found in Your Study Notes',
    rows: [
      { item: 'IDs & Women Director (Sec 149)', rule: 'Use "OR" (NOT "AND"!) between PSC / Turnover / Borrowings; Unlisted ID borrowings = STRICTLY "> Rs. 50 Cr" (exempt WOS/JV/Dormant).' },
      { item: 'Secretarial Audit (Sec 204)', rule: 'Public Co threshold is "PSC >= 50 Cr OR Turnover >= 250 Cr" (NOT AND!). PCS limit = 10 audits + 5 if Peer Reviewed (15 max).' },
      { item: 'Shorter Notice GM (Sec 101)', rule: 'AGM = >=95% members entitled to vote; EGM = MAJORITY in number + >=95% of paid-up voting capital (NOT 95% headcount!).' },
      { item: 'Rights Issue, Bonus & Sec 197', rule: 'Rights Issue min period = 7 days u/r 12A (not 15); Bonus = OR (no MGT-14 unless AOA demands SR); >11% u/s 197 = SR ONLY (CG approval abolished 2018!).' },
      { item: 'INC-27, STK-2, SH-4 & Sec 233', rule: 'INC-27 = 15 days (not 30); Strike-Off = STK-2 to C-PACE (STK-1 is ROC notice); Transfer = SH-4 (SH-6 is ESOP Register); Normal merger = Sec 230-232 (not Sec 432).' },
      { item: 'LLP Audit, Closure & Conversion', rule: 'LLP Audit = Contribution > Rs. 25 LAKH or Turnover > Rs. 40 LAKH (NOT Crore!); Closure = Form 24; Conversion to Co = URC-1 + URC-2 ad.' },
      { item: 'FEMA FC-TRS & FSSAI Tiers', rule: 'FC-TRS = Resident <-> NON-RESIDENT transfer (NOT Resident-to-Resident!). FSSAI = Basic <= Rs. 12 Lakh, State <= Rs. 20 Cr, Central > Rs. 20 Cr (not 1.5/50 Cr).' },
      { item: 'SEBI LODR Dec 2024 & Slabs', rule: 'Reg 7(3) & 40(9) OMITTED Dec 2024; Reg 42 Record Date = 3 working days (not 7); RMC Reg 21 gap = 210 days (not 180); Reg 27 applies to ALL non-exempt cos; Reg 23 turnover slab typo fixed: 40,000 Cr (not 4,000 Cr).' }
    ]
  },
  {
    id: 'rounds',
    title: 'Multi-Round Big Firm & MNC Interview Playbook',
    rows: [
      { item: 'Round 1: Technical & Statutory Screening (Junior/Senior)', rule: 'Tests speed & accuracy on Sections, Rules, e-Forms, Timelines, Secretarial Standards (SS-1/SS-2) & LODR Calendar.' },
      { item: 'Round 2: Scenario & Compliance Execution', rule: 'Case-based questions: Private Placement traps, RPT exemptions, SDD/PIT breaches, Material Subsidiaries, Demat Rule 9B.' },
      { item: 'Round 3: Partner / General Counsel / Boardroom Crisis', rule: 'Multi-dimensional intersection: Companies Act + SEBI + FEMA + IBC + Shareholder disputes + Auditor/Whistleblower crisis.' },
      { item: 'Round 4: Leadership, Ethics & Stakeholder Management', rule: 'Handling MD/CFO pressure to backdate, scaling compliance across 30+ entities, communicating with Global HQ & Regulators.' }
    ]
  }
];
