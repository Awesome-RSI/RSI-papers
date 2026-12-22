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
  try {
    const params = new URLSearchParams(window.location.search);
    const paperId = Number(params.get("paper"));
    const faqIndex = Number(params.get("faq"));
    const questionIndex = Number(params.get("q"));

    const [response, slugs] = await Promise.all([fetch("data/papers.json"), loadPaperSlugs()]);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const papers = Array.isArray(data) ? data : data.papers || [];
    window.__PAPER_SLUGS__ = slugs;
    const paper = Number.isInteger(paperId) && paperId >= 0 ? papers[paperId] : null;
    if (!paper) {
      showError(t("notFound"), t("notFoundDescription"));
      return;
    }

    let entry;
    let question;
    try {
      const entries = await fetchFaqEntries(paper);
      entry = entries[faqIndex];
      question = entry && splitFaqQuestions(entry)[questionIndex];
    } catch (error) {
      console.error(error);
    }
    if (!question) {
      showError(t("notFound"), t("notFoundDescription"));
      return;
    }
    renderState = { paper, entry, question };
    renderQuestion();
  } catch (error) {
    showError(t("detailLoadFailed"), t("detailLoadFailedDescription"));
    console.error(error);
  }
}

function renderQuestion() {
  const { paper, entry, question } = renderState;
  document.title = `${question.title} · RSI Papers`;
  if (typeof trackDetailView === 'function') trackDetailView('faq', question.title);
  document.querySelector("#faq-back").href = paperDetailUrl(Number(new URLSearchParams(window.location.search).get("paper")), window.__PAPER_SLUGS__ || null) + "#paper-faqs";

  const breadcrumb = document.createElement("p");
  breadcrumb.className = "faq-breadcrumb";
  const paperLink = document.createElement("a");
  paperLink.href = paperDetailUrl(Number(new URLSearchParams(window.location.search).get("paper")), window.__PAPER_SLUGS__ || null);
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
loadQuestion();
