// Comprehensive Additional Questions: All Remaining Companies Act 2013 & SEBI Regulation Topics
// Format: Sections/Regulations Involved -> Step-Wise Procedure -> Amendments (Earlier vs. Now) -> Summary -> Junior/Senior -> Red Flags

export const QUESTIONS_PART4 = [
  {
    id: 'CA-21',
    category: 'Companies Act & Rules',
    subtopic: 'Incorporation (SPICe+) & Commencement of Business (Sec 7, 10A)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Big 4 / Secretarial Practice / MNC',
    interviewerPrompt:
      'Walk me through the complete step-by-step process of incorporating a company using SPICe+ (Part A & Part B) and obtaining Commencement of Business under Section 10A.',
    followUps: [
      'What happens if Form INC-20A is NOT filed within 180 days of incorporation?',
      'Which registrations are bundled inside AGILE-PRO-S?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 4, 5, 7, 10A, 12 of Companies Act, 2013; Rules 8, 9, 12, 18, 23A of Companies (Incorporation) Rules, 2014; Forms SPICe+ (INC-32), e-MOA (INC-33), e-AOA (INC-34), AGILE-PRO-S (INC-35), INC-9, INC-20A.',
      stepByStep: [
        '1. Obtain Digital Signatures (DSC) for subscribers/first directors and check DIN availability (up to 3 new DINs can be allotted directly via SPICe+!).',
        '2. Reserve Name via SPICe+ Part A (or submit Part A + Part B together): check Rule 8 undesirable name rules & IP/Trademark conflicts; approved name stays reserved for 20 days (new company).',
        '3. Fill SPICe+ Part B: capital structure, registered office address, subscriber/director details (remember >=1 Resident Director u/s 149(3)!), and upload KYC/address proofs.',
        '4. Link e-MOA (INC-33), e-AOA (INC-34), AGILE-PRO-S (mandatory linked form for GSTIN, EPFO, ESIC, Professional Tax, Bank Account, Shops & Establishment), and auto-generated INC-9 declaration.',
        '5. Obtain PCS/PCA/Advocate certification on SPICe+, pay stamp duty & ROC fee online, and receive Certificate of Incorporation (COI) with PAN & TAN.',
        '6. Post-Incorporation (within 30 days): Hold First Board Meeting (SS-1), appoint First Statutory Auditor u/s 139(6), open bank account, and collect subscriber money.',
        '7. Within 180 days of incorporation: Receive subscription money from ALL MOA subscribers into company bank account and file Form INC-20A (verified by PCS/PCA) BEFORE commencing business or exercising borrowing powers!'
      ],
      amendments: [
        {
          topic: 'Re-introduction of Sec 10A (INC-20A) & SPICe+ / AGILE-PRO-S Integration (2018-2023)',
          earlier: 'Original Sec 11 commencement certificate was omitted in 2015, and bank/EPFO/ESIC/GST registrations required separate post-incorporation applications.',
          now: 'Companies (Amendment) Ordinance 2018 inserted Sec 10A (INC-20A within 180 days to curb shell companies—failure triggers Rs. 50,000 penalty on Co, Rs. 1,000/day on officers, and ROC Strike-Off action u/s 248!); SPICe+ + AGILE-PRO-S consolidated 10+ central/state registrations into one workflow.'
        }
      ],
      summary:
        'Reserve name (SPICe+ Part A, 20 days) -> file Part B + e-MOA/e-AOA + AGILE-PRO-S + INC-9 -> receive COI/PAN/TAN -> collect subscriber capital -> file INC-20A within 180 days before starting business or borrowing.',
      statutoryBasis:
        'Sec 7, 10A | Incorporation Rules | Forms SPICe+ (INC-32/33/34/35), INC-9, INC-20A.',
      juniorAngle:
        'Remember: INC-20A requires bank statement showing subscriber deposit receipt; if MOA has >7 subscribers or foreign subscribers without Indian PAN/DSC rules, physical MOA/AOA attachments may be required instead of e-MOA/e-AOA.',
      seniorAngle:
        'Before finalizing INC-33/34, check whether Entrenchment Clauses (Sec 5) or Investor Affirmative Rights need to be baked into AOA at Day 1 to avoid immediate post-incorporation EGM.',
      redFlags:
        'Forgetting INC-20A is mandatory BEFORE borrowing or starting business; missing that Sec 139(6) first auditor must be appointed within 30 days of incorporation (no ADT-1 required for first auditor!).'
    },
    freeSource: 'MCA Incorporation Rules 2014 & SPICe+ FAQs (mca.gov.in)'
  },
  {
    id: 'CA-22',
    category: 'Companies Act & Rules',
    subtopic: 'Alteration of Name & Object Clause of MOA (Sec 13, 16)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Big 4 / Secretarial Practice',
    interviewerPrompt:
      'What is the step-by-step procedure to change the Name of a company and alter its Main Objects Clause? Also explain when Central Government (RD) can force a name change u/s 16.',
    followUps: [
      'When is Central Government approval (INC-24) NOT required for a name change?',
      'Which companies CANNOT change their name under Rule 29 of Incorporation Rules?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 4, 13(1)-(3), 13(6), 13(9), 16 of Companies Act, 2013; Rules 8, 8A, 29, 32 of Companies (Incorporation) Rules, 2014; Forms RUN, MGT-14, INC-24, INC-25.',
      stepByStep: [
        '1. Check Rule 29 Disqualification: A company that has defaulted in filing Annual Returns/Financial Statements or repayment of matured deposits/debentures CANNOT change its name until default is cured!',
        '2. Apply for Name Reservation via MCA RUN web service (valid 60 days for existing company name change!).',
        '3. Convene Board Meeting: Approve new name / altered Object Clause, call General Meeting, and approve Notice + Sec 102 Explanatory Statement.',
        '4. Hold GM & Pass Special Resolution (Note: if listed company changing objects for unutilized IPO proceeds u/s 13(8), follow Postal Ballot/e-voting + newspaper ads + dissenting shareholder exit offer!).',
        '5. File Form MGT-14 within 30 days of Special Resolution (attaching altered MOA, Notice & SR).',
        '6. For Name Change: File Form INC-24 with Central Government (ROC/CRC) for approval (NOT needed if merely adding/deleting the word "Private" on conversion u/s 13(2)!); receive Fresh Certificate of Incorporation in Form INC-25.',
        '7. Compulsory Rectification (Sec 16): If existing name is identical/too similar to another company or registered trademark (complaint within 3 years of COI), RD directs change within 3 months (Ordinary Resolution + INC-24 -> if defaulted, RD allots new "ORDNC" number-based name!).'
      ],
      amendments: [
        {
          topic: 'Sec 16 Timeline Cut & Auto-Allotment of ORDNC Name (Companies Amendment Act, 2020)',
          earlier: 'Companies directed to rectify trademark-infringing names u/s 16(1)(b) got 6 months, and non-compliance led to criminal fine.',
          now: 'Timeline reduced from 6 months to 3 months; if company defaults, Central Govt automatically allots a fresh name starting with "ORDNC" + Year + Serial + CIN without criminal prosecution!'
        }
      ],
      summary:
        'Name change: Check Rule 29 default bar -> RUN (60 days validity) -> BR -> SR -> MGT-14 (30 days) -> INC-24 -> Fresh COI (INC-25). Object Clause change: BR -> SR (Postal Ballot/e-voting u/s 110) -> MGT-14 (30 days).',
      statutoryBasis:
        'Sec 13, 16 | Incorporation Rules 8, 29 | Forms RUN, MGT-14, INC-24, INC-25.',
      juniorAngle:
        'Remember RUN validity difference: 20 days for a NEW company (SPICe+ Part A) vs 60 days for CHANGE OF NAME of an existing company (RUN)!',
      seniorAngle:
        'When altering Objects u/s 13(8) where IPO funds remain unutilized, ensure SEBI ICDR Reg 59 / dissenting shareholder exit offer compliance.',
      redFlags:
        'Forgetting Rule 29 prohibition on defaulting companies; saying INC-24 is needed even when only adding/deleting "Private" on conversion.'
    },
    freeSource: 'MCA Sec 13, 16 & Incorporation Rules 2014'
  },
  {
    id: 'CA-23',
    category: 'Companies Act & Rules',
    subtopic: 'Alteration of Capital, Rights Issue & Bonus Issue (Sec 61, 62(1)(a), 63)',
    level: 'Both (Multi-Level)',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Big 4 / Corporate CS / MNC',
    interviewerPrompt:
      'Explain the procedures and key statutory conditions for (a) Increasing Authorized Share Capital (Sec 61), (b) Rights Issue (Sec 62(1)(a)), and (c) Bonus Issue (Sec 63). Can a company issue Bonus Shares out of Revaluation Reserves?',
    followUps: [
      'What is the minimum and maximum offer period for a Rights Issue under Section 62(1)(a)?',
      'Can a Bonus Issue approved by the Board be subsequently withdrawn?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 61, 62(1)(a), 63, 64, 117 of Companies Act, 2013; Rule 12A (Rights) & Rule 14 (Bonus) of Share Capital & Debentures Rules, 2014; Forms SH-7, PAS-3, MGT-14.',
      stepByStep: [
        '1. Increase Authorized Capital (Sec 61 & 64): Verify AOA authorizes it -> Board Resolution -> Ordinary Resolution (unless AOA requires SR) -> File Form SH-7 within 30 days with stamp duty & ROC fee.',
        '2. Rights Issue (Sec 62(1)(a)): Approve offer ratio & price in Board Meeting (no Registered Valuer needed under Companies Act, though FEMA pricing applies if offered to non-residents!) -> dispatch Offer Letter >=3 days before offer opens -> keep open min 7 days (reduced from 15 days!) to max 30 days (private cos can shorten with >=90% member consent!) -> allow renunciation -> Board allots -> PAS-3 within 30 days.',
        '3. Bonus Issue (Sec 63 & Rule 14): Verify AOA authorization -> check NO default in payment of interest/principal on deposits/debt or statutory employee dues (PF/gratuity/bonus) -> ensure partly-paid shares are made fully paid -> capitalize ONLY Free Reserves, Securities Premium, or Capital Redemption Reserve (NEVER Revaluation Reserves!) -> Board recommendation + Ordinary Resolution at GM -> file PAS-3 within 30 days (Note: once Board recommends Bonus, CANNOT be withdrawn u/r 14!).'
      ],
      amendments: [
        {
          topic: 'Minimum Rights Offer Period Reduced to 7 Days (Rule 12A, Jan 2021)',
          earlier: 'Under Sec 62(1)(a)(i), Rights Issue offer had to remain open for minimum 15 days to maximum 30 days.',
          now: 'Rule 12A reduced the minimum Rights Issue period from 15 days to 7 days (max remains 30 days), enabling much faster capital raises!'
        }
      ],
      summary:
        'Authorized capital increase uses Ordinary Resolution + SH-7 (30 days). Rights Issue is open 7-30 days (90% consent to shorten in Pvt Co). Bonus Issue uses Free Reserves/Sec Premium/CRR ONLY (never Revaluation Reserve!) and CANNOT be withdrawn once recommended by Board.',
      statutoryBasis:
        'Sec 61, 62(1)(a), 63, 64 | Share Capital Rules 12A, 14 | Forms SH-7, PAS-3.',
      juniorAngle:
        'Notice that Capital Increase u/s 61 and Bonus Issue u/s 63 require Ordinary Resolution (unless AOA demands SR), so MGT-14 is generally not required for OR unless AOA makes it SR!',
      seniorAngle:
        'In a Rights Issue to a non-resident parent/investor, if existing Indian shareholders renounce entitlement in favor of a non-resident, FEMA pricing & sectoral cap rules immediately trigger!',
      redFlags:
        'Quoting 15 days minimum for Rights Issue (now 7 days u/r 12A!); allowing Bonus out of Revaluation Reserves or allowing Board withdrawal of Bonus.'
    },
    freeSource: 'MCA Sec 61-64 & Share Capital Rules 2014'
  },
  {
    id: 'CA-24',
    category: 'Companies Act & Rules',
    subtopic: 'Transfer vs Transmission of Shares & Duplicate Certificates (Sec 46, 56)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Listed RTA Coordination / Corporate CS',
    interviewerPrompt:
      'Compare Share Transfer vs Share Transmission under Section 56 (including stamp duty, timelines, and refusal rights). Also explain the procedure for issuing Duplicate Share Certificates.',
    followUps: [
      'Within how many days must a Private Company notify refusal of a share transfer?',
      'Can a listed company issue physical share certificates for duplicate/transmission requests today?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 46, 56, 58 of Companies Act, 2013; Rule 6 & 11 of Share Capital & Debentures Rules, 2014; SEBI LODR Reg 40; Forms SH-4, SH-2, SH-1.',
      stepByStep: [
        '1. Share Transfer (Voluntary Act): Execute Form SH-4 (duly stamped at 0.015% — note Rule 9A/9B cos must transfer purely in Demat!); deliver to company within 60 days of execution; company verifies & registers (issues certificate/demat within 1 month u/s 56(4)) -> update MGT-1 Register.',
        '2. Refusal of Transfer (Sec 58): Private Co (if AOA restricts transfer) or Public Co (only on sufficient cause!) must send refusal notice with reasons within 30 days of lodgment (appeal to NCLT within 30/60 days for Pvt Co, 60/90 days for Public Co).',
        '3. Share Transmission (Operation of Law - death/insolvency/succession): NO SH-4 and NO Stamp Duty! Legal heir/nominee submits transmission request + death certificate + Succession Certificate/Probate/Indemnity/Affidavit -> company registers within 1 month (7/21 days under LODR Reg 40!).',
        '4. Duplicate Share Certificate (Sec 46(2) & Rule 6): Receive lost/mutilated request + indemnity/affidavit (+ FIR/newspaper ad if prescribed) -> Board/Committee approval -> issue duplicate marked "Duplicate" within 45 days (30 days listed) -> enter in Form SH-2 Register (preserved permanently!).'
      ],
      amendments: [
        {
          topic: 'Mandatory Demat Issuance of Duplicate/Transmission Certificates in Listed Cos (SEBI Circular Jan 2022)',
          earlier: 'Listed companies issued physical paper certificates for duplicate, split, consolidation, or transmission requests.',
          now: 'SEBI LODR Reg 40 (Jan 2022 amendment) mandates listed companies/RTAs to issue securities ONLY in Demat form (via Letter of Confirmation valid 120 days) for all investor service requests including duplicate & transmission!'
        }
      ],
      summary:
        'Transfer = voluntary, needs stamped SH-4 (60 days), Demat mandatory for Listed & Rule 9A/9B cos, 1-month registration / 30-day refusal notice. Transmission = operation of law, NO SH-4, NO stamp duty. Listed cos issue Letter of Confirmation (Demat) instead of physical duplicates.',
      statutoryBasis:
        'Sec 46, 56, 58 | Share Capital Rules 6, 11 | LODR Reg 40 | Forms SH-4, SH-2.',
      juniorAngle:
        'Know the exact Sec 56(4) certificate issue clocks: 2 months (incorporation/allotment), 1 month (transfer/transmission), 6 months (debenture allotment).',
      seniorAngle:
        'In Private Companies u/s 58, refusal must strictly comply with AOA Right of First Refusal (ROFR) clauses—arbitrary refusal without valid AOA ground gets overturned by NCLT.',
      redFlags:
        'Asking for SH-4 or stamp duty on Share Transmission; saying listed companies still issue physical duplicate certificates.'
    },
    freeSource: 'MCA Sec 46, 56, 58 & SEBI LODR Reg 40'
  },
  {
    id: 'CA-25',
    category: 'Companies Act & Rules',
    subtopic: 'Prohibition on Issue of Shares at a Discount (Sec 53)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Big 4 / Law Firm',
    interviewerPrompt:
      'Can a company issue shares at a discount to face value under Section 53? What are the statutory exceptions and heavy penalties?',
    followUps: [
      'Can shares be issued at a discount to creditors during debt restructuring?',
      'What is the difference between issuing at a discount to Face Value vs issuing below Market Price?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 53, 54 of Companies Act, 2013; RBI Debt Restructuring Schemes / IBC Resolution Plans.',
      stepByStep: [
        '1. Apply General Rule (Sec 53(1)): Except Sec 54 (Sweat Equity), a company SHALL NOT issue shares at a discount to its Nominal/Face Value—any such issue is VOID (Sec 53(2)).',
        '2. Check Sec 53(2A) Exception: A company MAY issue shares at a discount to its CREDITORS when its debt is converted into shares pursuant to any statutory resolution plan or debt restructuring scheme in accordance with RBI guidelines or Banking Regulation Act (e.g., IBC Resolution Plan).',
        '3. Distinguish Market Discount vs Face Value Discount: Issuing Rs. 10 face-value shares at Rs. 80 when market price is Rs. 100 is NOT a Sec 53 discount (it is still at a Rs. 70 premium!); Sec 53 bars issuing Rs. 10 face-value shares at Rs. 8!',
        '4. Note Penalty (Sec 53(3)): Refund ALL monies received with 12% p.a. interest + penalty up to amount raised or Rs. 5 Lakh (whichever is less) on Company and every officer in default.'
      ],
      amendments: [
        {
          topic: 'Creditor Debt-Conversion Exception (Sec 53(2A), Companies Amendment Act, 2017) & Civil Penalty (2019)',
          earlier: 'Only Sweat Equity (Sec 54) was exempt from Sec 53, blocking distressed bank debt-to-equity restructurings below par; default carried imprisonment up to 6 months.',
          now: 'Sec 53(2A) explicitly allows discounted shares to creditors under RBI/statutory restructuring/IBC; 2019 Amendment decriminalized Sec 53(3) into civil penalty + mandatory refund with 12% interest.'
        }
      ],
      summary:
        'Issuing shares below Face Value is VOID u/s 53 except for (1) Sweat Equity u/s 54, and (2) Debt-to-equity conversion to creditors under RBI restructuring / IBC Resolution Plan u/s 53(2A). Penalty = refund with 12% interest + up to Rs. 5L/amount raised.',
      statutoryBasis:
        'Sec 53, 54 of Companies Act, 2013.',
      juniorAngle:
        'Never confuse underwriting commission/brokerage u/s 40(6) (permitted up to 5% on shares / 2.5% on debentures) with issuing shares at a discount u/s 53.',
      seniorAngle:
        'In stressed M&A/IBC turnarounds, pair Sec 53(2A) with Sec 66 capital reduction to write down face value cleanly before new investor equity infusion.',
      redFlags:
        'Saying Sweat Equity is the ONLY exception to Sec 53 (forgetting Sec 53(2A) creditor debt restructuring!); confusing discount to market value with discount to par/face value.'
    },
    freeSource: 'MCA Sec 53 & 54 of Companies Act 2013'
  },
  {
    id: 'CA-26',
    category: 'Companies Act & Rules',
    subtopic: 'Debentures, Debenture Trustee & DRR/DRI (Sec 71)',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / Listed MNC / Debt-Listed',
    interviewerPrompt:
      'Explain the statutory process for issuing Secured Debentures under Section 71, including Debenture Trustee appointment, Security creation timelines, and Debenture Redemption Reserve (DRR) vs Investment (DRI) rules.',
    followUps: [
      'Are Listed Companies still required to maintain Debenture Redemption Reserve (DRR)?',
      'What is the maximum redemption period for Debentures in general vs infrastructure companies?'
    ],
    answer: {
      sectionsInvolved:
        'Section 71, 42, 77, 179(3)(c), 180(1)(c) of Companies Act, 2013; Rule 18 of Share Capital & Debentures Rules, 2014 (amended Aug 2019); SEBI (NCS) Regulations, 2021; Forms PAS-3, CHG-9, SH-12.',
      stepByStep: [
        '1. Check Borrowing Limits: Verify Sec 180(1)(c) limit (Paid-up capital + Free reserves + Securities premium; SR needed if exceeded) + Board Resolution u/s 179(3)(c) (+ SR if private placement u/s 42).',
        '2. Check Max Tenure (Rule 18(1)): <= 10 years (up to 30 years for Infrastructure / IFC / IDF-NBFC / permitted entities).',
        '3. Appoint SEBI-registered Debenture Trustee (mandatory for prospectus OR offer/invitation to >500 persons; also standard for listed NCDs) BEFORE issuing offer letter; obtain written consent.',
        '4. Create Charge / Security (Rule 18(1)(b)-(d)): Specific movable/immovable property charge >= 100% principal + interest; execute Debenture Trust Deed (Form SH-12) within 3 months of allotment (or before issue under SEBI NCS norms) & register Charge in Form CHG-9 within 30 days.',
        '5. Comply with DRR & DRI (Rule 18(7)): Maintain DRR (10% of outstanding debentures ONLY for Unlisted non-NBFC/non-HFC cos — Listed cos & NBFCs/HFCs = ZERO DRR!), AND invest/deposit >= 15% of debentures maturing during FY ending March 31 by April 30 in specified liquid securities (DRI applies to Listed public issues & Unlisted cos!).',
        '6. File PAS-3, issue debenture certificates/demat credit within 6 months of allotment u/s 56(4).'
      ],
      amendments: [
        {
          topic: 'Abolition of DRR for Listed Cos & Reduction to 10% for Unlisted Cos (Rule 18(7) Amendment, Aug 16, 2019)',
          earlier: 'Previously, companies had to lock up 25% of debenture value in DRR (creating massive cash/reserve drag for listed bond issuers).',
          now: 'DRR completely removed (0%) for ALL Listed Companies (public & private placement), NBFCs, and HFCs; reduced from 25% to 10% for Unlisted other companies! Note: 15% DRI liquid investment by April 30 still applies to listed public issues and unlisted cos (excl. listed private placement!).'
        }
      ],
      summary:
        'Secured NCDs need <=10 yr tenure (30 yrs infra), Debenture Trustee (>500 offerees/public), SH-12 Trust Deed + CHG-9 (30 days), ZERO DRR for Listed/NBFC/HFC (10% for Unlisted non-NBFC), and 15% DRI liquid investment by April 30 where applicable.',
      statutoryBasis:
        'Sec 71, 180(1)(c) | Share Capital Rule 18 | Forms CHG-9, SH-12, PAS-3.',
      juniorAngle:
        'Remember: Form CHG-9 (not CHG-1!) is used for registering charges securing Debentures!',
      seniorAngle:
        'For Convertible Debentures, verify whether they are Compulsorily Convertible (CCDs — treated as Equity under FEMA NDI Rules!) vs Optionally Convertible (OCDs — treated as ECB/Debt under FEMA!).',
      redFlags:
        'Saying Listed Companies still maintain 25% DRR; using CHG-1 instead of CHG-9 for debenture charges.'
    },
    freeSource: 'MCA Sec 71 & Share Capital Rules 2014 Rule 18'
  },
  {
    id: 'CA-27',
    category: 'Companies Act & Rules',
    subtopic: 'Deposits vs Exempted Deposits Deep-Dive (Sec 73-76)',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / Corporate CS / Audit',
    interviewerPrompt:
      'A Private Company takes a Rs. 2 Crore interest-free loan from its Director\'s wife, a Rs. 50 Lakh loan from its Director, and Rs. 1 Crore advance from a customer that remains unadjusted for 14 months. Which of these are illegal "Deposits" under Section 73?',
    followUps: [
      'What conditions must a Director satisfy so a loan from them is NOT a deposit?',
      'What happens if a Private Company borrows from its own Shareholders?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 2(31), 73, 76, 76A of Companies Act, 2013; Rule 2(1)(c), Rule 3, Rule 16 of Companies (Acceptance of Deposits) Rules, 2014; MCA Exemption Notification (June 5, 2015 / June 13, 2017); Form DPT-3.',
      stepByStep: [
        '1. Director\'s Wife Loan (Rs. 2 Cr): Under Rule 2(1)(c)(viii), loans from a RELATIVE of a Director are exempt ONLY for a PRIVATE Company — PROVIDED she furnishes a written declaration that funds are NOT borrowed/raised from others AND company discloses it in Board Report! If declaration wasn\'t taken -> ILLEGAL DEPOSIT!',
        '2. Director\'s Loan (Rs. 50L): Exempt u/r 2(1)(c)(viii) for both Public & Private Cos ONLY IF Director gives written declaration at time of giving money that amount is NOT out of funds acquired by borrowing/accepting loans from others + disclosed in Board Report.',
        '3. Customer Advance > 14 Months (Rs. 1 Cr): Under Rule 2(1)(c)(xii)(a), advance for supply of goods/services becomes a DEPOSIT if NOT appropriated within 365 DAYS (12 months) from acceptance (unless due to ongoing legal proceedings)! At 14 months -> ILLEGAL DEPOSIT!',
        '4. Loans from Shareholders (Private Co): Exempt from Sec 73(2)(a)-(e) limits up to 100% of PSC + Free Reserves + Sec Premium (or NO cap for Start-ups for 5/10 yrs & qualifying Pvt Cos) via MCA 2015/2017 notification—MUST file DPT-3!',
        '5. File Form DPT-3 annually by June 30 for all deposits and exempted deposits; failure attracts Sec 76A heavy penalty (min Rs. 1 Cr or twice deposit, up to Rs. 10 Cr + imprisonment up to 7 yrs for officers!).'
      ],
      amendments: [
        {
          topic: 'Relative of Director Exemption for Private Cos & Startup 10-Year Cap Exemption (2015-2020 Rules)',
          earlier: 'Original 2014 Rules only exempted Directors (not their relatives) and capped Start-up member borrowings tightly.',
          now: 'Rule 2(1)(c)(viii) amended Sept 2015 to exempt loans from relatives of Directors of Private Companies (with non-borrowed funds declaration); Start-ups can accept deposits from members without cap for 10 years, and Convertible Notes (>= Rs. 25L convertible within 10 yrs) by Start-ups are exempt deposits!'
        }
      ],
      summary:
        'Director loan = exempt with non-borrowed declaration; Director\'s wife loan = exempt ONLY in Private Co with declaration; Customer advance >365 days = ILLEGAL DEPOSIT! Sec 76A penalties are severe (min Rs. 1 Cr / twice deposit + jail).',
      statutoryBasis:
        'Sec 2(31), 73-76A | Acceptance of Deposits Rules 2(1)(c), 16 | Form DPT-3.',
      juniorAngle:
        'Remember: Inter-Corporate Deposits/Loans (ICDs from another company) are ALWAYS exempt u/r 2(1)(c)(vi), and Compulsorily Convertible Debentures/Bonds converting within 10 years are exempt u/r 2(1)(c)(ix)!',
      seniorAngle:
        'Audit customer advances at Day 330 every year—either supply goods, adjust against invoice, or refund BEFORE Day 365 so you never accidentally trigger Sec 76A!',
      redFlags:
        'Allowing loans from relatives of Directors in a PUBLIC Company (only Private Companies get the relative exemption u/r 2(1)(c)(viii)!); forgetting the 10-year conversion limit for CCDs u/r 2(1)(c)(ix).'
    },
    freeSource: 'MCA Sec 73-76A & Companies (Acceptance of Deposits) Rules 2014'
  },
  {
    id: 'CA-28',
    category: 'Companies Act & Rules',
    subtopic: 'Dividend Declaration & Withdrawal from Reserves (Sec 123)',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Listed MNC / Big 4',
    interviewerPrompt:
      'A company suffered a loss in the current financial year (or has inadequate current profits), but wants to declare a dividend out of accumulated Free Reserves. Walk me through Section 123 and Rule 3 of Dividend Rules.',
    followUps: [
      'Can Interim Dividend be declared after the close of the financial year before the AGM?',
      'Can a company declare dividend out of Securities Premium or Capital Redemption Reserve?'
    ],
    answer: {
      sectionsInvolved:
        'Section 123(1)-(4), 124, 127 of Companies Act, 2013; Rule 3 of Companies (Declaration and Payment of Dividend) Rules, 2014; SEBI LODR Reg 42, 43A.',
      stepByStep: [
        '1. Check Sources Allowed: Only current FY profits (after depreciation per Schedule II), accumulated undistributed profits of prior FYs (Free Reserves ONLY — NEVER Capital Reserve, Revaluation Reserve, CRR, or Securities Premium!), or Govt guarantee.',
        '2. Verify Mandatory Pre-Condition (Sec 123(1) 3rd/4th Proviso): Set off carried-over previous losses and unabsorbed depreciation against current profit before declaring any dividend.',
        '3. If Declaring out of Free Reserves due to Loss/Inadequacy, Enforce ALL 3 Conditions of Rule 3: (a) Rate of dividend <= average rate of dividend declared in the 3 immediately preceding FYs (N/A if no dividend declared in all 3 yrs); (b) Total amount drawn from accumulated profits <= 1/10th (10%) of (Paid-up Share Capital + Free Reserves) per latest audited financials; (c) Drawn amount MUST first be utilized to set off current FY losses, AND balance of reserves after withdrawal MUST NOT fall below 15% of Paid-up Share Capital!',
        '4. Note Interim Dividend Trap (Sec 123(3) Proviso): If company incurred a loss up to the end of the preceding quarter, Interim Dividend CANNOT exceed the average dividend rate of the immediately preceding 3 FYs!',
        '5. Deposit dividend into a separate scheduled bank account within 5 days of declaration -> pay within 30 days (failure attracts 18% p.a. simple interest + Sec 127 imprisonment/fine!).'
      ],
      amendments: [
        {
          topic: 'Interim Dividend Post-FY Close & Optional Reserve Transfer (Companies Amendment Act, 2017)',
          earlier: 'Transferring a fixed percentage (up to 10%) of profits to reserves was mandatory under 1956 Act, and Interim Dividend timing after March 31 was disputed.',
          now: 'Reserve transfer before dividend is completely voluntary; Sec 123(3) explicitly allows Board to declare Interim Dividend out of surplus in P&L AND profits of the FY OR profits generated till the quarter preceding declaration (even between April 1 and AGM!).'
        }
      ],
      summary:
        'Using Free Reserves during loss/inadequacy triggers Rule 3\'s 3 locks: Rate <= 3-yr avg, Withdrawal <= 10% of (PSC + Free Reserves), and Post-withdrawal reserves >= 15% of PSC (after setting off current loss). Deposit in 5 days, pay in 30 days.',
      statutoryBasis:
        'Sec 123, 127 | Declaration & Payment of Dividend Rules 2014 Rule 3 | LODR Reg 42, 43A.',
      juniorAngle:
        'Remember the 5-day bank deposit clock (including Interim Dividend declared by Board!) and 30-day payout clock; Top 1,000 listed cos must maintain Dividend Distribution Policy u/r 43A.',
      seniorAngle:
        'Never treat unrealized/notional Ind AS fair-value gains as distributable profits u/s 123(1)(a) Explanation (explicitly excluded!).',
      redFlags:
        'Forgetting the 15% post-withdrawal reserve floor or the 10% withdrawal cap in Rule 3; allowing dividend out of Securities Premium.'
    },
    freeSource: 'MCA Sec 123 & Dividend Rules 2014'
  },
  {
    id: 'CA-29',
    category: 'Companies Act & Rules',
    subtopic: 'Books of Account, Daily Backup, Audit Trail & Revision (Sec 128-131)',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / MNC / Audit Committee',
    interviewerPrompt:
      'What are the strict MCA rules on keeping electronic Books of Account on cloud servers outside India, daily backups, and Audit Trail? Also explain when Financial Statements can be Re-opened (Sec 130) vs Voluntarily Revised (Sec 131).',
    followUps: [
      'For how many years must Books of Account be preserved?',
      'Which form is filed if a company keeps its Books of Account at a place other than its Registered Office?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 128, 130, 131 of Companies Act, 2013; Rule 3 of Companies (Accounts) Rules, 2014 (amended 2021-2023); Form AOC-5.',
      stepByStep: [
        '1. Place of Keeping Books (Sec 128): Registered Office by default; if kept elsewhere in India, pass Board Resolution and file Form AOC-5 within 7 days! Retain books & vouchers for at least 8 preceding FYs.',
        '2. Electronic Books & Cloud Servers (Accounts Rule 3 — crucial for MNCs using global SAP/Oracle!): Books kept electronically must remain accessible in India at all times; BACKUP of electronic books MUST be kept in servers PHYSICALLY LOCATED IN INDIA on a DAILY BASIS (no exception for global MNC ERPs!).',
        '3. Mandatory Audit Trail (Rule 3(1) Proviso, w.e.f. April 1, 2023): Accounting software MUST have an edit-log (audit trail) of every transaction, date of change, and cannot be disabled!',
        '4. Compulsive Re-opening (Sec 130): ONLY on NCLT/Court order upon application by Central Govt, Income Tax, SEBI, or statutory body if earlier accounts were fraudulent or affairs mismanaged (8-year lookback limit!).',
        '5. Voluntary Revision (Sec 131): If Board finds prior FS/Board Report did not comply with Sec 129/134 -> pass Board Resolution -> apply to NCLT (serving notice on CG & Income Tax) -> revise max once per FY for any of the 3 preceding FYs.'
      ],
      amendments: [
        {
          topic: 'Daily Backup in India & Mandatory Audit Trail (Accounts Rules Amendments 2021-2022)',
          earlier: 'Rule 3 required "periodic" backup in India (interpreted quarterly/monthly by MNCs) and had no mandatory software audit trail.',
          now: 'Rule 3(5) amended Aug 5, 2022 mandates DAILY backup on servers physically located in India; Rule 3(1) Proviso mandates uneditable Audit Trail in accounting software from April 1, 2023 (with Statutory Auditor reporting compliance in Audit Report!).'
        }
      ],
      summary:
        'Electronic books need DAILY backup on servers physically located in India + uneditable Audit Trail (since Apr 2023); AOC-5 within 7 days if kept outside RO; 8-year retention. Sec 130 = involuntary fraud reopening (8 yrs); Sec 131 = voluntary NCLT revision (3 yrs, once per FY).',
      statutoryBasis:
        'Sec 128, 130, 131 | Accounts Rules 2014 Rule 3 | Form AOC-5.',
      juniorAngle:
        'File AOC-5 within 7 days of Board resolution whenever Finance keeps ERP/vouchers at corporate office instead of Registered Office.',
      seniorAngle:
        'In MNC audits, verify IT/Finance has automated daily replication of global SAP/NetSuite Indian ledgers to an Indian data-center server—auditors qualify the report u/r 11(g) if missing!',
      redFlags:
        'Saying "periodic" or monthly backup in India suffices (now strictly DAILY!); mixing up Sec 130 (involuntary, 8 yrs) with Sec 131 (voluntary, 3 yrs).'
    },
    freeSource: 'MCA Sec 128, 130, 131 & Companies (Accounts) Rules 2014'
  },
  {
    id: 'CA-30',
    category: 'Companies Act & Rules',
    subtopic: 'Types of Directors & Rotation Rules (Sec 151, 152, 161)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Corporate Secretarial / Big 4',
    interviewerPrompt:
      'Distinguish Additional Director, Alternate Director, Nominee Director, and Casual Vacancy Director under Section 161, and explain the 2/3rds & 1/3rds Rotational Director calculation under Section 152(6).',
    followUps: [
      'Can an existing Director of the company be appointed as an Alternate Director for another director?',
      'Are Independent Directors counted in "Total Number of Directors" when calculating 2/3rds rotational directors?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 149(13), 151, 152(6)-(7), 161(1)-(4) of Companies Act, 2013; Companies (Appointment & Qualification of Directors) Rules, 2014; SEBI LODR Reg 17(1C); Forms DIR-2, DIR-12.',
      stepByStep: [
        '1. Additional Director (Sec 161(1)): Appointed by Board if AOA permits (must NOT be a person who failed to get appointed at GM!); holds office up to next AGM (or 3 months under LODR Reg 17(1C) for listed cos!).',
        '2. Alternate Director (Sec 161(2)): Appointed for a director absent from India for >= 3 months (cannot hold alternate directorship for >1 director in same co or already be a director in that co!; for ID, alternate MUST also qualify as ID).',
        '3. Nominee Director (Sec 161(3)): Nominated by institution/bank/Govt under law or agreement (never an ID u/s 149(6)!).',
        '4. Casual Vacancy (Sec 161(4)): Board fills vacancy of a director appointed in GM (available to ALL companies post-2018 Amendment!), approved at immediately next GM (within 3 months for IDs under LODR Reg 25(6)!); holds office only for unexpired term of predecessor.',
        '5. Rotational Calculation (Sec 152(6) — Public Cos only): Exclude Independent Directors & Nominee Directors from Total Strength -> at least 2/3rds of remaining directors MUST be liable to retire by rotation -> at every AGM, 1/3rd of those rotational directors (nearest to 1/3rd) retire (longest in office retires first).'
      ],
      amendments: [
        {
          topic: 'Private Co Casual Vacancy & Existing Director Bar on Alternate (Companies Amendment Act, 2017)',
          earlier: 'Sec 161(4) casual vacancy filling applied only to Public Companies, and an existing director could be appointed Alternate Director.',
          now: 'Sec 161(4) extended to Private Companies too (subject to GM approval at next GM); Sec 161(2) explicitly bars anyone who is ALREADY a director in the company from acting as Alternate Director!'
        }
      ],
      summary:
        'Additional (next AGM / 3m listed), Alternate (>=3m India absence, cannot already be director in co), Casual Vacancy (any co, GM ratification, unexpired term). Sec 152(6) rotation excludes IDs: 2/3rds rotational, 1/3rd retire at each AGM.',
      statutoryBasis:
        'Sec 149(13), 151, 152(6)-(7), 161 | Forms DIR-2, DIR-12.',
      juniorAngle:
        'Remember Small Shareholders\' Director u/s 151 (Listed Co only, on notice by >=1,000 small shareholders or 1/10th total small shareholders, max 1 non-rotational 3-yr term with 3-yr cooling off).',
      seniorAngle:
        'Watch Section 165 directorship cap: max 20 companies total, of which max 10 Public Companies (including Private Cos that are holding/subsidiary of a Public Co!).',
      redFlags:
        'Including Independent Directors in the Sec 152(6) rotational pool; allowing an existing director to act as Alternate Director.'
    },
    freeSource: 'MCA Sec 151, 152, 161, 165 of Companies Act 2013'
  },
  {
    id: 'CA-31',
    category: 'Companies Act & Rules',
    subtopic: 'Independent Director Databank, Test & Tenure (Sec 149, 150, Rule 6)',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / Listed MNC',
    interviewerPrompt:
      'What are the eligibility checks, IICA Databank registration, online proficiency test rules, and maximum tenure/cooling-off limits for an Independent Director under Section 149 and Rule 6?',
    followUps: [
      'Who is exempt from taking the IICA Online Proficiency Self-Assessment Test?',
      'After serving two consecutive 5-year terms, can an Independent Director immediately become a Non-Executive Non-Independent Director?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 149(6)-(13), 150 of Companies Act, 2013; Rule 6 of Appointment & Qualification of Directors Rules, 2014 (amended 2019-2022); Schedule IV; SEBI LODR Reg 16(1)(b), 25.',
      stepByStep: [
        '1. Check Sec 149(6) & LODR Reg 16(1)(b) Independence Criteria: Not a promoter/relative; no pecuniary relationship (>10% total income or prescribed limit in 2 preceding/current FYs); no relative holding >= Rs. 50L / 2% voting power or indebtedness >= Rs. 50L; not KMP/employee of Co/Holding/Sub/Associate in 3 preceding FYs; >= 21 yrs age (LODR).',
        '2. Verify IICA Databank Registration (Rule 6(1)): Candidate MUST register on IICA Independent Directors Databank BEFORE appointment (1-yr / 5-yr / lifetime renewal) and declare compliance in Board Report.',
        '3. Check Proficiency Test (Rule 6(4)): Must pass online proficiency test (>=50% score!) within 2 YEARS of inclusion in Databank—UNLESS exempt via >= 3 years experience as Director/KMP in listed public co, unlisted public co (PSC >= 10 Cr), foreign body corporate (paid-up capital >= USD 2M), statutory body, OR >=10 yrs Advocate/CA/CS/CMA in practice!',
        '4. Appoint & Ratify: Collect DIR-2, DIR-8, Sec 149(7) declaration; appoint for term up to 5 consecutive years (Special Resolution for BOTH 1st and 2nd term in Listed Cos u/r 25(2A)!; 2nd term needs SR under Sec 149(10) in all cos).',
        '5. Enforce Cooling-Off: Max 2 consecutive terms (10 years) -> mandatory 3-YEAR cooling-off period u/s 149(11) (during which person cannot be associated with company in ANY capacity, direct or indirect!). Note LODR Reg 25(11): 1-yr cooling-off before becoming ED/WTD in group!'
      ],
      amendments: [
        {
          topic: 'Mandatory IICA Databank, Proficiency Test & 50% Passing Score (Rule 6 Amendments 2019-2022)',
          earlier: 'No central databank or online exam existed for Independent Directors before Dec 2019; initially passing score was 60% and experience exemption required 10 years.',
          now: 'Rule 6 mandates IICA Databank enrollment prior to appointment; passing score lowered from 60% to 50%; exemption threshold reduced from 10 years to 3 years as Director/KMP in qualifying companies (with 2022 Rule 6(5) allowing re-inclusion on paying Rs. 1,000 fee!).'
        }
      ],
      summary:
        'ID needs IICA Databank registration before appointment, >=50% on Proficiency Test within 2 yrs (unless 3-yr Director/KMP or 10-yr Advocate/CA/CS/CMA exempt), max 2 terms of 5 yrs (Special Resolution for IDs in Listed Cos!), and 3-yr total cooling-off u/s 149(11).',
      statutoryBasis:
        'Sec 149(6)-(13), 150 | Appointment Rule 6 | Schedule IV | LODR Reg 16(1)(b), 25.',
      juniorAngle:
        'Obtain Sec 149(7) annual independence declaration at the first Board Meeting of every financial year and verify ID Databank renewal hasn\'t lapsed.',
      seniorAngle:
        'Check Sec 149(12) & LODR Reg 25(10): Top 1,000 listed entities MUST maintain Directors & Officers (D&O) Insurance for all Independent Directors!',
      redFlags:
        'Saying an ID can serve as a paid consultant/Non-Exec Director right after 2 terms (Sec 149(11) prohibits association in ANY capacity for 3 years!); quoting 60% instead of 50% passing score.'
    },
    freeSource: 'MCA Sec 149, 150 & Appointment Rules Rule 6 (mca.gov.in)'
  },
  {
    id: 'CA-32',
    category: 'Companies Act & Rules',
    subtopic: 'Board Powers, Borrowing & Undertaking Sale (Sec 179, 180, 184)',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / Corporate CS / M&A',
    interviewerPrompt:
      'When does a Board need a Special Resolution under Section 180(1)(a) (Sale of Undertaking) and Section 180(1)(c) (Borrowing Limits), and how do Private Companies differ? Also explain Section 184(2) Disclosure of Interest.',
    followUps: [
      'How is "Undertaking" and "Substantially the whole of the undertaking" defined in Section 180(1)(a)?',
      'What happens if a director fails to disclose interest in MBP-1 and votes on a contract under Section 184(2)?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 179(3), 180(1)(a)-(d), 181, 182, 184 of Companies Act, 2013; MCA Private Company Exemption Notification (June 5, 2015); Forms MBP-1, MGT-14.',
      stepByStep: [
        '1. Check Sec 180(1)(a) Trigger (Sale/Lease/Disposal of Undertaking): "Undertaking" = investment >20% of net worth OR generates >20% of total income in preceding FY; "Substantially the whole" = >=20% of value of undertaking! If triggered -> Board Resolution + Special Resolution (+ Postal Ballot/e-voting u/s 110!) + MGT-14.',
        '2. Check Sec 180(1)(c) Trigger (Borrowing Limit): If total borrowings (existing + proposed, EXCLUDING temporary loans repayable on demand or within 6 months obtained in ordinary course) exceed (Paid-up Share Capital + Free Reserves + Securities Premium) -> Board Resolution + Special Resolution + MGT-14.',
        '3. Apply Private Company Exemption (2015 MCA Notification): Sec 180 as a WHOLE does NOT apply to Private Companies! Private company Board can borrow or sell an undertaking via Board Resolution alone (unless AOA restricts).',
        '4. Check Sec 181 (Charitable Contributions): Ordinary Resolution required if aggregate exceeds 5% of average net profits of 3 preceding FYs; Sec 182 (Political Contributions): Board Resolution ONLY (no % profit cap post-2017—WAIT: note Supreme Court struck down Electoral Bonds scheme in Feb 2024!).',
        '5. Enforce Sec 184 (MBP-1): General disclosure at 1st Board Meeting every FY + upon change; Specific disclosure u/s 184(2) if director (or with another director/firm/body corporate holding >2% or partner/member) is interested -> MUST disclose AND NOT participate in discussion/voting (Private Co: may participate AFTER disclosure u/r 2015 exemption!).'
      ],
      amendments: [
        {
          topic: 'Private Company Exemption from Sec 180 & Sec 184(2) Participation (MCA June 5, 2015)',
          earlier: 'Private companies needed Special Resolutions u/s 180(1)(a)/(c), and interested private co directors couldn\'t participate after MBP-1.',
          now: 'Private companies are completely exempt from Sec 180 (subject to Sec 92/137 compliance), and interested Private Co directors CAN participate in Board meetings after disclosing interest u/s 184(2) (and count toward quorum!).'
        },
        {
          topic: 'Political Contributions & Electoral Bonds (Finance Act 2017 vs Supreme Court Feb 2024)',
          earlier: 'Sec 182 capped political donations at 7.5% of 3-yr avg net profits, then Finance Act 2017 removed the 7.5% cap and introduced anonymous Electoral Bonds.',
          now: 'In Feb 2024, the Supreme Court struck down Electoral Bonds as unconstitutional (restoring transparency worries—check Sec 182 Board Resolution & payee disclosure compliance strictly!).'
        }
      ],
      summary:
        'Sec 180(1)(a) defines Undertaking at >20% net worth/income and Substantial Disposal at >=20% value; Sec 180(1)(c) caps borrowing at PSC+Free Reserves+Sec Premium (excl. temporary loans). Private Cos are EXEMPT from Sec 180! Sec 184(2) breach makes contract voidable & vacates director office u/s 167(1)(c)/(d).',
      statutoryBasis:
        'Sec 179(3), 180, 181, 182, 184 | MCA 2015 Exemption | Forms MBP-1, MGT-14.',
      juniorAngle:
        'Never forget: failure to disclose u/s 184(2) or participating while interested triggers AUTOMATIC VACATION of director office u/s 167(1)(c) & (d)!',
      seniorAngle:
        'In M&A slump sales of a division, always test BOTH Sec 180(1)(a) (Companies Act 20% test) AND SEBI LODR Reg 37A (inserted July 2023: listed entity selling/disposing/leasing an undertaking outside Scheme of Arrangement needs Special Resolution where **majority of minority public shareholders** approve!).',
      redFlags:
        'Saying Private Companies need Sec 180 Special Resolution; missing SEBI LODR Reg 37A majority-of-minority rule for listed entity undertaking sales.'
    },
    freeSource: 'MCA Sec 179, 180, 184 & SEBI LODR Reg 37A'
  },
  {
    id: 'CA-33',
    category: 'Companies Act & Rules',
    subtopic: 'Inspection, Inquiry & SFIO Investigation (Sec 206-213)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Big 4 Forensic / Law Firm',
    interviewerPrompt:
      'Your company received a Section 206(1) notice from the ROC seeking records and explanations, and the Board fears escalation to Inspection (Sec 206(5)) or SFIO Investigation (Sec 212). Explain the escalation ladder and how a CS manages the response.',
    followUps: [
      'When can Central Government assign an investigation to SFIO under Section 212?',
      'Is an offence under Section 447 (Fraud) compoundable?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 206, 207, 208, 210, 211, 212, 213, 218, 447 of Companies Act, 2013.',
      stepByStep: [
        '1. Sec 206(1)-(3) Inquiry: ROC calls for information/explanation in writing on scrutinizing filings or complaints -> CS prepares factual, document-backed reply strictly within stipulated timeframe (typically 15-30 days).',
        '2. Sec 206(4) Inquiry & Sec 206(5) Inspection: If ROC isn\'t satisfied or finds business carried on fraudulently, conducts formal inquiry/inspection; Central Govt can order inspection u/s 206(5); officers/KMPs have statutory duty to furnish records & statements u/s 207.',
        '3. Sec 210 Investigation: Ordered by Central Govt on ROC/Inspector report u/s 208, OR on Special Resolution passed by company, OR in public interest (mandatory if ordered by Court/NCLT u/s 210(2)).',
        '4. Sec 212 SFIO Investigation: Central Govt assigns to Serious Fraud Investigation Office (SFIO) on ROC report, Special Resolution, public interest, or request from Central/State Dept -> once assigned to SFIO, NO other agency (ROC/EOW) can proceed parallelly! SFIO has power to arrest u/s 212(8) for Sec 447 Fraud (non-bailable!).',
        '5. Protect Employee/Whistleblower Rights (Sec 218): During investigation, company CANNOT discharge/punish/change terms of any employee without prior NCLT approval!'
      ],
      amendments: [
        {
          topic: 'Stringent Bail & Arrest Powers for SFIO (Sec 212(6) & 212(8))',
          earlier: 'Corporate investigations had lighter bailable procedures.',
          now: 'Sec 447 Fraud investigated by SFIO carries twin-test non-bailable restrictions u/s 212(6) (public prosecutor opportunity + Court satisfaction of reasonable grounds of innocence) and direct SFIO arrest powers!'
        }
      ],
      summary:
        'Escalation runs Sec 206(1) Information -> Sec 206(4)/(5) Inquiry/Inspection -> Sec 210 Investigation -> Sec 212 SFIO (exclusive jurisdiction + arrest for Sec 447 Fraud). Remember Sec 218 protects employees from retaliation without NCLT approval.',
      statutoryBasis:
        'Sec 206-218, 447 of Companies Act, 2013.',
      juniorAngle:
        'Maintain indexed, clean statutory registers, signed minutes, and bank reconciliations—sloppy filings trigger Sec 206(1) scrutiny notices.',
      seniorAngle:
        'During Sec 206/212 inquiries, avoid inconsistent statements between Tax, ROC, and Exchange filings; engage forensic/legal counsel early and strictly preserve all digital/physical evidence (never destroy records u/s 229!).',
      redFlags:
        'Thinking Sec 447 Fraud is compoundable u/s 441 (it carries mandatory imprisonment, hence NON-compoundable!); forgetting Sec 218 NCLT approval before dismissing employees during investigation.'
    },
    freeSource: 'MCA Sec 206-218, 447 of Companies Act 2013'
  },
  {
    id: 'CA-34',
    category: 'Companies Act & Rules',
    subtopic: 'Strike Off (Sec 248), Dormant (Sec 455) & Voluntary Liquidation (IBC)',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / MNC Restructuring',
    interviewerPrompt:
      'An MNC has an inactive Indian subsidiary with nil operations, Rs. 15 Lakh cash in bank, and small vendor payables. Compare winding it down via Strike Off (Sec 248 STK-2), Voluntary Liquidation (IBC Sec 59), and making it Dormant (Sec 455 MSC-1).',
    followUps: [
      'Can a company with a bank loan or unpaid creditors file Form STK-2?',
      'Within how many years can a struck-off company be revived before NCLT under Section 252?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 248-252, 455 of Companies Act, 2013; Companies (Removal of Names of Companies) Rules, 2016; Section 59 of IBC, 2016; Forms STK-2, STK-3, STK-4, STK-8, MSC-1, MSC-3.',
      stepByStep: [
        '1. Choose Route: If company wants to retain shell for future use -> Dormant u/s 455 (MSC-1). If closing down with NIL assets & NIL liabilities -> Fast-Track Strike Off u/s 248(2) via C-PACE (Form STK-2). If closing down with substantial cash/assets/liabilities to distribute -> Voluntary Liquidation under IBC Sec 59 (via Insolvency Professional)!',
        '2. Pre-Requisites for STK-2 (Sec 248(2)): Extinguish ALL liabilities & distribute/zero out bank balance FIRST; ensure no Sec 248(1) disqualifications in past 3 months (no name/RO shift, no disposal of property in normal course except to pay debts, no pending Sec 230 scheme/prosecution); file all overdue AOC-4 & MGT-7 up to end of FY in which business ceased!',
        '3. Execute STK-2 Process: Board Resolution -> Special Resolution (or consent of 75% members in paid-up capital) + MGT-14 -> Statement of Accounts in Form STK-8 (<= 30 days old, CA-certified) -> Indemnity Bond (STK-3) & Affidavit (STK-4) by all directors -> file STK-2 to C-PACE.',
        '4. C-PACE publishes notice (STK-6) for 30 days inviting objections -> issues Dissolution Gazette Notice (STK-7).',
        '5. Note Revival u/s 252: Aggrieved party/member/creditor can apply to NCLT within 3 years (20 years if struck off by ROC u/s 248(1)!) to restore the company.'
      ],
      amendments: [
        {
          topic: 'Centralized C-PACE Processing & Mandatory Up-to-Date Filings (2019 & May 2023 Amendments)',
          earlier: 'Individual jurisdictional ROCs processed STK-2 inconsistently, and companies with overdue returns sometimes slipped through.',
          now: 'From May 1, 2023, MCA centralized ALL voluntary Strike Off (STK-2) applications under **C-PACE (Centre for Processing Accelerated Corporate Exit)** for fast 1-3 month disposal; and 2019 Rule 4 amendment barred STK-2 unless overdue AOC-4/MGT-7 are filed first!'
        }
      ],
      summary:
        'STK-2 (via C-PACE) requires NIL liabilities/assets, all overdue AOC-4/MGT-7 cleared, 75% member consent/SR, and STK-8 <=30 days old. If distributing surplus cash/assets cleanly, use IBC Sec 59 Voluntary Liquidation; to keep alive cheaply, use Dormant MSC-1.',
      statutoryBasis:
        'Sec 248-252, 455 | Removal of Names Rules 2016 | IBC Sec 59 | Forms STK-2/3/4/8, MSC-1.',
      juniorAngle:
        'Do not forget to close the company bank account and obtain a Bank Closure Certificate (and surrender GST/PAN/TAN where needed) before filing STK-2!',
      seniorAngle:
        'Warn MNCs: Repatriating surplus Rs. 15 Lakh cash to foreign parent BEFORE zeroing out bank account requires proper Dividend/Capital Reduction/IBC Sec 59 Liquidation—simply transferring cash abroad casually violates FEMA!',
      redFlags:
        'Filing STK-2 while vendor payables or active bank balances remain; forgetting overdue AOC-4/MGT-7 must be filed before STK-2.'
    },
    freeSource: 'MCA Sec 248, 455, C-PACE Rules & IBBI IBC Sec 59'
  },
  {
    id: 'CA-35',
    category: 'Companies Act & Rules',
    subtopic: 'Section 8 (Non-Profit) Companies — Licensing & Conversion',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Big 4 CSR Advisory / Secretarial Practice',
    interviewerPrompt:
      'What are the key privileges and strict prohibitions of a Section 8 (Charitable) Company, and how can a Section 8 company convert into a normal Private/Public company?',
    followUps: [
      'Can a Section 8 company distribute bonus shares or dividends to its members?',
      'Who approves the conversion of a Section 8 company into another kind of company?'
    ],
    answer: {
      sectionsInvolved:
        'Section 8 of Companies Act, 2013; Rules 19, 20, 21, 22 of Companies (Incorporation) Rules, 2014; Forms SPICe+, INC-12, INC-13, INC-14, INC-15, INC-18, INC-19, INC-20.',
      stepByStep: [
        '1. Key Privileges: Exempt from using "Limited" or "Private Limited" in name; NO minimum paid-up capital; 14 clear days GM notice instead of 21 days (2015 Exemption!); Board meets once every 6 calendar months (quorum: 8 directors or 25%, min 2); CSR-1 eligible to act as CSR implementing agency after 3-yr track record (or parent CSR arm)!',
        '2. Strict Prohibitions: Profits/income MUST be applied solely toward promoting charitable objects; ZERO dividend or bonus shares to members; CANNOT alter MOA/AOA without prior Central Govt (ROC/RD) approval!',
        '3. Conversion to Normal Company (Sec 8(4)(ii) & Rules 21-22): Board Resolution -> Special Resolution + MGT-14 -> publish notice (INC-19) in newspapers + serve CG/Income Tax/Charity Commissioner -> file Form INC-18 with Regional Director -> pay tax/duty concessions & transfer unutilized charitable assets as directed -> obtain RD order -> file INC-20 + altered MOA/AOA.'
      ],
      amendments: [
        {
          topic: 'Direct License Issuance inside SPICe+ (Incorporation Rules Amendment, Feb 2020)',
          earlier: 'Forming a Section 8 company required a separate pre-incorporation Form INC-12 license application to ROC/RD before filing incorporation forms.',
          now: 'Rule 19 integrated Section 8 license issuance directly inside SPICe+ (with INC-13 MOA, INC-14 PCS/Advocate declaration & INC-15 promoter declaration), slashing incorporation time to days!'
        }
      ],
      summary:
        'Sec 8 cos enjoy 14-day GM notice, half-yearly Board meetings, and no "Pvt Ltd/Ltd" suffix, but CANNOT pay dividends/bonus or alter MOA/AOA without approval. Conversion to normal company requires SR + INC-18 to RD + INC-19 ads + INC-20.',
      statutoryBasis:
        'Sec 8 | Incorporation Rules 19-22 | Forms SPICe+, INC-18, INC-19, INC-20.',
      juniorAngle:
        'Remember: A Partnership Firm CAN be a member of a Section 8 company (Sec 8(3))—an exception to the general rule against partnerships holding shares!',
      seniorAngle:
        'For corporate CSR foundations incorporated as Sec 8 subsidiaries, verify 12AB/80G Income Tax registrations and Form CSR-1 compliance simultaneously.',
      redFlags:
        'Saying Sec 8 companies need 21 clear days GM notice (14 clear days per 2015 MCA exemption!); saying INC-12 is still needed for fresh incorporation.'
    },
    freeSource: 'MCA Sec 8 & Incorporation Rules 2014'
  },
  {
    id: 'CA-36',
    category: 'Companies Act & Rules',
    subtopic: 'Conversion of Private to Public & OPC to Private/Public (Sec 14, 18)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Big 4 / Secretarial Practice',
    interviewerPrompt:
      'Compare the exact procedural steps for (a) Converting a Private Company into a Public Company, (b) Converting a Public Company into a Private Company, and (c) Converting an OPC into a Private/Public Company.',
    followUps: [
      'Who approves the conversion of a Public Company into a Private Company today—NCLT or Regional Director?',
      'Are there any mandatory threshold limits left that force an OPC to convert into a Private Company?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 14, 18 of Companies Act, 2013; Rules 6, 7, 33, 41 of Companies (Incorporation) Rules, 2014; Forms MGT-14, INC-27, RD-1, INC-6.',
      stepByStep: [
        '1. Private -> Public: Board Resolution -> increase members to >=7 & directors to >=3 (if needed) -> Special Resolution u/s 14 deleting Private Company restrictions (Sec 2(68)) from AOA -> MGT-14 (30 days) -> Form INC-27 (within 15 days of authorization? Note: Rule 33 says within 15 days of order/authorization -> ROC issues Fresh COI!).',
        '2. Public -> Private (Rule 41): Board Resolution -> Special Resolution u/s 14 adding Sec 2(68) restrictions -> MGT-14 (30 days) -> verify members <=200 -> publish newspaper ads (INC-25A) & notify creditors/ROC at least 21 days before filing -> file Form RD-1 with Regional Director within 60 days of SR -> RD order -> file INC-28 + INC-27 within 15/30 days -> Fresh COI.',
        '3. OPC -> Private/Public (Rule 6): Board/Member resolution recorded in minutes u/s 122 -> ensure >=2 members & >=2 directors (7/3 for Public) -> alter MOA/AOA -> file Form INC-6 (with altered MOA/AOA & consent) -> Fresh COI.'
      ],
      amendments: [
        {
          topic: 'Public-to-Private Shift from NCLT to RD (2019) & OPC Threshold Abolition (Feb 2021)',
          earlier: 'Public-to-Private conversion required NCLT petition (taking 6-12 months); and OPCs were FORCED to convert if PSC > Rs. 50 Lakh or Turnover > Rs. 2 Crore (plus 2-year waiting period before voluntary conversion!).',
          now: 'Rule 41 (2019) moved Public-to-Private approval from NCLT to Regional Director (Form RD-1); and Feb 2021 OPC Amendment abolished BOTH the Rs. 50L/2 Cr mandatory conversion caps AND the 2-year voluntary waiting period (also allowed NRIs to form OPCs!).'
        }
      ],
      summary:
        'Private -> Public = SR + MGT-14 + INC-27. Public -> Private = SR + MGT-14 + RD-1 (Regional Director u/r 41, not NCLT!) + INC-28/INC-27. OPC conversion = INC-6 anytime with zero turnover/capital thresholds.',
      statutoryBasis:
        'Sec 14, 18 | Incorporation Rules 6, 33, 41 | Forms MGT-14, INC-27, RD-1, INC-6.',
      juniorAngle:
        'Always check if company is Listed before Public-to-Private conversion—listed entities MUST complete SEBI Delisting Regulations first before converting u/r 41!',
      seniorAngle:
        'Verify Sec 18(3) protection: conversion does NOT affect any existing debts, liabilities, obligations, or pending legal proceedings.',
      redFlags:
        'Saying Public-to-Private conversion goes to NCLT (moved to RD via RD-1 in 2019!); quoting the deleted Rs. 50 Lakh / Rs. 2 Crore OPC mandatory conversion limits.'
    },
    freeSource: 'MCA Sec 14, 18 & Incorporation Rules 2014'
  },

  // --- NEW SEBI QUESTIONS (SEBI-13 to SEBI-24) ---
  {
    id: 'SEBI-13',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 37 (Scheme of Arrangement / Merger NOC)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Big 4 M&A / Tier-1 Law Firm / Listed Co',
    interviewerPrompt:
      'A listed company proposes to merge an unlisted group company into itself (or demerge a business division) via NCLT under Section 230-232. Walk me through SEBI LODR Regulation 37 & SEBI Scheme Master Circular requirements—and when is SEBI/Exchange NOC NOT required?',
    followUps: [
      'When is voting by "Public Shareholders" (majority of public shareholders) mandatory on a Merger Scheme?',
      'Does a merger between a Listed Holding Company and its Wholly-Owned Subsidiary require Reg 37 Exchange NOC?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 11, 37, 94 of SEBI (LODR) Regulations, 2015; SEBI Master Circular on Schemes of Arrangement (June 2023); Sections 230-232 of Companies Act, 2013.',
      stepByStep: [
        '1. Test WOS Exemption (Reg 37(6)): If the scheme involves ONLY the merger of a Wholly-Owned Subsidiary (WOS) with its listed holding company -> Reg 37(1)-(5) Exchange/SEBI NOC is EXEMPT! Only file draft scheme with Stock Exchanges for disclosure purpose.',
        '2. Obtain Pre-Filing Reports (for non-WOS schemes): Valuation Report from Independent Registered Valuer + Fairness Opinion from SEBI-registered Merchant Banker + Audit Committee Report recommending scheme (commenting on swap ratio & impact on shareholders!) + Committee of Independent Directors Report + Auditor Certificate on Accounting Treatment.',
        '3. File Draft Scheme with Designated Stock Exchange BEFORE approaching NCLT (Reg 37(1)); Exchange uploads scheme for 21-day public comments and forwards to SEBI.',
        '4. Obtain Observation Letter / NOC from Stock Exchanges/SEBI (valid 6 months to file NCLT petition!).',
        '5. File NCLT Sec 230 application -> conduct e-voting/postal ballot; check SEBI Circular Para (A)(10): "Majority of Public Shareholders" (public votes in favor > public votes against!) is mandatory if shares are allotted to promoter/related party, promoter stake increases >5%, or unlisted entity merges with listed entity where public holds < prescribed %!',
        '6. Post-NCLT Order: File INC-28, apply for relaxation u/r 19(2)(b) SCRR & listing/trading of resulting company shares within prescribed timelines.'
      ],
      amendments: [
        {
          topic: 'Committee of Independent Directors Report & WOS Carve-Out (SEBI Scheme Circulars 2020-2023)',
          earlier: 'Only Audit Committee report was required alongside Valuation & Fairness Opinion.',
          now: 'SEBI mandated a separate report from the **Committee of Independent Directors** recommending that the scheme is not detrimental to shareholders, plus a strict 6-month validity window for the Observation Letter and explicit WOS exemption u/r 37(6).'
        }
      ],
      summary:
        'Non-WOS listed schemes need Valuation + Merchant Banker Fairness Opinion + Audit Committee Report + Independent Directors Committee Report -> Exchange/SEBI NOC (valid 6 months) BEFORE NCLT -> Public Shareholder majority vote in promoter-benefit cases. WOS-into-listed-parent mergers only file for disclosure u/r 37(6)!',
      statutoryBasis:
        'SEBI LODR Reg 11, 37, 94 | SEBI Master Circular on Schemes | Sec 230-232.',
      juniorAngle:
        'Ensure the 6-month validity of the Stock Exchange Observation Letter hasn\'t expired before filing the NCLT First Motion Application.',
      seniorAngle:
        'Check Minimum Public Shareholding (25%) post-scheme: if an unlisted entity merges into a listed shell, SEBI Circular requires post-scheme public holding >= 25% and strict lock-in on promoter shares!',
      redFlags:
        'Filing NCLT Sec 230 petition for a listed non-WOS scheme BEFORE obtaining Stock Exchange/SEBI Observation Letter; forgetting the separate Independent Directors Committee report.'
    },
    freeSource: 'SEBI LODR Reg 37 & SEBI Master Circular on Schemes (sebi.gov.in)'
  },
  {
    id: 'SEBI-14',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 26 (Committee Caps), Reg 21 (RMC) & Reg 43A (Dividend Policy)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Listed Company / Big 4',
    interviewerPrompt:
      'Under SEBI LODR Regulation 26, how many Board Committees can a Director be a member or chairperson of—and which committees are counted? Also explain Risk Management Committee (Reg 21) and Dividend Distribution Policy (Reg 43A) applicability.',
    followUps: [
      'Are Private Companies and Foreign Companies counted in the 10-committee / 5-chairmanship limit?',
      'Which entities must constitute a Risk Management Committee and how often must it meet?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 21, 26(1)-(2), 43A of SEBI (LODR) Regulations, 2015.',
      stepByStep: [
        '1. Committee Membership Caps (Reg 26(1)): A director CANNOT be a member in > 10 committees OR act as Chairperson of > 5 committees across ALL listed entities in which they are a director!',
        '2. Counting Rules (Reg 26(1)(a)-(b)): Count ALL Public Limited Companies (whether listed or unlisted!), EXCLUDE Private Companies, Foreign Companies, High-Value Debt Listed Entities (check HVDLE update), and Section 8 Companies. ONLY TWO committees are counted: **Audit Committee** and **Stakeholders Relationship Committee (SRC)** (exclude NRC, CSR, RMC!).',
        '3. Risk Management Committee (Reg 21): Mandatory for Top 1,000 listed entities (and HVDLEs); >= 3 members (majority Board members, incl. >= 1 ID; 2/3rds IDs for SR equity); must meet AT LEAST TWICE a year (max gap 210 days — raised from 180 days!).',
        '4. Dividend Distribution Policy (Reg 43A): Mandatory for Top 1,000 listed entities; must be hosted on website and web-link disclosed in Annual Report.'
      ],
      amendments: [
        {
          topic: 'RMC & Dividend Policy Expanded to Top 1,000 & 210-Day Gap (LODR May 2021 & Dec 2024 Amendments)',
          earlier: 'Reg 21 RMC and Reg 43A Dividend Policy applied only to Top 500 listed entities, and RMC met once/twice with 180-day gap.',
          now: 'Both Reg 21 RMC and Reg 43A expanded from Top 500 to Top 1,000 listed entities (by market cap); RMC max gap between 2 meetings relaxed from 180 days to 210 days (and Dec 2024 clarified continuous market-cap sunset rules over 3 consecutive years!).'
        }
      ],
      summary:
        'Reg 26 caps: max 10 memberships / 5 chairmanships counting ONLY Audit Committee & SRC across ALL Public Limited Companies (excl. Pvt, Foreign, Sec 8). Top 1,000 entities need RMC (Reg 21, 2 meetings/yr, 210-day max gap) & Dividend Policy (Reg 43A).',
      statutoryBasis:
        'SEBI LODR Reg 21, 26, 43A.',
      juniorAngle:
        'Obtain annual Reg 26(2) declarations from every director on committee positions across all public limited companies and verify within 15 days of any change.',
      seniorAngle:
        'Note the Dec 2024 LODR sunset rule: if an entity slips out of Top 1,000 market cap, Top-1,000 obligations (Woman ID, RMC, Dividend Policy, BRSR) cease ONLY after staying below the rank for 3 consecutive years!',
      redFlags:
        'Counting NRC, CSR, or RMC inside the Reg 26 10/5 limit; counting Private Companies in Reg 26; saying RMC max gap is 120 or 180 days (it is 210 days!).'
    },
    freeSource: 'SEBI (LODR) Regulations 2015 Reg 21, 26, 43A (sebi.gov.in)'
  },
  {
    id: 'SEBI-15',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 29 (Prior Intimation) & Reg 42 (Record Date)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Listed Company / Secretarial Practice',
    interviewerPrompt:
      'Explain the exact Prior Intimation timelines under SEBI LODR Regulation 29 for Board Meetings, and Record Date / Book Closure timelines under Regulation 42.',
    followUps: [
      'Did the December 2024 LODR Amendment change the 5-day / 11-working-day prior intimation timelines under Reg 29?',
      'What is the minimum gap required between two Record Dates / Book Closures under Reg 42?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 29, 42 of SEBI (LODR) Regulations, 2015 (including Dec 2024 LODR 3rd Amendment).',
      stepByStep: [
        '1. Check Board Meeting Agenda against Reg 29(1) items: Financial results, Buyback, Voluntary Delisting, Fundraising (FPO/Rights/QIP/Pref/Debt), Dividend/Bonus, Alteration in securities/redemption.',
        '2. File Prior Intimation u/r 29(2) (post-Dec 2024 harmonized rule): At least **5 days in advance** (excluding date of intimation & meeting date) for Financial Results; and **2 working days in advance** for ALL other Reg 29(1) items (like Dividend, Buyback, Fundraising, Bonus, Delisting)!',
        '3. Check Reg 29(3): Alteration in nature of securities/interest/redemption -> 11 working days (streamlined in 2024).',
        '4. Fix Record Date / Book Closure (Reg 42): Give advance notice of at least **3 working days** (cut from 7 working days in Dec 2024 for most corporate actions, except schemes/mergers!) specifying exact purpose; maintain >= 5 working days gap (earlier 30 days!) between two Record Dates / Book Closures per Dec 2024 amendment.'
      ],
      amendments: [
        {
          topic: 'Reg 29 & Reg 42 Timeline Simplification (SEBI LODR 3rd Amendment, Dec 12, 2024)',
          earlier: 'Reg 29 had mixed 2/5/11 working day clocks; Reg 42 required 7 working days prior notice for Record Date and 30 days gap between two Book Closures/Record Dates.',
          now: 'Dec 2024 LODR Amendment harmonized Reg 29 to 2 working days (5 days for Financial Results), cut Reg 42 Record Date prior notice from 7 working days to 3 working days, and slashed the gap between Record Dates from 30 days to 5 working days!'
        }
      ],
      summary:
        'Reg 29 Board prior intimation: 5 days for Financial Results, 2 working days for Dividend/Buyback/Fundraising/Bonus. Reg 42 Record Date: 3 working days advance notice (cut from 7 working days in Dec 2024) and 5 working days gap between Record Dates.',
      statutoryBasis:
        'SEBI LODR Reg 29, 42 (amended Dec 2024).',
      juniorAngle:
        'Always exclude BOTH the date of intimation AND the date of the Board Meeting when counting 5 days / 2 working days, and check Stock Exchange trading holidays!',
      seniorAngle:
        'Synchronize Reg 29 prior intimation with PIT Trading Window closure and Reg 30 30-minute post-meeting disclosure so nothing leaks.',
      redFlags:
        'Quoting 7 working days for Record Date or 30 days gap without noting the Dec 2024 LODR simplification to 3 working days / 5 working days.'
    },
    freeSource: 'SEBI (LODR) Regulations 2015 Reg 29, 42 (sebi.gov.in)'
  },
  {
    id: 'SEBI-16',
    category: 'SEBI Regulations',
    subtopic: 'LODR Reg 34(2)(f) BRSR & BRSR Core (ESG Compliance)',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Listed MNC / Big 4 ESG',
    interviewerPrompt:
      'What is Business Responsibility and Sustainability Reporting (BRSR) under SEBI LODR Regulation 34(2)(f), and how does BRSR Core assurance and value-chain reporting work?',
    followUps: [
      'Which listed companies must get mandatory Reasonable / Limited Assurance on BRSR Core?',
      'Is BRSR part of the Annual Report or a separate filing?'
    ],
    answer: {
      sectionsInvolved:
        'Regulation 34(2)(f) of SEBI (LODR) Regulations, 2015; SEBI Circular on BRSR Core (July 12, 2023 & Dec 2024 Value Chain relaxations).',
      stepByStep: [
        '1. Check Applicability: Mandatory in the Annual Report u/r 34(2)(f) for Top 1,000 listed entities by market capitalization (voluntary for others).',
        '2. Map 9 NGRBC Principles across Section A (General), Section B (Management & Process), and Section C (Essential & Leadership Indicators).',
        '3. Apply BRSR Core (9 Key ESG KPIs — GHG, Water, Energy, Circularity, Employee Wellbeing, Gender Diversity, Inclusive Dev, Customers, Openness): Obtain mandatory Assurance/Assessment in phased glide path (Top 150 from FY24, Top 250 from FY25, Top 500 from FY26, Top 1,000 from FY27!).',
        '4. Apply Value Chain Disclosures (Top 250 entities): Report KPIs for top upstream & downstream value-chain partners (covering >=75% of purchases/sales by value; revised to voluntary/assessment vs assurance under Dec 2024 relaxations!).'
      ],
      amendments: [
        {
          topic: 'BRSR Core Assurance & "Assessment" Relaxation (July 2023 & Dec 2024 Circulars)',
          earlier: 'BRSR had no mandatory external assurance, and July 2023 initially demanded strict "Reasonable Assurance" + mandatory FY25 value-chain reporting.',
          now: 'Dec 2024 SEBI amendment allowed "Assessment or Assurance" (lowering compliance cost), deferred Value Chain disclosures by 1 year (to FY 2025-26 on voluntary basis, assurance FY 2026-27), and introduced Green Credits leadership indicator!'
        }
      ],
      summary:
        'BRSR is mandatory in Annual Report for Top 1,000 listed entities; BRSR Core covers 9 ESG KPIs with phased external Assessment/Assurance (Top 150 FY24 -> Top 1,000 FY27) and phased Top 250 Value Chain reporting.',
      statutoryBasis:
        'SEBI LODR Reg 34(2)(f) | SEBI BRSR Core Circulars (2023 & 2024).',
      juniorAngle:
        'Verify Board/Sustainability Committee approval of BRSR before publishing the Reg 34 Annual Report.',
      seniorAngle:
        'Guard against "Greenwashing" risks: reconcile BRSR GHG/safety/diversity numbers strictly with HR, EHS, and Financial Statement disclosures.',
      redFlags:
        'Confusing old BRR (Business Responsibility Report) with BRSR; missing the Dec 2024 "Assessment or Assurance" relaxation and 1-year Value Chain deferral.'
    },
    freeSource: 'SEBI LODR Reg 34(2)(f) & BRSR Core Circulars (sebi.gov.in)'
  },
  {
    id: 'SEBI-17',
    category: 'SEBI Regulations',
    subtopic: 'Debt-Listed Entities (LODR Chapter V & SEBI NCS 2021)',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / Listed Debt MNC / NBFC',
    interviewerPrompt:
      'Your company has ONLY Non-Convertible Debentures (NCDs) listed on BSE/NSE (equity is unlisted). Which SEBI LODR Chapters apply, what are the key Reg 50-62 compliances, and when does full equity-like governance (Reg 15-27) trigger?',
    followUps: [
      'What is the threshold for High Value Debt Listed Entities (HVDLEs)?',
      'When must a debt-listed entity give Prior Intimation under Regulation 50?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 15(1A), 49-62 (Chapter V) of SEBI (LODR) Regulations, 2015; SEBI (Issue and Listing of Non-Convertible Securities) Regulations, 2021 (NCS); Sec 71 of Companies Act, 2013.',
      stepByStep: [
        '1. Identify Chapter V Applicability (Reg 49): Applies to entities with listed Non-Convertible Securities (NCDs/NCRPS).',
        '2. Key Chapter V Compliances: Reg 50(1) Prior Intimation (2 working days before Board Meeting for NCD interest/redemption/fundraise/financials); Reg 51 Event disclosures (24 hrs); Reg 52 Quarterly Financials (45/60 days) + Security Cover Certificate (Reg 54) & Utilization Statement (Reg 52(7)/(7A)); Reg 57(1) Payment status confirmation within 1 working day of interest/principal due date; Reg 60 Record Date (7 working days notice); Reg 62 Website.',
        '3. Test HVDLE Trigger (Reg 15(1A)): If listed NCD outstanding value >= Rs. 500 Cr (threshold under recent SEBI review/enhancements toward Rs. 1,000 Cr), Chapter IV Governance (Reg 16-27: IDs, Audit Comm, NRC, RMC, RPTs, Secretarial Audit) applies on comply-or-explain -> mandatory basis!'
      ],
      amendments: [
        {
          topic: 'HVDLE Governance & Streamlined Reg 57 Payment Confirmation (LODR 2021-2024 Amendments)',
          earlier: 'Debt-only listed companies were completely exempt from Board/Audit Committee/RPT governance norms u/r 15-27.',
          now: 'Reg 15(1A) extended Reg 16-27 governance to HVDLEs (>= Rs. 500 Cr listed debt, with 2024-2025 SEBI reforms creating a dedicated HVDLE governance chapter/Rs. 1,000 Cr threshold); Reg 57 unified interest/principal payment reporting within 1 working day!'
        }
      ],
      summary:
        'Debt-only listed entities follow LODR Chapter V (Reg 50-62: Reg 50 2-wd notice, Reg 52 financials + Reg 54 security cover, Reg 57 1-wd payment status, Reg 60 7-wd record date). Crossing HVDLE threshold triggers Chapter IV Reg 16-27 governance.',
      statutoryBasis:
        'SEBI LODR Reg 15(1A), 49-62 | SEBI (NCS) Regulations 2021.',
      juniorAngle:
        'Never miss Reg 57(1) confirmation within 1 working day of every interest/redemption due date—SEBI/Exchanges levy immediate SOP penalties!',
      seniorAngle:
        'Maintain Large Corporate (LC) borrowing framework compliance (mandatory 25% incremental borrowing via debt securities where applicable under NCS Master Circular).',
      redFlags:
        'Assuming debt-only listed companies have zero LODR governance rules (ignoring HVDLE u/r 15(1A)!); missing Reg 54 Asset/Security Cover certificate with Reg 52 results.'
    },
    freeSource: 'SEBI (LODR) Chapter V & SEBI (NCS) Regulations 2021 (sebi.gov.in)'
  },
  {
    id: 'SEBI-18',
    category: 'SEBI Regulations',
    subtopic: 'ICDR 2018 — IPO Eligibility (Reg 6(1) vs Reg 6(2)) & CS Role',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Tier-1 Law Firm / Big 4 Capital Markets',
    interviewerPrompt:
      'Your fast-growing tech company plans an IPO on the Main Board, but it suffered losses in 2 of the last 3 years. Can it still do an IPO under SEBI (ICDR) Regulations, 2018? Compare Regulation 6(1) vs Regulation 6(2), and explain the CS\'s critical role in DRHP/RHP.',
    followUps: [
      'What is the QIB allocation requirement if the IPO goes through Regulation 6(2)?',
      'What is Minimum Promoters\' Contribution (MPC) and its lock-in period?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 5, 6(1), 6(2), 14, 16, 23, 32, 42 of SEBI (ICDR) Regulations, 2018; Sections 26-35 of Companies Act, 2013.',
      stepByStep: [
        '1. Test Reg 6(1) Profitability Route: Needs 3 preceding full years of: Net Tangible Assets >= Rs. 3 Cr each year, Avg Operating Profit >= Rs. 15 Cr, and Net Worth >= Rs. 1 Cr each year. Since company had losses -> FAILS Reg 6(1)!',
        '2. Use Reg 6(2) QIB Route: Even with losses, company CAN IPO u/r 6(2) ONLY IF: (a) Issue is made via Book Building Process; AND (b) Company allots AT LEAST 75% of the Net Offer to Qualified Institutional Buyers (QIBs) (NII <= 15%, Retail <= 10%!), failing which full subscription money is refunded!',
        '3. Check Reg 5 Disqualifications: Promoters/directors must not be debarred, wilful defaulters, or fugitive economic offenders; 100% promoter holding in Demat.',
        '4. Lock-in & MPC (Reg 14 & 16): Promoters contribute >=20% of post-issue capital (MPC) locked in for 18 months (or 3 years if >50% of issue proceeds used for capex!); excess promoter holding locked in for 6 months (1 year if capex >50%); pre-IPO non-promoter shares locked in for 6 months.',
        '5. CS Pre-IPO Readiness: Clean up Sec 42/62 past capital history, convert all convertibles (CCPS/CCDs) BEFORE RHP (Reg 5(2)), appoint Independent Directors/Committees per LODR, verify Material Litigations/Group Companies/RPT disclosures in DRHP, and manage T+3 listing timeline!'
      ],
      amendments: [
        {
          topic: 'T+3 IPO Listing, 18-Month Promoter Lock-in & 6-Month Pre-IPO Lock-in (ICDR 2021-2023 Amendments)',
          earlier: 'IPO listing took T+6 days; MPC lock-in was 3 years and pre-IPO non-promoter lock-in was 1 year.',
          now: 'T+3 IPO Listing mandatory (from Dec 2023!); MPC lock-in cut from 3 years to 18 months (3 yrs if >50% capex) and pre-IPO non-promoter lock-in cut from 1 year to 6 months!'
        }
      ],
      summary:
        'Loss-making companies CANNOT use Reg 6(1), so they IPO via Reg 6(2) Book Building allotting >=75% of Net Offer to QIBs. MPC = 20% post-issue capital (18m lock-in unless >50% capex), pre-IPO non-promoter = 6m lock-in, and listing completes in T+3 days.',
      statutoryBasis:
        'SEBI (ICDR) Reg 5, 6(1), 6(2), 14, 16, 32 | Sec 26-35.',
      juniorAngle:
        'Watch Reg 5(2): ALL outstanding convertible securities (ESOPs exempt, subject to conditions) MUST be converted into equity shares BEFORE filing RHP!',
      seniorAngle:
        'During DRHP legal due diligence, audit every past PAS-3/MGT-14/FEMA FC-GPR—pre-IPO compounding or curative steps take 3-6 months and must finish before DRHP filing.',
      redFlags:
        'Saying loss-making companies cannot do Main Board IPO; quoting 50% QIB instead of 75% QIB under Reg 6(2); quoting T+6 instead of T+3 listing.'
    },
    freeSource: 'SEBI (ICDR) Regulations 2018 Chapter II (sebi.gov.in)'
  },
  {
    id: 'SEBI-19',
    category: 'SEBI Regulations',
    subtopic: 'ICDR 2018 — Rights Issue & Fast-Track Rights Issue',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Listed Company / Law Firm',
    interviewerPrompt:
      'What are the key SEBI (ICDR) steps for a Listed Company doing a Rights Issue, how do Rights Entitlements (REs) trade, and what unlocks a "Fast-Track Rights Issue"?',
    followUps: [
      'When is filing a Draft Letter of Offer with SEBI NOT required for a Rights Issue?',
      'What is the threshold size above which SEBI ICDR Chapter III applies?'
    ],
    answer: {
      sectionsInvolved:
        'Chapter III (Regulations 60-100) of SEBI (ICDR) Regulations, 2018; SEBI LODR Reg 29, 42; Section 62(1)(a) of Companies Act, 2013.',
      stepByStep: [
        '1. Check Threshold & Fast-Track Eligibility (Reg 3 & Reg 99): ICDR Chapter III applies to Rights Issues >= Rs. 50 Crore (cut from earlier Rs. 10 Cr? Wait—check 2020/2025 Rs. 50 Cr threshold!). Fast-Track Rights Issue (skip SEBI observation on Draft Letter of Offer!) applies u/r 99 if listed >= 3 years, avg public market cap >= Rs. 250 Cr, >= 95% investor grievance redressal, and clean compliance/no show-cause suspension.',
        '2. Board Approval -> Reg 29 (2 working days prior notice) -> Reg 30 (30 min post-meeting) -> appoint Merchant Banker (note: SEBI 2024/2025 reforms streamlined Rights Issue timelines & simplified Letter of Offer!).',
        '3. Fix Record Date (Reg 42: 3 working days prior notice); credit dematerialized Rights Entitlements (REs) under separate ISIN to eligible shareholders BEFORE issue opens.',
        '4. Open Issue (7 to 30 days): Allow on-market / off-market trading of REs (closes 3 working days prior to issue closure) and ASBA applications.',
        '5. Allot shares, file PAS-3, and obtain Listing & Trading approval.'
      ],
      amendments: [
        {
          topic: 'Rs. 50 Crore Draft Offer Threshold & Demat RE Trading (ICDR Amendments 2020-2024)',
          earlier: 'Draft Letter of Offer with SEBI applied above Rs. 10 Crore, and physical CAF renunciation was standard.',
          now: 'Threshold raised from Rs. 10 Crore to Rs. 50 Crore; ALL Rights Entitlements (REs) are credited in Demat under a temporary ISIN and traded on Exchanges; Fast-Track market cap threshold is Rs. 250 Crore!'
        }
      ],
      summary:
        'Rights Issues >= Rs. 50 Cr follow full ICDR (unless Fast-Track u/r 99 with 3-yr listing & >= Rs. 250 Cr public mcap). REs are credited in Demat and traded on Exchange before issue closure (7-30 days open).',
      statutoryBasis:
        'SEBI (ICDR) Chapter III Reg 60-100 | Sec 62(1)(a) | LODR Reg 29, 42.',
      juniorAngle:
        'Remember: RE trading on Stock Exchanges closes at least 3 working days BEFORE the Rights Issue closing date.',
      seniorAngle:
        'If Promoters under-subscribe and pick up unsubscribed portion, verify SAST Reg 10(4)(a)/(b) Open Offer exemption conditions (disclosed in Letter of Offer + price/entitlement compliance!).',
      redFlags:
        'Quoting the old Rs. 10 Cr threshold instead of Rs. 50 Cr; forgetting RE demat ISIN trading.'
    },
    freeSource: 'SEBI (ICDR) Regulations 2018 Chapter III (sebi.gov.in)'
  },
  {
    id: 'SEBI-20',
    category: 'SEBI Regulations',
    subtopic: 'PIT 2015 — Trading Plan (Reg 5), Defences (Reg 4) & Informant',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Listed MNC / Law Firm',
    interviewerPrompt:
      'A perpetually UPSI-exposed Managing Director wants to systematically sell 2% of his shareholding over the next year without violating Insider Trading laws. How does a Regulation 5 Trading Plan work post-2024 amendments, and what are the Reg 4 statutory defences & Chapter IIIA Informant rules?',
    followUps: [
      'Can a Trading Plan be modified or revoked after approval by the Compliance Officer?',
      'What is the reward limit for a SEBI Informant under Chapter IIIA?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 4, 5 & Chapter IIIA (Reg 7A-7M) of SEBI (PIT) Regulations, 2015 (amended June 2024).',
      stepByStep: [
        '1. Draft Reg 5 Trading Plan: MD submits Trading Plan to Compliance Officer setting exact dates OR date ranges (up to 5 consecutive trading days) + value/number of shares + optional upper/lower price limit (+-20%).',
        '2. Compliance Officer Review & Public Disclosure: Verify no misuse, approve, and notify Stock Exchanges within 2 TRADING DAYS of approval!',
        '3. Observe 120-Day Cooling-Off Period: Plan cannot start trading until 120 calendar days after public disclosure to Stock Exchanges.',
        '4. Irrevocable Execution: Once approved, plan is irrevocable—must execute even if UPSI arises later (except permanent incapacity/bankruptcy/operation of law OR if price moves outside specified +-20% limit!).',
        '5. Reg 4 Statutory Defences (if charged): Off-market inter-se transfer between insiders with same UPSI & no breach; Block Deal between insiders; Statutory/Regulatory obligation; ESOP exercise; approved Reg 5 Trading Plan; Pledge creation for bona fide purpose.',
        '6. Chapter IIIA Informant Mechanism: Whistleblower reporting >= Rs. 1 Crore insider trading impact via Voluntary Information Disclosure Form (VIDF) directly to SEBI Office of Informant Protection receives protection & reward up to 10% of monetary sanctions (capped at Rs. 10 Crore!).'
      ],
      amendments: [
        {
          topic: 'Reg 5 Trading Plan Overhaul (SEBI PIT 2nd Amendment, June 25, 2024 - w.e.f. Sept 2024)',
          earlier: 'Trading Plans required 6 months cooling-off, 12 months minimum duration, zero blackout trading, and no price-limit flexibility.',
          now: 'Cooling-off cut from 6 months to 120 days; 12-month minimum duration & blackout-period restrictions deleted; +-20% price limit protection added; contra-trade exemption applies to Trading Plan trades; Compliance Officer gets 2 trading days to approve & notify Exchanges!'
        },
        {
          topic: 'Informant Reward Raised to Rs. 10 Crore (PIT Amendment 2021)',
          earlier: 'Maximum Informant reward under Chapter IIIA was Rs. 1 Crore.',
          now: 'Maximum Informant reward raised 10x from Rs. 1 Crore to Rs. 10 Crore!'
        }
      ],
      summary:
        'Post-Sept 2024 Trading Plan u/r 5 needs 120-day cooling-off (cut from 6 months), allows +-20% price limits & no 12-month floor, must be disclosed to Exchanges within 2 trading days, and gives Reg 4 statutory safe harbor. Informants u/c IIIA can earn up to Rs. 10 Cr.',
      statutoryBasis:
        'SEBI (PIT) Reg 4, 5, Chapter IIIA | 2024 PIT Amendment.',
      juniorAngle:
        'Check that a Reg 5 Trading Plan does not overlap with another existing Trading Plan of the same insider.',
      seniorAngle:
        'Remind Board/KMPs that PIT Reg 4 makes possession/communication of UPSI an offence—even if a trade made zero profit or incurred a loss, trading while in possession of UPSI is still illegal without a Reg 4 defence!',
      redFlags:
        'Quoting 6 months cooling-off or 12-month mandatory plan duration (both changed in 2024!); quoting Rs. 1 Cr Informant reward instead of Rs. 10 Cr.'
    },
    freeSource: 'SEBI (PIT) Regulations 2015 Reg 4, 5 & Chapter IIIA (sebi.gov.in)'
  },
  {
    id: 'SEBI-21',
    category: 'SEBI Regulations',
    subtopic: 'SAST 2011 — Indirect Acquisition, Offer Price & Escrow (Reg 5, 8, 17)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Tier-1 Law Firm / Big 4 M&A',
    interviewerPrompt:
      'A US corporation acquires 100% of a Singapore parent company, which happens to hold 55% of an Indian listed subsidiary. Explain Indirect Acquisition under SEBI (SAST) Regulation 5, when it becomes a "Deemed Direct Acquisition", and Open Offer Pricing/Escrow rules.',
    followUps: [
      'What are the three 80% tests under Regulation 5(2) for a Deemed Direct Acquisition?',
      'How much cash/guarantee must be deposited in the Open Offer Escrow Account under Regulation 17?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 5(1), 5(2), 8(2)-(3), 13(2)(e), 17 of SEBI (SAST) Regulations, 2011.',
      stepByStep: [
        '1. Identify Indirect Acquisition (Reg 5(1)): Acquiring shares/voting rights/control over an overseas holding entity that enables exercising >=25% voting rights or control over an Indian listed target triggers a Mandatory Open Offer in India!',
        '2. Test "Deemed Direct Acquisition" (Reg 5(2)): If the Indian listed target\'s Net Asset Value, Sales Turnover, OR Market Capitalization exceeds **80%** of the global target\'s consolidated NAV / Sales / Market Cap -> treated as a DIRECT Acquisition (Public Announcement on same day as global deal signing, NO delayed pricing adjustment!).',
        '3. If < 80% on all 3 tests (True Indirect Acquisition): Detailed Public Statement (DPS) is made within 5 working days of global completion (Reg 13(2)(e)); Offer Price includes 10% p.a. interest from global signing date to DPS date (Reg 8(12))!',
        '4. Compute Minimum Open Offer Price (Reg 8): Highest of: negotiated global attributable price (per Reg 8(3)/(4)), 52-week VWAP, highest price paid in 26 weeks prior, and 60-trading-day VWAP (if frequently traded).',
        '5. Open Escrow Account (Reg 17): 25% of consideration on first Rs. 500 Cr + 10% on balance above Rs. 500 Cr (at least 2 working days prior to DPS).'
      ],
      amendments: [
        {
          topic: 'Delisting + Open Offer Combined Framework (SAST Reg 5A, Dec 2021)',
          earlier: 'Acquirers crossing 75% via Open Offer had to first cut stake to 75% (MPS) before attempting Delisting after 12 months.',
          now: 'Reg 5A allows an acquirer to make an Open Offer AND declare upfront intent to Delist simultaneously in the Public Announcement!'
        }
      ],
      summary:
        'Global M&A transferring >=25%/control of an Indian listed sub triggers SAST Reg 5 Open Offer. If India >80% of global NAV/Sales/Mcap, it is a Deemed Direct Acquisition (PA same day); else true Indirect Acquisition (DPS within 5 wd of global close + 10% p.a. interest).',
      statutoryBasis:
        'SEBI (SAST) Reg 5, 5A, 8, 13, 17.',
      juniorAngle:
        'Remember Open Offer minimum size: at least 26% of total shares of the target company (Reg 7(1))!',
      seniorAngle:
        'Always verify whether the global M&A triggers Competition Commission of India (CCI) merger control AND SEBI SAST Reg 5 simultaneously so condition-precedent timelines align.',
      redFlags:
        'Saying global parent-level acquisitions escape Indian Takeover Code; missing the three 80% tests under Reg 5(2).'
    },
    freeSource: 'SEBI (SAST) Regulations 2011 Reg 5, 8, 17 (sebi.gov.in)'
  },
  {
    id: 'SEBI-22',
    category: 'SEBI Regulations',
    subtopic: 'Senior Management, Succession Planning & D&O Insurance (LODR)',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Listed MNC / Big 4',
    interviewerPrompt:
      'Who qualifies as "Senior Management" under SEBI LODR Regulation 16(1)(d), what disclosures apply when a Senior Management member resigns, and what are the Board\'s duties on Succession Planning and D&O Insurance?',
    followUps: [
      'Is the Company Secretary automatically part of "Senior Management" under LODR?',
      'Within how many hours must Senior Management resignation be disclosed to Stock Exchanges?'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 16(1)(d), 17(4), 25(10), 30 & Schedule III Para A Clause 7 & 7C of SEBI (LODR) Regulations, 2015.',
      stepByStep: [
        '1. Identify "Senior Management" (Reg 16(1)(d)): Core management team 1 level below CEO/MD/WTD/Manager (incl. functional heads by whatever name called) AND SPECIFICALLY includes the **Company Secretary** and **Chief Financial Officer**!',
        '2. Enforce NRC & Board Oversight (Reg 19 & Schedule II Part D): NRC recommends appointment AND removal of Senior Management to the Board.',
        '3. Maintain Succession Planning (Reg 17(4)): Board must satisfy itself that plans are in place for orderly succession for appointment to Board of Directors AND Senior Management.',
        '4. Disclose Appointments & Resignations (Reg 30 Para A Clause 7 & 7C): Any change in KMP/Director/Senior Management -> disclose within 12 hours (internal appointment/termination) or 24 hours (resignation); for KMP/Senior Management/Director (other than ID) resignation, file detailed reasons + resignation letter within 7 days of effective date (Clause 7C)!',
        '5. Maintain D&O Insurance (Reg 25(10)): Mandatory for Top 1,000 listed entities for all Independent Directors (value & risks determined by Board).'
      ],
      amendments: [
        {
          topic: 'Mandatory CS/CFO Inclusion & Clause 7C Resignation Letter Disclosure (LODR 2019 & July 2023 Amendments)',
          earlier: 'CS and CFO weren\'t explicitly named in Reg 16(1)(d) unless 1-level below CEO, and only ID/Auditor resignations required publishing detailed resignation letters.',
          now: 'CS & CFO are expressly part of Senior Management (even if reporting to CFO/GC!); and July 2023 Clause 7C requires publishing detailed reasons + resignation letter within 7 days for KMPs, Senior Management & non-ID Directors too!'
        }
      ],
      summary:
        'Senior Management u/r 16(1)(d) covers 1-level below CEO/MD + functional heads + expressly CS & CFO. Board must maintain Succession Planning u/r 17(4), Top 1,000 must carry ID D&O insurance u/r 25(10), and KMP/SM resignations require letter disclosure within 7 days u/c 7C.',
      statutoryBasis:
        'SEBI LODR Reg 16(1)(d), 17(4), 25(10), 30 Clauses 7 & 7C.',
      juniorAngle:
        'Remember: Senior Management are ALSO automatically "Designated Persons" under PIT Schedule B and "Key Managerial Personnel" / Senior Management under Reg 30A agreement disclosures!',
      seniorAngle:
        'Ensure NRC evaluates succession plans annually and documents it in Board Minutes—Secretarial Auditors check Reg 17(4) evidence during ASCR u/r 24A.',
      redFlags:
        'Saying only Independent Director resignations require filing the resignation letter (Clause 7C added KMP/Senior Management/all Directors in July 2023!).'
    },
    freeSource: 'SEBI (LODR) Regulations 2015 Reg 16, 17(4), 25(10), 30'
  },
  {
    id: 'SEBI-23',
    category: 'SEBI Regulations',
    subtopic: 'SEBI (PFUTP) Regulations, 2003 — Market Manipulation & Front-Running',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Tier-1 Law Firm / Financial Services MNC / Big 4',
    interviewerPrompt:
      'Distinguish Insider Trading (SEBI PIT) from Fraudulent & Unfair Trade Practices (SEBI PFUTP Regulations, 2003). What is Front-Running, and how does SEBI treat circulation of unauthenticated market rumors by company employees?',
    followUps: [
      'Does "Fraud" under PFUTP Regulation 2(1)(c) require proof of criminal mens rea (intent to deceive)?',
      'Give an example of "Circular Trading" or "Synchronized Trading" penalized under Reg 4.'
    ],
    answer: {
      sectionsInvolved:
        'Regulations 2(1)(c), 3, 4(1), 4(2)(a)-(t) of SEBI (Prohibition of Fraudulent and Unfair Trade Practices relating to Securities Market) Regulations, 2003; Section 12A of SEBI Act, 1992.',
      stepByStep: [
        '1. Distinguish PIT vs PFUTP: PIT targets trading/communicating while in possession of **company-specific UPSI** (Reg 3/4 PIT); PFUTP targets **deceptive, manipulative, or fraudulent schemes** in securities (even WITHOUT company UPSI — e.g., pump-and-dump, false financials, circular trades, front-running!).',
        '2. Understand "Fraud" u/r 2(1)(c): Broadly includes any act/omission/concealment committed while dealing in securities to induce another to deal, whether or not wrongful gain or loss actually occurred (per SC in Kanaiyalal Baldevbhai Patel & SEBI v. Rakhi Trading, strict criminal mens rea is NOT required for civil PFUTP penalties!).',
        '3. Front-Running (Reg 4(2)(q)): Trading ahead of a known impending large institutional/client order by a broker, employee, or tippee to profit from the price impact—strictly prohibited under PFUTP (even for non-intermediaries!).',
        '4. False Disclosures & Misstatements (Reg 4(2)(f), (k), (r)): Publishing false/misleading financials, inflated revenue, or planting unauthenticated market rumors/YouTube/Telegram pump schemes attracts joint PFUTP + Sec 15HA penalties (up to Rs. 25 Cr or 3x profit, higher!) + market debarment!'
      ],
      amendments: [
        {
          topic: 'Expanded Front-Running & Misleading Social Media / Accounting Manipulation (PFUTP 2018-2022 Amendments)',
          earlier: 'Front-running u/r 4(2)(q) was narrowly drafted around "intermediaries", allowing non-intermediary tippees to argue exclusion.',
          now: 'Supreme Court (Kanaiyalal) & 2018/2020/2022 Amendments broadened Reg 4(2)(q) to ANY person trading on non-public client order info, plus explicitly brought diversion of funds, book-cooking, and reckless social-media pump-and-dump schemes inside Reg 4(2)!'
        }
      ],
      summary:
        'PIT = trading on company UPSI; PFUTP = market fraud, manipulation, book-cooking, circular trading, and Front-Running (trading ahead of large client orders). Civil PFUTP penalties (Sec 15HA: Rs. 25 Cr or 3x gain) do not require criminal mens rea.',
      statutoryBasis:
        'SEBI (PFUTP) Reg 2(1)(c), 3, 4 | SEBI Act Sec 12A, 15HA.',
      juniorAngle:
        'Ensure company investor presentations, press releases, and social-media posts strictly align with Exchange filings—misleading projections invite PFUTP Reg 4(2)(k)/(r) action!',
      seniorAngle:
        'In listed forensic/accounting fraud cases, SEBI charges BOTH LODR Reg 4/33 AND PFUTP Reg 3/4 simultaneously—requiring coordinated SAT/Settlement strategy.',
      redFlags:
        'Saying PFUTP only applies to brokers/intermediaries; claiming SEBI must prove criminal mens rea for civil PFUTP penalties.'
    },
    freeSource: 'SEBI (PFUTP) Regulations 2003 (sebi.gov.in)'
  },
  {
    id: 'SEBI-24',
    category: 'SEBI Regulations',
    subtopic: 'SEBI (SBEB & Sweat Equity) Regulations, 2021 — Trust vs Direct Route',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Listed MNC / Big 4 Compensation Advisory',
    interviewerPrompt:
      'A listed company wants to launch an ESOP & Share Appreciation Rights (SAR) plan. Compare implementing it via the Direct Route (fresh issue) vs the Secondary Market Trust Route under SEBI (SBEB & Sweat Equity) Regulations, 2021.',
    followUps: [
      'What are the secondary acquisition caps and holding limits for an Employee Welfare Trust?',
      'Do Independent Directors qualify for ESOPs under SEBI (SBEB) Regulations, 2021?'
    ],
    answer: {
      sectionsInvolved:
        'SEBI (Share Based Employee Benefits and Sweat Equity) Regulations, 2021 (Reg 3, 6, 16-24); Section 62(1)(b) & Rule 12 of Companies Act, 2013.',
      stepByStep: [
        '1. Choose Route: Direct Route issues fresh shares (dilutive, needs in-principle Exchange approval u/r 28 LODR); Trust Route uses an irrevocable Employee Welfare Trust buying shares via secondary market (non-dilutive!) or primary subscription.',
        '2. Obtain Approvals: Compensation Committee (NRC can be designated!) -> Board -> Special Resolution of Shareholders (Separate SR required u/r 6(3) for Trust secondary acquisition, employees of Holding/Subsidiary/Associate, or >=1% grants in 1 year!).',
        '3. Enforce Trust Secondary Market Caps (Reg 3(10)-(11)): Secondary acquisition in a SINGLE FY <= **2%** of paid-up equity capital; TOTAL shares held by Trust at any time <= **5%** (for ESOP/ESPS/SAR/GEBS/RBS) or **2%** (for Share Purchase Scheme); minimum 6-month holding period by Trust before transfer to employees (unless cashless/death/retirement)!',
        '4. Verify Eligibility & Vesting: Excludes Independent Directors & Promoters/promoter group (except 10-yr DPIIT startup exemption); minimum 1-year vesting period (waived in case of death or permanent incapacity!).',
        '5. File Reg 10(b) statement with Stock Exchanges before granting options + Secretarial Auditor annual certificate u/r 13 placed before AGM!'
      ],
      amendments: [
        {
          topic: 'Merger of SBEB & Sweat Equity + Immediate Vesting on Death/Incapacity (SEBI SBEB Regs, Aug 2021)',
          earlier: 'SBEB 2014 and Sweat Equity 2002 were separate regulations, and the 1-year minimum vesting applied rigidly unless specific exceptions met.',
          now: '2021 unified SBEB & Sweat Equity into one code, waived the 1-year minimum vesting in case of employee death or permanent incapacity, permitted switching between Direct & Trust routes with SR, and extended eligibility to non-permanent/gig employees exclusively working for the company!'
        }
      ],
      summary:
        'Trust Route requires separate Special Resolution for secondary acquisition, caps buying at 2%/FY and Trust holding at 5% (2% Purchase Scheme) with 6-month Trust holding lock. Min 1-yr vesting (waived on death/permanent incapacity); IDs & Promoters barred; Secretarial Auditor Reg 13 certificate at every AGM.',
      statutoryBasis:
        'SEBI (SBEB & Sweat Equity) Regulations 2021 | Sec 62(1)(b).',
      juniorAngle:
        'Remember Reg 13: Obtain annual certificate from the Secretarial Auditor (not Statutory Auditor!) confirming the scheme is implemented per SBEB 2021 & shareholder resolutions, and place it at AGM.',
      seniorAngle:
        'Watch PIT exemption boundaries: Trust buying shares from secondary market to fund ESOPs MUST stay strictly outside Trading Window closures and UPSI periods!',
      redFlags:
        'Confusing the 2% annual secondary buying cap with the 5% total Trust holding cap; forgetting the Secretarial Auditor\'s Reg 13 AGM certificate.'
    },
    freeSource: 'SEBI (SBEB & Sweat Equity) Regulations 2021 (sebi.gov.in)'
  }
];
