function faqText(value) {
  return value == null ? "" : String(value);
}

function faqBaseUrl(entry) {
  return new URL(entry.source, window.location.href).href;
}

// 论文详情页地址：优先使用 build_pages.py 生成的 papers/<slug>.html，回退到 paper.html?id=N
function paperDetailUrl(paper, index) {
  return paper.slug ? `papers/${encodeURIComponent(paper.slug)}.html` : `paper.html?id=${index}`;
}

// FAQ 问题页地址：优先使用 build_pages.py 生成的 questions/<slug>-f<i>-q<j>.html
function faqQuestionUrl(paper, faqIndex, questionIndex, paperIndex) {
  return paper.slug
    ? `questions/${encodeURIComponent(paper.slug)}-f${faqIndex}-q${questionIndex}.html`
    : `faq.html?paper=${paperIndex}&faq=${faqIndex}&q=${questionIndex}`;
}
