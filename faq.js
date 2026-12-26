const container = document.querySelector("#faq-detail");
let renderState = null;

function showError(title, description) {
  document.title = `${title} · RSI Papers`;
  const heading = document.createElement("h1");
  heading.textContent = title;
  const message = document.createElement("p");
  message.textContent = description;
  container.replaceChildren(heading, message);
}

async function loadQuestion() {
  // 构建期生成的独立问题页：数据已内联
  if (window.__FAQ_QUESTION__) {
    renderState = window.__FAQ_QUESTION__;
    renderQuestion();
    return;
  }
  try {
    const params = new URLSearchParams(window.location.search);
    const paperId = Number(params.get("paper"));
    const faqIndex = Number(params.get("faq"));
    const questionIndex = Number(params.get("q"));

    const response = await fetch("data/papers.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const papers = Array.isArray(data) ? data : data.papers || [];
    const paper = Number.isInteger(paperId) && paperId >= 0 ? papers[paperId] : null;
    if (!paper) {
      showError(t("notFound"), t("notFoundDescription"));
      return;
    }

    // FAQ 已在同步阶段解析进 papers.json 的 paper.faqs
    const entry = (paper.faqs || [])[faqIndex];
    const question = entry && entry.questions[questionIndex];
    if (!question) {
      showError(t("notFound"), t("notFoundDescription"));
      return;
    }
    renderState = { paper, paperIndex: paperId, entry, question };
    renderQuestion();
  } catch (error) {
    showError(t("detailLoadFailed"), t("detailLoadFailedDescription"));
    console.error(error);
  }
}

function renderQuestion() {
  const { paper, entry, question } = renderState;
  const paperIndex = Number.isInteger(renderState.paperIndex)
    ? renderState.paperIndex
    : Number(new URLSearchParams(window.location.search).get("paper"));
  const paperUrl = renderState.paperUrl || paperDetailUrl(paper, paperIndex);
  document.title = `${question.title} · RSI Papers`;
  if (typeof trackDetailView === 'function') trackDetailView('faq', question.title);
  document.querySelector("#faq-back").href = paperUrl + "#paper-faqs";

  const breadcrumb = document.createElement("p");
  breadcrumb.className = "faq-breadcrumb";
  const paperLink = document.createElement("a");
  paperLink.href = paperUrl;
  paperLink.textContent = paper.title || t("unknownTitle");
  const docTitle = document.createElement("span");
  docTitle.textContent = entry.title;
  breadcrumb.append(paperLink, document.createTextNode(" / "), docTitle);

  const heading = document.createElement("h1");
  heading.className = "faq-question-title";
  heading.textContent = question.title;

  const answer = document.createElement("div");
  answer.className = "faq-answer";
  renderMarkdown(question.content, answer, { baseUrl: faqBaseUrl(entry) });
  container.replaceChildren(breadcrumb, heading, answer);
}

document.addEventListener("languagechange", () => {
  if (renderState) renderQuestion();
});
if (typeof enableFloatingBackLink === "function") enableFloatingBackLink();
loadQuestion();
