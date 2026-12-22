const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

class TestNode {
  constructor(tagName) {
    this.tagName = tagName.toUpperCase();
    this.children = [];
    this.attributes = {};
    this.listeners = {};
    this.className = "";
    this.text = "";
    this.classList = {
      add: (name) => {
        if (!this.className.split(" ").includes(name)) {
          this.className = `${this.className} ${name}`.trim();
        }
      },
    };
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

  addEventListener(type, listener) {
    (this.listeners[type] ||= []).push(listener);
  }

  get textContent() {
    return this.text + this.children.map((child) => child.textContent).join("");
  }

  set textContent(value) {
    this.text = String(value);
    this.children = [];
  }
}

function descendants(node, tagName) {
  return node.children.flatMap((child) => [
    ...(child.tagName === tagName.toUpperCase() ? [child] : []),
    ...descendants(child, tagName),
  ]);
}

function renderFaqs(groups) {
  const container = new TestNode("div");
  const document = {
    title: "",
    querySelector: (selector) => selector === "#faqs-list" ? container : null,
    createElement: (tagName) => new TestNode(tagName),
    addEventListener: () => {},
  };
  const context = {
    document,
    window: { __FAQ_LIST__: groups },
    t: (key) => key === "unknownTitle" ? "未知论文" : key,
    paperDetailUrl: (paper) => `papers/${paper.slug}.html`,
    console,
  };
  vm.runInNewContext(
    fs.readFileSync(path.join(__dirname, "../faqs.js"), "utf8"),
    context,
  );
  return container;
}

test("uses generated nickname/title fields for filter chips and paper tags", () => {
  const container = renderFaqs([
    {
      paperIndex: 32,
      slug: "dream-rsi",
      title: "Dream-RSI: Recursive Self-Improvement",
      nickname: "Dream-RSI",
      questions: [{ title: "What is Dream-RSI?", href: "questions/dream-rsi.html" }],
    },
    {
      paperIndex: 61,
      slug: "evox",
      title: "EvoX: Meta-Evolution for Automated Discovery",
      nickname: "",
      questions: [{ title: "What is EvoX?", href: "questions/evox.html" }],
    },
  ]);

  const chips = descendants(container, "button");
  assert.deepEqual(chips.map((chip) => chip.textContent), [
    "Dream-RSI 1",
    "EvoX: Meta-Evolution for Automated Discovery 1",
  ]);
  assert.deepEqual(descendants(container, "a").map((tag) => tag.textContent), [
    "What is Dream-RSI?",
    "Dream-RSI",
    "What is EvoX?",
    "EvoX: Meta-Evolution for Automated Discovery",
  ]);
  assert.doesNotMatch(container.textContent, /undefined/);
});

test("keeps filtering by paper index after normalizing generated labels", () => {
  const container = renderFaqs([
    {
      paperIndex: 32,
      slug: "dream-rsi",
      title: "Dream-RSI",
      nickname: "Dream-RSI",
      questions: [{ title: "First question", href: "questions/first.html" }],
    },
    {
      paperIndex: 61,
      slug: "evox",
      title: "EvoX",
      nickname: "EvoX",
      questions: [{ title: "Second question", href: "questions/second.html" }],
    },
  ]);

  const chip = descendants(container, "button")[0];
  chip.listeners.click[0]();
  const visibleChips = descendants(container, "button");
  assert.equal(visibleChips[0].attributes["aria-pressed"], "true");
  assert.match(container.textContent, /First question/);
  assert.doesNotMatch(container.textContent, /Second question/);
});
