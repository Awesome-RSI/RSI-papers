const container = document.querySelector("#faqs-list");
let faqItems = [];
let activePaperId = null;

function paperLabel(group) {
  return group.paperNickname || group.nickname || group.paperTitle || group.title || t("unknownTitle");
}

function renderFilterBar() {
  const bar = document.createElement("div");
  bar.className = "faq-filter-bar";
  for (const group of faqItems) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "faq-filter-chip";
    if (group.paperIndex === activePaperId) chip.classList.add("active");
    chip.setAttribute("aria-pressed", group.paperIndex === activePaperId ? "true" : "false");
    chip.textContent = `${paperLabel(group)} ${group.questions.length}`;
    chip.addEventListener("click", () => {
      activePaperId = activePaperId === group.paperIndex ? null : group.paperIndex;
      renderFaqsList();
      if (typeof trackEvent === "function") trackEvent("faq_filter", { paper: paperLabel(group), active: activePaperId != null ? "true" : "false" });
    });
    bar.append(chip);
  }
  return bar;
}

function renderFaqsList() {
  document.title = `${t("faqNav")} · RSI Papers`;
  const header = document.createElement("div");
  header.className = "faq-list-header";
  const heading = document.createElement("h1");
  heading.className = "faqs-page-title";
  const visibleItems = activePaperId == null ? faqItems : faqItems.filter((group) => group.paperIndex === activePaperId);
  const total = visibleItems.reduce((sum, group) => sum + group.questions.length, 0);
  heading.textContent = `${t("faqNav")} · ${total}`;
  header.append(heading);
  container.replaceChildren(header);

  if (!faqItems.length) {
    const empty = document.createElement("p");
    empty.className = "faq-error";
    empty.textContent = t("faqEmpty");
    container.append(empty);
    return;
  }

  header.append(renderFilterBar());

  const list = document.createElement("ul");
  list.className = "faq-list";

  for (const group of visibleItems) {
    for (const item of group.questions) {
      const row = document.createElement("li");
      row.className = "faq-summary-card";

      const body = document.createElement("div");
      body.className = "faq-summary-body";

      const title = document.createElement("a");
      title.className = "faq-row-link";
      title.href = item.href;
      title.textContent = item.title;
      body.append(title);

      if (item.excerpt) {
        const excerpt = document.createElement("p");
        excerpt.textContent = item.excerpt;
        body.append(excerpt);
      }

      const tag = document.createElement("a");
      tag.className = "faq-paper-tag";
      tag.href = paperDetailUrl(group, group.paperIndex);
      tag.textContent = paperLabel(group);
      body.append(tag);
      row.append(body);

      if (item.image) {
        const figure = document.createElement("div");
        figure.className = "faq-summary-thumb";
        const image = document.createElement("img");
        image.src = item.image;
        image.alt = "";
        image.loading = "lazy";
        image.decoding = "async";
        figure.append(image);
        row.append(figure);
      }
      list.append(row);
    }
  }
  container.append(list);
}

async function loadAllFaqs() {
  // 构建期已在 faqs.html 内联轻量列表数据；本地开发回退到 papers.json
  if (window.__FAQ_LIST__) {
    faqItems = window.__FAQ_LIST__;
    renderFaqsList();
    return;
  }
  try {
    const response = await fetch("data/papers.json", { cache: "no-cache" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const papers = Array.isArray(data) ? data : data.papers || [];

    faqItems = [];
    papers.forEach((paper, paperIndex) => {
      const questions = [];
      (paper.faqs || []).forEach((entry, faqIndex) => {
        const baseUrl = faqBaseUrl(entry);
        entry.questions.forEach((question, questionIndex) => {
          questions.push({
            title: question.title,
            href: faqQuestionUrl(paper, faqIndex, questionIndex, paperIndex),
            excerpt: firstMarkdownParagraph(question.content, { baseUrl }),
            image: firstMarkdownImage(question.content, { baseUrl })?.src || "",
          });
        });
      });
      if (questions.length) {
        faqItems.push({
          paperIndex,
          paperTitle: paper.title || t("unknownTitle"),
          paperNickname: paper.nickname || paper.title || t("unknownTitle"),
          questions,
        });
      }
    });
    faqItems.sort((a, b) => a.paperIndex - b.paperIndex);
  } catch (error) {
    console.error(error);
    document.title = `${t("detailLoadFailed")} · RSI Papers`;
    const message = document.createElement("p");
    message.className = "faq-error";
    message.textContent = t("faqLoadFailed");
    container.replaceChildren(message);
    return;
  }
  renderFaqsList();
}

document.addEventListener("languagechange", renderFaqsList);
loadAllFaqs();
