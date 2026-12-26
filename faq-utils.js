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

// 移动端阅读长文时顶部返回链接会滚出视野，补一个固定在左下角的悬浮返回按钮（仅小屏显示，样式见 styles.css）
function enableFloatingBackLink() {
  const backLink = document.querySelector(".back-link");
  if (!backLink || document.querySelector(".back-fab")) return;
  const fab = document.createElement("a");
  fab.className = "back-fab";
  fab.href = backLink.href;
  fab.textContent = "←";
  fab.setAttribute("aria-label", backLink.textContent.trim());
  if (backLink.dataset.track) fab.dataset.track = backLink.dataset.track;
  document.body.append(fab);
}
