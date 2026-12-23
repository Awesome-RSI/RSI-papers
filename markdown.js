function parseMarkdownImage(token) {
  if (token.startsWith("![[")) {
    const parts = token.slice(3, -2).split("|");
    const source = parts.shift().trim();
    const alt = parts.find((part) => part.trim() && !/^\d+(?:x\d+)?$/.test(part.trim()))?.trim() || "";
    return { source, alt, wiki: true };
  }
  const match = token.match(/^!\[([^\]\n]*)\]\((.+)\)$/);
  if (!match) return null;
  const destination = match[2].trim();
  const source = destination.startsWith("<")
    ? destination.match(/^<([^>]+)>/)?.[1]
    : destination.match(/^(\S+)(?:\s+["'(].*)?$/)?.[1];
  return source ? { source, alt: match[1], wiki: false } : null;
}

function resolveMarkdownImage(source, options = {}) {
  const baseUrl = options.baseUrl || window.location.href;
  const attachmentBaseUrl = options.attachmentBaseUrl || new URL("static/", baseUrl).href;
  const base = options.wiki && !source.includes("/") ? attachmentBaseUrl : baseUrl;
  try {
    const url = new URL(source, base);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function createMarkdownImage(image, options = {}) {
  const src = resolveMarkdownImage(image.source, { ...options, wiki: image.wiki });
  if (!src) return null;
  const element = document.createElement("img");
  element.className = "markdown-image";
  element.src = src;
  element.alt = image.alt;
  element.loading = "lazy";
  element.decoding = "async";
  return element;
}

function parseMarkdownFence(line) {
  const match = String(line).match(/^ {0,3}(`{3,}|~{3,})([^\n]*)$/);
  if (!match) return null;
  const marker = match[1][0];
  const info = match[2].trim();
  if (marker === "`" && info.includes("`")) return null;
  return { marker, length: match[1].length, info };
}

function isMarkdownFenceEnd(line, fence) {
  const match = String(line).match(/^ {0,3}(`{3,}|~{3,})[ \t]*$/);
  return Boolean(match && match[1][0] === fence.marker && match[1].length >= fence.length);
}

// ---------------------------------------------------------------------------
// 轻量 TeX 数学渲染：$$...$$ 块级公式与 $...$ 行内公式
// ---------------------------------------------------------------------------
const MATH_SYMBOLS = {
  rightarrow: "→", leftarrow: "←", leftrightarrow: "↔", Rightarrow: "⇒", Leftarrow: "⇐", Leftrightarrow: "⇔", to: "→", mapsto: "↦",
  times: "×", cdot: "·", div: "÷", pm: "±", mp: "∓", oplus: "⊕", otimes: "⊗",
  leq: "≤", le: "≤", geq: "≥", ge: "≥", neq: "≠", ne: "≠", approx: "≈", equiv: "≡", sim: "∼", simeq: "≃", propto: "∝",
  in: "∈", notin: "∉", ni: "∋", subset: "⊂", supset: "⊃", subseteq: "⊆", supseteq: "⊇", cup: "∪", cap: "∩", setminus: "∖", emptyset: "∅",
  forall: "∀", exists: "∃", nexists: "∄", neg: "¬", land: "∧", lor: "∨", implies: "⇒", iff: "⇔",
  infinity: "∞", nabla: "∇", partial: "∂", circ: "∘", bullet: "∙", star: "⋆", oplus: "⊕",
  sum: "∑", prod: "∏", coprod: "∐", int: "∫", iint: "∬", iiint: "∭", oint: "∮", bigcup: "⋃", bigcap: "⋂", bigoplus: "⨁", bigotimes: "⨂",
  ldots: "…", cdots: "⋯", vdots: "⋮", ddots: "⋱", dots: "…",
  lceil: "⌈", rceil: "⌉", lfloor: "⌊", rfloor: "⌋", langle: "⟨", rangle: "⟩", vert: "|", Vert: "‖",
  alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ε", varepsilon: "ε", zeta: "ζ", eta: "η", theta: "θ", vartheta: "ϑ",
  iota: "ι", kappa: "κ", lambda: "λ", mu: "μ", nu: "ν", xi: "ξ", pi: "π", varpi: "ϖ", rho: "ρ", varrho: "ϱ",
  sigma: "σ", varsigma: "ς", tau: "τ", upsilon: "υ", phi: "φ", varphi: "ϕ", chi: "χ", psi: "ψ", omega: "ω",
  Gamma: "Γ", Delta: "Δ", Theta: "Θ", Lambda: "Λ", Xi: "Ξ", Pi: "Π", Sigma: "Σ", Upsilon: "Υ", Phi: "Φ", Psi: "Ψ", Omega: "Ω",
};
const MATH_DOUBLE_STRUCK = { R: "ℝ", N: "ℕ", C: "ℂ", Q: "ℚ", Z: "ℤ", P: "ℙ", H: "ℍ" };

function formatMathHtml(tex) {
  let out = String(tex).replace(/\s+/g, " ").trim();
  out = out.replace(/\\(?:text|mathrm|mathbf|mathit|mathsf|mathop|operatorname|boldsymbol)\s*\{([^{}]*)\}/g, "$1");
  out = out.replace(/\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, "<span class=\"math-frac\"><span>$1</span><span class=\"math-frac-line\"></span><span>$2</span></span>");
  out = out.replace(/\\sqrt\s*\{([^{}]*)\}/g, "√($1)");
  out = out.replace(/\\mathbb\s*\{([A-Za-z])\}/g, (_, letter) => MATH_DOUBLE_STRUCK[letter] || letter);
  out = out.replace(/\\mathcal\s*\{([A-Za-z])\}/g, "<span class=\"math-cal\">$1</span>");
  out = out.replace(/\\(?:left|right|big|Big|bigg|Bigg)([|()[\]])/g, "$1");
  out = out.replace(/\\(?:quad|qquad)\b/g, " ").replace(/\\[,;!: ]/g, " ").replace(/\\([{}%&#_^$])/g, "$1");
  out = out.replace(/\\([A-Za-z]+)/g, (whole, name) => MATH_SYMBOLS[name] ?? whole);
  out = out.replace(/\\[,;! ]/g, " ");
  out = out.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  out = out.replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>").replace(/\^(\S)/g, "<sup>$1</sup>");
  out = out.replace(/_\{([^}]*)\}/g, "<sub>$1</sub>").replace(/_(\S)/g, "<sub>$1</sub>");
  return out;
}

function createMathElement(tex, display) {
  const element = document.createElement(display ? "div" : "span");
  element.className = display ? "math math-block" : "math";
  element.innerHTML = formatMathHtml(tex);
  return element;
}

function findMarkdownHeadings(markdown, depth = 2) {
  const content = String(markdown).replace(/\r\n?/g, "\n");
  const headings = [];
  let fence = null;
  let offset = 0;
  for (const line of content.split("\n")) {
    if (fence) {
      if (isMarkdownFenceEnd(line, fence)) fence = null;
    } else {
      const opening = parseMarkdownFence(line);
      if (opening) {
        fence = opening;
      } else {
        const heading = line.match(/^(#{1,6})[ \t]+(.+?)[ \t]*$/);
        if (heading && heading[1].length === depth) {
          headings.push({ text: heading[2], index: offset, length: line.length });
        }
      }
    }
    offset += line.length + 1;
  }
  return headings;
}

function firstMarkdownImage(markdown, options = {}) {
  const content = String(markdown).replace(/\r\n?/g, "\n").replace(/^---[ \t]*\n[\s\S]*?\n---[ \t]*(?:\n|$)/, "");
  let fence = null;
  for (const line of content.split("\n")) {
    if (fence) {
      if (isMarkdownFenceEnd(line, fence)) fence = null;
      continue;
    }
    const opening = parseMarkdownFence(line);
    if (opening) {
      fence = opening;
      continue;
    }
    for (const match of line.matchAll(/!\[\[[^\]\n]+\]\]|!\[[^\]\n]*\]\([^\n)]+\)/g)) {
      const image = parseMarkdownImage(match[0]);
      if (!image) continue;
      const src = resolveMarkdownImage(image.source, { ...options, wiki: image.wiki });
      if (src) return { src, alt: image.alt };
    }
  }
  return null;
}

function plainMarkdownText(value) {
  return String(value)
    .replace(/!\[\[[^\]\n]+\]\]|!\[[^\]\n]*\]\([^\n)]+\)/g, "")
    .replace(/\[([^\]\n]+)\]\([^)]+\)/g, "$1")
    .replace(/[*`#~]/g, "")
    .trim();
}

function firstMarkdownParagraph(markdown, options = {}) {
  const content = String(markdown).replace(/\r\n?/g, "\n").replace(/^---[ \t]*\n[\s\S]*?\n---[ \t]*(?:\n|$)/, "");
  let fence = null;
  const lines = [];
  for (const line of content.split("\n")) {
    if (fence) {
      if (isMarkdownFenceEnd(line, fence)) fence = null;
      continue;
    }
    const opening = parseMarkdownFence(line);
    if (opening) {
      fence = opening;
      continue;
    }
    if (/^#{1,6}[ \t]/.test(line) || /^[ \t]*(>|[-*+][ \t]|\d+[.)][ \t]|---+|___+|\*\*\*+)/.test(line)) continue;
    if (!line.trim()) {
      if (lines.length) break;
      continue;
    }
    lines.push(line.trim());
  }
  const text = plainMarkdownText(lines.join(" "));
  return text ? text : "";
}

function appendInlineMarkdown(container, value, options = {}) {
  const pattern = /(!\[\[[^\]\n]+\]\]|!\[[^\]\n]*\]\([^\n)]+\)|`[^`\n]+`|\*\*[^*\n]+\*\*|\$[^$\n]+\$|\[[^\]\n]+\]\([^\s)]+\))/g;
  let cursor = 0;
  for (const match of String(value).matchAll(pattern)) {
    if (match.index > cursor) container.append(document.createTextNode(value.slice(cursor, match.index)));
    const token = match[0];
    if (token.startsWith("![")) {
      const parsed = parseMarkdownImage(token);
      const image = parsed && createMarkdownImage(parsed, options);
      container.append(image || document.createTextNode(token));
    } else if (token.startsWith("`")) {
      const code = document.createElement("code");
      code.textContent = token.slice(1, -1);
      container.append(code);
    } else if (token.startsWith("**")) {
      const strong = document.createElement("strong");
      strong.textContent = token.slice(2, -2);
      container.append(strong);
    } else if (token.startsWith("$")) {
      container.append(createMathElement(token.slice(1, -1), false));
    } else {
      const parts = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      const link = document.createElement("a");
      let url;
      try {
        url = new URL(parts[2], window.location.href);
      } catch {
        url = null;
      }
      if (url && ["http:", "https:", "mailto:"].includes(url.protocol)) {
        link.href = url.href;
        if (["http:", "https:"].includes(url.protocol)) {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
        link.textContent = parts[1];
      } else {
        link.append(document.createTextNode(parts[1]));
      }
      container.append(link);
    }
    cursor = match.index + token.length;
  }
  if (cursor < value.length) container.append(document.createTextNode(value.slice(cursor)));
}

function splitMarkdownTableRow(line) {
  const source = line.trim();
  if (!source.includes("|")) return null;

  const cells = [];
  let cell = "";
  let inCode = false;
  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];
    if (character === "\\" && source[index + 1] === "|") {
      cell += "|";
      index += 1;
    } else if (character === "`") {
      inCode = !inCode;
      cell += character;
    } else if (character === "|" && !inCode) {
      cells.push(cell.trim());
      cell = "";
    } else {
      cell += character;
    }
  }
  cells.push(cell.trim());

  if (source.startsWith("|")) cells.shift();
  const lastPipe = source.lastIndexOf("|");
  let precedingSlashes = 0;
  for (let index = lastPipe - 1; index >= 0 && source[index] === "\\"; index -= 1) precedingSlashes += 1;
  if (lastPipe === source.length - 1 && precedingSlashes % 2 === 0) cells.pop();
  return cells;
}

