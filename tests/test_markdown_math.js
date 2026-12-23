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

  addEventListener() {}

  removeAttribute(name) {
    delete this.attributes[name];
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
const context = {
  document,
  URL,
  window: { location: { href: "https://example.test/" } },
  navigator: { clipboard: { writeText: async () => {} } },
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

test("renders multi-line $$...$$ as a block math element with subscripts", () => {
  const result = render("公式：\n\n$$\nx_t=(M_t,H_t,D_t,T_t,Imp_t)\n$$\n\n分别对应各组件。");
  const blocks = descendants(result, "div").filter((node) => /(^|\s)math-block(\s|$)/.test(node.className || ""));
  assert.equal(blocks.length, 1);
  assert.match(blocks[0].innerHTML, /<sub>t<\/sub>/);
  assert.match(blocks[0].innerHTML, /M<sub>t<\/sub>,H<sub>t<\/sub>/);
  assert.match(blocks[0].innerHTML, /x<sub>t<\/sub>=\(M<sub>t<\/sub>,H<sub>t<\/sub>/);
});

test("renders single-line $$...$$ with \\text and arrows", () => {
  const result = render("$$\n\\text{诊断瓶颈}\\rightarrow\\text{提出修改}\n$$".replace(/\n/g, " "));
  const blocks = descendants(result, "div").filter((node) => /(^|\s)math-block(\s|$)/.test(node.className || ""));
  assert.equal(blocks.length, 1);
  assert.match(blocks[0].innerHTML, /诊断瓶颈/);
  assert.match(blocks[0].innerHTML, /→/);
  assert.doesNotMatch(blocks[0].innerHTML, /\\text|\\rightarrow/);
});

test("renders inline $...$ as a span without consuming surrounding text", () => {
  const result = render("普通自我改进主要改变 $M/H/D/T$ ，而 RSI 还要求 $Imp_t$ 本身可以被更新：");
  const maths = descendants(result, "span").filter((node) => /(^|\s)math(\s|$)/.test(node.className || ""));
  assert.equal(maths.length, 2);
  assert.match(maths[0].innerHTML, /M\/H\/D\/T/);
  assert.match(maths[1].innerHTML, /<sub>t<\/sub>/);
  const paragraph = descendants(result, "p")[0];
  assert.match(paragraph.textContent, /而 RSI 还要求/);
});

test("renders superscripts, greek letters, and relations", () => {
  const result = render("$$\nImp_t\\rightarrow Imp_{t+1}\n$$");
  const blocks = descendants(result, "div").filter((node) => /(^|\s)math-block(\s|$)/.test(node.className || ""));
  assert.equal(blocks.length, 1);
  assert.match(blocks[0].innerHTML, /→/);
  assert.match(blocks[0].innerHTML, /<sub>t\+1<\/sub>/);
  const inline = render("当 $\\alpha \\geq \\beta$ 时");
  const math = descendants(inline, "span").find((node) => /(^|\s)math(\s|$)/.test(node.className || ""));
  assert.match(math.innerHTML, /α/);
  assert.match(math.innerHTML, /≥/);
});

test("leaves fenced code with dollar signs untouched", () => {
  const result = render("```\nprice = $100 + $200\n```\n\n以及 $x$ 行内。");
  assert.match(descendants(result, "code")[0].textContent, /\$100 \+ \$200/);
  assert.equal(descendants(result, "span").filter((node) => /(^|\s)math(\s|$)/.test(node.className || "")).length, 1);
});
