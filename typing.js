/* =========================================================
   TYPING.JS
   Handles: Typed.js role-cycling text + custom code-window
   typewriter with lightweight syntax highlighting.
   ========================================================= */

(function () {
  'use strict';

  /* ---------- 1. Typed.js — hero role cycler ---------- */
  function initRoleTyping() {
    const el = document.getElementById('typed-role');
    if (!el || typeof Typed === 'undefined') return;

    new Typed('#typed-role', {
      strings: [
        'Full Stack Applications',
        'MERN Stack Solutions',
        'Java Backend Systems',
        'RESTful APIs',
        'Scalable Software',
      ],
      typeSpeed: 55,
      backSpeed: 30,
      backDelay: 1400,
      startDelay: 600,
      loop: true,
      showCursor: true,
      cursorChar: '|',
      autoInsertCss: true,
    });
  }

  /* ---------- 2. Custom typewriter for the code window ---------- */
  const codeLines = [
    "const developer = {",
    "  name: 'Vivek Chauhan',",
    "  role: 'Full Stack Developer',",
    "  education: 'B.E. Computer Science',",
    "  stack: ['React', 'Node.js', 'Java', 'MongoDB'],",
    "  internships: 2,",
    "  openToWork: true,",
    "};",
    "",
    "// Currently building scalable web apps",
    "function buildSomethingGreat() {",
    "  return developer.stack",
    "    .map(tech => tech + ' + passion')",
    "    .join(' -> ');",
    "}",
    "",
    "console.log(buildSomethingGreat());",
  ];

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightLine(rawLine) {
    let line = escapeHtml(rawLine);

    // Comments first so nothing inside gets re-tokenized
    if (/^\s*\/\//.test(rawLine)) {
      return '<span class="tok-comment">' + line + '</span>';
    }

    // Strings
    line = line.replace(/('[^']*')/g, '<span class="tok-string">$1</span>');

    // Keywords
    line = line.replace(
      /\b(const|let|var|function|return|true|false|new)\b/g,
      '<span class="tok-keyword">$1</span>'
    );

    // Known identifiers / object name
    line = line.replace(
      /\b(developer|console|buildSomethingGreat)\b/g,
      '<span class="tok-var">$1</span>'
    );

    // Object property keys (word followed by colon)
    line = line.replace(
      /(^|\s)([a-zA-Z_]+)(?=:)/g,
      function (match, lead, word) {
        return lead + '<span class="tok-prop">' + word + '</span>';
      }
    );

    return line;
  }

  function typeCodeWindow() {
    const container = document.getElementById('codeTyped');
    if (!container) return;

    let lineIndex = 0;
    let charIndex = 0;
    let completedHtml = '';
    const typeSpeed = 18;
    const lineDelay = 140;

    function step() {
      if (lineIndex >= codeLines.length) {
        // typing finished — leave a steady blinking cursor at the end
        container.innerHTML = completedHtml + '<span class="code-cursor"></span>';
        return;
      }

      const currentLine = codeLines[lineIndex];

      if (charIndex <= currentLine.length) {
        const partial = currentLine.slice(0, charIndex);
        container.innerHTML =
          completedHtml +
          escapeHtml(partial) +
          '<span class="code-cursor"></span>';
        charIndex++;
        setTimeout(step, typeSpeed);
      } else {
        completedHtml += highlightLine(currentLine) + '\n';
        lineIndex++;
        charIndex = 0;
        setTimeout(step, lineDelay);
      }
    }

    step();
  }

  /* ---------- Init ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    initRoleTyping();

    // Slight delay so the code window types in after the hero has revealed
    setTimeout(typeCodeWindow, 700);
  });
})();
