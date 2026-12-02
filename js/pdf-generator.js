// Pure-JavaScript Zero-Dependency PDF 1.4 Generator
// Works identically in Browser (offline PWA) and Node.js (pre-built booklets)

function sanitizeWinAnsi(str) {
  if (!str) return '';
  return String(str)
    .replace(/\u2014|\u2013/g, '-')
    .replace(/\u2018|\u2019/g, "'")
    .replace(/\u201C|\u201D/g, '"')
    .replace(/\u2022/g, '*')
    .replace(/\u20B9/g, 'Rs.')
    .replace(/\u2265/g, '>=')
    .replace(/\u2264/g, '<=')
    .replace(/\r\n/g, '\n')
    .replace(/[^\x20-\x7E\n]/g, ' ');
}

function pdfEscape(str) {
  return sanitizeWinAnsi(str)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text, maxCharsPerLine) {
  const clean = sanitizeWinAnsi(text);
  const paragraphs = clean.split('\n');
  const lines = [];
  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push('');
      continue;
    }
    let current = '';
    for (const word of words) {
      if (!current) {
        current = word;
      } else if (current.length + 1 + word.length <= maxCharsPerLine) {
        current += ' ' + word;
      } else {
        lines.push(current);
        current = word;
      }
      while (current.length > maxCharsPerLine) {
        lines.push(current.slice(0, maxCharsPerLine));
        current = current.slice(maxCharsPerLine);
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

/**
 * Generates a complete, valid A4 PDF byte buffer for a given list of questions.
 * @param {Object} options
 * @param {string} options.title
 * @param {string} options.subtitle
 * @param {Array} options.questions
 * @param {Array} [options.freeSources]
 * @returns {Uint8Array}
 */
export function buildQuestionsPdfBytes({ title, subtitle, questions, freeSources = [] }) {
  const PAGE_W = 595.28;
  const PAGE_H = 841.89;
  const MARGIN_L = 44;
  const MARGIN_R = 44;
  const TOP_Y = 796;
  const BOTTOM_Y = 52;
  const CONTENT_W = PAGE_W - MARGIN_L - MARGIN_R; // ~507 pt

  const pages = [];
  let cmds = [];
  let y = TOP_Y;

  function newPage() {
    if (cmds.length > 0) {
      pages.push(cmds);
    }
    cmds = [];
    y = TOP_Y;
  }

  function ensureSpace(neededPt) {
    if (y - neededPt < BOTTOM_Y) {
      newPage();
    }
  }

  function addRect(x, rectY, w, h, r, g, b) {
    cmds.push(`q ${r} ${g} ${b} rg ${x.toFixed(2)} ${rectY.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f Q`);
  }

  function addLine(x1, y1, x2, y2, r = 0.82, g = 0.85, b = 0.9, width = 0.6) {
    cmds.push(`q ${r} ${g} ${b} RG ${width} w ${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S Q`);
  }

  function addTextLine(text, x, textY, font = 'F1', size = 10, r = 0.1, g = 0.12, b = 0.16) {
    cmds.push(
      `BT /${font} ${size} Tf ${r} ${g} ${b} rg 1 0 0 1 ${x.toFixed(2)} ${textY.toFixed(2)} Tm (${pdfEscape(text)}) Tj ET`
    );
  }

  function writeWrappedBlock({
    label,
    text,
    font = 'F1',
    size = 9.5,
    leading = 13,
    maxChars = 92,
    labelColor = [0.09, 0.25, 0.45],
    textColor = [0.14, 0.17, 0.22],
    indent = 0
  }) {
    const lines = wrapText(text, maxChars);
    if (label) {
      ensureSpace(leading + 14);
      addTextLine(label, MARGIN_L + indent, y, 'F2', size, labelColor[0], labelColor[1], labelColor[2]);
      y -= leading + 1;
    }
    for (const line of lines) {
      ensureSpace(leading);
      if (line.length > 0) {
        addTextLine(line, MARGIN_L + indent, y, font, size, textColor[0], textColor[1], textColor[2]);
      }
      y -= leading;
    }
    y -= 4;
  }

  // --- Cover / Title Banner on Page 1 ---
  addRect(MARGIN_L, y - 62, CONTENT_W, 74, 0.08, 0.22, 0.42);
  addTextLine(title || 'Company Secretary Interview Prep Compendium', MARGIN_L + 14, y - 14, 'F2', 15, 1, 1, 1);
  addTextLine(
    subtitle || 'Companies Act 2013, MCA Rules, Secretarial Standards & SEBI Regulations',
    MARGIN_L + 14,
    y - 34,
    'F1',
    9.5,
    0.85,
    0.91,
    0.98
  );
  addTextLine(
    `Total Questions: ${questions.length}  |  100% Free Official Sources Edition`,
    MARGIN_L + 14,
    y - 50,
    'F2',
    8.5,
    0.72,
    0.84,
    0.97
  );
  y -= 82;

  // --- Render Questions ---
  questions.forEach((q, idx) => {
    ensureSpace(120);

    // Question Header Bar
    addRect(MARGIN_L, y - 20, CONTENT_W, 24, 0.93, 0.95, 0.98);
    addTextLine(
      `${idx + 1}. [${q.id}] ${q.category} - ${q.subtopic}`,
      MARGIN_L + 8,
      y - 12,
      'F2',
      9.5,
      0.08,
      0.22,
      0.42
    );
    y -= 28;

    // Metadata line
    addTextLine(
      `Level: ${q.level}  |  ${q.round}  |  Focus: ${q.firmFocus || 'Big Firm / MNC'}`,
      MARGIN_L,
      y,
      'F2',
      8.5,
      0.35,
      0.42,
      0.52
    );
    y -= 15;

    // Interviewer Prompt
    writeWrappedBlock({
      label: 'INTERVIEWER QUESTION:',
      text: q.interviewerPrompt,
      font: 'F2',
      size: 10,
      leading: 13.5,
      maxChars: 86,
      labelColor: [0.65, 0.14, 0.14],
      textColor: [0.08, 0.1, 0.14]
    });

    // Follow-up Questions
    if (q.followUps && q.followUps.length > 0) {
      const followUpText = q.followUps.map((f, i) => `(${i + 1}) ${f}`).join('\n');
      writeWrappedBlock({
        label: 'FOLLOW-UP CROSS-QUESTIONS:',
        text: followUpText,
        font: 'F1',
        size: 9,
        leading: 12.5,
        maxChars: 94,
        labelColor: [0.45, 0.25, 0.05],
        textColor: [0.22, 0.24, 0.28],
        indent: 6
      });
    }

    // Answer Sections (Sections Involved -> Step-Wise -> Amendments -> Summary -> Angles -> Red Flags)
    if (q.answer.sectionsInvolved) {
      writeWrappedBlock({
        label: 'SECTIONS, RULES, REGULATIONS & FORMS INVOLVED:',
        text: q.answer.sectionsInvolved,
        font: 'F1',
        size: 9,
        leading: 12.5,
        maxChars: 95,
        labelColor: [0.09, 0.25, 0.45]
      });
    }

    if (Array.isArray(q.answer.stepByStep) && q.answer.stepByStep.length > 0) {
      const stepsText = q.answer.stepByStep.map((s, i) => `${i + 1}. ${s}`).join('\n');
      writeWrappedBlock({
        label: 'STEP-WISE EXECUTION PROCEDURE:',
        text: stepsText,
        font: 'F1',
        size: 9,
        leading: 12.5,
        maxChars: 93,
        labelColor: [0.08, 0.22, 0.42],
        indent: 4
      });
    }

    if (Array.isArray(q.answer.amendments) && q.answer.amendments.length > 0) {
      const amdText = q.answer.amendments
        .map((a) => `* [AMENDMENT] ${a.topic}: Earlier: ${a.earlier} | Now: ${a.now}`)
        .join('\n');
      writeWrappedBlock({
        label: 'LATEST AMENDMENTS (EARLIER vs. NOW):',
        text: amdText,
        font: 'F1',
        size: 9,
        leading: 12.5,
        maxChars: 93,
        labelColor: [0.58, 0.3, 0.02],
        indent: 4
      });
    }

    writeWrappedBlock({
      label: 'EXECUTIVE ANSWER SUMMARY:',
      text: q.answer.summary,
      font: 'F1',
      size: 9.5,
      leading: 13,
      maxChars: 92,
      labelColor: [0.05, 0.42, 0.25]
    });

    if (q.answer.statutoryBasis && q.answer.statutoryBasis !== q.answer.sectionsInvolved) {
      writeWrappedBlock({
        label: 'STATUTORY BASIS & TIMELINES:',
        text: q.answer.statutoryBasis,
        font: 'F1',
        size: 9,
        leading: 12.5,
        maxChars: 95,
        labelColor: [0.09, 0.25, 0.45]
      });
    }

    writeWrappedBlock({
      label: 'JUNIOR CS EXECUTION ANGLE:',
      text: q.answer.juniorAngle,
      font: 'F1',
      size: 9,
      leading: 12.5,
      maxChars: 95,
      labelColor: [0.16, 0.34, 0.56]
    });

    writeWrappedBlock({
      label: 'SENIOR CS / KMP BOARDROOM ANGLE:',
      text: q.answer.seniorAngle,
      font: 'F1',
      size: 9,
      leading: 12.5,
      maxChars: 95,
      labelColor: [0.35, 0.16, 0.52]
    });

    writeWrappedBlock({
      label: 'INTERVIEW RED FLAGS / COMMON TRAPS:',
      text: q.answer.redFlags,
      font: 'F1',
      size: 9,
      leading: 12.5,
      maxChars: 95,
      labelColor: [0.68, 0.12, 0.12]
    });

    if (q.freeSource) {
      ensureSpace(16);
      addTextLine(`Free Official Source: ${q.freeSource}`, MARGIN_L, y, 'F1', 8, 0.35, 0.4, 0.48);
      y -= 12;
    }

    ensureSpace(14);
    addLine(MARGIN_L, y + 4, PAGE_W - MARGIN_R, y + 4, 0.78, 0.82, 0.88, 0.8);
    y -= 12;
  });

  // --- Optional Free Official Sources Appendix ---
  if (freeSources && freeSources.length > 0) {
    ensureSpace(90);
    addRect(MARGIN_L, y - 18, CONTENT_W, 22, 0.08, 0.22, 0.42);
    addTextLine('VERIFIED 100% FREE OFFICIAL STUDY SOURCES', MARGIN_L + 8, y - 10, 'F2', 10, 1, 1, 1);
    y -= 28;
    for (const src of freeSources) {
      writeWrappedBlock({
        label: `${src.name} (${src.org})`,
        text: `URL: ${src.url}\nFocus: ${src.bestFor}`,
        font: 'F1',
        size: 8.5,
        leading: 12,
        maxChars: 96,
        labelColor: [0.08, 0.22, 0.42]
      });
    }
  }

  if (cmds.length > 0) {
    pages.push(cmds);
  }

  // Add Footers with Page X of Y
  const totalPages = pages.length;
  for (let i = 0; i < totalPages; i++) {
    const pageCmds = pages[i];
    pageCmds.push(
      `q 0.85 0.88 0.92 RG 0.5 w ${MARGIN_L} 38 m ${(PAGE_W - MARGIN_R).toFixed(2)} 38 l S Q`
    );
    pageCmds.push(
      `BT /F1 8 Tf 0.42 0.46 0.52 rg 1 0 0 1 ${MARGIN_L} 25 Tm (CS Interview Chamber - Free Companies Act 2013 & SEBI Prep) Tj ET`
    );
    pageCmds.push(
      `BT /F2 8 Tf 0.42 0.46 0.52 rg 1 0 0 1 ${(PAGE_W - MARGIN_R - 58).toFixed(2)} 25 Tm (Page ${i + 1} of ${totalPages}) Tj ET`
    );
  }

  // --- Assemble PDF 1.4 Structure ---
  // Objects:
  // 1: Catalog
  // 2: Pages
  // 3: Font F1 (Helvetica)
  // 4: Font F2 (Helvetica-Bold)
  // Then for each page i (0..N-1):
  //   obj 5 + i*2: Page object
  //   obj 6 + i*2: Content stream
  const encoder = new TextEncoder();
  const chunks = [];
  const offsets = [0]; // index 0 unused
  let byteLen = 0;

  function pushStr(str) {
    const bytes = encoder.encode(str);
    chunks.push(bytes);
    byteLen += bytes.length;
  }

  pushStr('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');

  const pageObjIds = [];
  for (let i = 0; i < totalPages; i++) {
    pageObjIds.push(5 + i * 2);
  }

  // Obj 1: Catalog
  offsets[1] = byteLen;
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  // Obj 2: Pages
  offsets[2] = byteLen;
  pushStr(`2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${totalPages} >>\nendobj\n`);

  // Obj 3: Helvetica
  offsets[3] = byteLen;
  pushStr('3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n');

  // Obj 4: Helvetica-Bold
  offsets[4] = byteLen;
  pushStr('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n');

  // Page & Stream objects
  for (let i = 0; i < totalPages; i++) {
    const pageId = 5 + i * 2;
    const streamId = 6 + i * 2;
    const streamContent = pages[i].join('\n') + '\n';
    const streamBytes = encoder.encode(streamContent);

    offsets[pageId] = byteLen;
    pushStr(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${streamId} 0 R >>\nendobj\n`
    );

    offsets[streamId] = byteLen;
    pushStr(`${streamId} 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n`);
    chunks.push(streamBytes);
    byteLen += streamBytes.length;
    pushStr('\nendstream\nendobj\n');
  }

  const xrefOffset = byteLen;
  const totalObjs = 4 + totalPages * 2 + 1;
  let xref = `xref\n0 ${totalObjs}\n0000000000 65535 f \n`;
  for (let id = 1; id < totalObjs; id++) {
    xref += `${String(offsets[id]).padStart(10, '0')} 00000 n \n`;
  }
  pushStr(xref);
  pushStr(`trailer\n<< /Size ${totalObjs} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

  // Merge chunks
  const result = new Uint8Array(byteLen);
  let pos = 0;
  for (const chunk of chunks) {
    result.set(chunk, pos);
    pos += chunk.length;
  }
  return result;
}
