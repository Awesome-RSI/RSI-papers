const container = document.querySelector("#faqs-list");
let faqItems = [];
let activePaperId = null;
let paperSlugs = null;

function renderFilterBar() {
  const bar = document.createElement("div");
  bar.className = "faq-filter-bar";
  for (const group of faqItems) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "faq-filter-chip";
    if (group.paperId === activePaperId) chip.classList.add("active");
    chip.setAttribute("aria-pressed", group.paperId === activePaperId ? "true" : "false");
    chip.textContent = `${group.paperNickname} ${group.questions.length}`;
    chip.addEventListener("click", () => {
      activePaperId = activePaperId === group.paperId ? null : group.paperId;
      renderFaqsList();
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
  const visibleItems = activePaperId == null ? faqItems : faqItems.filter((group) => group.paperId === activePaperId);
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
      tag.href = paperDetailUrl(group.paperId, paperSlugs);
      tag.textContent = group.paperNickname;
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
  try {
    // 只加载含 FAQ 的论文索引（KB 级），不下载 1MB 的 papers.json
    const [indexResponse, faqsResponse] = await Promise.all([
      fetch("data/faq_papers.json", { cache: "no-cache" }),
      fetch("data/faqs.json", { cache: "no-cache" }),
    ]);
    if (!indexResponse.ok) throw new Error(`HTTP ${indexResponse.status}`);
    if (!faqsResponse.ok) throw new Error(`HTTP ${faqsResponse.status}`);
    const faqPapers = await indexResponse.json();
    const faqsByKey = (await faqsResponse.json()).faqs || {};
    paperSlugs = await loadPaperSlugs();

    faqItems = [];
    await Promise.all(faqPapers.map(async ({ paperIndex, key, title, nickname }) => {
      const entries = faqsByKey[key];
      if (!entries?.length) return;
      let loaded;
      try {
        loaded = await Promise.all(entries.map(async (entry) => {
          const entryResponse = await fetch(entry.source, { cache: "no-cache" });
          if (!entryResponse.ok) throw new Error(`${entry.source}: HTTP ${entryResponse.status}`);
          return { ...entry, markdown: await entryResponse.text() };
        }));
      } catch (error) {
        console.error(error);
        return;
      }
      const questions = [];
      loaded.forEach((entry, faqIndex) => {
        splitFaqQuestions(entry).forEach((question, questionIndex) => {
          const baseUrl = faqBaseUrl(entry);
          questions.push({
            title: question.title,
            href: faqQuestionUrl(paperIndex, faqIndex, questionIndex, paperSlugs),
            excerpt: firstMarkdownParagraph(question.content, { baseUrl }),
            image: firstMarkdownImage(question.content, { baseUrl })?.src || "",
          });
        });
      });
      if (questions.length) {
        faqItems.push({
          paperId: paperIndex,
          paperTitle: title || t("unknownTitle"),
          paperNickname: nickname || title || t("unknownTitle"),
          questions,
        });
      }
    }));
    faqItems.sort((a, b) => a.paperId - b.paperId);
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