function markdownTableAlignments(line) {
  const cells = splitMarkdownTableRow(line);
  if (!cells?.length || !cells.every((cell) => /^:?-{3,}:?$/.test(cell))) return null;
  return cells.map((cell) => {
    if (cell.startsWith(":") && cell.endsWith(":")) return "center";
    if (cell.endsWith(":")) return "right";
    if (cell.startsWith(":")) return "left";
    return "";
  });
}

function createMarkdownTable(headers, alignments, rows, options = {}) {
  const wrapper = document.createElement("div");
  wrapper.className = "markdown-table-wrapper";
  wrapper.tabIndex = 0;
  wrapper.setAttribute("role", "region");
  wrapper.setAttribute("aria-label", "可横向滚动的表格");

  const table = document.createElement("table");
  table.className = "markdown-table";
  const head = document.createElement("thead");
  const headerRow = document.createElement("tr");
  headers.forEach((value, index) => {
    const cell = document.createElement("th");
    cell.scope = "col";
    cell.style.textAlign = alignments[index];
    appendInlineMarkdown(cell, value, options);
    headerRow.append(cell);
  });
  head.append(headerRow);

  const body = document.createElement("tbody");
  for (const row of rows) {
    const element = document.createElement("tr");
    for (let index = 0; index < headers.length; index += 1) {
      const cell = document.createElement("td");
      cell.style.textAlign = alignments[index];
      appendInlineMarkdown(cell, row[index] || "", options);
      element.append(cell);
    }
    body.append(element);
  }

  table.append(head, body);
  wrapper.append(table);
  return wrapper;
}

