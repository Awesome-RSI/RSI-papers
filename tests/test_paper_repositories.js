const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

class TestNode {
  constructor(tagName) {
    this.tagName = tagName.toUpperCase();
    this.children = [];
    this.dataset = {};
    this.className = "";
    this.text = "";
  }

  append(...nodes) {
    this.children.push(...nodes);
  }

  replaceChildren(...nodes) {
    this.children = nodes;
  }

  get textContent() {
    return this.text + this.children.map((child) => child.textContent).join("");
  }

  set textContent(value) {
    this.text = String(value);
    this.children = [];
  }
}

const detail = new TestNode("div");
const context = {
  document: {
    querySelector: () => detail,
    createElement: (tagName) => new TestNode(tagName),
    addEventListener: () => {},
  },
  window: { location: { search: "" } },
  fetch: () => new Promise(() => {}),
  URL,
  console,
  t: (key, values = {}) => {
    const labels = {
      paperPage: "论文页面 ↗",
      readPdf: "阅读 PDF ↗",
      codeRepository: "代码仓库 ↗",
      codeRepositoryName: "代码：{repository} ↗",
    };
    return Object.entries(values).reduce(
      (label, [name, value]) => label.replace(`{${name}}`, value),
      labels[key] || key,
    );
  },
};

vm.runInNewContext(
  fs.readFileSync(path.join(__dirname, "../paper.js"), "utf8"),
  context,
);

test("renders an independent link for every repository", () => {
  const links = context.createActionLinks({
    github: [
      "https://github.com/openai/codex",
      "https://github.com/THUDM/slime",
    ],
  });

  assert.equal(links.children.length, 2);
  assert.deepEqual(links.children.map((link) => link.textContent), [
    "代码：openai/codex ↗",
    "代码：THUDM/slime ↗",
  ]);
  assert.deepEqual(links.children.map((link) => link.href), [
    "https://github.com/openai/codex",
    "https://github.com/THUDM/slime",
  ]);
  for (const link of links.children) {
    assert.equal(link.target, "_blank");
    assert.equal(link.rel, "noopener noreferrer");
    assert.equal(link.dataset.track, "paper_link_github");
  }
});

test("keeps the original label for a single repository", () => {
  const links = context.createActionLinks({
    github: ["https://github.com/openai/codex"],
  });

  assert.equal(links.children.length, 1);
  assert.equal(links.children[0].textContent, "代码仓库 ↗");
  assert.equal(links.children[0].href, "https://github.com/openai/codex");
});

test("deduplicates repeated repository URLs", () => {
  const links = context.createActionLinks({
    github: [
      "https://github.com/openai/codex",
      "https://github.com/openai/codex",
    ],
  });

  assert.equal(links.children.length, 1);
  assert.equal(links.children[0].textContent, "代码仓库 ↗");
});
