function faqText(value) {
  return value == null ? "" : String(value);
}

function paperKey(paper) {
  if (paper.arxiv_id) return `arxiv:${faqText(paper.arxiv_id).toLowerCase()}`;
  if (paper.doi) return `doi:${faqText(paper.doi).toLowerCase().replace(/^https?:\/\/doi\.org\//, "")}`;
  return `title:${faqText(paper.title).toLowerCase().replace(/\s+/g, " ").trim()}`;
}

function stripFaqFrontmatter(markdown) {
  return String(markdown).replace(/\r\n?/g, "\n").replace(/^---[ \t]*\n[\s\S]*?\n---[ \t]*(?:\n|$)/, "");
}

async function fetchFaqEntries(paper) {
  const response = await fetch("data/faqs.json", { cache: "no-cache" });
  if (response.status === 404) return [];
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  const entries = data.faqs?.[paperKey(paper)] || [];
  return Promise.all(entries.map(async (entry) => {
    const faqResponse = await fetch(entry.source, { cache: "no-cache" });
    if (!faqResponse.ok) throw new Error(`${entry.source}: HTTP ${faqResponse.status}`);
    return { ...entry, markdown: await faqResponse.text() };
  }));
}

function splitFaqQuestions(entry) {
  const content = stripFaqFrontmatter(entry.markdown);
  const headings = findMarkdownHeadings(content);
  return headings.map((heading, index) => {
    const answerStart = heading.index + heading.length;
    const answerEnd = index + 1 < headings.length ? headings[index + 1].index : content.length;
    return { title: heading.text, content: content.slice(answerStart, answerEnd) };
  });
}

function faqBaseUrl(entry) {
  return new URL(entry.source, window.location.href).href;
}

// 论文详情页地址：优先使用 build_pages.py 生成的 papers/<slug>.html，回退到 paper.html?id=N
async function loadPaperSlugs() {
  try {
    const response = await fetch("data/paper_slugs.json", { cache: "no-cache" });
    if (!response.ok) return null;
    const slugs = await response.json();
    return Array.isArray(slugs) ? slugs : null;
  } catch (error) {
    return null;
  }
}

function paperDetailUrl(index, slugs) {
  return slugs && slugs[index] ? `papers/${encodeURIComponent(slugs[index])}.html` : `paper.html?id=${index}`;
}

// FAQ 问题页地址：优先使用 build_pages.py 生成的 questions/<slug>-f<i>-q<j>.html
function faqQuestionUrl(paperIndex, faqIndex, questionIndex, slugs) {
  const slug = slugs && slugs[paperIndex];
  return slug
    ? `questions/${encodeURIComponent(slug)}-f${faqIndex}-q${questionIndex}.html`
    : `faq.html?paper=${paperIndex}&faq=${faqIndex}&q=${questionIndex}`;
}