function markdownLabel(key, fallback) {
  return typeof t === "function" ? t(key) : fallback;
}

async function writeMarkdownCode(value) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return;
    } catch {
      // Use the selection-based fallback when clipboard permission is unavailable.
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.append(textarea);
  textarea.select();
  let copied = false;
  try {
    copied = typeof document.execCommand === "function" && document.execCommand("copy");
  } finally {
    textarea.remove();
  }
  if (!copied) throw new Error("Copy is not supported by this browser");
}

function createMarkdownCodeBlock(lines, fence = { info: "" }) {
  const language = fence.info.split(/\s+/)[0] || "";
  const languageClass = language.toLowerCase().replace(/[^a-z0-9_+-]/g, "");
  const wrapper = document.createElement("div");
  wrapper.className = "markdown-code-block";

  const header = document.createElement("div");
  header.className = "markdown-code-header";
  const label = document.createElement("span");
  label.className = "markdown-code-language";
  label.textContent = language || markdownLabel("codePlain", "代码");

  const button = document.createElement("button");
  button.type = "button";
  button.className = "markdown-code-copy";
  button.textContent = markdownLabel("copyCode", "复制");
  button.setAttribute("aria-label", markdownLabel("copyCode", "复制代码"));
  button.setAttribute("aria-live", "polite");

  const pre = document.createElement("pre");
  pre.tabIndex = 0;
  pre.setAttribute("role", "region");
  pre.setAttribute("aria-label", `${language ? `${language} ` : ""}${markdownLabel("codeScroll", "代码块，可横向滚动")}`);
  const code = document.createElement("code");
  code.textContent = lines.join("\n");
  if (languageClass) code.className = `language-${languageClass}`;

  button.addEventListener("click", async () => {
    clearTimeout(button.copyResetTimer);
    button.disabled = true;
    let copied = false;
    try {
      await writeMarkdownCode(code.textContent);
      button.textContent = markdownLabel("codeCopied", "已复制");
      button.setAttribute("data-state", "copied");
      copied = true;
    } catch {
      button.textContent = markdownLabel("codeCopyFailed", "复制失败");
      button.setAttribute("data-state", "error");
    } finally {
      button.disabled = false;
      if (typeof trackEvent === "function") trackEvent("copy_code", { result: copied ? "copied" : "failed" });
      button.copyResetTimer = setTimeout(() => {
        button.textContent = markdownLabel("copyCode", "复制");
        button.removeAttribute("data-state");
      }, 1800);
    }
  });

  header.append(label, button);
  pre.append(code);
  wrapper.append(header, pre);
  return wrapper;
}

