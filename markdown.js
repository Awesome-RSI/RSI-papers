function appendInlineMarkdown(container, value) {
  const pattern = /(`[^`\n]+`|\*\*[^*\n]+\*\*|\[[^\]\n]+\]\([^\s)]+\))/g;
  let cursor = 0;
  for (const match of String(value).matchAll(pattern)) {
    if (match.index > cursor) container.append(document.createTextNode(value.slice(cursor, match.index)));
    const token = match[0];
    if (token.startsWith("`")) {
      const code = document.createElement("code");
      code.textContent = token.slice(1, -1);
      container.append(code);
    } else if (token.startsWith("**")) {
      const strong = document.createElement("strong");
      strong.textContent = token.slice(2, -2);
      container.append(strong);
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

function createMarkdownTable(headers, alignments, rows) {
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
    appendInlineMarkdown(cell, value);
    headerRow.append(cell);
  });
  head.append(headerRow);

  const body = document.createElement("tbody");
  for (const row of rows) {
    const element = document.createElement("tr");
    for (let index = 0; index < headers.length; index += 1) {
      const cell = document.createElement("td");
      cell.style.textAlign = alignments[index];
      appendInlineMarkdown(cell, row[index] || "");
      element.append(cell);
    }
    body.append(element);
  }

  table.append(head, body);
  wrapper.append(table);
  return wrapper;
}

function renderMarkdown(markdown, container) {
  const lines = String(markdown).replace(/\r\n?/g, "\n").split("\n");
  const fragment = document.createDocumentFragment();
  let paragraph = [];
  let list = null;
  let code = null;

  const flushParagraph = () => {
    if (!paragraph.length) return;
    const element = document.createElement("p");
    appendInlineMarkdown(element, paragraph.join(" "));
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
      if (/^```/.test(line)) {
        const pre = document.createElement("pre");
        const element = document.createElement("code");
        element.textContent = code.join("\n");
        pre.append(element);
        fragment.append(pre);
        code = null;
      } else {
        code.push(line);
      }
      continue;
    }
    if (/^```/.test(line)) {
      flushBlocks();
      code = [];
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
      fragment.append(createMarkdownTable(tableHeaders, tableAlignments, rows));
    } else if (heading) {
      flushBlocks();
      const element = document.createElement(heading[1].length <= 3 ? "h3" : "h4");
      appendInlineMarkdown(element, heading[2]);
      fragment.append(element);
    } else if (unordered || ordered) {
      flushParagraph();
      const tag = unordered ? "ul" : "ol";
      if (!list || list.tagName.toLowerCase() !== tag) {
        flushList();
        list = document.createElement(tag);
      }
      const item = document.createElement("li");
      appendInlineMarkdown(item, (unordered || ordered)[1]);
      list.append(item);
    } else if (quote) {
      flushBlocks();
      const element = document.createElement("blockquote");
      appendInlineMarkdown(element, quote[1]);
      fragment.append(element);
    } else if (/^[ \t]*(---+|___+|\*\*\*+)[ \t]*$/.test(line)) {
      flushBlocks();
      fragment.append(document.createElement("hr"));
    } else {
      flushList();
      paragraph.push(line.trim());
    }
  }

  if (code) {
    const pre = document.createElement("pre");
    const element = document.createElement("code");
    element.textContent = code.join("\n");
    pre.append(element);
    fragment.append(pre);
  }
  flushBlocks();
  container.replaceChildren(fragment);
}
