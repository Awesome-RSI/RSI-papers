const container = document.querySelector("#faqs-list");
let faqItems = [];

function renderFaqsList() {
  document.title = `${t("faqNav")} · RSI Papers`;
  const heading = document.createElement("h1");
  heading.className = "faqs-page-title";
  heading.textContent = t("faqNav");
  container.replaceChildren(heading);

  if (!faqItems.length) {
    const empty = document.createElement("p");
    empty.className = "faq-error";
    empty.textContent = t("faqEmpty");
    container.append(empty);
    return;
  }

  for (const group of faqItems) {
    const section = document.createElement("section");
    section.className = "faq-document faqs-group";
    const paperLink = document.createElement("h2");
    const link = document.createElement("a");
    link.href = `paper.html?id=${group.paperId}`;
    link.textContent = group.paperTitle;
    paperLink.append(link);
    section.append(paperLink);

    for (const item of group.questions) {
      const card = document.createElement("a");
      card.className = "faq-summary-card";
      card.href = item.href;

      const body = document.createElement("div");
      body.className = "faq-summary-body";
      const title = document.createElement("h3");
      title.textContent = item.title;
      body.append(title);
      if (item.excerpt) {
        const excerpt = document.createElement("p");
        excerpt.textContent = item.excerpt;
        body.append(excerpt);
      }
      card.append(body);

      if (item.image) {
        const figure = document.createElement("div");
        figure.className = "faq-summary-thumb";
        const image = document.createElement("img");
        image.src = item.image;
        image.alt = "";
        image.loading = "lazy";
        image.decoding = "async";
        figure.append(image);
        card.append(figure);
      }
      section.append(card);
    }
    container.append(section);
  }
}

async function loadAllFaqs() {
  try {
    const response = await fetch("data/papers.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const papers = Array.isArray(data) ? data : data.papers || [];

    faqItems = [];
    await Promise.all(papers.map(async (paper, paperId) => {
      let entries;
      try {
        entries = await fetchFaqEntries(paper);
      } catch (error) {
        console.error(error);
        return;
      }
      const questions = [];
      entries.forEach((entry, faqIndex) => {
        splitFaqQuestions(entry).forEach((question, questionIndex) => {
          const baseUrl = faqBaseUrl(entry);
          questions.push({
            title: question.title,
            href: `faq.html?paper=${paperId}&faq=${faqIndex}&q=${questionIndex}`,
            excerpt: firstMarkdownParagraph(question.content, { baseUrl }),
            image: firstMarkdownImage(question.content, { baseUrl })?.src || "",
          });
        });
      });
      if (questions.length) {
        faqItems.push({ paperId, paperTitle: paper.title || t("unknownTitle"), questions });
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
