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

  for (const line of lines) {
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

    const heading = line.match(/^(#{1,6})[ \t]+(.+)$/);
    const unordered = line.match(/^[ \t]*[-*+][ \t]+(.+)$/);
    const ordered = line.match(/^[ \t]*\d+[.)][ \t]+(.+)$/);
    const quote = line.match(/^[ \t]*>[ \t]?(.+)$/);
    if (heading) {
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
