// SEBI Regulations for Listed Entity Compliances
// LODR 2015, PIT 2015, SAST 2011, ICDR 2018, Buyback 2018, SBEB 2021, Delisting 2021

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
      summary:
        'Para B events of Schedule III Part A are tested against quantitative materiality thresholds (lowest of: 2% of Turnover, 2% of Net Worth, or 5% of 3-year average PAT/loss). Disclosure deadlines: (1) Within 30 MINUTES of closure of Board Meeting for financial results, dividends, buyback, fundraising, bonus, etc.; (2) Within 12 HOURS for events emanating from WITHIN the listed entity; (3) Within 24 HOURS for events NOT emanating from within the listed entity (e.g., third-party litigation, regulatory orders, agreements by promoters under Para A Clause 5A).',
      statutoryBasis:
        'Regulation 30, 30(11), 30A & Schedule III Part A (Para A & Para B) of SEBI (LODR) Regulations, 2015 (as amended in July 2023 & Dec 2024); SEBI Master Circular on LODR.',
      juniorAngle:
        'Track the 3 clocks carefully: (a) 30 minutes from Board Meeting conclusion (note: 3 hours if Board meeting closes after normal trading hours but >3 hours before next trading day starts, per 2024 amendment!); (b) 12 hours (internal events like KMP resignation, key agreements); (c) 24 hours (external events like tax demand/SCN from authorities). Also remember Para A events (acquisition, fraud/default by KMP/promoter, resignation of auditor/ID, winding-up) are DEEMED material—NO materiality threshold test applies!',
      seniorAngle:
        'High-stakes compliance nuances: (1) Reg 30(11) Rumor Verification applies to Top 100 (and Top 250) listed entities—must confirm/deny/clarify market rumors reported in mainstream media within 24 hours of trigger of Material Price Movement (MPM), NOT automatically on every rumor! (2) Reg 30A: Promoters, directors, KMPs, senior management must inform the listed entity within 2 working days of agreements impacting management/control (even if listed entity is NOT a party!), and entity discloses within 24 hours; (3) Senior Management/KMP/Director must escalate potential events promptly under the Board-approved Materiality Policy so the CS/CEO/CFO can assess materiality objectively.',
      redFlags:
        'Applying the 2%/5% quantitative materiality test to Para A items (Para A items are ALWAYS material regardless of rupee amount!); quoting the old uniform "24 hours" deadline instead of the 30 min / 12 hr / 24 hr three-tier timeline.'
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
      summary:
        'LODR Reg 23 is vastly broader than Sec 188: (1) "Related Party" includes Sec 2(76), Ind AS 24 parties, AND any promoter/promoter group member or >=10% shareholder; (2) "RPT" includes ANY transfer of resources/services/obligations regardless of price, AND transactions with an unrelated third party if the purpose and effect is to benefit a related party; (3) A transaction between a subsidiary and an unrelated party (or another RP) exceeding 10% of the SUBSIDIARY\'s standalone turnover requires PRIOR approval of the listed parent\'s Audit Committee; (4) Material RPT (> Rs. 1,000 Cr OR 10% of annual consolidated turnover, whichever is LOWER) requires PRIOR shareholder approval where NO related party can vote to approve (whether RP to that transaction or not!).',
      statutoryBasis:
        'Regulation 2(1)(zb), 2(1)(zc), 23 of SEBI (LODR) Regulations, 2015; SEBI Circular on RPT Disclosure Formats (Industry Standards Forum RPT norms).',
      juniorAngle:
        'Checklist: (1) Only INDEPENDENT DIRECTORS on the Audit Committee can approve RPTs (Reg 23(2)); (2) Omnibus approval valid for max 1 financial year (capped at Rs. 1 Cr per transaction if details unavailable); (3) Half-yearly RPT disclosures to Stock Exchange on the SAME day as publication of financial results (Reg 23(9)); (4) Remember Brand Usage / Royalty payments to related parties exceeding 5% of annual consolidated turnover also trigger Material RPT shareholder approval (Reg 23(1A)).',
      seniorAngle:
        'Explain the critical traps: (a) Under Reg 23(4), NO related party shall vote TO APPROVE a material RPT resolution—whether the entity is a related party to that particular transaction or not! (Note: An RP CAN vote against, or abstain, but cannot vote in favor—contrast this with Sec 188 where only RPs cannot vote at all, and only if it is a Sec 188 contract!); (b) Exempted transactions under Reg 23(5): Transactions between two WOSs whose accounts are consolidated, or between holding & WOS (except when subsidiary is not WOS); (c) Under Dec 2024 LODR amendments, remuneration/sitting fees to directors/KMPs (if not material) and retail purchases on uniform terms get clearer exclusions, and ratification of RPTs up to Rs. 1 Cr within 3 months by Audit Committee IDs is permitted under strict conditions.',
      redFlags:
        'Saying only the concerned Related Party is barred from voting under Reg 23(4) (ALL related parties of the listed entity are barred from voting to approve!); forgetting the 10% standalone turnover trigger for subsidiary-level RPTs.'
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
      summary:
        'Under LODR Reg 17: Board must have >=50% Non-Executive Directors and at least 1 Woman Director (Top 1,000 entities: at least 1 Woman INDEPENDENT Director). If Chairperson is Non-Executive (and NOT a promoter or related to promoter/board/top management), at least 1/3rd IDs; if Executive Chairperson OR Non-Exec Chairperson who IS a promoter/related to promoter, at least 1/2 (50%) IDs! Top 2,000 entities need minimum 6 directors. Max listed directorships: 7 (and max 3 IDships if serving as WTD/MD in any listed entity). ID vacancy must be filled within 3 months.',
      statutoryBasis:
        'Regulations 17, 17A, 25 of SEBI (LODR) Regulations, 2015; Section 149 & Schedule IV of Companies Act, 2013.',
      juniorAngle:
        'Check: (1) Reg 17(1A): Non-Executive Director >=75 years needs SPECIAL Resolution (both initial appointment and continuation!); (2) Reg 17(1C): Any Board appointment/reappointment needs shareholder approval at NEXT general meeting OR within 3 months from date of appointment, whichever is earlier (and special rule for IDs u/r 25(2A): appointment/reappointment/removal of ID requires SPECIAL Resolution!); (3) Reg 17(2): At least 4 Board meetings a year, max gap 120 days; quorum (Top 2,000) is 1/3rd or 3 directors, whichever is higher, including at least 1 ID!',
      seniorAngle:
        'Key traps: (1) Under Reg 25(6) read with Reg 17(1E), any vacancy in the office of an ID (whether by resignation, removal, or expiry) must be filled within 3 months (even if the board still meets minimum ID ratio, unless board strength/ID threshold compliance without filling is specifically documented—safe compliance is always fill within 3 months, and note Reg 25(6) removes the old "next board meeting or 3 months whichever is later" loophole for IDs); (2) If an ID resigns, Schedule III Para A Clause 7B requires detailed reasons + confirmation from ID within 7 days that there are no other material reasons, and the ID faces a 1-year cooling-off period before becoming an ED/WTD in the listed entity, holding, subsidiary, or associate (Reg 25(11))!',
      redFlags:
        'Forgetting Top 2,000 quorum requires "3 directors (not 2!) including 1 ID"; missing the 3-month outer limit for shareholder ratification of director appointments under Reg 17(1C) and Special Resolution requirement for IDs under Reg 25(2A).'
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
      summary:
        'Sharing draft financial results (UPSI u/r 2(1)(n)) with external consultants must be strictly for "Legitimate Purpose" under the Board-approved policy (Reg 3(2A)). Before/upon sharing, they become "Insiders" and must receive due notice of confidentiality (Reg 3(2B)), AND the Compliance Officer must log the sender, recipient (with PAN/identifier), nature of UPSI, and timestamp into a tamper-proof Structured Digital Database (SDD) with audit trails, maintained internally (NOT outsourced, and NOT in Excel!).',
      statutoryBasis:
        'Regulations 2(1)(n), 3, 4, 5, 7, 9 & Schedule B of SEBI (Prohibition of Insider Trading) Regulations, 2015; SEBI SDD FAQs & Stock Exchange SDD Compliance Certificate.',
      juniorAngle:
        'Routine PIT duties: (1) Trading Window closes from end of every quarter until 48 hours after declaration of financial results (Schedule B Clause 4); (2) Maintain Designated Persons (DPs) list (Promoters, Directors, KMPs, functional heads, 2-level below CEO employees, material subsidiary employees, and their Immediate Relatives + Material Financial Relationships); (3) Pre-clearance threshold check per Code of Conduct; (4) Reg 7(2) continual disclosure (> Rs. 10 Lakh traded value in a calendar quarter) within 2 trading days to company -> 2 trading days to Exchange (now automated via System Driven Disclosures for equities/debt).',
      seniorAngle:
        'Catch the interviewer\'s traps: (1) Why NOT Excel? Reg 3(5) mandates SDD must be maintained internally with adequate internal controls, checks such as time-stamping and audit trails to ensure non-tampering—Excel is editable and fails SEBI/Exchange inspection; (2) SDD data must be preserved for at least 8 years (or longer if investigation is pending); (3) Contra-trade trap: Under Schedule B Clause 10, a Designated Person CANNOT execute a contra-trade (buy then sell, or sell then buy) within 6 months! Even as Compliance Officer, you can relax it only in exceptional circumstances (e.g., personal emergency) recorded in writing, AND any profits from an inadvertent contra-trade MUST be disgorged to SEBI Investor Protection and Education Fund (IPEF)! (4) Also check Trading Plan u/r 5 (2024 amended: cooling-off reduced from 6 months to 120 days!).',
      redFlags:
        'Saying SDD can be stored on a third-party cloud SaaS without internal database control or in Excel; allowing a contra-trade within 6 months casually; forgetting that ESOP exercise is exempt from contra-trade restrictions (though sale of ESOP shares triggers the 6-month clock for buying!).'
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
      summary:
        'YES—an Open Offer under Reg 3(2) MAY be triggered if gross acquisitions exceed 5%! Under SEBI SAST Reg 3(2), creeping acquisition is capped at 5% in a financial year on a GROSS basis (ignoring sales/disposals!), unless inter-se transfer between qualifying promoters complies with Reg 10(1)(a) exemption! Here: Promoter A bought 4% + Promoter C bought 2% (inter-se) + Promoter D bought 2% = 8% gross! Even if the 2% inter-se transfer qualifies for Reg 10(1)(a) exemption (reducing non-exempt gross acquisition to 4% + 2% = 6%), 6% STILL exceeds the 5% creeping limit!',
      statutoryBasis:
        'Regulations 3(1), 3(2), 3(3), 4, 10(1)(a), 29, 31 of SEBI (Substantial Acquisition of Shares and Takeovers) Regulations, 2011.',
      juniorAngle:
        'Key SAST thresholds: (1) Reg 3(1): Initial Open Offer trigger at >=25% voting rights; (2) Reg 3(2): >=25% to <75% (MPS cap) -> max 5% creeping per FY; (3) Reg 4: Acquisition of Control (triggers Open Offer regardless of shareholding %!); (4) Reg 29(1): Disclosure on crossing 5% within 2 working days; (5) Reg 29(2): Change of >=2% (for >=5% holders) within 2 working days; (6) Reg 31: Promoter Encumbrance (pledge, NDU, lien, negative lien!) disclosure within 7 working days (plus Reg 31(4) annual declaration within 7 working days of FY end).',
      seniorAngle:
        'Deep SAST nuances: (1) Reg 3(2) Explanation explicitly prohibits netting off sales against acquisitions ("gross acquisitions" rule); (2) Even an individual acquirer within a 25%+ promoter group triggers Reg 3(3) if their individual acquisition crosses 25% or 5% creeping! (3) Reg 10(1)(a) Inter-se Transfer Exemption requires: (a) transfer between immediate relatives, OR promoters named as promoters in shareholding pattern for >=3 years prior to transfer, OR group companies; (b) price NOT exceeding 25% above 60-day VWAP; (c) 4 working days PRIOR intimation to stock exchanges in Form Reg 10(5) and post-transfer report under Reg 10(6) (within 4 working days) & Reg 10(7) to SEBI (within 21 working days with fee).',
      redFlags:
        'Netting off Promoter B\'s 2% sale against purchases (4% - 2% + 2% = 4% is WRONG under SAST!); missing the 4 working days prior intimation requirement to claim Reg 10(1)(a) exemption.'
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
      summary:
        'Under Reg 16(1)(c), a "Material Subsidiary" is a subsidiary whose income OR net worth exceeds 10% of the consolidated income or net worth of the listed entity and its subsidiaries in the immediately preceding accounting year. However, the mandatory appointment of a listed entity\'s Independent Director on an unlisted subsidiary\'s board (Reg 24(1)) triggers ONLY at a higher threshold of >20% of consolidated income or net worth (and applies to BOTH Indian and foreign unlisted subsidiaries!).',
      statutoryBasis:
        'Regulations 16(1)(c), 24, 24A of SEBI (LODR) Regulations, 2015.',
      juniorAngle:
        'Remember the two percentages cleanly: (1) 10% threshold (Reg 16(1)(c) Material Subsidiary): Triggers (a) Policy for determining material subsidiaries on website; (b) Reg 24(5) Special Resolution needed to dispose of shares reducing holding <=50% or ceasing control (unless under Court/NCLT scheme); (c) Reg 24(6) Special Resolution needed to sell/dispose/lease >20% of material subsidiary\'s assets in a FY; (d) Reg 24A Secretarial Audit (MR-3) if incorporated in India. (2) 20% threshold (Reg 24(1)): Listed entity\'s ID must be on the Board of the unlisted material subsidiary (whether in India or abroad!).',
      seniorAngle:
        'Also recall general unlisted subsidiary obligations under Reg 24(2)-(4) that apply to ALL unlisted subsidiaries (even <10%!): (a) Listed entity\'s Audit Committee reviews financial statements, in particular investments made by unlisted subsidiary; (b) Minutes of Board meetings of unlisted subsidiary are placed at Board meeting of listed entity; (c) Statement of all "significant transactions and arrangements" (>10% of total revenues/expenses/assets/liabilities of that unlisted subsidiary) is periodically brought to listed entity\'s Board. Note: Reg 24(5)/(6) exemptions apply to transactions between two wholly-owned subsidiaries or under IBC resolution plans.',
      redFlags:
        'Saying Reg 24(1) ID appointment applies at 10% (it is 20%!), or saying it applies only to Indian subsidiaries (Reg 24(1) says "whether incorporated in India or not", whereas Reg 24A Secretarial Audit applies only to Material Unlisted Subsidiaries "incorporated in India"!).'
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
      summary:
        'Chapter V of SEBI (ICDR) 2018 requires: (1) Investor & Promoters must NOT have sold/transferred any equity shares during the 90 trading days preceding the Relevant Date (Reg 159); (2) Special Resolution (valid for allotment within 15 days of SR or statutory approval); (3) Relevant Date = 30 days prior to GM date; (4) Floor price (frequently traded shares): higher of 90-trading-day VWAP or 10-trading-day VWAP preceding Relevant Date (plus Registered Valuer report if change in control or >5% allotment!); (5) 25% upfront consideration for warrants, balance 75% within 18 months; (6) Lock-in: 18 months for Promoters (up to 20% of post-issue capital, excess 6 months) and 6 months for Non-Promoters.',
      statutoryBasis:
        'Chapter V (Regulations 158-170) of SEBI (ICDR) Regulations, 2018; Section 42 & 62(1)(c) of Companies Act, 2013; LODR Reg 28(1) In-principle approval.',
      juniorAngle:
        'Operational sequence: (1) Check all existing promoter holdings are 100% in DEMAT form (Reg 160(c)); (2) Obtain PCS Compliance Certificate confirming issue complies with ICDR and place it before shareholders & on website (Reg 163(2)); (3) Obtain In-principle approval from Stock Exchanges under LODR Reg 28(1) BEFORE allotment (apply on day of dispatching GM notice); (4) Ensure allotment completed within 15 days of SR (or 15 days from last statutory/regulatory approval); (5) File PAS-3, Listing Approval, and Trading Approval with lock-in confirmation from NSDL/CDSL.',
      seniorAngle:
        'Critical ICDR traps: (1) Under Reg 159(1), if ANY promoter or promoter group entity sold shares in the 90 trading days prior to Relevant Date, the ENTIRE promoter/promoter group becomes ineligible—not just the seller! (2) Watch out for Reg 166A: If the preferential issue results in allotment of >5% of post-issue fully diluted share capital to an allottee (or PACs), OR a change in control, a Valuation Report from an Independent Registered Valuer IS MANDATORY in addition to the 90/10-day VWAP formula, and AOA must expressly permit price determination by valuation report! (3) Compare with QIP (Chapter VI): QIP is only for QIBs, minimum 2/5 allottees, Relevant Date is Board/Committee opening date, and max 5% discount allowed to floor price.',
      redFlags:
        'Quoting the pre-2022 26-week/2-week pricing formula (now 90 trading days / 10 trading days!) or the old 3-year/1-year lock-in (now 18 months / 6 months!).'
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
      summary:
        'Under LODR Reg 31A(3), an outgoing promoter (along with persons related to them) CANNOT hold >10% of total voting rights, CANNOT exercise control directly/indirectly, CANNOT have special rights via shareholder agreement, and CANNOT be represented on the Board or act as KMP—both at the time of application AND for at least 3 years AFTER reclassification (except Board/KMP bar for 3 years post-reclassification).',
      statutoryBasis:
        'Regulation 31A of SEBI (LODR) Regulations, 2015 (including recent 2024 streamlining amendments).',
      juniorAngle:
        'Step-by-step workflow: (1) Outgoing promoter submits written request with rationale & confirmation of Reg 31A(3)(b) compliance; (2) Board reviews & records its views in next Board Meeting (or within 2 months); (3) Note Reg 30 disclosure within 24 hours of request receipt, Board views, Stock Exchange application, and Exchange approval; (4) Shareholder approval by Ordinary Resolution (promoter & related persons cannot vote—Note: Exempt if outgoing promoter + related persons hold <1% voting rights or if reclassification is via Resolution Plan / Open Offer takeover!); (5) Apply to Stock Exchanges within 30 days of shareholder approval (post-2024 streamlined timeline: Board NOC -> Exchange NOC -> Shareholder approval or vice versa per amended Reg 31A).',
      seniorAngle:
        'Watch the traps: (1) Under Reg 31A(3)(c), listed entity must NOT be in default of MPS (25%), trading must not be suspended, and entity must have no outstanding dues to SEBI/Stock Exchanges/Depositories; (2) What if the promoter entity was "wilful defaulter" or "fugitive economic offender"? Disqualified from reclassification! (3) Post-reclassification lock: For 3 years after reclassification, the reclassified person must STILL not hold >10% voting rights or special rights or act as KMP/Director—if they violate this, they automatically revert to Promoter status! (4) Check if an open offer / family settlement agreement exists—disclose under Reg 30A if it binds control.',
      redFlags:
        'Saying 12% shareholder can be reclassified (10% is the hard ceiling u/r 31A(3)(b)(i)!); forgetting that shareholder approval is NOT required if holding is <1% or pursuant to IBC/Open Offer.'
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
      summary:
        'Under SEBI Buyback Regulations (2023 Amendments), Open Market buybacks through Stock Exchanges are phased out completely from April 1, 2025, making Tender Offer the primary route! In a Tender Offer, 15% of the buyback securities (or entitlement %, whichever is higher) is reserved for "Small Shareholders" (holding shares worth <= Rs. 2 Lakh as on Record Date), and Board-approved buybacks up to 10% (capital + free reserves) or Shareholder SR buybacks up to 25% can be executed.',
      statutoryBasis:
        'SEBI (Buy-Back of Securities) Regulations, 2018 (as amended in Feb 2023); SEBI (Delisting of Equity Shares) Regulations, 2021 (including Fixed Price Delisting amendment 2024); SEBI (SBEB & Sweat Equity) Regulations, 2021.',
      juniorAngle:
        'Buyback & Delisting basics: (1) Tender Offer requires Escrow Account (25% up to Rs. 100 Cr + 10% above Rs. 100 Cr), Merchant Banker, Public Announcement within 2 working days of Board/SR approval, Letter of Offer within 2 working days of Record Date, Tendering period 5 working days; (2) Delisting (Reg 21): Successful only if promoter post-offer shareholding reaches >=90% of total issued shares (excluding custodians/trusts), via Reverse Book Building (RBB) OR the new 2024 Fixed Price Delisting route (at >=15% premium over floor price for frequently traded shares!).',
      seniorAngle:
        'Strategic insights: (1) Under SEBI SBEB 2021, secondary market acquisition of shares by an Employee Welfare Trust is capped (max 2% in a FY; total trust holding capped at 5% for ESOP/SAR/GEBS/RBS, 2% for Purchase Scheme) and requires separate shareholder approval; (2) Under Buyback Reg 24(i)(e), promoters CANNOT participate in an Open Market buyback, whereas they CAN participate in a Tender Offer if disclosed in Public Announcement; (3) Watch out for SAST Reg 10(4) Buyback Exemption: if a passive increase in promoter voting power crosses 25% or 5% creeping due to a buyback, it is exempt from Open Offer ONLY if the promoter reduces excess within 90 days OR did not vote in favor of the buyback resolution (specific Reg 10(4)(c) conditions apply!).',
      redFlags:
        'Recommending Open Market Stock Exchange buyback post-April 2025 without noting its sunset/phase-out; forgetting the SAST Open Offer trap if a promoter\'s % rises passively beyond 5% creeping or 25% during a buyback!'
    },
    freeSource: 'SEBI Buyback 2018, Delisting 2021 & SBEB 2021 Regulations (sebi.gov.in)'
  },
  {
    id: 'SEBI-10',
    category: 'SEBI Regulations',
    subtopic: 'LODR Routine Calendar, HVDLEs & Website Disclosures',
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
      summary:
        'Quarterly (within 21 days of quarter end, except Integrated Filing timelines post-Dec 2024): Reg 13(3) Investor Grievance, Reg 27(2) Corporate Governance Report, Reg 31(1)(b) Shareholding Pattern; Reg 33 Financial Results within 45 days (Q1-Q3) and 60 days (Q4/Annual). Half-yearly: Reg 23(9) RPTs on same day as financial results; Reg 40(9)/7(3) annual certificates (30 days of FY end). Annual: Reg 34 Annual Report (same day as AGM notice dispatch), Reg 24A ASCR (60 days of FY end). HVDLEs = entities with listed NCDs having outstanding value >= Rs. 500 Cr (upgraded to Rs. 1,000 Cr threshold proposals/recent amendments), attracting Reg 15-27 governance!',
      statutoryBasis:
        'Regulations 7, 13, 15(1A), 23, 24A, 27, 31, 33, 34, 46, 52, 62 of SEBI (LODR) Regulations, 2015; SEBI SOP Circular on Non-Compliance.',
      juniorAngle:
        'Master the exact days: (1) Reg 31 Shareholding Pattern: 21 days from quarter end; (2) Reg 27(2) CG Report: 21 days from quarter end; (3) Reg 13(3) Investor Complaints: 21 days from quarter end; (4) Reg 44(3) Voting Results: within 2 working days of conclusion of GM; (5) Reg 33 Results: 45 days (Q1-Q3), 60 days (Annual); (6) Note SEBI Dec 2024 Integrated Filing reform: combines Investor Complaints, CG Report, RPTs, and Shareholding/Results into Integrated Filing (Governance) within 30 days and Integrated Filing (Financial) within 45/60 days! (7) Website updates u/r 46 within 2 working days of change.',
      seniorAngle:
        'Explain SEBI SOP Circular consequences: Delays trigger automatic per-day monetary fines by Stock Exchanges (e.g., Rs. 2,000 to Rs. 5,000/day depending on regulation), followed by freezing of promoter/promoter group demat accounts if unpaid/uncured for >15 days, and eventually suspension of trading! Also know Reg 17(11) & Reg 34(2)(f) BRSR (Business Responsibility and Sustainability Report) mandatory for Top 1,000 listed entities (with BRSR Core reasonable/limited assurance for Top 150/250+).',
      redFlags:
        'Quoting 15 days for Reg 27(2) CG Report (it was changed from 15 to 21 days in 2021, and now streamlined into 30 days under Integrated Filing!); quoting 48 hours for Reg 44(3) Voting Results (changed to 2 WORKING days in 2021!).'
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
      summary:
        'NO—a listed entity cannot simply file "pre-occupation" and move on. Under SEBI Circular (CIR/CFD/CMD1/114/2019, incorporated in LODR Master Circular), if the auditor resigns within 45 days from the end of a quarter, they MUST issue the Limited Review/Audit Report for that quarter BEFORE resigning; if after 45 days, for that quarter AND the next quarter! Further, the auditor must sign Annexure A detailing exact reasons and confirming whether information was denied by management, and the Audit Committee must deliberate and give its views to Stock Exchanges.',
      statutoryBasis:
        'Regulation 30 read with Schedule III Part A Para A Clause 7A of SEBI (LODR) Regulations, 2015; SEBI Circular dated Oct 18, 2019 (Master Circular); Section 140(2) of Companies Act, 2013 (Form ADT-3 within 30 days).',
      juniorAngle:
        'Filings & timelines: (1) Disclose auditor resignation to Stock Exchange within 24 hours u/r 30 with detailed reasons (Schedule III Para A Clause 7A); (2) Obtain Annexure A format from resigning auditor; (3) Place before Audit Committee, obtain Audit Committee views, and submit to Exchange immediately (not later than 24 hours after AC meeting); (4) Auditor files Form ADT-3 with ROC within 30 days u/s 140(2); (5) Fill casual vacancy by Board within 30 days AND approve by shareholders in GM within 3 months of Board recommendation u/s 139(8)(i).',
      seniorAngle:
        'Boardroom crisis angle: Under the SEBI Circular, if the auditor has signed Limited Review for 3 quarters of a FY, they MUST issue the Audit Report for the full financial year before resigning! Moreover, if the auditor flags non-cooperation or restrictions on audit scope in Annexure A, Stock Exchanges and NFRA/SEBI immediately investigate. The CS must convene an urgent Audit Committee meeting, document management\'s full cooperation/responses, verify independence of the incoming auditor, and manage investor/proxy advisory communications.',
      redFlags:
        'Missing the 45-day rule (requiring limited review of current + next quarter if resigning after 45 days, or full FY audit if 3 quarters already signed!); forgetting ADT-3 (30 days) and Sec 139(8) casual vacancy GM ratification within 3 months.'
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
      summary:
        'Under Rule 19A of SCRR, 1957, if public shareholding falls below 25% post-listing (e.g., due to Open Offer), the promoter must restore 25% MPS within 12 MONTHS from the date of breach. Permitted SEBI methods include Offer for Sale (OFS) through Stock Exchange, Qualified Institutions Placement (QIP), Rights Issue / Bonus Issue (where promoters forego entitlement), or open market sale up to 2% (or 5% subject to conditions) per SEBI MPS Master Circular.',
      statutoryBasis:
        'Rule 19(2)(b) & Rule 19A of Securities Contracts (Regulation) Rules, 1957 (SCRR); Regulation 38 of SEBI (LODR) Regulations, 2015; SEBI Master Circular on Achieving Minimum Public Shareholding (MPS).',
      juniorAngle:
        'Note the different timelines under SCRR Rule 19A: (1) Open Offer breach by existing listed entity: 12 months; (2) Newly listed entity with <25% public float: 3 years from listing (or 5 years if post-issue market cap > Rs. 1,00,000 Cr, provided 10% achieved in 2 years!); (3) IBC Resolution Plan breach: if public shareholding falls below 10%, restore 10% within 12 months and 25% within 3 years.',
      seniorAngle:
        'Consequences of non-compliance (SEBI Circular): (a) Per-day fine (Rs. 5,000/day up to 1 year, Rs. 10,000/day thereafter); (b) Freezing of promoter/promoter group demat accounts AND freezing of voting rights & corporate benefits (dividend) on excess shares; (c) Restraint on promoters/directors from acting as director in any other listed company! For an MNC parent deciding between delisting vs MPS dilution: evaluate OFS (fast, 2-day settlement, no ICDR lock-in) vs QIP (fresh primary capital into Indian subsidiary) vs Voluntary Delisting u/r 21.',
      redFlags:
        'Saying promoters have 3 years after an Open Offer breach (wrong—it is 12 months u/r 19A(2)! 3 years is only for fresh IPOs!); forgetting that promoters cannot just dump 7% on the open market casually without following SEBI\'s specific 2%/5% open-market cap conditions or using OFS.'
    },
    freeSource: 'SCRR Rule 19A, SEBI LODR Reg 38 & SEBI MPS Circular (sebi.gov.in)'
  }
];
