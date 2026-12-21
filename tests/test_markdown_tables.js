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
const context = { document, URL, window: { location: { href: "https://example.test/" } } };
const source = fs.readFileSync(path.join(__dirname, "../markdown.js"), "utf8");
vm.runInNewContext(source, context);

function render(markdown) {
  const container = new TestNode("div");
  context.renderMarkdown(markdown, container);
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
  assert.equal(tables.length, 1);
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
  assert.equal(descendants(table, "a")[0].attributes, undefined);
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