function renderMarkdown(markdown, container, options = {}) {
  const lines = String(markdown).replace(/\r\n?/g, "\n").split("\n");
  const fragment = document.createDocumentFragment();
  let paragraph = [];
  let list = null;
  let code = null;
  let codeFence = null;

  const flushParagraph = () => {
    if (!paragraph.length) return;
    const element = document.createElement("p");
    appendInlineMarkdown(element, paragraph.join(" "), options);
    fragment.append(element);
    paragraph = [];
  };
  const flushList = () => {
    if (list) fragment.append(list);
    list = null;
  };
  const flushBlocks = () => {
    flushParagraph();
    flushList();
  };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (code) {
      if (isMarkdownFenceEnd(line, codeFence)) {
        fragment.append(createMarkdownCodeBlock(code, codeFence));
        code = null;
        codeFence = null;
      } else {
        code.push(line);
      }
      continue;
    }
    const openingFence = parseMarkdownFence(line);
    if (openingFence) {
      flushBlocks();
      code = [];
      codeFence = openingFence;
      continue;
    }
    const inlineBlockMath = line.match(/^\$\$\s*(.+?)\s*\$\$\s*$/);
    if (inlineBlockMath) {
      flushBlocks();
      fragment.append(createMathElement(inlineBlockMath[1], true));
      continue;
    }
    if (/^\$\$\s*$/.test(line)) {
      flushBlocks();
      const tex = [];
      index += 1;
      while (index < lines.length && !/^\$\$\s*$/.test(lines[index])) {
        tex.push(lines[index]);
        index += 1;
      }
      fragment.append(createMathElement(tex.join(" "), true));
      continue;
    }
    if (!line.trim()) {
      flushBlocks();
      continue;
    }

    const tableHeaders = splitMarkdownTableRow(line);
    const tableAlignments = tableHeaders && index + 1 < lines.length ? markdownTableAlignments(lines[index + 1]) : null;
    const heading = line.match(/^(#{1,6})[ \t]+(.+)$/);
    const unordered = line.match(/^[ \t]*[-*+][ \t]+(.+)$/);
    const ordered = line.match(/^[ \t]*\d+[.)][ \t]+(.+)$/);
    const quote = line.match(/^[ \t]*>[ \t]?(.+)$/);
    if (tableHeaders && tableAlignments && tableHeaders.length === tableAlignments.length) {
      flushBlocks();
      const rows = [];
      index += 2;
      while (index < lines.length && lines[index].trim()) {
        const cells = splitMarkdownTableRow(lines[index]);
        if (!cells) break;
        rows.push(cells);
        index += 1;
      }
      index -= 1;
      fragment.append(createMarkdownTable(tableHeaders, tableAlignments, rows, options));
    } else if (heading) {
      flushBlocks();
      const element = document.createElement(heading[1].length <= 3 ? "h3" : "h4");
      appendInlineMarkdown(element, heading[2], options);
      fragment.append(element);
    } else if (unordered || ordered) {
      flushParagraph();
      const tag = unordered ? "ul" : "ol";
      if (!list || list.tagName.toLowerCase() !== tag) {
        flushList();
        list = document.createElement(tag);
      }
      const item = document.createElement("li");
      appendInlineMarkdown(item, (unordered || ordered)[1], options);
      list.append(item);
    } else if (quote) {
      flushBlocks();
      const element = document.createElement("blockquote");
      appendInlineMarkdown(element, quote[1], options);
      fragment.append(element);
    } else if (/^[ \t]*(---+|___+|\*\*\*+)[ \t]*$/.test(line)) {
      flushBlocks();
      fragment.append(document.createElement("hr"));
    } else {
      flushList();
      paragraph.push(line.trim());
    }
  }

  if (code) fragment.append(createMarkdownCodeBlock(code, codeFence));
  flushBlocks();
  container.replaceChildren(fragment);
}
