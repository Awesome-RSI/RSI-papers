const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

class TestNode {
  constructor(tagName = null, text = "") {
    this.tagName = tagName?.toUpperCase() || null;
    this.children = [];
    this.attributes = {};
    this.listeners = {};
    this.style = {};
    this.text = text;
  }

  append(...nodes) {
    this.children.push(...nodes);
  }

  replaceChildren(...nodes) {
    this.children = nodes;
  }

  setAttribute(name, value) {
    this.attributes[name] = value;
  }

  removeAttribute(name) {
    delete this.attributes[name];
  }

  addEventListener(type, listener) {
    (this.listeners[type] ||= []).push(listener);
  }

  async dispatchEvent(type) {
    for (const listener of this.listeners[type] || []) await listener({ target: this });
  }

  get textContent() {
    return this.text + this.children.map((child) => child.textContent).join("");
  }

  set textContent(value) {
    this.text = String(value);
    this.children = [];
  }
}

const document = {
  createElement: (tagName) => new TestNode(tagName),
  createDocumentFragment: () => new TestNode(),
  createTextNode: (value) => new TestNode(null, String(value)),
};
const clipboardWrites = [];
const context = {
  document,
  URL,
  window: { location: { href: "https://example.test/" } },
  navigator: { clipboard: { writeText: async (value) => clipboardWrites.push(value) } },
  setTimeout: () => 1,
  clearTimeout: () => {},
};
const source = fs.readFileSync(path.join(__dirname, "../markdown.js"), "utf8");
vm.runInNewContext(source, context);

function render(markdown, options) {
  const container = new TestNode("div");
  context.renderMarkdown(markdown, container, options);
  return container;
}

function descendants(node, tagName) {
  const matches = [];
  for (const child of node.children) {
    if (child.tagName === tagName.toUpperCase()) matches.push(child);
    matches.push(...descendants(child, tagName));
  }
  return matches;
}

test("renders the Dream-RSI comparison as a real three-column table", () => {
  const markdown = fs.readFileSync(path.join(__dirname, "../faqs/DreamRSI.md.md"), "utf8");
  const result = render(markdown);
  const tables = descendants(result, "table");
  assert.ok(tables.length >= 1);
  assert.equal(descendants(tables[0], "th").length, 3);
  assert.equal(descendants(tables[0], "tbody")[0].children.length, 8);
  assert.match(tables[0].textContent, /元层优化对象/);
  assert.match(tables[0].textContent, /回放更优不保证在线更优/);
});

test("preserves inline Markdown, escaped pipes, and column alignment", () => {
  const result = render([
    "| Name | Value | Note |",
    "| :--- | ---: | :---: |",
    "| **A** | `x|y` | left \\| right |",
    "| B | 2 | [site](https://example.com) |",
  ].join("\n"));
  const table = descendants(result, "table")[0];
  const headers = descendants(table, "th");
  const cells = descendants(table, "td");
  assert.deepEqual(headers.map((cell) => cell.style.textAlign), ["left", "right", "center"]);
  assert.equal(descendants(table, "strong")[0].textContent, "A");
  assert.equal(descendants(table, "code")[0].textContent, "x|y");
  assert.equal(cells[2].textContent, "left | right");
  assert.equal(descendants(table, "a")[0].href, "https://example.com/");
});

test("does not turn ordinary pipe text or fenced code into tables", () => {
  const result = render("A | B\n\n```\n| A | B |\n| --- | --- |\n```");
  assert.equal(descendants(result, "table").length, 0);
  assert.equal(descendants(result, "p")[0].textContent, "A | B");
  assert.match(descendants(result, "code")[0].textContent, /\| A \| B \|/);
});

test("normalizes short and long rows to the header column count", () => {
  const result = render("| A | B |\n| --- | --- |\n| 1 |\n| 2 | 3 | ignored |");
  const rows = descendants(result, "tbody")[0].children;
  assert.equal(rows[0].children.length, 2);
  assert.equal(rows[0].children[1].textContent, "");
  assert.equal(rows[1].children.length, 2);
  assert.equal(rows[1].textContent, "23");
});


