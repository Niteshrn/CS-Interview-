// Comprehensive Companies Act 2013 & Rules — Part 5 (CA-37 to CA-54)
// Covers Foreign Companies, Doctrines, Prospectus, DVR/Preference Shares, Forfeiture, Registers/MGT-6, Proxies,
// NFRA/Internal/Cost Audit, Auditor Removal/Disqualification, KMP, Sec 67, Cross-Border Mergers, Valuers,
// Minority Squeeze-Out, Sec 190-192, Nidhi/Producer/Govt Cos, NCLT/NCLAT Appeals, and Secretarial Standards.

export const QUESTIONS_PART5 = [
  {
    id: 'CA-37',
    category: 'Companies Act & Rules',
    subtopic: 'Holding-Subsidiary-Associate & Foreign Companies (Sec 2(6), 2(87), 379-393)',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / MNC / Law Firm',
    interviewerPrompt:
      'Distinguish Holding-Subsidiary (Sec 2(87)) vs Associate Company (Sec 2(6)), and explain when a Foreign Company (e.g., an overseas airline or tech vendor with an Indian liaison/branch office or electronic presence) triggers registration & FC-1 to FC-4 compliances under Sections 379-393.',
    followUps: [
      'When is "Total Share Capital" vs "Total Voting Power" used under Section 2(87) and Section 2(6)?',
      'When does Section 379(2) treat a Foreign Company like an Indian Company for Chapter XXII compliance?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 2(6), 2(42), 2(45), 2(46), 2(87), 379-393 of Companies Act, 2013; Companies (Registration of Foreign Companies) Rules, 2014; Forms FC-1, FC-2, FC-3, FC-4.',
      stepByStep: [
        '1. Test Subsidiary Status (Sec 2(87)): Entity A is subsidiary of B if B (a) controls composition of Board of Directors, OR (b) exercises/controls > 50% of **Total Voting Power** either on its own or together with 1+ subsidiaries (Note: max 2 layers of investment subsidiaries u/s 2(87) proviso + Rule!).',
        '2. Test Associate Status (Sec 2(6)): Significant Influence (>= 20% of Total Voting Power, OR control/participation in business decisions under an agreement) + includes Joint Ventures (not being a subsidiary).',
        '3. Identify Foreign Company (Sec 2(42)): Incorporated outside India AND (a) has a place of business in India (physically or through an agent, or **electronically**!), AND (b) conducts any business activity in India.',
        '4. Execute Foreign Company Filings (Sec 380-384): File Form FC-1 within 30 days of establishing place of business in India (with RBI approval for Branch/Liaison/Project Office!); file FC-2 within 30 days for any charter/director/address change; file Indian business financial statements in Form FC-3 within 6 months of FY end (Sec 381); file Annual Return in Form FC-4 within 60 days of FY end!',
        '5. Test 50% Indian Holding Rule (Sec 379(2)): If >= 50% of paid-up share capital of a Foreign Company is held by Indian citizens/Indian companies/bodies corporate -> it MUST comply with Chapter XXII AND prescribed provisions of Companies Act as if it were an Indian company!'
      ],
      amendments: [
        {
          topic: '"Total Voting Power" Shift & Sec 379 Threshold Clarification (Companies Amendment Act, 2017)',
          earlier: 'Sec 2(87) & Sec 2(6) tested ">50% / >=20% of Total Share Capital" (which included non-voting Preference Shares, distorting control tests!).',
          now: 'Changed from "Total Share Capital" to **"Total Voting Power"** in BOTH Sec 2(87) and Sec 2(6), and Sec 379(1) clarified that Sec 380-386 & 392-393 apply to ALL Foreign Companies even if Indian shareholding is <50%!'
        }
      ],
      summary:
        'Subsidiary u/s 2(87) = Board control or >50% Total Voting Power; Associate u/s 2(6) = >=20% Total Voting Power or JV. Foreign Companies with physical/electronic place of business in India file FC-1 (30 days), FC-2 (30 days), FC-3 (6 months of FY end), and FC-4 (60 days of FY end).',
      statutoryBasis:
        'Sec 2(6), 2(42), 2(87), 379-393 | Foreign Companies Rules 2014 | Forms FC-1 to FC-4.',
      juniorAngle:
        'Remember: FC-1 to FC-4 are filed with **ROC Delhi** (the central registrar for ALL Foreign Companies across India), NOT the local state ROC!',
      seniorAngle:
        'For global SaaS/e-commerce MNCs without a physical Indian office, evaluate the "electronic mode" test in Rule 2(1)(c) carefully (mere B2B cloud hosting vs active Indian business solicitation/server presence).',
      redFlags:
        'Using "Total Share Capital" instead of "Total Voting Power" for Sec 2(87)/2(6); filing FC-1/FC-3/FC-4 with Mumbai/Bangalore ROC instead of ROC Delhi.'
    },
    freeSource: 'MCA Sec 2(6), 2(42), 2(87), 379-393 & Foreign Companies Rules 2014'
  },
  {
    id: 'CA-38',
    category: 'Companies Act & Rules',
    subtopic: 'Doctrines: Ultra Vires, Constructive Notice & Indoor Management',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Tier-1 Law Firm / Big 4',
    interviewerPrompt:
      'Explain the Doctrines of Ultra Vires, Constructive Notice, and Indoor Management (Turquand\'s Rule) under Indian corporate law—along with the key exceptions where Indoor Management fails.',
    followUps: [
      'Can shareholders ratify an act that is Ultra Vires the Memorandum of Association (MOA)?',
      'Give a real case where an outsider lost protection under Indoor Management due to forgery or failure to read AOA.'
    ],
    answer: {
      sectionsInvolved:
        'Sections 4, 10, 13, 14, 399 of Companies Act, 2013; Landmark Cases: Ashbury Railway Carriage v. Riche, Royal British Bank v. Turquand, Anand Bihari Lal v. Dinshaw, Ruben v. Great Fingall.',
      stepByStep: [
        '1. Doctrine of Ultra Vires (Ashbury Railway): Any transaction beyond the Object Clause of MOA is **void ab initio**—cannot be ratified even by 100% unanimous consent of all shareholders! (Contrast: Acts ultra vires the Directors or AOA *can* be ratified by shareholders/SR).',
        '2. Doctrine of Constructive Notice (Sec 399): Since MOA/AOA & registered Charges (CHG-1) are public documents on MCA portal, every outsider dealing with the company is presumed to have read and understood them (protects the **Company** against outsiders—e.g., Kotla Venkataswamy v. Rammurthy where AOA required 3 signatures on mortgage deed and plaintiff took only 2!).',
        '3. Doctrine of Indoor Management (Turquand\'s Rule): Protects **bona fide outsiders** against internal procedural irregularities—outsiders may presume internal Board/GM resolutions & quorums were properly passed.',
        '4. Exceptions where Indoor Management FAILS: (a) **Knowledge of irregularity** (Howard v. Patent Ivory); (b) **Suspicion of irregularity / negligence** (Anand Bihari Lal); (c) **Forgery** (Ruben v. Great Fingall — forged share certificate is null & void!); (d) **No knowledge of AOA** (Rama Corp — never read AOA, so cannot rely on delegation power inside it!).'
      ],
      amendments: [
        {
          topic: 'Simplified Object Clause Structure (Companies Act 2013 Sec 4(1)(c))',
          earlier: 'Companies Act 1956 divided MOA objects into three lists: Main Objects, Ancillary Objects, and Other Objects (requiring Sec 149(2A) resolution to start "Other Objects").',
          now: 'Sec 4(1)(c) streamlined MOA objects into just two heads: (i) Main Objects and (ii) Matters considered necessary for furtherance thereof—reducing accidental Ultra Vires disputes when allied activities arise.'
        }
      ],
      summary:
        'Ultra Vires MOA = void (even 100% members cannot ratify). Constructive Notice protects the Company (outsiders deemed to know public MCA docs); Indoor Management protects bona fide outsiders regarding internal approvals, EXCEPT in forgery, knowledge, suspicion, or ignorance of AOA.',
      statutoryBasis:
        'Sec 4, 10, 399 | Ashbury Railway, Turquand, Kotla Venkataswamy, Ruben v. Great Fingall.',
      juniorAngle:
        'When reviewing a borrower\'s/vendor\'s Board Resolution in banking or M&A work, always verify the MOA Objects Clause AND AOA borrowing/signing clauses yourself (don\'t rely blindly on Turquand!).',
      seniorAngle:
        'When drafting Lender/Investor Legal Opinions, verify Sec 180(1)(a)/(c) Special Resolutions (MGT-14) explicitly—because MGT-14 is a public record u/s 399, Constructive Notice defeats Indoor Management if MGT-14 is missing!',
      redFlags:
        'Saying unanimous shareholder consent can ratify an act Ultra Vires the MOA; claiming Indoor Management protects against forged signatures.'
    },
    freeSource: 'ICSI Executive/Professional Company Law Study Material & MCA Sec 4, 10, 399'
  },
  {
    id: 'CA-39',
    category: 'Companies Act & Rules',
    subtopic: 'Prospectus Types, Shelf/Red Herring & Misstatement Liability (Sec 23-40)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Law Firm Capital Markets / Big 4',
    interviewerPrompt:
      'Compare Shelf Prospectus (Sec 31), Red Herring Prospectus (Sec 32), Abridged Prospectus (Sec 33), and Deemed Prospectus (Sec 25). What are the Civil & Criminal liabilities for misstatement in a Prospectus?',
    followUps: [
      'What is the maximum validity period of a Shelf Prospectus, and what form is filed for subsequent tranches?',
      'Which entities are permitted to file a Shelf Prospectus?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 23, 25, 26, 31, 32, 33, 34, 35, 36, 40, 447 of Companies Act, 2013; Rule 10 of PAS Rules, 2014; Form PAS-2 (Information Memorandum).',
      stepByStep: [
        '1. Deemed Prospectus / Offer for Sale (Sec 25): If company allots securities with a view to being offered to public (presumed if offered within 6 months of allotment or before full consideration received), the Offer Document is deemed a Prospectus!',
        '2. Shelf Prospectus (Sec 31): Allows eligible entities (public financial institutions, scheduled banks, NBFCs/HFCs & SEBI-specified issuers like frequent NCD issuers) to file ONE prospectus valid up to **1 YEAR** from opening of first offer; for 2nd+ tranches, file only an **Information Memorandum (Form PAS-2)** within 1 month prior to issue!',
        '3. Red Herring Prospectus (Sec 32): Used in Book-Building IPOs — omits exact quantum/price of securities; filed with ROC at least **3 days BEFORE opening** of subscription list; final Prospectus with discovered price filed post-closing.',
        '4. Abridged Prospectus (Sec 33): Concise memorandum containing salient features (Form 2A / SEBI ICDR format) that MUST accompany every application form.',
        '5. Liability for Misstatement: Criminal u/s 34 (triggers Sec 447 Fraud: 6m-10 yrs jail + fine up to 3x fraud) AND Civil u/s 35 (compensate investors for loss; defences: withdrew consent before issue, issued without knowledge/consent + gave public notice, or reasonable belief in expert report!).'
      ],
      amendments: [
        {
          topic: 'Removal of Compulsory ROC Vetting & Expanded Shelf Eligibility (Companies Amendment Act, 2019 & SEBI NCS 2021)',
          earlier: 'Prospectus u/s 26 had to be "registered" with ROC (causing pre-filing review delays), and Shelf Prospectus scope was narrower.',
          now: '2019 Amendment changed "registration" to "filing" with ROC u/s 26(4) for speed; SEBI NCS Regulations 2021 broadened Shelf Prospectus access for frequent listed debt issuers.'
        }
      ],
      summary:
        'Shelf Prospectus (Sec 31, valid 1 yr, Form PAS-2 for subsequent issues); Red Herring (Sec 32, omits price/quantum, filed 3 days pre-open); Deemed Prospectus (Sec 25, OFS within 6 months); Abridged (Sec 33, mandatory with forms). Misstatement = Sec 34 (Sec 447 Fraud) + Sec 35 (Civil compensation).',
      statutoryBasis:
        'Sec 25, 26, 31-36, 40, 447 | PAS Rule 10 | Form PAS-2.',
      juniorAngle:
        'Remember Sec 40(6) underwriting commission caps: max 5% of issue price for shares (or rate in AOA, lower) and max 2.5% for debentures!',
      seniorAngle:
        'Under Sec 35, experts (CS/CA/Valuer/Engineer) AND directors/promoters face personal civil compensation liability unless they establish due diligence & written withdrawal of consent.',
      redFlags:
        'Mixing up 1-year validity of Shelf Prospectus (Form PAS-2) with 3-day pre-opening filing of Red Herring Prospectus.'
    },
    freeSource: 'MCA Sec 23-40 & PAS Rules 2014'
  },
  {
    id: 'CA-40',
    category: 'Companies Act & Rules',
    subtopic: 'DVRs (Differential Voting Rights) & Preference Share Redemption (Sec 43, 48, 55)',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / Startup / Listed Tech',
    interviewerPrompt:
      'What are the rules for issuing Shares with Differential Voting Rights (DVRs) under Section 43 & Rule 4? Also explain how Preference Shares are issued and redeemed under Section 55—and what happens if a company lacks profits to redeem them!',
    followUps: [
      'Can a company issue Irredeemable Preference Shares under the Companies Act, 2013?',
      'What is the maximum tenure of Preference Shares for normal companies vs infrastructure projects?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 43, 47, 48, 55, 69 of Companies Act, 2013; Rules 4 & 9 of Share Capital & Debentures Rules, 2014; SEBI (ICDR) SR Equity framework; Forms MGT-14, SH-7, PAS-3.',
      stepByStep: [
        '1. DVR Equity Shares (Sec 43(a)(ii) & Rule 4): AOA must authorize -> Ordinary Resolution (Postal Ballot if applicable!) -> Voting Power of DVR shares CANNOT exceed **74%** of total post-issue voting power (incl. existing DVRs)! -> Company must have NO subsisting default in filing FS/AR for 3 preceding FYs, no default in dividend/deposit/debenture/term loan repayment, and no Court/Tribunal penalty under RBI/SEBI/FEMA/SCRA in past 3 years.',
        '2. Preference Shares (Sec 55 & Rule 9): Irredeemable preference shares are STRICTLY BANNED! Max redemption tenure: **20 years** (up to **30 years** for Infrastructure projects u/s 55(2) proviso, subject to minimum 10% annual redemption from 21st year onwards!).',
        '3. Redemption Mechanics (Sec 55(2)): Redeem ONLY when **fully paid-up**, strictly out of (a) profits available for dividend -> transfer nominal amount to **Capital Redemption Reserve (CRR)**, OR (b) proceeds of a fresh issue of shares made for redemption.',
        '4. Inability to Redeem (Sec 55(3)): If company is unable to redeem preference shares / pay dividend -> obtain consent of **3/4ths in value** of preference shareholders + **NCLT approval** -> issue further redeemable preference shares equal to due amount (incl. unpaid dividend) — unredeemed shares are deemed redeemed!',
        '5. Variation of Class Rights (Sec 48): Requires 3/4ths written consent OR Special Resolution of that class (dissenting >=10% holders can apply to NCLT within 21 days to cancel variation!).'
      ],
      amendments: [
        {
          topic: 'DVR Limit Raised to 74% Voting Power & Profit Track-Record Removed (Rule 4 Amendment, Aug 16, 2019)',
          earlier: 'DVRs were capped at 26% of total post-issue paid-up equity share capital AND required a 3-year consistent distributable profits track record (blocking startups!).',
          now: 'MCA raised the cap to **74% of total voting power** and **deleted the 3-year distributable profits requirement**, enabling startups and tech founders to retain control!'
        }
      ],
      summary:
        'DVRs: max 74% of total voting power (3-yr profit condition deleted in 2019!). Preference Shares: NO irredeemable shares; max 20 yrs (30 yrs infra); redeem only if fully paid from dividend profits (-> CRR) or fresh issue; if unable to redeem, get 3/4th consent + NCLT approval u/s 55(3).',
      statutoryBasis:
        'Sec 43, 47, 48, 55 | Share Capital Rules 4, 9.',
      juniorAngle:
        'Remember Sec 47(2): If preference dividend remains unpaid for **2 years or more**, Preference Shareholders automatically gain voting rights on ALL resolutions placed before the company!',
      seniorAngle:
        'Note the 2015 Private Company exemption: Sec 43 & Sec 47 do NOT apply to a Private Company if its MOA/AOA expressly provides otherwise—allowing complete structuring flexibility for PE/VC preference terms (CCPS)!',
      redFlags:
        'Quoting the old 26% paid-up capital cap or 3-year profit track record for DVRs; forgetting that 2-year unpaid preference dividend triggers full voting rights u/s 47(2).'
    },
    freeSource: 'MCA Sec 43, 47, 48, 55 & Share Capital Rules 2014'
  },
  {
    id: 'CA-41',
    category: 'Companies Act & Rules',
    subtopic: 'Calls, Forfeiture of Shares, Stock Split & Consolidation (Sec 49-51, 61)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Corporate Secretarial / Listed RTA',
    interviewerPrompt:
      'Explain the statutory rules for making Calls (Sec 49), Calls-in-Advance (Sec 50), Forfeiture of Shares (Table F), and Sub-Division (Stock Split) vs Consolidation of Shares (Sec 61).',
    followUps: [
      'Does a shareholder who pays Calls-in-Advance u/s 50 get extra voting rights?',
      'Does re-issue of forfeited shares constitute an allotment requiring Form PAS-3?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 49, 50, 51, 61(1)(b)-(e), 64 of Companies Act, 2013; Schedule I Table F (Reg 13-35); SEBI LODR Reg 29, 30, 42; Form SH-7.',
      stepByStep: [
        '1. Uniform Calls (Sec 49): Calls on shares of the same class must be made on a UNIFORM basis on all shares within that class.',
        '2. Calls-in-Advance (Sec 50): Accepted ONLY if authorized by AOA; carries NO voting rights u/s 50(2) until actually called up; company may pay interest up to 12% p.a. (Table F Reg 18) and dividend proportionally ONLY if AOA allows u/s 51!',
        '3. Forfeiture of Shares (Table F Reg 28-35): If member defaults on call -> serve >= 14 days notice warning of forfeiture -> Board Resolution forfeiting shares -> update Register of Members. Re-issue of forfeited shares is a **sale of existing shares**, NOT a fresh allotment (so NO PAS-3 required, though Listed Cos follow Exchange/ICDR norms!).',
        '4. Stock Split (Sub-division) vs Consolidation (Sec 61(1)(b)/(d)): Check AOA authorization -> Board Resolution -> Ordinary Resolution (if consolidation changes voting % of members, NCLT approval u/s 61(1)(b) proviso is mandatory!) -> File Form SH-7 within 30 days (+ for Listed Cos: Reg 29/30/42 + new ISIN from NSDL/CDSL!).'
      ],
      amendments: [
        {
          topic: 'NCLT Approval Check on Consolidation Altering Voting % (Sec 61(1)(b) Proviso)',
          earlier: 'Under 1956 Act, consolidation & division of shares did not require tribunal sanction.',
          now: 'Sec 61(1)(b) Proviso mandates prior NCLT approval if any consolidation & division results in changes in the voting percentage of shareholders!'
        }
      ],
      summary:
        'Calls must be uniform (Sec 49); Calls-in-Advance carry NO voting rights (Sec 50); Forfeiture needs >=14 days notice + BR, and re-issue is NOT an allotment (no PAS-3); Stock Split/Consolidation uses Ordinary Resolution + SH-7 (30 days), needing NCLT approval ONLY if consolidation alters voting %.',
      statutoryBasis:
        'Sec 49-51, 61, 64 | Table F Reg 13-35 | Form SH-7.',
      juniorAngle:
        'Remember: For a Stock Split (e.g., Rs. 10 face value split into 5 shares of Rs. 2), Authorized Share Capital total rupee value doesn\'t change—only number of shares changes via SH-7!',
      seniorAngle:
        'Before a Listed Co executes a Stock Split, verify ESOP adjustments under SEBI SBEB 2021 and check whether share price/lot rules create fractional shares (handle via Trust/sale mechanics cleanly).',
      redFlags:
        'Filing PAS-3 on re-issue of forfeited shares; giving voting rights on Calls-in-Advance; missing NCLT trigger when consolidation alters voting %.'
    },
    freeSource: 'MCA Sec 49-51, 61, 64 & Schedule I Table F'
  },
  {
    id: 'CA-42',
    category: 'Companies Act & Rules',
    subtopic: 'Statutory Registers, Place of Keeping & Beneficial Interest (Sec 88, 89, 94)',
    level: 'Junior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / Listed MNC / Secretarial Audit',
    interviewerPrompt:
      'Explain the mandatory Statutory Registers u/s 88, when Registers & Annual Returns can be kept outside the Registered Office u/s 94, and the exact compliance when Legal Ownership and Beneficial Ownership of shares differ (Sec 89 MGT-4/5/6).',
    followUps: [
      'Can a company keep its Register of Members in another city in India where only 8% of shareholders reside?',
      'Within how many days must Form MGT-6 be filed with the ROC?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 88, 89, 94 of Companies Act, 2013; Rules 3-9, 15 of Companies (Management and Administration) Rules, 2014; Forms MGT-1, MGT-2, MGT-3, MGT-4, MGT-5, MGT-6, MGT-14.',
      stepByStep: [
        '1. Maintain Sec 88 Registers: MGT-1 (Members — update within 7 days of allotment/transfer), MGT-2 (Debenture/other security holders), MGT-3 (Foreign Register if overseas holders — file MGT-3 notice to ROC within 30 days of opening/closing). Preserve MGT-1 permanently; MGT-2 for 8 years after redemption.',
        '2. Keep Registers Outside RO (Sec 94(1) Proviso): Permitted ONLY at another place in India where **more than 1/10th (10%)** of total members reside -> pass **Special Resolution** -> file MGT-14 + give advance copy of proposed SR to ROC (note: advance copy requirement was relaxed/removed by 2017 Amendment!).',
        '3. Beneficial Interest Declarations (Sec 89 & Rule 9): Whenever Registered Owner (legal holder, e.g. holding company\'s nominee shareholder in a WOS!) differs from Beneficial Owner -> Registered Owner files **MGT-4** and Beneficial Owner files **MGT-5** with the company within **30 days**.',
        '4. Company Action on MGT-4/MGT-5: Note in MGT-1 Register AND file **Form MGT-6** with ROC within **30 days** of receipt of declarations; failure bars Beneficial Owner from enforcing rights u/s 89(8)!',
        '5. Appoint Designated Person (Rule 9(4)-(8), Oct 2023): Every company must designate a person (CS / MD / Director) responsible for furnishing SBO/Beneficial Interest info to ROC and report it in MGT-7!'
      ],
      amendments: [
        {
          topic: 'Mandatory Designated Person for Beneficial Interest (Rule 9 Amendment, Oct 27, 2023) & Definition of Beneficial Interest (2017)',
          earlier: 'No formal Designated Person existed u/r 9, and Sec 89 lacked an explicit definition of "beneficial interest" (covering dividend/voting rights).',
          now: 'Sec 89(10) broadly defines "beneficial interest" as direct/indirect right to exercise share rights or receive dividend; Oct 2023 Rule 9(4) mandates designating CS/KMP/Director to report SBO/Sec 89 info to ROC (reported in Annual Return)!'
        }
      ],
      summary:
        'Sec 88 requires MGT-1/MGT-2; Sec 94 allows keeping registers in another Indian city where >10% members reside via Special Resolution. Sec 89 nominee shareholding (e.g., 1 nominee share in WOS!) needs MGT-4 + MGT-5 (30 days) -> company files MGT-6 (30 days).',
      statutoryBasis:
        'Sec 88, 89, 94 | Management Rules 3-9, 15 | Forms MGT-1 to MGT-6, MGT-14.',
      juniorAngle:
        'Classic WOS incorporation check: If a holding company holds 99.99% and 1 share is in an individual nominee\'s name to satisfy the 2-member/7-member rule, ALWAYS file MGT-4/MGT-5/MGT-6 within 30 days!',
      seniorAngle:
        'Verify Sec 94 inspection rights: Members/security holders inspect registers free during business hours; outsiders pay prescribed fee (max Rs. 50/inspection) — except Rule 14(3) restricts copying personal email/PAN/phone details!',
      redFlags:
        'Forgetting MGT-4/5/6 for the 1 nominee shareholder in a Wholly-Owned Subsidiary; allowing Sec 94 shifting to a city with only 8% (<10%) members.'
    },
    freeSource: 'MCA Sec 88, 89, 94 & Management & Administration Rules 2014'
  },
  {
    id: 'CA-43',
    category: 'Companies Act & Rules',
    subtopic: 'Proxies, Corporate Representatives & Quorum Adjournment (Sec 103-113)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Listed Company / Secretarial Practice',
    interviewerPrompt:
      'Explain all statutory limits on Proxies (Sec 105 & MGT-11), Corporate Representatives (Sec 113), Quorum Adjournment (Sec 103), and Chairperson\'s Casting Vote (Sec 104 / SS-2).',
    followUps: [
      'Can a Proxy vote on a show of hands or participate via Video Conferencing (VC/OAVM)?',
      'Does a Corporate Representative appointed under Section 113 count toward Quorum?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 103, 104, 105, 107, 112, 113 of Companies Act, 2013; Rule 19 of Management & Administration Rules, 2014; Secretarial Standard-2 (SS-2); Form MGT-11.',
      stepByStep: [
        '1. Proxy Rules (Sec 105 & Rule 19): Member entitled to attend & vote may appoint a Proxy (Form MGT-11, stamped) at least **48 hours** before GM; Proxy CANNOT speak at meeting and CANNOT vote on show of hands (votes ONLY on Poll/e-voting at venue!); Proxy CANNOT act for > **50 members** AND holding > **10%** of total voting share capital (except a person holding >10% alone can appoint 1 proxy!).',
        '2. VC/OAVM Meeting Exception (MCA Circulars): In AGMs/EGMs held purely via VC/OAVM, **facility to appoint Proxy is NOT available** (except Sec 112/113 corporate/President representatives!).',
        '3. Corporate Representative (Sec 113): Body corporate member appoints representative via Board Resolution -> treated as member personally present (CAN speak, CAN vote on show of hands, CAN attend VC meetings, and **COUNTS toward Quorum**!).',
        '4. Quorum Adjournment (Sec 103(2)-(3)): If quorum absent within **30 minutes** of scheduled time -> GM stands adjourned to same day next week (same time/place) unless called by requisitionists u/s 100 (where meeting stands **CANCELLED**!). At adjourned meeting, if quorum absent within 30 mins -> members present constitute quorum (at least 2 for Public/Private except OPC!).',
        '5. Casting Vote (SS-2 / Table F): Chairperson has a second/casting vote ONLY IF authorized by AOA (in event of tie!).'
      ],
      amendments: [
        {
          topic: '50-Member / 10% Proxy Cap & VC Proxy Suspension (Sec 105 & MCA VC Circulars 2020-2025)',
          earlier: 'Under 1956 Act, one proxy holder could represent unlimited small shareholders, creating proxy-cornering at AGMs.',
          now: 'Rule 19(2) capped one proxy at max 50 members & <=10% share capital; and MCA VC/OAVM Circulars suspended physical proxies u/s 105 for virtual AGMs/EGMs while preserving Sec 112/113 corporate representatives.'
        }
      ],
      summary:
        'Proxy (MGT-11, 48 hrs prior): cannot speak, votes only on poll, max 50 members / <=10% voting capital, NOT allowed in VC GMs, NOT counted in Quorum. Sec 113 Corporate Representative: counts in Quorum, can speak & attend VC! Adjourned GM for lack of quorum = next week same day (Requisitioned EGM = CANCELLED!).',
      statutoryBasis:
        'Sec 103, 104, 105, 112, 113 | Management Rule 19 | SS-2 | Form MGT-11.',
      juniorAngle:
        'Remember: Proxy instruments can be inspected by any member during 24 hours before GM till conclusion, provided 3 days written notice is given u/s 105(8)!',
      seniorAngle:
        'In a closely contested 50:50 JV deadlock, check AOA carefully before relying on Chairperson\'s casting vote—many PE/JV AOAs explicitly delete Table F\'s casting vote clause!',
      redFlags:
        'Counting Proxies toward Quorum; forgetting that a Requisitioned EGM u/s 100 gets CANCELLED (not adjourned!) if quorum fails within 30 minutes.'
    },
    freeSource: 'MCA Sec 103-113 & ICSI SS-2'
  },
  {
    id: 'CA-44',
    category: 'Companies Act & Rules',
    subtopic: 'NFRA (Sec 132), Internal Audit (Sec 138) & Cost Audit (Sec 148)',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 Assurance / Listed MNC',
    interviewerPrompt:
      'Explain the jurisdiction and powers of NFRA (Sec 132), the exact applicability thresholds for Internal Audit (Sec 138), and when Cost Records & Cost Audit (Sec 148) apply.',
    followUps: [
      'Can a Company Secretary in Practice or an employee of the company be appointed as Internal Auditor u/s 138?',
      'Which e-forms are filed for Cost Auditor appointment and Cost Audit Report?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 132, 138, 148 of Companies Act, 2013; NFRA Rules, 2018; Rule 13 of Companies (Accounts) Rules, 2014; Companies (Cost Records and Audit) Rules, 2014; Forms NFRA-1, NFRA-2, CRA-2, CRA-3, CRA-4, MGT-14.',
      stepByStep: [
        '1. NFRA (Sec 132 & NFRA Rules 2018): Oversees auditors of Listed Cos, Unlisted Public Cos (PSC >= 500 Cr OR TO >= 1,000 Cr OR Loans/Deb/Dep >= 500 Cr), Insurance/Banking/Electricity cos, and specified Foreign Subsidiaries! Power to investigate professional misconduct & debar CAs/Audit Firms for 6 months to 10 years + heavy fines (min Rs. 1L / 5L, up to 5x/10x fees!).',
        '2. Internal Auditor (Sec 138 & Accounts Rule 13): Mandatory for: (a) Every Listed Co; (b) Unlisted Public Co (PSC >= 50 Cr OR TO >= 200 Cr OR Bank/PFI Loans > 100 Cr OR Deposits >= 25 Cr); (c) Private Co (TO >= 200 Cr OR Bank/PFI Loans > 100 Cr). Who can be appointed: CA, Cost Accountant, OR **such other professional (including CS or employee!)** as Board decides!',
        '3. Cost Records & Cost Audit (Sec 148): Cost Records (CRA-1) apply if company is in specified Table A (Regulated) or Table B (Non-Regulated) sectors AND overall turnover >= **Rs. 35 Crore** in preceding FY. Cost Audit (CRA-3 -> Board -> CRA-4 within 30 days) applies if overall turnover >= **Rs. 50 Cr** (Regulated) / **Rs. 100 Cr** (Non-Regulated) AND individual product turnover >= **Rs. 25 Cr / Rs. 35 Cr**!',
        '4. Appoint Cost Auditor within 180 days of FY commencement (Board on Audit Committee recommendation; remuneration ratified by members!) and file **Form CRA-2** within 30 days of Board Meeting (or 180 days from FY start, earlier).'
      ],
      amendments: [
        {
          topic: 'Operationalization of NFRA & Form NFRA-2 Annual Return (2018-2019)',
          earlier: 'Auditor discipline was handled exclusively by ICAI self-regulation under Chartered Accountants Act, 1949.',
          now: 'NFRA constituted u/s 132 in Oct 2018 taking over exclusive oversight & debarment power for auditors of Listed & Large Public Interest Entities; audit firms file Form NFRA-2 annually by Nov 30.'
        }
      ],
      summary:
        'NFRA (Sec 132) regulates auditors of Listed & large PIEs (500/1000/500 Cr). Internal Audit (Sec 138) can be done by CA/CMA/other professional incl. CS or employee. Cost Audit (Sec 148) triggers at Rs. 50 Cr/25 Cr (Regulated) or Rs. 100 Cr/35 Cr (Non-Regulated) via CRA-2 (30 days) & CRA-4 (30 days).',
      statutoryBasis:
        'Sec 132, 138, 148 | NFRA Rules 2018 | Accounts Rule 13 | Cost Audit Rules 2014 | Forms CRA-2, CRA-4, NFRA-2.',
      juniorAngle:
        'Remember: MGT-14 must be filed within 30 days of Board Resolution appointing BOTH Internal Auditor and Secretarial Auditor (for Public Companies u/s 179(3) + Rule 8)!',
      seniorAngle:
        'Notice that Statutory Auditor CANNOT be appointed as Internal Auditor (barred u/s 144(b)!); Cost Audit is exempted for companies whose export revenue > 75% of total revenue or operating from SEZ!',
      redFlags:
        'Saying only a CA can be Internal Auditor u/s 138 (even an employee or CS can be appointed!); forgetting CRA-2 180-day outer limit and member ratification of Cost Auditor fee.'
    },
    freeSource: 'MCA Sec 132, 138, 148 & NFRA/Accounts/Cost Audit Rules'
  },
  {
    id: 'CA-45',
    category: 'Companies Act & Rules',
    subtopic: 'Statutory Auditor Disqualifications, Prohibited Services & Removal (Sec 140, 141, 144)',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 Assurance / Law Firm',
    interviewerPrompt:
      'What are the key disqualifications of a Statutory Auditor under Section 141(3), which services are strictly prohibited under Section 144, and what is the step-by-step process to REMOVE an Auditor before expiry of term under Section 140(1)?',
    followUps: [
      'What is the ceiling on number of company audits per CA partner under Section 141(3)(g)?',
      'Can a company remove its Statutory Auditor via Special Resolution alone without Central Government (RD) approval?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 139, 140(1), 141(3), 144 of Companies Act, 2013; Rule 10 of Audit & Auditors Rules, 2014; Forms ADT-2, MGT-14.',
      stepByStep: [
        '1. Check Sec 141(3) Disqualifications: Body corporate (except LLP!); officer/employee of company; partner/employee of officer/employee; holding ANY security in Co/Sub/Holding/Associate (relative may hold <= Rs. 1,00,000 face value!); indebtedness > **Rs. 5,00,000**; guarantee > **Rs. 1,00,000**; business relationship with Co/Sub/Holding/Associate; convicted of fraud (<10 yrs); providing Sec 144 prohibited services; holding > **20 company audits** per person (excl. OPC, Dormant, Small Cos, & Pvt Cos with PSC < Rs. 100 Cr!).',
        '2. Enforce Sec 144 Prohibited Services: Statutory Auditor CANNOT render (directly or through network/associate entity) accounting/book-keeping, internal audit, design/implementation of financial IT systems, actuarial, investment advisory/banking, outsourced financial services, or management services!',
        '3. Remove Statutory Auditor Before Expiry (Sec 140(1) & Rule 7): (a) Board Resolution proposing removal -> (b) Apply to Central Government (**Regional Director**) in **Form ADT-2** within 30 days of Board Resolution -> (c) Obtain RD prior approval -> (d) Convene General Meeting within **60 days** of RD approval (giving auditor reasonable opportunity of being heard!) -> (e) Pass **Special Resolution** -> file MGT-14 (30 days) & appoint new auditor (ADT-1).'
      ],
      amendments: [
        {
          topic: 'Private Company < Rs. 100 Cr Excluded from 20-Audit Cap (MCA Notification June 5, 2015)',
          earlier: 'The 20-company audit ceiling u/s 141(3)(g) counted ALL private companies, rapidly exhausting partner limits.',
          now: 'MCA 2015 exemption excluded OPCs, Dormant Companies, Small Companies, AND Private Companies with Paid-up Share Capital < Rs. 100 Crore from the 20-audit ceiling!'
        }
      ],
      summary:
        'Auditor disqualifications u/s 141(3): zero self securities (relative <= Rs. 1L), debt <= Rs. 5L, guarantee <= Rs. 1L, max 20 audits (excl. OPC/Small/Dormant/Pvt <100 Cr PSC). Sec 144 bans accounting, internal audit & management services. Early removal u/s 140(1) requires BR -> RD approval (ADT-2) -> GM within 60 days -> Special Resolution.',
      statutoryBasis:
        'Sec 140(1), 141(3), 144 | Audit Rules 7, 10 | Forms ADT-2, MGT-14.',
      juniorAngle:
        'Note: Auditor\'s automatic re-appointment at AGM fails u/s 139(9) if retiring auditor becomes disqualified or gives unwillingness; special notice u/s 140(4) is needed to appoint someone other than retiring auditor!',
      seniorAngle:
        'Always vet Big 4/Audit firm non-audit fee engagements (like tax/TP/due diligence/IT consulting) against Sec 144 & SEBI LODR before onboarding—a single prohibited IT or internal audit mandate invalidates the statutory audit!',
      redFlags:
        'Trying to pass a Special Resolution to remove an auditor BEFORE getting Regional Director approval in ADT-2 (RD prior approval is mandatory u/s 140(1)!); forgetting the Rs. 1L/Rs. 5L/Rs. 1L limits.'
    },
    freeSource: 'MCA Sec 139-144 & Audit and Auditors Rules 2014'
  },
  {
    id: 'CA-46',
    category: 'Companies Act & Rules',
    subtopic: 'Key Managerial Personnel (Sec 203) & Whole-Time CS (Rule 8A)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Corporate Secretarial / Big 4 / MNC',
    interviewerPrompt:
      'Which companies must appoint Whole-Time KMPs (Sec 203) and specifically a Whole-Time Company Secretary (Rule 8A)? Can a KMP hold office in another company, and within how many months must a KMP vacancy be filled?',
    followUps: [
      'What is the paid-up share capital threshold under amended Rule 8A for appointing a Whole-Time CS in a Private Company?',
      'Can the same person be Chairperson and Managing Director/CEO simultaneously under Section 203?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 2(51), 203, 205 of Companies Act, 2013; Rules 8 & 8A of Companies (Appointment and Remuneration of Managerial Personnel) Rules, 2014; Forms DIR-12, MR-1, MGT-14.',
      stepByStep: [
        '1. Test Full KMP Trio (Sec 203 & Rule 8 — MD/CEO/Manager + CS + CFO): Mandatory for EVERY Listed Company and EVERY Public Company having Paid-up Share Capital >= **Rs. 10 Crore**.',
        '2. Test Whole-Time CS Only (Rule 8A): Mandatory for EVERY Private Company (and Public Co) having Paid-up Share Capital >= **Rs. 10 Crore**!',
        '3. Check Chairperson / MD Separation (Sec 203(1) Proviso): An individual CANNOT be both Chairperson and MD/CEO simultaneously unless AOA permits OR company carries on single business (note SEBI\'s voluntary separation push for Top 500!).',
        '4. Enforce Whole-Time Restriction (Sec 203(3)): Whole-time KMP CANNOT hold office in more than ONE company at a time EXCEPT in its **Subsidiary Company** (and may be a non-executive director in any company with Board permission!). Note: MD/Manager can be MD in max 2 companies with UNANIMOUS Board consent u/s 203(3) 2nd proviso.',
        '5. Fill Casual Vacancy (Sec 203(4)): Board MUST fill any KMP vacancy within **6 MONTHS** from the date of vacancy (note: in Listed Cos, LODR Reg 6(1A) restricts Compliance Officer vacancy to **3 MONTHS**!).',
        '6. File DIR-12 (30 days) for all KMPs + MR-1 (60 days) for MD/WTD/Manager + MGT-14 (30 days for Public Cos u/s 179(3)).'
      ],
      amendments: [
        {
          topic: 'Rule 8A Threshold Raised from Rs. 5 Cr to Rs. 10 Cr (Jan 2020) & LODR 3-Month CO Cap (2023)',
          earlier: 'Rule 8A required a Whole-Time CS in Private/Public companies with Paid-up Capital >= Rs. 5 Crore, and Listed Cos relied on 6-month Sec 203(4) clock for Compliance Officer too.',
          now: 'Rule 8A raised the Whole-Time CS threshold to Paid-up Capital >= Rs. 10 Crore (w.e.f. April 1, 2020); and SEBI LODR Reg 6(1A) (June 2023) mandated filling Compliance Officer vacancy within **3 MONTHS** (must be a Whole-Time CS in employment, 1 level below Board under Dec 2024 clarification!).'
        }
      ],
      summary:
        'Full KMP trio (MD/CEO, CS, CFO) = Listed & Public Cos >= Rs. 10 Cr PSC; Whole-Time CS (Rule 8A) = Private Cos >= Rs. 10 Cr PSC. KMP can work in 1 subsidiary simultaneously. Vacancy limit = 6 months u/s 203(4) (but 3 months for Listed Compliance Officer u/r 6(1A)!).',
      statutoryBasis:
        'Sec 203, 205 | Appointment Rules 8, 8A | LODR Reg 6(1A) | Forms DIR-12, MR-1, MGT-14.',
      juniorAngle:
        'Remember: Form MR-1 is required ONLY for MD, WTD, or Manager—NOT for CS or CFO (CS/CFO only need DIR-12 + MGT-14 if Public Co)!',
      seniorAngle:
        'Note Dec 2024 LODR Reg 6(1) update: Compliance Officer of a listed entity must be in whole-time employment, NOT more than one level below the Board of Directors, and designated as KMP!',
      redFlags:
        'Quoting Rs. 5 Cr for Rule 8A (raised to Rs. 10 Cr in 2020!); filing MR-1 for a Company Secretary; using 6 months for a Listed Compliance Officer vacancy (now 3 months u/r 6(1A)!).'
    },
    freeSource: 'MCA Sec 203, 205, Rule 8A & SEBI LODR Reg 6(1A)'
  },
  {
    id: 'CA-47',
    category: 'Companies Act & Rules',
    subtopic: 'Financial Assistance Prohibition (Sec 67) & OPC Contracts (Sec 193)',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Tier-1 Law Firm / Big 4 M&A',
    interviewerPrompt:
      'In an Acquisition / Leveraged Buyout (LBO), can a target Public Company give a loan or guarantee to a buyer to buy its own shares under Section 67? What are the statutory exceptions, and how do Private Companies differ?',
    followUps: [
      'Can a Public Company fund an Employee Welfare Trust to buy its own shares under Section 67(3)?',
      'What must an OPC do under Section 193 when it enters into a contract with its sole member who is also a director?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 67, 193 of Companies Act, 2013; Rule 16 of Share Capital & Debentures Rules, 2014; MCA Exemption Notification (June 5, 2015).',
      stepByStep: [
        '1. Capital Reduction / Purchase Bar (Sec 67(1)): No company limited by shares/guarantee can buy its own shares unless resulting in Capital Reduction u/s 66 (or Buyback u/s 68).',
        '2. Financial Assistance Bar (Sec 67(2)): NO **Public Company** shall give (directly or indirectly, by loan, guarantee, security, or otherwise) ANY financial assistance for purchase/subscription of its OWN shares or its Holding Company\'s shares (blocks classic debt-pushed LBOs!).',
        '3. Check Sec 67(3) Exceptions: (a) Lending by a Banking company in ordinary course; (b) Provision of money under a Scheme approved by Special Resolution for trustees/employees to purchase fully paid shares for employee benefit (Rule 16 — note employees excl. directors/KMPs up to 6 months salary, or SEBI SBEB Trust route!); (c) Loans to non-director/non-KMP employees up to 6 months salary/wages to buy fully paid shares beneficially.',
        '4. Private Company Exemption (2015 MCA Notification): Sec 67 does NOT apply to a Private Company if (a) no other body corporate has invested in its share capital, (b) borrowings from banks/PFIs/bodies corporate < twice its paid-up share capital OR Rs. 50 Cr (lower), AND (c) no subsisting default in repaying borrowings!',
        '5. OPC Contracts (Sec 193): When an OPC (except in ordinary course) contracts with its sole member who is also director -> record terms in writing/memorandum -> enter in Board Minutes -> notify ROC in **Form INC-20**? Wait—no, inform ROC within **15 days** of Board approval (no special form prescribed, filed via GNL-2/board minutes compliance!).'
      ],
      amendments: [
        {
          topic: 'Private Company Conditional Carve-Out from Sec 67 (MCA June 5, 2015)',
          earlier: 'Under Companies Act 2013 initially, ALL Private Companies were exempted from Sec 67(2) without conditions (unlike 1956 Act).',
          now: 'MCA 2015 Notification exempted Private Companies from Sec 67 ONLY IF they meet all 3 conditions (no body corporate shareholder, borrowings < 2x PSC or Rs. 50 Cr, and zero borrowing default)—so PE-backed or leveraged private companies STILL face Sec 67!'
        }
      ],
      summary:
        'Sec 67(2) prohibits Public Companies from giving loans/guarantees to fund purchase of their own or holding company\'s shares (except banking, ESOP Trust via SR u/r 16, or 6-month salary employee loans). Private Cos are exempt ONLY if zero corporate shareholders, low debt, and no default.',
      statutoryBasis:
        'Sec 67, 193 | Share Capital Rule 16 | MCA 2015 Exemption.',
      juniorAngle:
        'Check Rule 16 when structuring an unlisted ESOP Trust loan: requires Special Resolution + employee-only beneficiaries (excl. directors/KMPs under unlisted Rule 16!).',
      seniorAngle:
        'This is the #1 LBO structuring hurdle in India: because a Public Target (or a corporate-owned Private Target!) cannot pledge its assets to secure the buyer\'s acquisition loan u/s 67(2), buyers must merge Target into Acquirer post-acquisition via NCLT or use HoldCo NCDs!',
      redFlags:
        'Assuming ALL Private Companies are unconditionally exempt from Sec 67 (forgetting the "no body corporate shareholder" & debt conditions kill exemption for most MNC/PE subsidiaries!).'
    },
    freeSource: 'MCA Sec 67, 193 & Share Capital Rules Rule 16'
  },
  {
    id: 'CA-48',
    category: 'Companies Act & Rules',
    subtopic: 'Cross-Border Mergers (Sec 234 & FEMA Cross-Border Merger Regs)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Big 4 M&A / Tier-1 Law Firm / MNC',
    interviewerPrompt:
      'An Indian company wants to merge into a Delaware/Singapore foreign parent (Outbound Merger), or absorb its foreign subsidiary (Inbound Merger). Explain Section 234, Rule 25A, and RBI\'s FEMA (Cross Border Merger) Regulations, 2018—including "Deemed RBI Approval".',
    followUps: [
      'What happens if a foreign holding company merges into its Indian wholly-owned subsidiary—is NCLT always required or was a Fast-Track route introduced in 2024?',
      'In an Outbound Merger, what happens to the Indian company\'s office/assets in India?'
    ],
    answer: {
      sectionsInvolved:
        'Section 234 of Companies Act, 2013; Rule 25A of Companies (CAA) Rules, 2016 (amended Sept 2024); FEMA (Cross Border Merger) Regulations, 2018; Forms CAA-16.',
      stepByStep: [
        '1. Check Permitted Jurisdictions (Rule 25A & Schedule): Foreign company must be incorporated in a jurisdiction whose securities regulator is IOSCO/bilateral MOU member or central bank is BIS member (and NOT FATF non-cooperative/blacklist!).',
        '2. Obtain PRIOR RBI Approval (or Deemed RBI Approval): Under FEMA Cross Border Merger Regulations, 2018 (Reg 9), if the merger strictly complies with ALL FEMA conditions (valuation by Registered Valuer/foreign valuer per internationally accepted norms, ODI/LRS caps for Indian residents getting foreign shares, non-permitted Indian assets/borrowings disposed within 2 years!), RBI approval is **DEEMED GRANTED** (submit MD/CS compliance certificate with NCLT application!); otherwise prior RBI approval is mandatory.',
        '3. Check New 2024 Reverse-Flip Fast-Track Route (Rule 25A(5), Sept 2024): When a **Foreign Holding Company** merges into its **Indian Wholly-Owned Subsidiary**, BOTH entities obtain **prior RBI approval** AND the Indian WOS can use **Section 233 Fast-Track Merger** (RD route + CAA-16 declaration!) instead of lengthy NCLT Sec 230-232!',
        '4. For Standard Inbound/Outbound Merger (Sec 234 + Sec 230-232): Obtain Valuation Report -> Board approval -> apply to NCLT -> hold Member/Creditor meetings (75% in value) -> obtain NCLT sanction -> file INC-28.',
        '5. Post-Merger Cleanup: For Outbound merger, Indian office becomes a Branch Office of foreign entity (subject to FEMA Branch Office Regs); dispose of non-compliant assets/liabilities within 2 years.'
      ],
      amendments: [
        {
          topic: 'Fast-Track Reverse Flip (Foreign HoldCo into Indian WOS via Sec 233, Sept 9, 2024)',
          earlier: 'ALL cross-border mergers (even a foreign holding startup flipping back into its Indian WOS!) had to go through lengthy NCLT Sec 230-232 proceedings.',
          now: 'CAA Rules Amendment dated Sept 9, 2024 inserted Rule 25A(5): a Foreign Holding Company merging into its Indian WOS can now use **Sec 233 Fast-Track (Regional Director)** route with prior RBI approval & Form CAA-16 declaration!'
        }
      ],
      summary:
        'Sec 234 + Rule 25A permit Inbound & Outbound mergers with compliant jurisdictions. Meeting all FEMA Cross Border Merger Regs 2018 grants **Deemed RBI Approval** (2-yr cleanup window for non-compliant assets). Sept 2024 Rule 25A(5) lets Foreign HoldCos flip into Indian WOS via Sec 233 Fast-Track!',
      statutoryBasis:
        'Sec 234, 233 | CAA Rule 25A (amended Sept 2024) | FEMA Cross Border Merger Regs 2018 | Form CAA-16.',
      juniorAngle:
        'Remember Form **CAA-16**: mandatory declaration filed at Section 233 application stage confirming whether prior approval of Govt under Press Note 3 (land-bordering country) is required/obtained!',
      seniorAngle:
        'Beware of tax neutrality trap: Under Income Tax Act Sec 47(vi), Inbound mergers into an Indian company are generally tax-neutral, whereas **Outbound mergers** (Indian Co merging into Foreign Co) do NOT get Sec 47 capital gains exemption in India!',
      redFlags:
        'Saying Outbound mergers are prohibited (allowed u/s 234 since April 2017!); missing the Sept 2024 Reverse-Flip Fast-Track Rule 25A(5) amendment.'
    },
    freeSource: 'MCA Sec 234, CAA Rule 25A & RBI FEMA Cross Border Merger Regs 2018'
  },
  {
    id: 'CA-49',
    category: 'Companies Act & Rules',
    subtopic: 'Registered Valuers (Sec 247) & Valuation Triggers Across the Act',
    level: 'Both (Multi-Level)',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 Valuation & Deals / Law Firm',
    interviewerPrompt:
      'List all key provisions of the Companies Act, 2013 where a Registered Valuer report under Section 247 is mandatory—and distinguish where a CA/Merchant Banker valuation is required instead (FEMA vs Companies Act vs Income Tax).',
    followUps: [
      'Who can act as a Registered Valuer under Section 247, and what are the independence restrictions?',
      'Is a Registered Valuer report needed for a Rights Issue under Section 62(1)(a)?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 54, 62(1)(c), 192, 230, 232, 236, 247, 281, 305 of Companies Act, 2013; Companies (Registered Valuers and Valuation) Rules, 2017; FEMA NDI Rules 2019; SEBI ICDR Reg 166A.',
      stepByStep: [
        '1. Identify Mandatory Sec 247 Registered Valuer Triggers: (a) **Sec 62(1)(c) & Sec 42**: Preferential/Private Placement issue (except listed co pricing u/r 13(1) unless ICDR Reg 166A >5%/control triggers!); (b) **Sec 54**: Sweat Equity (both IP/value addition AND share price!); (c) **Sec 192**: Non-cash asset transactions with directors; (d) **Sec 230(2)(c)/(3) & 232**: M&A Schemes & Share Swap Ratios; (e) **Sec 236**: Minority squeeze-out purchase price; (f) **Sec 281/305 & IBC CIRP**: Liquidation/winding up asset valuation.',
        '2. Identify Where Companies Act RV is NOT Required: **Rights Issue** u/s 62(1)(a), **Bonus Issue** u/s 63, and **Buyback** u/s 68 (though FEMA valuation still applies if non-residents participate!).',
        '3. Map Cross-Law Valuer Differences (Huge Big 4 Interview Question!): Companies Act = **IBBI Registered Valuer** (Sec 247); FEMA NDI Rules = **CA / SEBI Merchant Banker / Cost Accountant** (DCF/internationally accepted method); Income Tax (Sec 56(2)/50CA) = **Merchant Banker (DCF)** or **CA** (NAV); SEBI ICDR Reg 166A = **Independent Registered Valuer**.',
        '4. Verify Appointment & Independence (Sec 247): Appointed by **Audit Committee** (or Board if no AC); must NOT have direct/indirect interest in asset valued during **3 years prior to or 3 years after** valuation!'
      ],
      amendments: [
        {
          topic: 'Mandatory IBBI Registered Valuer Regime (w.e.f. Feb 1, 2019) & ICDR Reg 166A (Jan 2022)',
          earlier: 'Any Chartered Accountant or Merchant Banker could issue Companies Act valuation reports (Rule 13/8 transitional window until Jan 31, 2019).',
          now: 'From Feb 1, 2019, ONLY an IBBI-registered valuer (registered under Securities/Financial Assets, Land & Building, or Plant & Machinery asset classes) can sign Companies Act valuations; and Jan 2022 ICDR added Reg 166A mandating Registered Valuer even for listed preferential issues >5% or control change!'
        }
      ],
      summary:
        'Registered Valuer (IBBI, appointed by Audit Committee/Board, 3-yr before/after independence) is mandatory for Sec 42/62(1)(c), Sec 54 Sweat Equity, Sec 192, Sec 230/232 Mergers, Sec 236, and ICDR Reg 166A (>5%/control)—NOT for Rights/Bonus/Buyback under Companies Act (where FEMA CA/MB rules may still apply).',
      statutoryBasis:
        'Sec 247 | Registered Valuers Rules 2017 | Sec 54, 62, 192, 230, 236 | ICDR Reg 166A.',
      juniorAngle:
        'When an MNC subsidiary issues shares u/s 42/62(1)(c) to its foreign parent, either hire an IBBI Registered Valuer who is ALSO a CA/CMA (so one dual-compliant report satisfies BOTH Companies Act & FEMA!) or get two aligned reports.',
      seniorAngle:
        'Check valuation report validity date carefully before dispatching PAS-4 or GM Notice—an outdated valuation based on stale financials gets challenged in ROC scrutiny and Tax audits.',
      redFlags:
        'Using an ordinary non-IBBI CA report for a Sec 62(1)(c) preferential issue; forgetting that Audit Committee (where present) appoints the Registered Valuer u/s 247(1)!'
    },
    freeSource: 'MCA Sec 247, Registered Valuers Rules 2017 & IBBI Valuer Portal (ibbi.gov.in)'
  },
  {
    id: 'CA-50',
    category: 'Companies Act & Rules',
    subtopic: 'Minority Squeeze-Out & Takeover of Dissenting Minority (Sec 235 & 236)',
    level: 'Senior CS',
    round: 'Round 3: Partner / Boardroom',
    firmFocus: 'Big 4 M&A / Tier-1 Law Firm',
    interviewerPrompt:
      'A PE/Strategic acquirer reaches 92% shareholding in an unlisted company (say after delisting) and wants to buy out the remaining 8% stubborn minority shareholders to make it 100% wholly-owned. Compare Section 235 vs Section 236 vs Section 66 Selective Capital Reduction.',
    followUps: [
      'Under Section 236, is the minority shareholder LEGALLY FORCED to sell their shares, or is it optional?',
      'Which route actually achieves a forced 100% squeeze-out cleanly in India?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 66, 230(11)-(12), 235, 236 of Companies Act, 2013; Rule 27 of CAA Rules, 2016; Precedents: Sandvik Asia, Cadbury India.',
      stepByStep: [
        '1. Section 235 (Compulsory Acquisition of Dissenting Minority under a Scheme/Contract): Acquirer makes offer to acquire shares of target -> approved within 4 months by holders of >= **90% in value** of shares (excl. shares already held by acquirer/subsidiary!) -> within 2 months after 4-month window, give notice to dissenting shareholders -> unless NCLT orders otherwise on application within 1 month, acquirer is ENTITLED & BOUND to acquire their shares (true compulsory squeeze-out!).',
        '2. Section 236 (Purchase of Minority Shareholding): Triggered when acquirer/PAC becomes registered holder of >= **90% of issued equity share capital** (by amalgamation, conversion, or otherwise) -> acquirer notifies company -> offers to buy remaining minority at Registered Valuer price (Rule 27: >= highest price paid in 12 months for unlisted, or SEBI formula for listed!) -> deposit funds in separate bank account for 1 year -> company acts as transfer agent & pays minority within 60 days.',
        '3. Catch in Section 236 (Major Law Firm Trap!): NCLAT (e.g., S. Ahamed Meeran v. Ronny George / recent precedents) scrutinized whether Sec 236 creates a *forced* squeeze-out when minority refuses—often Sec 236 acts as an exit offer right for minority rather than compulsory extinguishment if shares are demat/contested, whereas **Sec 66 Selective Capital Reduction** (cancelling 8% public shares at fair value via SR + NCLT, upheld in *Sandvik Asia* & *Cadbury India*) or **Sec 230(11) Takeover Offer** (if >=75% holds) achieves clean compulsory extinguishment!'
      ],
      amendments: [
        {
          topic: 'Sec 230(11)-(12) Takeover Offer for Unlisted Cos (Notified Feb 2020) & Demat Rules (Rule 27)',
          earlier: 'Only Sec 235, 236 & Sec 66 existed for minority buyouts in unlisted companies.',
          now: 'MCA notified Sec 230(11)-(12) & CAA Rules (Feb 3, 2020) allowing a >=75% shareholder in an unlisted company to make a NCLT-supervised Takeover Offer to acquire remaining shares at Registered Valuer price (excl. transfer of shares by contract/gift).'
        }
      ],
      summary:
        'Sec 235 (90% approval of fresh offer within 4 months -> 2m notice -> true forced acquisition of dissenters); Sec 236 (already >=90% holder offers Registered Valuer price via company); Sec 66 Selective Capital Reduction (SR + NCLT -> clean forced cancellation of minority shares at fair value).',
      statutoryBasis:
        'Sec 66, 230(11)-(12), 235, 236 | CAA Rule 27.',
      juniorAngle:
        'Remember: Under Sec 236(5), the company acts as a transfer agent for minority shares even if physical certificates aren\'t surrendered (cancelling old certificates and issuing new ones to acquirer!).',
      seniorAngle:
        'In Big 4 / Law Firm deals, compare Sec 66 Selective Reduction (most battle-tested for 100% squeeze-out after delisting) vs Sec 235 (works best during live acquisition bid before crossing 90%) vs Sec 230(11) (>=75%).',
      redFlags:
        'Confusing Sec 235 (requires 90% acceptance of a NEW offer excluding already-held shares!) with Sec 236 (triggered when you ALREADY hold >=90%!).'
    },
    freeSource: 'MCA Sec 66, 230(11), 235, 236 & CAA Rules 2016'
  },
  {
    id: 'CA-51',
    category: 'Companies Act & Rules',
    subtopic: 'Non-Cash Transactions (Sec 192), Loss of Office (Sec 191, 202) & MD Contracts (Sec 190)',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Big 4 / Listed MNC / Law Firm',
    interviewerPrompt:
      'A listed company wants to sell a luxury flat to its Managing Director in exchange for consulting IP/assets, and also pay Rs. 5 Crore severance compensation to an outgoing MD. What approvals are required under Sections 190, 191, 192, and 202?',
    followUps: [
      'Can a company pay compensation for loss of office to a Non-Executive Director?',
      'What happens if a company fails to maintain the Register/Contract of Employment with MD/WTD u/s 190?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 190, 191, 192, 202 of Companies Act, 2013; Rule 17 of Companies (Meetings of Board and its Powers) Rules, 2014; SEBI LODR Reg 26(6) & Reg 23; Form MGT-14.',
      stepByStep: [
        '1. Non-Cash Transaction with Director (Sec 192): Company CANNOT enter an arrangement to acquire/sell assets for non-cash consideration with its Director (or holding/sub/associate\'s director or connected person) WITHOUT **PRIOR Approval of Shareholders** in GM (and holding company\'s GM if director of holding co!) -> Notice MUST include Registered Valuer valuation of asset! (Also test Sec 188/LODR Reg 23 RPT!).',
        '2. Compensation for Loss of Office (Sec 202): Payable ONLY to **Managing Director, Whole-Time Director, or Manager** (NEVER to Non-Executive / Independent Directors!). Capped at unexpired residue of term OR **3 years**, whichever is shorter, calculated on average remuneration of 3 preceding years! Barred completely if director resigned voluntarily (except reconstruction/amalgamation), removed u/s 169, vacated u/s 167, or committed fraud/negligence.',
        '3. Loss of Office in Takeover / Undertaking Transfer (Sec 191): Director CANNOT receive any compensation in connection with transfer of undertaking/shares unless full particulars are disclosed to & approved by Shareholders in GM (Rule 17).',
        '4. Listed Entity Employee-Third-Party Compensation Ban (LODR Reg 26(6)): No employee/KMP/Director can enter profit-sharing/bonus agreement with ANY shareholder/third party without prior Board AND **Public Shareholders** approval!',
        '5. Contract of Employment with MD/WTD (Sec 190): Maintain copy of written contract (or written memorandum if unwritten) at Registered Office open to inspection by ANY member free of cost (exempt for Private Companies!).'
      ],
      amendments: [
        {
          topic: 'SEBI LODR Reg 26(6) Crackdown on Side-Agreements & Sec 191 Civil Penalty (2016-2019)',
          earlier: 'PE/acquirers occasionally paid undisclosed side-bonuses to outgoing listed company MDs/promoters, and Sec 191 carried nominal criminal fine.',
          now: 'LODR Reg 26(6) strictly bars ANY KMP/Director/Employee side-compensation agreement with shareholders/third parties without Board + Public Shareholder (majority of minority) approval; Companies Amendment 2019 converted Sec 191/192 defaults into swift ROC civil penalties.'
        }
      ],
      summary:
        'Sec 192 non-cash asset deal with Director needs PRIOR Shareholder approval + Registered Valuer report. Sec 202 severance compensation applies ONLY to MD/WTD/Manager (max unexpired term or 3 yrs, whichever shorter; never to NEDs or voluntary resignation). Sec 190 requires MD/WTD contract open for member inspection (Public Cos).',
      statutoryBasis:
        'Sec 190, 191, 192, 202 | Board Meetings Rule 17 | SEBI LODR Reg 26(6).',
      juniorAngle:
        'Do not forget: Sec 190 applies to ALL Public Companies—always keep executed MD/WTD employment agreements or Sec 190 memoranda neatly indexed at the Registered Office!',
      seniorAngle:
        'In M&A exits, check BOTH Sec 191 (shareholder disclosure/approval) AND LODR Reg 26(6) (public shareholder approval) before structuring any executive retention/deal-completion bonus.',
      redFlags:
        'Allowing Sec 202 loss-of-office compensation to a Non-Executive Director or an MD who resigned voluntarily; forgetting Registered Valuer notice disclosure u/s 192(2).'
    },
    freeSource: 'MCA Sec 190, 191, 192, 202 & SEBI LODR Reg 26(6)'
  },
  {
    id: 'CA-52',
    category: 'Companies Act & Rules',
    subtopic: 'Government Companies, Nidhi Companies & Producer Companies',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'PSU / Big 4 Govt Advisory / Secretarial Practice',
    interviewerPrompt:
      'How do Audit, Annual Report & Exemption rules differ for a Government Company (Sec 2(45), 139(5), 394)? Also briefly explain Nidhi Company (Sec 406) and Producer Company (Chapter XXIA) basics.',
    followUps: [
      'Who appoints the Statutory Auditor of a Government Company and within how many days of FY commencement?',
      'Which form must a Nidhi Company file for declaration of Nidhi status after incorporation?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 2(45), 139(5), 139(7), 143(5)-(7), 378A-378ZU (Chapter XXIA), 394-395, 406 of Companies Act, 2013; Nidhi Rules, 2014 (amended 2019 & 2022); Forms NDH-1, NDH-2, NDH-3, NDH-4.',
      stepByStep: [
        '1. Government Company (Sec 2(45)): >= **51%** of paid-up share capital (or total voting power where DVR exists) held by Central Govt, State Govt(s), or jointly (includes subsidiary of a Govt Co!).',
        '2. Govt Co Special Audit Rules: First Auditor appointed by **CAG** within 60 days of registration (else Board in next 30 days -> Members in EGM in 60 days u/s 139(7)); Subsequent Auditor appointed by **CAG** within **180 days** from commencement of FY (Sec 139(5)); CAG conducts supplementary audit within 60 days u/s 143(6); Annual Report laid before Parliament/State Legislature (Sec 394-395)!',
        '3. Nidhi Company (Sec 406 & Nidhi Rules 2014): Incorporated purely to cultivate thrift & savings among members (min paid-up equity Rs. 10L post-2022; >=200 members & Net Owned Funds >= Rs. 20L within 120 days!); MUST apply for CG declaration in **Form NDH-4** within 120 days of incorporation BEFORE accepting deposits; files NDH-1 (90 days), NDH-2 (extension), NDH-3 (half-yearly)!',
        '4. Producer Company (Chapter XXIA, inserted Feb 2021): Formed by >=10 primary producers (or >=2 producer institutions); hybrid of Company + Cooperative principles; **1 member = 1 vote**; retains Cooperative freedom on patronage bonus & limited return; covered u/s 446B lesser penalty shield!'
      ],
      amendments: [
        {
          topic: 'Nidhi Mandatory NDH-4 Approval Before Business (2022) & Producer Co Chapter XXIA (2021)',
          earlier: 'Nidhi companies could incorporate and immediately accept deposits before CG approval; Producer Companies remained governed by old 1956 Act Part IXA.',
          now: 'Nidhi Amendment Rules (Apr 2022) mandate public company with Rs. 10L capital + obtaining prior CG declaration in Form NDH-4 (within 120 days, >=200 members, Rs. 20L NOF) BEFORE raising deposits; Companies Amendment 2020 inserted Chapter XXIA (w.e.f. Feb 2021) modernizing Producer Companies!'
        }
      ],
      summary:
        'Govt Co (>=51% Govt capital): CAG appoints First Auditor (60 days) & Subsequent Auditors (180 days) + Parliament/Legislature tabling u/s 394. Nidhi Co: Public Co, Rs. 10L PSC, >=200 members & Rs. 20L NOF + mandatory NDH-4 approval before deposits. Producer Co: Chapter XXIA, 1-member-1-vote.',
      statutoryBasis:
        'Sec 2(45), 139(5)/(7), 143(5)-(7), 378A-378ZU, 394, 406 | Nidhi Rules | Forms NDH-1 to NDH-4.',
      juniorAngle:
        'Remember MCA\'s June 5, 2015 Government Company exemptions: Govt Cos are exempt from Sec 188 Shareholder voting (when dealing with another Govt Co), Sec 197 Managerial Remuneration, and Sec 152(6) rotational retirement (where wholly owned by Govt)!',
      seniorAngle:
        'In Govt Co / PSU IPOs or disinvestments, watch when PSU shareholding drops from >=51% to <51%: it loses Sec 2(45) Govt Co exemptions immediately (switching to normal AGM auditor appointment, Sec 197 caps, and full LODR compliance!).',
      redFlags:
        'Saying CAG appoints Government Co auditor at the AGM (CAG appoints directly within 180 days of FY start!); letting a new Nidhi accept deposits before NDH-4 approval.'
    },
    freeSource: 'MCA Sec 2(45), 139, 378A-378ZU, 394, 406 & Nidhi Rules'
  },
  {
    id: 'CA-53',
    category: 'Companies Act & Rules',
    subtopic: 'NCLT / NCLAT Appeals, Limitation & CG Condonation (Sec 420-433, 460)',
    level: 'Senior CS',
    round: 'Round 2: Scenario & Compliance',
    firmFocus: 'Law Firm / Big 4 Litigation Advisory',
    interviewerPrompt:
      'Explain the appeal timelines from NCLT to NCLAT (Sec 421) and NCLAT to Supreme Court (Sec 423), whether a Company Secretary can appear before NCLT/NCLAT (Sec 432), and how Section 460 Condonation of Delay by Central Government works.',
    followUps: [
      'Can NCLAT condone a delay beyond 45 + 45 = 90 days under Section 421?',
      'Which Form is used to apply to Central Government for Condonation of Delay u/s 460?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 420, 421, 422, 423, 432, 433, 460 of Companies Act, 2013; NCLT Rules, 2016; Form CG-1.',
      stepByStep: [
        '1. Appearance Rights (Sec 432): A party may appear in person OR authorize a **Chartered Accountant, Company Secretary, Cost Accountant** (in practice), Legal Practitioner, or other authorized person before **BOTH NCLT and NCLAT**!',
        '2. Rectification of NCLT Order (Sec 420(2)): NCLT may rectify any mistake apparent from record within **2 YEARS** from date of order (unless an appeal has already been filed!).',
        '3. Appeal to NCLAT (Sec 421): Within **45 DAYS** from receipt of copy of NCLT order (condonable by NCLAT for sufficient cause up to **+45 DAYS** max = 90 days outer cap!). Note: Consent orders (Sec 421(2)) are NOT appealable!',
        '4. Appeal to Supreme Court (Sec 423): Strictly on a **Question of Law** within **60 DAYS** from receipt of NCLAT order (condonable by SC up to **+60 DAYS** max!).',
        '5. Condonation of Delay by Central Govt (Sec 460): Where any application to Central Govt or document required to be filed with ROC is delayed beyond statutory time -> apply in **Form CG-1** stating reasons -> CG may condone delay (except where specific bar exists like Sec 77 CHG-1 >120 days which uses CHG-8 u/s 87!).'
      ],
      amendments: [
        {
          topic: 'Strict Statutory Condonation Caps (Sec 421 & 423 + Supreme Court Rulings)',
          earlier: 'Under Limitation Act Sec 5, courts sometimes condoned appeals indefinitely if "sufficient cause" was shown.',
          now: 'Supreme Court consistently holds that where a special statute fixes an outer condonation cap (45+45 days u/s 421; 60+60 days u/s 423; and 30+15 days under IBC Sec 61!), Sec 5 Limitation Act CANNOT extend beyond the outer statutory cap!'
        }
      ],
      summary:
        'PCS can appear before NCLT & NCLAT u/s 432. NCLT -> NCLAT appeal = 45 days (+45 days max condonation); NCLAT -> Supreme Court (Question of Law only) = 60 days (+60 days max). Sec 460 uses Form CG-1 for CG/ROC condonation.',
      statutoryBasis:
        'Sec 420-423, 432, 433, 460 | NCLT Rules 2016 | Form CG-1.',
      juniorAngle:
        'Remember Sec 422 expeditious disposal target: 3 months (extendable +90 days by President/Chairperson for reasons recorded in writing).',
      seniorAngle:
        'Never confuse **Sec 421 (Companies Act NCLAT appeal: 45 + 45 days)** with **Sec 61 of IBC (NCLAT insolvency appeal: 30 + 15 days)** — one of the most frequent trick follow-ups in Big 4/Law Firm interviews!',
      redFlags:
        'Saying PCS cannot appear before NCLAT; confusing Companies Act 45+45 days with IBC 30+15 days; thinking NCLAT can condone delay beyond 90 days.'
    },
    freeSource: 'MCA Sec 420-433, 460 & NCLT Rules 2016'
  },
  {
    id: 'CA-54',
    category: 'Companies Act & Rules',
    subtopic: 'Secretarial Standards (SS-1, SS-2, SS-3, SS-4) & Sec 118(10)',
    level: 'Junior CS',
    round: 'Round 1: Statutory & Technical',
    firmFocus: 'Big 4 / Secretarial Audit / Corporate CS',
    interviewerPrompt:
      'Which Secretarial Standards issued by ICSI are legally mandatory under Section 118(10), which are recommendatory, and what happens if a company\'s AOA conflicts with SS-1 or SS-2?',
    followUps: [
      'What is the penalty under Section 118(11) for non-compliance with Minutes/Secretarial Standards?',
      'Which companies are exempt from SS-1 and SS-2?'
    ],
    answer: {
      sectionsInvolved:
        'Sections 118(10), 118(11), 205(1)(b) of Companies Act, 2013; ICSI Secretarial Standards SS-1, SS-2, SS-3, SS-4.',
      stepByStep: [
        '1. Mandatory vs Recommendatory: Under Sec 118(10), EVERY company (except OPCs and Sec 8 Cos/specified exemptions) **SHALL observe Secretarial Standards** specified by ICSI and approved by Central Government: **SS-1 (Board Meetings)** and **SS-2 (General Meetings)** are **MANDATORY** (effective July 1, 2015; revised Oct 1, 2017 & April 1, 2024!). **SS-3 (Dividend)** and **SS-4 (Report of the Board of Directors)** are **RECOMMENDATORY**.',
        '2. Hierarchy When AOA vs Act vs SS Conflict: Companies Act ALWAYS overrides both AOA & SS. Where SS prescribes stricter procedural norms than AOA (e.g., 7+2 days notice or 15-day draft minutes circulation), SS applies—unless a specific Act/Rule provision grants exemption; if AOA is stricter than SS (e.g., 14 days Board notice in AOA), follow the stricter AOA!',
        '3. Check Exemptions: One Person Companies (OPC) having only 1 director are exempt from SS-1; Section 8 companies enjoy 2015 MCA exemption from Sec 118 (except minutes recorded within 30 days where AOA provides confirmation)!',
        '4. Note Sec 118(11) Penalty: Company = **Rs. 25,000**; every Officer in Default = **Rs. 5,000**; tampering with Minutes u/s 118(12) carries **imprisonment up to 2 years + fine Rs. 25,000 to Rs. 1,00,000**!'
      ],
      amendments: [
        {
          topic: 'Revised SS-1 & SS-2 Effective April 1, 2024 (MCA-Approved ICSI Update)',
          earlier: '2017 editions of SS-1 & SS-2 referenced Rule 4 restricted VC items and pre-2020 notice/director rules.',
          now: 'Revised SS-1 & SS-2 effective **April 1, 2024** aligned with Rule 4 VC omission, clarified electronic signing/maintenance of Minutes Books (timestamped digital signature!), and harmonized MCA/SEBI timelines.'
        }
      ],
      summary:
        'SS-1 (Board) & SS-2 (GM) are MANDATORY u/s 118(10) (revised April 1, 2024); SS-3 (Dividend) & SS-4 (Board Report) are RECOMMENDATORY. Sec 118(11) penalty = Rs. 25,000 (Co) & Rs. 5,000 (Officer); tampering u/s 118(12) carries up to 2 years jail.',
      statutoryBasis:
        'Sec 118(10)-(12), 205 | ICSI SS-1, SS-2 (2024), SS-3, SS-4.',
      juniorAngle:
        'Remember: Every page of Minutes Book must be **consecutively numbered**, each page **initialed or signed**, and the **last page dated and signed** by the Chairperson (with date & place of signing!).',
      seniorAngle:
        'During Secretarial Audit (MR-3), verify that electronic Minutes Books (if kept digitally) carry valid **Timestamped Digital Signatures** and audit-trail integrity per 2024 SS-1/SS-2!',
      redFlags:
        'Calling SS-3 or SS-4 mandatory under Sec 118(10); forgetting the April 1, 2024 revised SS-1/SS-2 alignment.'
    },
    freeSource: 'MCA Sec 118 & ICSI Secretarial Standards (icsi.edu)'
  }
];
