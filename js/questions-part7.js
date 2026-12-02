// Companies Act, 2013 & MCA Rules — Part 7 (CA-55 to CA-68)
// Deep Operational, Litigation, Drafting & ROC Practice Scenarios

export const QUESTIONS_PART7 = [
  {
    id: 'CA-55',
    category: 'Companies Act & Rules',
    subtopic: 'Name Board, Letterhead Disclosures & Physical RO Verification (Sec 12)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Big 4 / Secretarial Audit / ROC Inspection',
    interviewerPrompt:
      'What mandatory statutory particulars must appear outside a company\'s Registered Office and on all business letters, invoices, emails, and websites under Section 12(3)? What is the penalty for non-compliance or ROC physical verification failure?',
    followUps: [
      'If a company changed its name within the last 2 years, what extra disclosure must appear on its signboard and letterheads?',
      'What happens under Rule 25B if ROC conducts physical verification and finds no proper Registered Office?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 12(3), 12(8), 12(9) of Companies Act, 2013; Rule 25B of Companies (Incorporation) Rules, 2014 (inserted Aug 2022).',
      stepByStep: [
        '1. Outside Registered Office & Every Branch/Place of Business (Sec 12(3)(a)): Paint/affix company Name and Registered Office address in conspicuous position in legible letters—in English AND in the **local vernacular language** of that locality!',
        '2. Common Seal (if adopted, Sec 12(3)(b)): Engrave name in legible characters.',
        '3. On ALL Business Letters, Billheads, Letter Papers, Notices & Official Publications (incl. emails & website u/s 12(3)(c)): Print Name, **CIN (Corporate Identity Number)**, Registered Office address, **Telephone number**, **Fax number (if any)**, **E-mail**, and **Website address (if any)**!',
        '4. Former Name Rule (Sec 12(3) 1st Proviso): If company changed its name during the **last 2 years**, print/paint its **former name(s)** along with the new name on both signboard and all letterheads/publications!',
        '5. Rule 25B Physical Verification (Sec 12(9)): If ROC has reasonable cause to believe company isn\'t carrying on business, ROC visits RO with 2 independent witnesses, photographs site -> if RO fails verification, ROC issues Strike-Off notice u/s 248 + imposes Sec 12(8) penalty (Rs. 1,000/day up to Rs. 1,00,000 on Co & every officer in default!).'
      ],
      amendments: [
        {
          topic: 'ROC Physical Verification Protocol (Rule 25B, Aug 18, 2022) & Sec 12(9) Strike-Off Power (2019)',
          earlier: 'ROC relied mostly on paper INC-22 filings and Form ACTIVE (INC-22A) photos without standardized on-site inspection rules.',
          now: '2019 inserted Sec 12(9) allowing ROC physical verification and direct Strike-Off u/s 248(1)(d); Aug 2022 Rule 25B formalized mandatory ROC site visits with photographs, independent witnesses, and 30-day show-cause notice!'
        }
      ],
      summary:
        'RO & branches need Name + RO address in English & local language; all letterheads/invoices/emails/websites need Name, CIN, RO, phone, email & website (plus former name for 2 yrs if renamed!). Default = Rs. 1,000/day up to Rs. 1L + Rule 25B physical verification & Strike-Off u/s 248.',
      statutoryBasis:
        'Sec 12(3), 12(8), 12(9) | Incorporation Rule 25B.',
      juniorAngle:
        'Audit client websites, GST tax invoices, and email signatures during Secretarial Audit—missing CIN or former name (within 2 yrs) is one of the commonest ROC adjudication triggers!',
      seniorAngle:
        'Ensure virtual/co-working Registered Offices for MNC subsidiaries maintain an active dedicated signboard, original statutory registers/copies, and authorized person to receive ROC/postal notices so Rule 25B inspection never fails.',
      redFlags:
        'Forgetting local vernacular language on the RO signboard; forgetting the 2-year former-name disclosure rule after name change.'
    },
    freeSource: 'MCA Sec 12 & Incorporation Rules 2014 Rule 25B'
  },
  {
    id: 'CA-56',
    category: 'Companies Act & Rules',
    subtopic: 'MCA Form Pre-Scrutiny, STP vs Non-STP & PCS Liability (Sec 448)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Big 4 / Secretarial Practice',
    interviewerPrompt:
      'Explain the difference between STP (Straight Through Processing) and Non-STP MCA e-forms, and what personal legal and disciplinary liability a Practicing CS (or in-house CS) faces when certifying an e-form.',
    followUps: [
      'Name 4 STP forms and 4 Non-STP forms on the MCA portal.',
      'What happens if a PCS certifies Form PAS-3 or DIR-12 based solely on oral assurance from a client without checking bank statements or signed consents?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 447, 448, 449 of Companies Act, 2013; Rule 8 of Companies (Registration Offices and Fees) Rules, 2014; Company Secretaries Act, 1980 (First & Second Schedules).',
      stepByStep: [
        '1. Understand STP vs Non-STP: **STP Forms** (e.g., `DIR-12`, `PAS-3`, `INC-22`, `AOC-4`, `MGT-7`, `CHG-1`, `CHG-4`) are auto-approved immediately by MCA system upon pre-scrutiny & fee payment without ROC officer manual vetting. **Non-STP Forms** (e.g., `INC-23`, `INC-24`, `ADT-2`, `RD-1`, `STK-2`, `GNL-1`, `CG-1`, `CHG-8`) go to ROC/RD/C-PACE officer scrutiny and approval.',
        '2. Verify Certifying Declaration (Rule 8): Before affixing DSC as PCS/PCA/PCMA, professional declares they have **personally verified all original records**, that attachments are legible/complete/true, and that all Act/Rules requirements are met.',
        '3. Know Severe Liability (Rule 8(10)-(11) & Sec 448): False statement or omission of material fact in any return/certificate attracts **Sec 448 -> Sec 447 Fraud punishment** (6 months to 10 years jail + fine up to 3x fraud) + ROC debarment from filing forms + ICSI Disciplinary Committee cancellation of Certificate of Practice (COP)!',
        '4. Maintain Mandatory Working Papers: Retain signed client engagement letter, original Board/GM minutes copies, bank statements (for PAS-3/INC-20A), DIR-2/resignation proof (for DIR-12), and PCS verification checklist for >= 8 years!'
      ],
      amendments: [
        {
          topic: 'MCA V3 Business User Login & Stricter Rule 8 Professional Accountability (2022-2024)',
          earlier: 'On MCA V2, any generic registered user could upload forms with simple DSC attachment.',
          now: 'MCA V3 mandates verified Business User / Director-KMP / Professional role-based logins with PAN/DSC linkage, and ROC/NFRA/ICSI increasingly issue Sec 448 notices & suspend COPs for blind STP certifications (especially shell-company DIR-12/INC-22/PAS-3 filings!).'
        }
      ],
      summary:
        'STP forms (PAS-3, DIR-12, AOC-4, MGT-7, CHG-1) auto-approve instantly, placing primary legal gatekeeping on the certifying CS/PCS! False certification u/r 8 triggers Sec 448/447 Fraud prosecution & ICSI COP suspension.',
      statutoryBasis:
        'Sec 447, 448 | Registration Offices & Fees Rules Rule 8 | CS Act 1980.',
      juniorAngle:
        'NEVER certify `DIR-12` (resignation) without verifying original signed resignation letter + proof of dispatch/Board noting, or `PAS-3` without verifying bank statement receipt & MGT-14 SRN!',
      seniorAngle:
        'Establish a formal firm-wide Pre-Certification Risk Checklist: independent MCA Master Data check, signed Management Representation Letter, and partner sign-off before any PCS DSC goes on an STP form.',
      redFlags:
        'Assuming "STP means nobody checks it so minor errors don\'t matter" (ROC runs post-facto V3 data-analytics audits and invokes Sec 448 directly against the certifying professional!).'
    },
    freeSource: 'MCA Registration Offices & Fees Rules 2014 Rule 8 & Sec 448'
  },
  {
    id: 'CA-57',
    category: 'Companies Act & Rules',
    subtopic: 'Share Nomination (Sec 72) vs Succession Law & Joint Holding',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Law Firm / Listed RTA / Wealth Structuring',
    interviewerPrompt:
      'A shareholder dies leaving a valid Nomination in Form SH-13 in favor of his friend, while his registered Will leaves all shares to his daughter. Who legally owns the shares under Section 72—the Nominee or the Legal Heir under the Will?',
    followUps: [
      'How did the Supreme Court settle the conflict between Section 72/109A Nomination and Succession Laws in 2023?',
      'What happens immediately upon the death of one of two Joint Shareholders?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 56, 72 of Companies Act, 2013; Rule 19 of Share Capital & Debentures Rules, 2014; Forms SH-13, SH-14; Supreme Court Landmark Case: Shakti Yezdani v. Jayanand Jayant Salgaonkar (Dec 2023).',
      stepByStep: [
        '1. Apply Supreme Court Ruling (*Shakti Yezdani*, Dec 2023): **Section 72 Nomination does NOT override Personal Succession Law (Will / Intestate Succession)!** The Nominee (friend) is ONLY a temporary **custodian/trustee** enabling smooth transmission by the company—ultimate beneficial ownership vests in the **Legal Heir under the Will (daughter)**!',
        '2. Company / RTA Operational Duty: Upon receiving death certificate + transmission claim from Nominee (SH-13), the company gets valid discharge by transmitting shares to the Nominee u/s 72(3), leaving beneficial title disputes between Nominee and Legal Heir to civil/probate court (unless Probate/Succession Certificate/injunction is already served on company!).',
        '3. Joint Shareholding Rule: If shares are held jointly (A & B) and A dies -> **Survivor B automatically becomes sole registered holder** (Nominee u/s 72 comes into picture ONLY after ALL joint holders die!).',
        '4. Change/Cancel Nomination: Use **Form SH-13** to nominate, and **Form SH-14** to cancel or vary nomination.'
      ],
      amendments: [
        {
          topic: 'Supreme Court Settled Law (Dec 14, 2023) & SEBI Choice of Nomination (2022-2024)',
          earlier: 'Conflicting High Court rulings (*Harsha Nitin Kokate* vs *Shakti Yezdani* Bombay HC) caused confusion over whether Sec 72 creates absolute ownership in a Nominee.',
          now: 'In **Dec 2023**, Supreme Court affirmed *Shakti Yezdani*: Nomination u/s 72/109A does NOT create a "third mode of succession"—legal heirs under Will/Succession Act prevail! Also, SEBI mandated Choice of Nomination (opt-in or formal opt-out) for Demat/MF accounts (made optional/non-freezing for existing accounts via June 2024 circular!).'
        }
      ],
      summary:
        'Under the Supreme Court\'s Dec 2023 *Shakti Yezdani* judgment, a Sec 72 Nominee (SH-13) does NOT defeat a Will or Legal Heir—nomination merely gives the company administrative discharge while legal heirs hold ultimate title. For joint holdings, survivor takes precedence over nominee.',
      statutoryBasis:
        'Sec 72 | Share Capital Rule 19 | Forms SH-13, SH-14 | SC Shakti Yezdani (2023).',
      juniorAngle:
        'Verify whether deceased shareholder held shares singly or jointly: if jointly held, transmit strictly to surviving joint holder(s), NOT to the SH-13 nominee!',
      seniorAngle:
        'If a legal heir serves a formal Probate/Succession petition notice or court stay before transmission to Nominee completes, freeze transfer and seek legal counsel rather than transmitting mechanically.',
      redFlags:
        'Saying "non-obstante clause in Sec 72(3) makes the Nominee the permanent absolute owner overriding a Will" (overruled by Supreme Court in Dec 2023!).'
    },
    freeSource: 'MCA Sec 72, Share Capital Rule 19 & Supreme Court Shakti Yezdani (2023)'
  },
  {
    id: 'CA-58',
    category: 'Companies Act & Rules',
    subtopic: 'Restriction on Number of Layers of Subsidiaries (Sec 2(87) Proviso & 186(1))',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Big 4 M&A / Tier-1 Law Firm / MNC Structuring',
    interviewerPrompt:
      'An Indian listed conglomerate already has a subsidiary (Layer 1) and a step-down subsidiary (Layer 2). It now wants its step-down subsidiary to acquire 60% of another Indian operating company (Layer 3). Does the Companies Act allow this under Section 2(87) Proviso & Section 186(1)?',
    followUps: [
      'Distinguish the "Investment Companies" rule u/s 186(1) from the "Operating Subsidiaries" 2-layer rule under the 2017 Layer Rules.',
      'What happens if a company acquires a foreign company abroad that itself has multiple layers of foreign subsidiaries?'
    ],
    answer: {
      sectionsInvolved:
        'Section 2(87) Proviso & Section 186(1) of Companies Act, 2013; Companies (Restriction on Number of Layers) Rules, 2017; Form CRL-1.',
      stepByStep: [
        '1. Apply BOTH Layer Tests: (a) **Sec 186(1)**: A company CANNOT make investments through more than **2 layers of investment companies** (except acquiring an overseas company with >2 layers abroad, or a subsidiary having an investment subsidiary to meet statutory obligations); AND (b) **2017 Layer Rules (u/s 2(87) Proviso)**: NO company (other than exempted entities!) shall have more than **2 LAYERS OF SUBSIDIARIES** (counted downward from the Indian Holding Company)!',
        '2. Count WOS Exclusion (Rule 2(1) Proviso): **ONE layer consisting of 1 or more Wholly-Owned Subsidiaries (WOSs) SHALL NOT be taken into account** when computing the 2 layers! (So: HoldCo -> WOS [excluded!] -> Sub 1 -> Sub 2 = effectively 3 physical tiers if one tier is 100% WOS!).',
        '3. Test Scenario: If Layer 1 OR Layer 2 is a 100% Wholly-Owned Subsidiary -> that WOS layer is excluded, so acquiring 60% of the new Indian company is **PERMITTED**! If NEITHER Layer 1 nor Layer 2 is a 100% WOS (e.g., 80% -> 70% -> 60%) -> **PROHIBITED** (violates 2-layer cap)!',
        '4. Check Exempt Entities (Rule 2(2)): Banking Cos, Systemically Important NBFCs, Insurance Cos, and Government Companies are EXEMPT from the 2017 Layer Rules!',
        '5. Note Penalty: Fine up to Rs. 10,000 + Rs. 1,000/day continuing default (Note: existing pre-2017 >2 layer cos were grandfathered via **Form CRL-1** disclosure, barred from adding any new layer!).'
      ],
      amendments: [
        {
          topic: 'Companies (Restriction on Number of Layers) Rules, 2017 (Effective Sept 20, 2017)',
          earlier: 'Only Sec 186(1) restricted 2 layers of *investment* companies—operating subsidiaries could be stacked 5-10 layers deep.',
          now: '2017 Layer Rules capped ALL non-exempt companies at max 2 layers of ANY subsidiaries (while excluding 1 WOS layer!), with Form CRL-1 grandfathering for pre-Sept 2017 layers.'
        }
      ],
      summary:
        '2017 Layer Rules cap subsidiaries at **2 layers** (not just investment companies u/s 186(1)!), EXCLUDING **1 layer of Wholly-Owned Subsidiary (WOS)**. Exempt: Banks, NBFCs (SI), Insurance, Govt Cos, and overseas multi-layer targets.',
      statutoryBasis:
        'Sec 2(87) Proviso, Sec 186(1) | Restriction on Number of Layers Rules 2017 | Form CRL-1.',
      juniorAngle:
        'Always map the group shareholding org-chart downward before advising on any Indian SPV acquisition—check whether any tier is 100% WOS (remember 1 nominee share held beneficially by HoldCo u/s 89 still counts as 100% WOS!).',
      seniorAngle:
        'If a group wants to add a new Indian layer in an already 2-layer non-WOS structure, restructure by merging Layer 1 into HoldCo (Sec 233/230) or converting a tier into 100% WOS first!',
      redFlags:
        'Mixing up Sec 186(1) (2 layers of *investment* companies) with 2017 Layer Rules (2 layers of *all* subsidiaries); forgetting the 1-WOS-layer exclusion!'
    },
    freeSource: 'MCA Sec 2(87), 186(1) & Restriction on Number of Layers Rules 2017'
  },
  {
    id: 'CA-59',
    category: 'Companies Act & Rules',
    subtopic: 'AOA Alteration (Sec 14) & Shareholders Agreement (SHA) Enforceability',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Tier-1 Law Firm / PE-VC / Big 4 M&A',
    interviewerPrompt:
      'A Private Equity investor signs a Shareholders Agreement (SHA) granting it Veto Rights, ROFR, and Drag-Along rights, but forgets to amend the company\'s Articles of Association (AOA). Are those SHA rights enforceable against the Company under Indian corporate law?',
    followUps: [
      'Cite the landmark Supreme Court case on SHA vs AOA conflicts.',
      'Are Right of First Refusal (ROFR) or Tag-Along restrictions enforceable in a Public Company u/s 58(2)?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 5, 6, 10, 14, 58(2) of Companies Act, 2013; Precedents: V.B. Rangaraj v. V.B. Gopalakrishnan (SC), Vodafone International Holdings (SC), World Phone India (Delhi HC), Tata Consultancy / M/s Messer Holdings.',
      stepByStep: [
        '1. Apply *V.B. Rangaraj* & *World Phone* Rule: An SHA is a private contract among signing shareholders—if its special restrictions (veto rights, transfer curbs, quorum/board seat rules) are **NOT incorporated into the AOA**, they are **NOT binding on the Company** (and cannot invalidate a Board/GM resolution passed per existing AOA!), though damages may lie personally against breaching shareholders!',
        '2. Fix via Sec 14 AOA Alteration: Convene Board Meeting -> pass Special Resolution u/s 14 incorporating Part B (SHA Investor Rights & Entrenchment Clauses u/s 5!) into AOA -> file Form MGT-14 within 30 days!',
        '3. Watch Section 6 Supremacy: Even inside AOA, NO clause can override a mandatory provision of the Companies Act (e.g., AOA cannot take away statutory Sec 169 removal right or Sec 100 requisition right).',
        '4. Public Company Transfer Restriction Nuance (Sec 58(2) Proviso): While public company shares are "freely transferable", **Sec 58(2) Proviso** explicitly validates **contracts/arrangements between two or more persons** regarding transfer of securities (e.g., ROFR/Tag/Drag/Call-Put options—validating *Messer Holdings* over *Western Maharashtra*!).'
      ],
      amendments: [
        {
          topic: 'Statutory Validation of Public Co Pre-emption Agreements (Sec 58(2) Proviso) & AOA Entrenchment (Sec 5(3))',
          earlier: 'Under 1956 Act Sec 111A, Courts struck down ROFR/pre-emption/option agreements in public companies as illegal curbs on "free transferability", and AOA lacked formal Entrenchment recognition.',
          now: 'Companies Act 2013 added Sec 58(2) Proviso validating inter-se transfer contracts in Public Cos, and Sec 5(3) allowing Entrenchment Clauses in AOA (+ SEBI LODR Reg 31B 5-yr SR check for listed co special rights!).'
        }
      ],
      summary:
        'Under *V.B. Rangaraj* / *World Phone*, SHA rights NOT incorporated into AOA do NOT bind the Company. Always adopt a Restated AOA u/s 14 (+ MGT-14) embedding SHA rights—and for Listed Cos, also satisfy LODR Reg 31B (5-yr SR) & Reg 30A disclosure!',
      statutoryBasis:
        'Sec 5, 6, 10, 14, 58(2) Proviso | V.B. Rangaraj, Vodafone, World Phone.',
      juniorAngle:
        'In PE/VC closing checklists, make "Filing MGT-14 for Adoption of Restated AOA" a mandatory **Closing Action / Condition Subsequent**!',
      seniorAngle:
        'Check whether SHA + AOA creates "Control" under SEBI SAST Reg 2(1)(e) / FDI Press Note 3 / Competition Act—broad affirmative veto rights over annual budgets & business plans can trigger Open Offer / CCI notification!',
      redFlags:
        'Claiming SHA automatically overrides AOA because of a contractual supremacy clause; saying ROFR agreements between two shareholders of a public company are void.'
    },
    freeSource: 'MCA Sec 5, 6, 14, 58(2) & Supreme Court Corporate Precedents'
  },
  {
    id: 'CA-60',
    category: 'Companies Act & Rules',
    subtopic: 'Charges Deep-Dive: Sec 78 Lender Filing, Floating Charge & Crystallization',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 Banking / Law Firm Finance',
    interviewerPrompt:
      'A borrower company creates a Floating Charge on inventory & receivables + Equitable Mortgage on land in favor of a Bank, then refuses to sign Form CHG-1 within 30 days. What is the Bank\'s remedy u/s 78? Also distinguish Fixed vs Floating Charge and Crystallization.',
    followUps: [
      'What happens to a Charge if the company creates a pledge on shares or a lien?',
      'Which Charge register must the company maintain permanently at its Registered Office?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 2(16), 77, 78, 79, 82, 85 of Companies Act, 2013; Rules 3-12 of Registration of Charges Rules, 2014; Forms CHG-1, CHG-4, CHG-7, CHG-8, CHG-9.',
      stepByStep: [
        '1. Identify Registrable Charges (Sec 77(1)): ALL charges (fixed, floating, mortgage, hypothecation, pledge — note pledge of movable goods/shares is also covered u/s 2(16) except statutory exemptions; equitable mortgage by deposit of title deeds IS registrable!).',
        '2. Invoke Sec 78 Lender Remedy: If borrower fails to register CHG-1 within 30 days, the **Charge-holder (Bank)** may apply directly to ROC for registration -> ROC sends **14-day notice** to borrower -> unless borrower shows sufficient cause, ROC registers the charge and Bank recovers fees from borrower!',
        '3. Distinguish Fixed vs Floating Charge: **Fixed Charge** attaches to specific identifiable assets (land/machinery — company cannot sell without lender NOC); **Floating Charge** hovers over shifting classes of assets (inventory/book debts — company can trade in ordinary course until **Crystallization**!).',
        '4. Know Crystallization Triggers: Floating Charge converts into a Fixed Charge upon default/enforcement, winding up, cessation of business, or appointment of Receiver/IRP!',
        '5. Maintain Register **Form CHG-7**: Keep permanently at Registered Office (retain underlying instruments for **8 years** from satisfaction!). File **CHG-4** within 30 days of full payoff (ROC condonable up to 300 days u/s 82).'
      ],
      amendments: [
        {
          topic: 'Mandatory 120-Day Ceiling on Charge Registration (Companies Amendment Act, 2019)',
          earlier: 'Charges could be registered up to 300 days with ROC.',
          now: 'Both Sec 77 (company) & Sec 78 (lender) must register within max **120 days** (30 + 30 + 60 days on ad valorem fee) — beyond 120 days ONLY Central Govt (RD) u/s 87 via CHG-8 can condone! Unregistered charges are void against Liquidator & creditors u/s 77(3)!'
        }
      ],
      summary:
        'If borrower delays CHG-1 past 30 days, Bank can file directly u/s 78 (14-day ROC notice to borrower) within the 120-day cap (else CHG-8 u/s 87). Floating Charge covers shifting inventory/receivables until Crystallization turns it Fixed. Keep CHG-7 permanently.',
      statutoryBasis:
        'Sec 2(16), 77-87 | Charge Rules 2014 | Forms CHG-1, CHG-4, CHG-7, CHG-8.',
      juniorAngle:
        'Don\'t forget Sec 79: When acquiring a property ALREADY subject to an existing charge, or modifying terms/interest rate/security of a charge, file **CHG-1** within 30 days too!',
      seniorAngle:
        'In M&A / IBC due diligence, an unregistered equitable mortgage is void against the Resolution Professional/Liquidator u/s 77(3)—turning a "secured" bank into an **unsecured creditor** in the IBC waterfall u/s 53!',
      redFlags:
        'Thinking equitable mortgage (deposit of title deeds) doesn\'t need CHG-1; forgetting Sec 78 Bank direct filing right.'
    },
    freeSource: 'MCA Sec 77-87 & Registration of Charges Rules 2014'
  },
  {
    id: 'CA-61',
    category: 'Companies Act & Rules',
    subtopic: 'Sweat Equity Valuation, Accounting Treatment & Lock-In (Sec 54 & Rule 8)',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 Deals / Startup Advisory',
    interviewerPrompt:
      'A tech company wants to issue Sweat Equity Shares to its Founder-CEO for developing proprietary AI software. Walk me through the exact Rule 8 accounting treatment, two valuation reports, 3-year lock-in, and yearly/overall limits.',
    followUps: [
      'What happens in accounting if the AI software does NOT meet depreciable/amortizable asset criteria under Accounting Standards?',
      'What is the Special Resolution validity period for issuing Sweat Equity under Rule 8?'
    ],
    answer: {
      sectionsInvolved:
        'Section 54 of Companies Act, 2013; Rule 8 of Companies (Share Capital & Debentures) Rules, 2014; Income Tax Act Sec 17(2)(vi); Forms MGT-14, PAS-3, SH-3.',
      stepByStep: [
        '1. Check Eligibility: "Employee" = permanent employee (in India or outside), OR **Director** (whether whole-time or not!), OR employee/director of subsidiary/holding company (Note: Promoters who are Directors/Employees CAN receive Sweat Equity!).',
        '2. Obtain TWO Registered Valuer Reports (Rule 8(6)-(7)): (a) Fair price of the **Sweat Equity shares**; AND (b) Fair valuation of the **intellectual property / know-how / value addition**!',
        '3. Pass Board Resolution -> Special Resolution (with detailed Rule 8(2) explanatory statement!) -> file MGT-14 -> Complete allotment within **12 MONTHS** of passing Special Resolution (Rule 8(3))!',
        '4. Respect Issuance Caps (Rule 8(4)): Max **15%** of existing paid-up equity OR issue value **Rs. 5 Crore** in a FY (higher); Overall cumulative Sweat Equity <= **25%** of paid-up equity (**50%** for DPIIT Startups for **10 years** from incorporation!).',
        '5. Apply Accounting Treatment (Rule 8(9)): If non-cash consideration takes form of a depreciable/amortizable asset -> carry to Balance Sheet per Accounting Standards; in any OTHER case (e.g., general know-how/service value addition) -> **expense it in the Profit & Loss Account** as employee compensation!',
        '6. Enforce **3-Year Lock-In** (Rule 8(5)): Non-transferable for 3 years from allotment (emboss lock-in on certificate/demat!) -> file PAS-3 (30 days) -> update **Form SH-3** Register.'
      ],
      amendments: [
        {
          topic: 'DPIIT Startup 50% Cap Extended from 5 Years to 10 Years (Rule 8 Amendment, June 2020)',
          earlier: 'Startups enjoyed the relaxed 50% cumulative Sweat Equity ceiling for only **5 years** from incorporation.',
          now: 'June 2020 amendment extended the **50% Sweat Equity cap** for DPIIT-recognized Startups to **10 YEARS** from date of incorporation!'
        }
      ],
      summary:
        'Sweat Equity needs 2 Registered Valuer reports (share price + IP value), SR (valid 12 months), 15%/Rs. 5 Cr annual & 25% overall cap (50% for Startups for 10 yrs), 3-yr lock-in, SH-3 Register, and P&L expensing unless capitalized as an AS-compliant intangible asset.',
      statutoryBasis:
        'Sec 54 | Share Capital Rule 8 (amended June 2020) | Forms MGT-14, PAS-3, SH-3.',
      juniorAngle:
        'Remember: Listed companies follow **SEBI (SBEB & Sweat Equity) Regulations, 2021** (where pricing follows ICDR Preferential Pricing rules instead of Rule 8!) + Rule 8.',
      seniorAngle:
        'Warn the Founder-CEO of tax impact: Under Sec 17(2)(vi) of Income Tax Act, Sweat Equity Fair Market Value (less any nominal amount paid) is taxed as **Salary Perquisite in the year of allotment** even though shares are locked in for 3 years and illiquid!',
      redFlags:
        'Forgetting the 12-month validity of the Special Resolution u/r 8(3); missing the 10-year Startup extension; ignoring the P&L expensing rule u/r 8(9).'
    },
    freeSource: 'MCA Sec 54 & Share Capital Rules 2014 Rule 8'
  },
  {
    id: 'CA-62',
    category: 'Companies Act & Rules',
    subtopic: 'AGM Deadlines, First AGM, 15-Month Gap & ROC Extension (Sec 96-99)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Corporate Secretarial / Big 4',
    interviewerPrompt:
      'State the three golden AGM deadline rules under Section 96 (First AGM vs Subsequent AGMs), how to apply for an AGM extension in Form GNL-1, and what penalties apply u/s 99 if the AGM is delayed without extension.',
    followUps: [
      'Can ROC grant a 3-month extension for a company\'s FIRST AGM?',
      'What happens if a company misses its AGM—can NCLT call an AGM u/s 97?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 96, 97, 98, 99, 441 of Companies Act, 2013; Form GNL-1.',
      stepByStep: [
        '1. First AGM Rule (Sec 96(1) Proviso): Hold within **9 MONTHS** from the close of the FIRST financial year (no need to hold AGM in year of incorporation!). **CRITICAL: ROC CANNOT grant ANY extension for a First AGM!**',
        '2. Subsequent AGM 3-Pronged Rule (Sec 96(1) — EARLIEST of all 3!): (a) One AGM in every **Calendar Year**; (b) Gap between two consecutive AGMs <= **15 MONTHS**; (c) Within **6 MONTHS** from close of FY (typically Sept 30 for March 31 FY — or **Aug 31** for Top 100 listed cos u/r 44(5) LODR!).',
        '3. Apply for ROC Extension (Sec 96(1) 3rd Proviso): For any **subsequent AGM** (NOT First AGM!), for special reasons, Board passes resolution -> file **Form GNL-1** with ROC **BEFORE expiry of due date** -> ROC may extend by up to **3 MONTHS**!',
        '4. Time & Venue Rules (Sec 96(2)): Hold during business hours (**9:00 AM to 6:00 PM**) on a day NOT a **National Holiday** (Jan 26, Aug 15, Oct 2), at RO or within city/town/village of RO (Unlisted Co may hold anywhere in India with **100% advance consent** of all members!; Sec 8 Co Board decides!).',
        '5. Default Consequences (Sec 97 & 99): Any member may apply to **NCLT u/s 97** to call AGM (even 1 member constitutes quorum!); Sec 99 imposes fine up to **Rs. 1,00,000** on Co & defaulting officer + **Rs. 5,000/day** continuing fine (compoundable u/s 441!).'
      ],
      amendments: [
        {
          topic: 'Unlisted Co Anywhere-in-India AGM (2017) & Top 100 Listed 5-Month Rule (2019)',
          earlier: 'Every company (even private/unlisted) had to hold AGM strictly in the city/town/village of its Registered Office.',
          now: '2017 Amendment allowed Unlisted Companies to hold AGM ANYWHERE in India with advance written/electronic consent of ALL members; SEBI LODR Reg 44(5) tightened Top 100 listed AGMs to 5 months (Aug 31); MCA circulars also enabled VC/OAVM AGMs.'
        }
      ],
      summary:
        'First AGM = 9 months of 1st FY (ZERO ROC extension!). Subsequent AGM = earliest of Calendar Year, 15-month gap, or 6 months of FY end (ROC can extend up to 3 months via GNL-1 filed BEFORE due date). Sec 99 penalty = up to Rs. 1L + Rs. 5,000/day.',
      statutoryBasis:
        'Sec 96, 97, 99 | LODR Reg 44(5) | Form GNL-1.',
      juniorAngle:
        'Check AGM notice & venue rules: Note that **Private Companies** u/s 96(2) do NOT get an exemption from 9AM-6PM/National Holiday unless AOA/MCA notification applies (actually Sec 96(2) applies to all except Sec 8 & Govt exemptions!).',
      seniorAngle:
        'Remember: Even if ROC rejects GNL-1 or you miss Sept 30 without extension, you STILL file AOC-4 within 30 days of Sept 30 & MGT-7 within 60 days of Sept 30 (stating "AGM not held") and later compound u/s 441!',
      redFlags:
        'Saying ROC can extend First AGM by 3 months (explicitly barred by Sec 96(1) 3rd proviso!); applying GNL-1 *after* Sept 30 has already passed.'
    },
    freeSource: 'MCA Sec 96-99 of Companies Act 2013'
  },
  {
    id: 'CA-63',
    category: 'Companies Act & Rules',
    subtopic: 'Board\'s Report Mandatory Contents & Disclosures (Sec 134 & Rule 8)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Big 4 / Corporate CS / Secretarial Audit',
    interviewerPrompt:
      'Walk me through the mandatory disclosures in the Board\'s Report under Section 134(3) and Rule 8 of Accounts Rules—including the latest IBC/OTS and POSH disclosures and abridged Board\'s Report for Small Cos/OPCs.',
    followUps: [
      'Who must sign the Board\'s Report under Section 134(6)?',
      'What two insolvency/valuation disclosures were added to Rule 8(5) in 2021?'
    ],
    answer: {
      sectionsInvolved:
        'Section 134(3), 134(5), 134(6) of Companies Act, 2013; Rules 8 & 8A of Companies (Accounts) Rules, 2014 (amended 2018 & 2021).',
      stepByStep: [
        '1. Core Sec 134(3) Contents: Web address of Annual Return (MGT-7 u/s 92(3)); number of Board meetings; **Directors\' Responsibility Statement u/s 134(5)** (accounting standards, policies, proper records/going concern, internal financial controls for listed cos, and **compliance systems u/s 134(5)(f)**!); fraud u/s 143(12); ID independence declarations; Sec 178 remuneration policy; **explanations on every Statutory & Secretarial Audit qualification**; Sec 186 loans/investments; **Form AOC-2** RPTs; state of affairs; reserves & dividend; material changes after Balance Sheet date; Conservation of Energy, Tech Absorption & Forex (Rule 8(3)); Risk Management Policy; CSR Report; Board Evaluation (Listed/Public PSC >= 25 Cr).',
        '2. Mandatory Rule 8(5) Additions: Secretarial Standards compliance confirmation; Cost Records maintenance u/s 148; **POSH Act Sexual Harassment Internal Committee compliance & complaints summary (Rule 8(5)(x))**; AND **2021 Rule 8(5)(xi)-(xii)**: (a) Details of pending/made IBC applications & status; (b) Difference between valuation at One-Time Settlement (OTS) vs loan valuation!',
        '3. Abridged Board\'s Report (Rule 8A): OPC & Small Companies follow a simplified concise format!',
        '4. Signing (Sec 134(6)): Signed by **Chairperson** (if authorized by Board) OR **2 Directors (one must be MD, if any)**!'
      ],
      amendments: [
        {
          topic: 'MGT-9 Omission (2020) & IBC/OTS Rule 8(5) Additions (March 24, 2021)',
          earlier: 'Companies had to attach bulky Form MGT-9 (Extract of Annual Return) to every Board Report, and IBC/OTS disclosures didn\'t exist.',
          now: 'Companies Amendment 2017/2020 **omitted MGT-9 completely** (just host MGT-7 on website & put URL in Board Report u/s 92(3)!); March 2021 Accounts Rules added mandatory IBC pending application & OTS valuation difference disclosures in Rule 8(5)!'
        }
      ],
      summary:
        'Board\'s Report (signed by authorized Chair or 2 Directors incl. MD) covers Sec 134(3)+(5) DRS, AOC-2, CSR, MR-3 explanations, Energy/Tech/Forex, POSH IC (Rule 8(5)(x)), and IBC/OTS disclosures (Rule 8(5)(xi)-(xii)). MGT-9 is abolished—only MGT-7 web-link is required!',
      statutoryBasis:
        'Sec 134(3)-(6) | Accounts Rules 8, 8A (amended 2021).',
      juniorAngle:
        'Even if a company has **no website**, MCA clarifies it doesn\'t need to attach MGT-9—just state that annual return isn\'t hosted as company has no website (and ensure MGT-7 is filed on MCA!).',
      seniorAngle:
        'Never leave Statutory or Secretarial Audit qualifications unaddressed in the Board\'s Report u/s 134(3)(f)—ROC specifically adjudicates boilerplate or missing Board responses!',
      redFlags:
        'Attaching obsolete Form MGT-9 as mandatory; forgetting the POSH Act Rule 8(5)(x) disclosure or the 2021 IBC/OTS Rule 8(5) disclosures.'
    },
    freeSource: 'MCA Sec 134 & Companies (Accounts) Rules 2014 Rule 8 & 8A'
  },
  {
    id: 'CA-64',
    category: 'Companies Act & Rules',
    subtopic: 'Director Candidature Notice & Rs. 1 Lakh Deposit (Sec 160)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Listed Company / Corporate CS',
    interviewerPrompt:
      'When a shareholder proposes someone for appointment as a Director at an AGM under Section 160, what notice and Rs. 1,00,000 deposit are required—and what are ALL the exemptions where the Rs. 1 Lakh deposit is NOT required?',
    followUps: [
      'When is the Rs. 1,00,000 deposit refunded vs forfeited?',
      'Is Section 160 applicable to Private Companies?'
    ],
    answer: {
      sectionsInvolved:
        'Section 160 of Companies Act, 2013; Rule 13 of Companies (Appointment & Qualification of Directors) Rules, 2014; MCA Exemption Notifications (June 5, 2015).',
      stepByStep: [
        '1. Notice Timing (Sec 160(1)): Person/member proposing candidature (other than retiring director) must leave written notice at Registered Office at least **14 DAYS** before GM.',
        '2. Rs. 1,00,000 Deposit Rule: Deposit Rs. 1,00,000 (or higher prescribed amount) along with notice.',
        '3. Check Deposit Exemptions (Sec 160(1) Proviso — inserted Feb 2018!): Rs. 1,00,000 deposit is **NOT required** if the candidate is: (a) An **Independent Director**; OR (b) Recommended by **Nomination and Remuneration Committee (NRC)** u/s 178(1); OR (c) Recommended by the **Board of Directors** (in a company not required to have NRC)!',
        '4. Company Action (Rule 13): Inform members at least **7 days** before GM (via email/website + newspaper ads, or website + Exchange notice if all members have email!).',
        '5. Refund vs Forfeiture: Refund deposit ONLY if candidate gets **elected** OR gets **> 25% of total valid votes** cast (on show of hands or poll); otherwise forfeited by company!',
        '6. Entity Exemptions (2015 MCA): Private Companies, Section 8 Cos (board decides), Nidhi Cos (Rs. 10,000 instead of Rs. 1L!), and wholly-owned Govt Cos are EXEMPT from Sec 160!'
      ],
      amendments: [
        {
          topic: 'Deposit Waiver for IDs & NRC/Board-Recommended Directors (Companies Amendment Act, 2017 - w.e.f. Feb 9, 2018)',
          earlier: 'Companies had to deposit Rs. 1,00,000 even when regularizing their own Additional Director or appointing an Independent Director at AGM!',
          now: 'Sec 160(1) Proviso waived the Rs. 1,00,000 deposit completely for Independent Directors and any candidate recommended by NRC or Board!'
        }
      ],
      summary:
        'Sec 160 requires 14 days pre-GM notice + Rs. 1L deposit (refunded if elected or >25% valid votes). Deposit is WAIVED for IDs and NRC/Board-recommended candidates (2018 amendment). Private Cos are fully exempt from Sec 160.',
      statutoryBasis:
        'Sec 160 | Appointment Rule 13 | MCA 2015 Exemptions.',
      juniorAngle:
        'When regularizing an Additional Director (appointed u/s 161(1)) at the AGM, always have NRC/Board explicitly recommend their appointment so zero Rs. 1 Lakh deposit is needed!',
      seniorAngle:
        'In activist proxy fights (where an outsider proposes a director WITHOUT Board/NRC backing), enforce the 14-day notice & Rs. 1 Lakh deposit strictly (unless the activist is nominating an Independent Director!).',
      redFlags:
        'Asking NRC/Board-recommended directors or Independent Directors to pay the Rs. 1 Lakh Sec 160 deposit; forgetting Private Cos are exempt.'
    },
    freeSource: 'MCA Sec 160 & Appointment Rules 2014 Rule 13'
  },
  {
    id: 'CA-65',
    category: 'Companies Act & Rules',
    subtopic: 'Execution of Deeds, Bills & Optional Common Seal (Sec 21 & 22)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Law Firm / Corporate Secretarial',
    interviewerPrompt:
      'Is a Common Seal mandatory for a company today? Under Sections 21 and 22, who can sign documents, contracts, deeds, and Powers of Attorney when a company has NO Common Seal?',
    followUps: [
      'What happens if a company\'s old AOA still mandates affixing the Common Seal on share certificates?',
      'Who can authenticate proceedings/documents on behalf of the company under Section 21?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 21, 22, 46 of Companies Act, 2013; Companies (Amendment) Act, 2015; Companies (Share Capital & Debentures) Rules, 2014 (Rule 5).',
      stepByStep: [
        '1. Common Seal Optionality (2015 Amendment): Common Seal is **COMPLETELY OPTIONAL**! A company can adopt one or dispense with it.',
        '2. Execution of Deeds / Power of Attorney (Sec 22(2)): Company may authorize any person as its attorney to execute deeds: (a) Under Common Seal (if it has one); OR (b) If NO Common Seal -> authorization made by **2 Directors** OR by **1 Director + the Company Secretary** (if appointed)!',
        '3. Share Certificates Without Common Seal (Rule 5(3) Share Capital Rules): Signed by **2 Directors** OR **1 Director + CS** (if appointed)!',
        '4. Authentication of Documents & Contracts (Sec 21): Any document/proceeding/contract may be signed by any **KMP** or an **Officer or Employee** of the company duly authorized by the Board!'
      ],
      amendments: [
        {
          topic: 'Removal of Mandatory Common Seal (Companies Amendment Act, 2015 - w.e.f. May 29, 2015)',
          earlier: 'Every company had to maintain a physical metallic Common Seal engraved with its name and affix it to share certificates, PoAs, and deeds.',
          now: 'Common Seal made optional across Sec 9, 12, 22, 46 & 223; if a company has no Common Seal, **2 Directors OR 1 Director + CS** substitute for the seal!'
        }
      ],
      summary:
        'Common Seal is optional since May 2015. Without a Common Seal, deeds/PoAs (Sec 22) and share certificates (Rule 5) are executed by **2 Directors** OR **1 Director + Company Secretary**; general documents/contracts u/s 21 can be signed by any KMP or Board-authorized officer/employee.',
      statutoryBasis:
        'Sec 21, 22, 46 | Share Capital Rule 5 | Companies Amendment Act 2015.',
      juniorAngle:
        'Always check old pre-2015 AOAs during due diligence: if the AOA still says "The Seal shall be affixed to every deed/share certificate", amend AOA u/s 14 to remove mandatory seal clauses before signing without a seal!',
      seniorAngle:
        'Banks and foreign counterparties often insist on Common Seal out of habit—point to Sec 22(2) and attach a certified Board Resolution confirming the company has not adopted a Common Seal.',
      redFlags:
        'Saying Common Seal is mandatory for share certificates or PoAs; forgetting that 1 Director + 1 Manager/CEO (who isn\'t a CS or Director) does NOT satisfy Sec 22(2)!'
    },
    freeSource: 'MCA Sec 21, 22, 46 & Companies Amendment Act 2015'
  },
  {
    id: 'CA-66',
    category: 'Companies Act & Rules',
    subtopic: 'Merger Appointed Date vs Effective Date (MCA Circular Aug 21, 2019)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Big 4 M&A / Tier-1 Law Firm',
    interviewerPrompt:
      'In an NCLT Merger/Demerger Scheme under Section 232(6), explain the exact legal difference between "Appointed Date" and "Effective Date"—and what MCA\'s 2019 Clarification Circular allows regarding prospective, event-linked, or ante-dated Appointed Dates.',
    followUps: [
      'Can the Appointed Date of a merger be ante-dated by 3 years prior to filing the scheme?',
      'Which date governs accounting consolidation and tax transfer—Appointed Date or Effective Date?'
    ],
    answer: {
      sectionsInvolved:
        'Section 232(3) Proviso & Section 232(6) of Companies Act, 2013; MCA General Circular No. 09/2019 dated August 21, 2019; Form INC-28.',
      stepByStep: [
        '1. Statutory Mandate (Sec 232(6)): Scheme MUST clearly indicate an **Appointed Date** from which it shall be effective, and the scheme is deemed effective from **such date** and NOT a subsequent date!',
        '2. Distinguish Both Dates (MCA Circular 09/2019): **Appointed Date** = commercial/accounting/tax transfer date from which assets, liabilities & profits of transferor vest in transferee (may be a specific calendar date OR a **prospective event-linked date**, e.g., date of telecom/RBI license transfer!). **Effective Date** = date on which certified NCLT/RD order is filed with ROC in **Form INC-28** (last of conditions/filings satisfied — legal dissolution of transferor occurs on Effective Date, relating back commercially to Appointed Date!).',
        '3. Check Ante-Dated 1-Year Rule (MCA Circular 09/2019 Para 6(c)): If Appointed Date is **significantly ante-dated beyond 1 year** from the date of filing NCLT application, the scheme MUST provide specific **justification** and confirm it is not against public interest!',
        '4. Obtain Mandatory Accounting Certificate (Sec 232(3) Proviso): Statutory Auditor certificate confirming accounting treatment in Scheme conforms to Sec 133 Accounting Standards (Ind AS 103) is mandatory BEFORE NCLT sanction!'
      ],
      amendments: [
        {
          topic: 'MCA Circular 09/2019 Clarifying Prospective / Event-Based & Ante-Dated Appointed Dates',
          earlier: 'ROCs & NCLTs routinely objected to prospective or event-linked Appointed Dates (saying Sec 232(6) forced a rigid past calendar date!).',
          now: 'MCA Circular dated Aug 21, 2019 explicitly validated (a) calendar Appointed Date, (b) **prospective / event-based Appointed Date** (even coinciding with Effective Date!), and (c) ante-dated Appointed Date (>1 yr requires justification in scheme)!'
        }
      ],
      summary:
        'Appointed Date = commercial/tax/Ind AS transfer date (can be past, prospective, or event-linked per MCA Circular 09/2019; >1 yr ante-dated needs justification). Effective Date = date INC-28 is filed with ROC (legal vesting/dissolution). Auditor Ind AS certificate u/s 232(3) is mandatory.',
      statutoryBasis:
        'Sec 232(3) Proviso, Sec 232(6) | MCA General Circular 09/2019 | Form INC-28.',
      juniorAngle:
        'If an event-linked Appointed Date falls *after* filing INC-28, remember MCA Circular 09/2019 requires filing an intimation of the triggered Appointed Date with ROC within **30 days** of its occurrence!',
      seniorAngle:
        'Coordinate Tax + Accounting + Secretarial on Appointed Date: once Appointed Date passes and Scheme becomes Effective, both companies must restate/consolidate tax returns (Sec 170A Income Tax updated return!) and financials from the Appointed Date!',
      redFlags:
        'Saying Appointed Date cannot be prospective or coincide with Effective Date; missing the 1-year ante-dating justification requirement.'
    },
    freeSource: 'MCA Sec 232(6) & General Circular No. 09/2019 (mca.gov.in)'
  },
  {
    id: 'CA-67',
    category: 'Companies Act & Rules',
    subtopic: 'Winding Up by Tribunal (Sec 271) vs IBC Liquidation & Summary Winding Up (Sec 361)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Law Firm / Big 4 Restructuring',
    interviewerPrompt:
      'Since insolvency winding-up shifted to IBC 2016, when does Winding Up by NCLT under Section 271 of the Companies Act, 2013 still apply? Also explain Summary Winding Up u/s 361.',
    followUps: [
      'Who can file a winding-up petition under Section 271 & 272?',
      'What are the asset/capital thresholds for Summary Liquidation by Central Government under Section 361?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 270, 271, 272, 275, 361 of Companies Act, 2013; Companies (Winding Up) Rules, 2020; Insolvency and Bankruptcy Code, 2016 (Sec 7, 9, 10, 33, 59).',
      stepByStep: [
        '1. Separate Insolvency vs Non-Insolvency: "Inability to pay debts" (insolvency) and Solvent Voluntary Winding Up were removed from Companies Act and shifted exclusively to **IBC 2016** (CIRP -> Sec 33 Liquidation / Sec 59 Voluntary Liquidation).',
        '2. Know the 5 Remaining Sec 271 Grounds: NCLT can wind up a company under Companies Act u/s 271 if: (a) **Special Resolution** passed by company; (b) Acted against **sovereignty/integrity of India**, security of State, friendly relations, public order, decency, or morality; (c) On ROC/CG application if affairs conducted **fraudulently** / unlawful purpose; (d) Defaulted in filing FS/AR for **5 consecutive FYs**; (e) NCLT opines it is **Just and Equitable** (e.g., irreversible JV deadlock!).',
        '3. Check Petitioners (Sec 272): Company, Contributory, ROC (with CG prior sanction!), Central/State Govt.',
        '4. Summary Winding Up (Sec 361 & Winding Up Rules 2020): For smaller companies with **book value of assets <= Rs. 1 Crore** (plus prescribed deposit/turnover/loan limits under 2020 Rules: e.g., deposits <= 25L, unsecured loans <= 50L, turnover <= 50 Cr, PSC <= 1 Cr), Central Govt (**Official Liquidator**) conducts fast-track summary winding up WITHOUT NCLT!'
      ],
      amendments: [
        {
          topic: 'IBC Removal of Inability to Pay Debts (2016) & Companies (Winding Up) Rules, 2020',
          earlier: 'Creditors filed winding-up petitions before High Courts/NCLT under Sec 271(1)(a) for unpaid debts, and Sec 361 lacked detailed rules.',
          now: 'IBC 2016 deleted "inability to pay debts" from Sec 271 and moved Voluntary Winding Up to IBC Sec 59; MCA notified **Winding Up Rules 2020** (w.e.f. April 1, 2020) operationalizing Sec 361 fast-track Summary Liquidation for assets <= Rs. 1 Cr!'
        }
      ],
      summary:
        'Post-IBC, Sec 271 covers ONLY non-insolvency grounds: Special Resolution, sovereignty/security, fraud, 5-year ROC filing default, and Just & Equitable (deadlock). Small companies (assets <= Rs. 1 Cr + 2020 Rules caps) use Summary Winding Up u/s 361 via OL.',
      statutoryBasis:
        'Sec 271-275, 361 | Companies (Winding Up) Rules 2020 | IBC 2016.',
      juniorAngle:
        'Remember: A Contributory cannot petition u/s 272 unless shares were originally allotted or held for >= 6 months in preceding 18 months (or devolved by death)!',
      seniorAngle:
        'In 50:50 JV deadlocks, "Just and Equitable" u/s 271(e) is a potent strategic threat alongside Sec 241 Oppression—though NCLT orders winding up only as a last resort when buyout fails.',
      redFlags:
        'Saying a creditor can file a winding-up petition u/s 271 for unpaid debt (must go under IBC Sec 7/9!); forgetting Summary Winding Up u/s 361.'
    },
    freeSource: 'MCA Sec 271, 272, 361 & Winding Up Rules 2020'
  },
  {
    id: 'CA-68',
    category: 'Companies Act & Rules',
    subtopic: 'Compounding Mechanics, Repeat Offence & Special Courts (Sec 435-441)',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 Regulatory / Law Firm',
    interviewerPrompt:
      'What are the exact monetary & sentence rules for Compounding u/s 441 (when is an offence non-compoundable?), what happens if a company repeats a compounded offence within 3 years, and what is the role of Special Courts (Sec 435)?',
    followUps: [
      'When does Compounding power shift from Regional Director to NCLT?',
      'Can an offence punishable with "Imprisonment AND Fine" be compounded?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 435, 436, 441(1)-(6) of Companies Act, 2013; Companies (Amendment) Act, 2019; Form GNL-1.',
      stepByStep: [
        '1. Test Compoundability u/s 441(1) & (6): (a) Punishable with **Fine ONLY** -> **Compoundable**; (b) Punishable with **Imprisonment OR Fine, OR Both** -> **Compoundable**; (c) Punishable with **Imprisonment ONLY** OR **Imprisonment AND Fine** (mandatory imprisonment, e.g., Sec 447 Fraud, Sec 76A Deposits, Sec 118(12) Minutes tampering!) -> **STRICTLY NON-COMPOUNDABLE**!',
        '2. Check Authority Split (Sec 441(1)): If maximum fine prescribed in the Section <= **Rs. 25,00,000** -> **Regional Director** (or CG authorized officer); if maximum fine > **Rs. 25,00,000** -> **NCLT**!',
        '3. Check Repeat Offence Lock (Sec 441(2)): An offence CANNOT be compounded if the same/similar offence was already compounded within the preceding **3 YEARS**! (Second repeat after 3 yrs is allowed).',
        '4. Check Pending Investigation Lock (Sec 441(1) 2nd Proviso): No compounding if investigation is pending/ordered against the company!',
        '5. File **Form GNL-1** with ROC -> ROC forwards with comments to RD/NCLT -> hearing & compounding order -> notify ROC within **7 days** of payment! Special Courts (Sec 435) try offences punishable with imprisonment >= 2 years (Session/Additional Sessions Judge) and others (Metropolitan/Judicial Magistrate 1st Class).'
      ],
      amendments: [
        {
          topic: 'RD Compounding Ceiling Raised from Rs. 5 Lakh to Rs. 25 Lakh (Companies Amendment Act, 2019)',
          earlier: 'Regional Director could compound offences only where maximum fine was up to Rs. 5,00,000 (pushing almost everything to NCLT!).',
          now: 'Threshold raised 5x from Rs. 5 Lakh to **Rs. 25 Lakh** (w.e.f. Nov 2, 2018)—so RD handles most compoundable offences like Sec 99 AGM default!'
        }
      ],
      summary:
        'Compoundable = Fine only, or Imprisonment OR Fine (OR both). Non-compoundable = Imprisonment ONLY or Imprisonment AND Fine (e.g., Sec 447/76A). RD compounds up to Rs. 25L max fine; NCLT above Rs. 25L. Barred within 3 years of prior compounding or during investigation.',
      statutoryBasis:
        'Sec 435, 436, 441 | Companies Amendment Act 2019 | Form GNL-1.',
      juniorAngle:
        'Track the **7-day ROC filing** after compounding order u/s 441(3)(c) (notice of compounding to ROC via INC-28/GNL-1 compliance!).',
      seniorAngle:
        'Remember: Under Sec 441(4), if compounding happens AFTER prosecution started in Special Court, ROC notifies the Court in writing and accused directors/officers stand **discharged**!',
      redFlags:
        'Quoting Rs. 5 Lakh instead of Rs. 25 Lakh for RD compounding ceiling; thinking "Imprisonment AND Fine" is compoundable.'
    },
    freeSource: 'MCA Sec 435-441 of Companies Act 2013'
  }
];