test("renders standard Markdown images relative to their FAQ source", () => {
  const result = render("![回放器结构](static/replay.png)", {
    baseUrl: "https://example.test/faqs/DreamRSI.md",
  });
  const image = descendants(result, "img")[0];
  assert.equal(image.src, "https://example.test/faqs/static/replay.png");
  assert.equal(image.alt, "回放器结构");
  assert.equal(image.loading, "lazy");
});

test("resolves Obsidian attachments from the FAQ static directory", () => {
  const result = render("![[Pasted image 20261221170441.png|历史经验回放器]]", {
    baseUrl: "https://example.test/faqs/DreamRSI.md.md",
  });
  const image = descendants(result, "img")[0];
  assert.equal(image.src, "https://example.test/faqs/static/Pasted%20image%2020261221170441.png");
  assert.equal(image.alt, "历史经验回放器");
});

test("extracts the first content image and ignores front matter and fenced code", () => {
  const image = context.firstMarkdownImage([
    "---",
    "paper: arxiv:2609.14858",
    "---",
    "```md",
    "![ignored](ignored.png)",
    "```",
    "![[Pasted image 20261221170441.png]]",
    "![second](second.png)",
  ].join("\n"), { baseUrl: "https://example.test/faqs/DreamRSI.md.md" });
  assert.equal(image.src, "https://example.test/faqs/static/Pasted%20image%2020261221170441.png");
});

test("renders the actual DreamRSI FAQ attachment", () => {
  const markdown = fs.readFileSync(path.join(__dirname, "../faqs/DreamRSI.md.md"), "utf8");
  const result = render(markdown, { baseUrl: "https://example.test/faqs/DreamRSI.md.md" });
  const images = descendants(result, "img");
  assert.equal(images.length, 1);
  assert.match(images[0].src, /\/faqs\/static\/Pasted%20image%2020261221170441\.png$/);
});

test("renders language metadata and keeps code HTML inert", () => {
  const result = render("```html\n<section><img src=x onerror=alert(1)></section>\n```");
  const wrapper = descendants(result, "div").find((node) => node.className === "markdown-code-block");
  const code = descendants(wrapper, "code")[0];
  assert.equal(code.className, "language-html");
  assert.equal(code.textContent, "<section><img src=x onerror=alert(1)></section>");
  assert.equal(descendants(wrapper, "img").length, 0);
  assert.equal(descendants(wrapper, "span")[0].textContent, "html");
  assert.equal(descendants(wrapper, "button")[0].textContent, "复制");
});

test("supports tilde fences, longer delimiters, and unclosed blocks", () => {
  const result = render([
    "````js",
    "const fence = ````;",
    "```",
    "````",
    "~~~python extra=1",
    "print('ok')",
    "~~~",
    "~~~text",
    "unclosed",
  ].join("\n"));
  const blocks = descendants(result, "div").filter((node) => node.className === "markdown-code-block");
  const codes = descendants(result, "pre").map((pre) => descendants(pre, "code")[0]);
  assert.equal(blocks.length, 3);
  assert.equal(codes[0].className, "language-js");
  assert.match(codes[0].textContent, /```/);
  assert.equal(codes[1].className, "language-python");
  assert.equal(codes[1].textContent, "print('ok')");
  assert.equal(codes[2].textContent, "unclosed");
});

test("finds FAQ headings only outside fenced code", () => {
  const content = [
    "## First",
    "```md",
    "## Not a question",
    "```",
    "~~~text",
    "## Also not a question",
    "~~~",
    "## Second",
  ].join("\n");
  const headings = context.findMarkdownHeadings(content);
  assert.deepEqual(Array.from(headings, (heading) => heading.text), ["First", "Second"]);
  assert.equal(content.slice(headings[0].index + headings[0].length, headings[1].index).includes("## Not a question"), true);
});

test("copies exactly the visible code and exposes success feedback", async () => {
  const source = "const value = '<safe>';";
  const result = render(`\`\`\`js\n${source}\n\`\`\``);
  const button = descendants(result, "button")[0];
  await button.dispatchEvent("click");
  assert.equal(clipboardWrites.at(-1), source);
  assert.equal(button.textContent, "已复制");
  assert.equal(button.attributes["data-state"], "copied");
  assert.equal(button.disabled, false);
});
