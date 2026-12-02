import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { QUESTIONS_PART1 } from '../js/questions-part1.js';
import { QUESTIONS_PART2 } from '../js/questions-part2.js';
import { QUESTIONS_PART3 } from '../js/questions-part3.js';
import { QUESTIONS_PART4 } from '../js/questions-part4.js';
import { QUESTIONS_PART5 } from '../js/questions-part5.js';
import { QUESTIONS_PART6 } from '../js/questions-part6.js';
import { QUESTIONS_PART7 } from '../js/questions-part7.js';
import { QUESTIONS_PART8 } from '../js/questions-part8.js';
import { QUESTIONS_PART9 } from '../js/questions-part9.js';
import { QUESTIONS_PART10 } from '../js/questions-part10.js';
import { FREE_SOURCES } from '../js/cheatsheets.js';
import { buildQuestionsPdfBytes } from '../js/pdf-generator.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'pdfs');

fs.mkdirSync(outDir, { recursive: true });

const ALL_QUESTIONS = [
  ...QUESTIONS_PART1,
  ...QUESTIONS_PART2,
  ...QUESTIONS_PART3,
  ...QUESTIONS_PART4,
  ...QUESTIONS_PART5,
  ...QUESTIONS_PART6,
  ...QUESTIONS_PART7,
  ...QUESTIONS_PART8,
  ...QUESTIONS_PART9,
  ...QUESTIONS_PART10
];

const booklets = [
  {
    filename: 'CS-Master-Interview-Compendium.pdf',
    title: 'CS Master Interview Compendium (All Rounds)',
    subtitle: 'Companies Act 2013, MCA Rules, Secretarial Standards & SEBI Regulations',
    questions: ALL_QUESTIONS
  },
  {
    filename: 'CS-Companies-Act-2013-QA.pdf',
    title: 'Companies Act 2013, MCA Rules & SS-1/SS-2 Q&A',
    subtitle: 'Big Firm & MNC Technical and Scenario Questions',
    questions: ALL_QUESTIONS.filter((q) => q.category === 'Companies Act & Rules')
  },
  {
    filename: 'CS-SEBI-Regulations-QA.pdf',
    title: 'SEBI Listed Entity Compliances Q&A Booklet',
    subtitle: 'LODR 2015, PIT 2015, SAST 2011, ICDR 2018, Buyback & Delisting',
    questions: ALL_QUESTIONS.filter((q) => q.category === 'SEBI Regulations')
  },
  {
    filename: 'CS-Senior-Boardroom-MNC-QA.pdf',
    title: 'Senior CS, KMP & MNC Boardroom Scenarios',
    subtitle: 'Rounds 3 & 4: FEMA, IBC, Forensic/Fraud, RPTs & Partner Strategy',
    questions: ALL_QUESTIONS.filter(
      (q) => q.level === 'Senior CS' || q.level === 'Both (Multi-Level)'
    )
  },
  {
    filename: 'CS-Junior-Filings-Foundations-QA.pdf',
    title: 'Junior CS Statutory Filings & Foundations',
    subtitle: 'Forms, Clear-Day Rules, Secretarial Standards & Routine LODR',
    questions: ALL_QUESTIONS.filter(
      (q) => q.level === 'Junior CS' || q.level === 'Both (Multi-Level)'
    )
  },
  {
    filename: 'CS-HR-Situational-Interview-QA.pdf',
    title: 'CS HR, Ethics & Situation-Based Interview Pack',
    subtitle: 'Round 4 Behavioral, Career Pitch, Salary & Crisis Scenarios',
    questions: ALL_QUESTIONS.filter((q) => q.category === 'HR, Ethics & Situation Round')
  }
];

for (const b of booklets) {
  const bytes = buildQuestionsPdfBytes({
    title: b.title,
    subtitle: b.subtitle,
    questions: b.questions,
    freeSources: FREE_SOURCES
  });
  const target = path.join(outDir, b.filename);
  fs.writeFileSync(target, bytes);
  console.log(`Generated ${b.filename} (${b.questions.length} Q&As, ${(bytes.length / 1024).toFixed(1)} KB)`);
}
