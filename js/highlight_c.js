// Lightweight C Syntax Highlighter supporting Sublime Monokai & LeetCode Dark+ palettes
(function () {
  const THEME_KEY = "michael_code_theme_v1";

  const CSS = `
    .code-editor {
      border-radius: 8px;
      overflow: hidden;
      border: 1px solid #383832;
      font-family: "JetBrains Mono", "Fira Code", "Cascadia Code", Consolas, monospace;
      font-size: 13px;
      line-height: 1.6;
      margin-top: 10px;
    }
    .code-editor-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 6px 12px;
      font-size: 11.5px;
      border-bottom: 1px solid rgba(255,255,255,0.07);
      user-select: none;
    }
    .code-editor-dots {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .code-dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; }
    .code-scroll {
      overflow-x: auto;
      padding: 12px 0;
    }
    .code-table {
      border-collapse: collapse;
      width: 100%;
    }
    .code-ln {
      width: 38px;
      min-width: 38px;
      text-align: right;
      padding: 0 12px 0 10px;
      user-select: none;
      opacity: 0.42;
      font-size: 11.5px;
      vertical-align: top;
    }
    .code-line {
      padding: 0 16px 0 4px;
      white-space: pre;
      vertical-align: top;
    }

    /* Theme 1: Sublime Text Monokai */
    [data-code-theme="monokai"] .code-editor { background: #272822; border-color: #3e3d32; color: #f8f8f2; }
    [data-code-theme="monokai"] .code-editor-bar { background: #1e1f1c; color: #a6a28c; }
    [data-code-theme="monokai"] .tok-kw { color: #f92672; font-weight: 500; }
    [data-code-theme="monokai"] .tok-type { color: #66d9ef; font-style: italic; }
    [data-code-theme="monokai"] .tok-fn { color: #a6e22e; }
    [data-code-theme="monokai"] .tok-num { color: #ae81ff; }
    [data-code-theme="monokai"] .tok-str { color: #e6db74; }
    [data-code-theme="monokai"] .tok-cmt { color: #75715e; font-style: italic; }
    [data-code-theme="monokai"] .tok-pre { color: #f92672; }
    [data-code-theme="monokai"] .tok-op { color: #f92672; }

    /* Theme 2: LeetCode Monaco Dark+ */
    [data-code-theme="leetcode"] .code-editor { background: #1e1e1e; border-color: #333333; color: #d4d4d4; }
    [data-code-theme="leetcode"] .code-editor-bar { background: #252526; color: #8c8c8c; }
    [data-code-theme="leetcode"] .tok-kw { color: #c586c0; }
    [data-code-theme="leetcode"] .tok-type { color: #569cd6; }
    [data-code-theme="leetcode"] .tok-fn { color: #dcdcaa; }
    [data-code-theme="leetcode"] .tok-num { color: #b5cea8; }
    [data-code-theme="leetcode"] .tok-str { color: #ce9178; }
    [data-code-theme="leetcode"] .tok-cmt { color: #6a9955; }
    [data-code-theme="leetcode"] .tok-pre { color: #c586c0; }
    [data-code-theme="leetcode"] .tok-op { color: #d4d4d4; }
  `;

  function injectStyles() {
    if (document.getElementById("c-hl-styles")) return;
    const style = document.createElement("style");
    style.id = "c-hl-styles";
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  const KEYWORDS = new Set([
    "if", "else", "for", "while", "do", "return", "break", "continue",
    "switch", "case", "default", "sizeof", "typedef", "struct", "enum", "union"
  ]);

  const TYPES = new Set([
    "int", "long", "short", "char", "void", "bool", "unsigned", "signed",
    "float", "double", "size_t", "const", "static", "inline",
    "HashEntry", "NumArray", "Item", "Node", "UT_hash_handle"
  ]);

  const CONSTANTS = new Set([
    "NULL", "true", "false", "INT_MIN", "INT_MAX", "LLONG_MAX", "LLONG_MIN",
    "MOD", "HASH_FIND", "HASH_ADD", "HASH_DEL", "HASH_ITER", "HASH_FIND_INT", "HASH_ADD_INT"
  ]);

  const TOKEN_REGEX = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(^\s*#\s*[a-zA-Z_]+)|(\b(?:0x[0-9a-fA-F]+|\d+)(?:ULL|LL|UL|U|L)?\b)|(\b[a-zA-Z_]\w*\b)|([+\-*/%=&|^<>!~?:]+)/gm;

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function highlightLine(line) {
    let out = "";
    let lastIdx = 0;
    TOKEN_REGEX.lastIndex = 0;
    let m;
    while ((m = TOKEN_REGEX.exec(line)) !== null) {
      if (m.index > lastIdx) {
        out += escapeHtml(line.slice(lastIdx, m.index));
      }
      const full = m[0];
      if (m[1]) {
        out += `<span class="tok-cmt">${escapeHtml(full)}</span>`;
      } else if (m[2]) {
        out += `<span class="tok-str">${escapeHtml(full)}</span>`;
      } else if (m[3]) {
        out += `<span class="tok-pre">${escapeHtml(full)}</span>`;
      } else if (m[4]) {
        out += `<span class="tok-num">${escapeHtml(full)}</span>`;
      } else if (m[5]) {
        const nextChar = line.slice(m.index + full.length).match(/^\s*\(/);
        if (KEYWORDS.has(full)) {
          out += `<span class="tok-kw">${full}</span>`;
        } else if (TYPES.has(full)) {
          out += `<span class="tok-type">${full}</span>`;
        } else if (CONSTANTS.has(full)) {
          out += `<span class="tok-num">${full}</span>`;
        } else if (nextChar) {
          out += `<span class="tok-fn">${full}</span>`;
        } else {
          out += escapeHtml(full);
        }
      } else if (m[6]) {
        out += `<span class="tok-op">${escapeHtml(full)}</span>`;
      } else {
        out += escapeHtml(full);
      }
      lastIdx = m.index + full.length;
    }
    if (lastIdx < line.length) {
      out += escapeHtml(line.slice(lastIdx));
    }
    return out || " ";
  }

  function renderCodeBlock(code, options) {
    injectStyles();
    const opts = options || {};
    const lines = String(code || "").replace(/\r\n/g, "\n").split("\n");
    const langLabel = opts.filename || "solution.c";
    const themeName = getTheme() === "monokai" ? "Sublime Monokai" : "LeetCode Dark";

    const rows = lines.map((ln, idx) =>
      `<tr><td class="code-ln">${idx + 1}</td><td class="code-line">${highlightLine(ln)}</td></tr>`
    ).join("");

    const headerHtml = opts.compact ? "" : `
      <div class="code-editor-bar">
        <div class="code-editor-dots">
          <span class="code-dot" style="background:#ff5f56;"></span>
          <span class="code-dot" style="background:#ffbd2e;"></span>
          <span class="code-dot" style="background:#27c93f;"></span>
          <span style="margin-left:6px;font-family:inherit;">${escapeHtml(langLabel)}</span>
        </div>
        <span class="code-theme-indicator">${themeName}</span>
      </div>
    `;

    return `
      <div class="code-editor">
        ${headerHtml}
        <div class="code-scroll">
          <table class="code-table"><tbody>${rows}</tbody></table>
        </div>
      </div>
    `;
  }

  function getTheme() {
    try {
      return localStorage.getItem(THEME_KEY) || "monokai";
    } catch (_) {
      return "monokai";
    }
  }

  function setTheme(theme) {
    const valid = theme === "leetcode" ? "leetcode" : "monokai";
    try { localStorage.setItem(THEME_KEY, valid); } catch (_) {}
    document.documentElement.setAttribute("data-code-theme", valid);
    document.querySelectorAll(".code-theme-indicator").forEach((el) => {
      el.textContent = valid === "monokai" ? "Sublime Monokai" : "LeetCode Dark";
    });
  }

  injectStyles();
  document.documentElement.setAttribute("data-code-theme", getTheme());

  window.CodeTheme = {
    render: renderCodeBlock,
    highlightInline: highlightLine,
    getTheme,
    setTheme,
    toggle: () => {
      const next = getTheme() === "monokai" ? "leetcode" : "monokai";
      setTheme(next);
      return next;
    }
  };
})();
