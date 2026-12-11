const state = { papers: [], query: "", year: "", sort: "newest" };

const elements = {
  list: document.querySelector("#papers"),
  empty: document.querySelector("#empty"),
  template: document.querySelector("#paper-template"),
  dialog: document.querySelector("#paper-dialog"),
  detail: document.querySelector("#paper-detail"),
};

function text(value) {
  return value == null ? "" : String(value);
}

function authorsOf(paper) {
  return Array.isArray(paper.authors) ? paper.authors.join(", ") : text(paper.authors);
}

function filteredPapers() {
  const query = state.query.toLocaleLowerCase();
  return state.papers
    .filter((paper) => !state.year || text(paper.year) === state.year)
    .filter((paper) => {
      const haystack = [paper.title, authorsOf(paper), paper.abstract, paper.venue, ...(paper.tags || [])]
        .join(" ").toLocaleLowerCase();
      return haystack.includes(query);
    })
    .sort((a, b) => {
      if (state.sort === "title") return text(a.title).localeCompare(text(b.title));
      const difference = (Number(b.year) || 0) - (Number(a.year) || 0);
      return state.sort === "oldest" ? -difference : difference;
    });
}

function openDetails(paper) {
  elements.detail.replaceChildren();
  const title = document.createElement("h2");
  title.textContent = text(paper.title) || "未命名论文";
  const meta = document.createElement("p");
  meta.className = "paper-meta";
  meta.textContent = [paper.year, paper.venue].filter(Boolean).join(" · ");
  const authors = document.createElement("p");
  authors.className = "paper-authors";
  authors.textContent = authorsOf(paper);
  const abstract = document.createElement("p");
  abstract.className = "detail-abstract";
  abstract.textContent = text(paper.abstract) || "暂无摘要。";
  const links = document.createElement("div");
  links.className = "detail-links";
  for (const [key, label] of [["url", "论文页面 ↗"], ["pdf", "阅读 PDF ↗"], ["github", "代码仓库 ↗"], ["doi", "DOI ↗"]]) {
    if (!paper[key]) continue;
    const link = document.createElement("a");
    link.href = key === "doi" && !text(paper[key]).startsWith("http") ? `https://doi.org/${paper[key]}` : paper[key];
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label;
    links.append(link);
  }
  elements.detail.append(title, meta, authors, abstract, links);
  elements.dialog.showModal();
}

function render() {
  const papers = filteredPapers();
  elements.list.replaceChildren();
  for (const paper of papers) {
    const card = elements.template.content.cloneNode(true);
    card.querySelector(".paper-year").textContent = text(paper.year) || "年份未知";
    card.querySelector(".paper-venue").textContent = text(paper.venue);
    card.querySelector(".paper-title").textContent = text(paper.title) || "未命名论文";
    card.querySelector(".paper-authors").textContent = authorsOf(paper);
    card.querySelector(".paper-abstract").textContent = text(paper.abstract);
    for (const tag of paper.tags || []) {
      const badge = document.createElement("span");
      badge.className = "tag";
      badge.textContent = tag;
      card.querySelector(".paper-tags").append(badge);
    }
    card.querySelector(".paper-title").addEventListener("click", () => openDetails(paper));
    card.querySelector(".details-button").addEventListener("click", () => openDetails(paper));
    elements.list.append(card);
  }
  document.querySelector("#result-count").textContent = state.papers.length ? `显示 ${papers.length} / ${state.papers.length} 篇` : "";
  elements.empty.hidden = papers.length > 0;
  document.querySelector("#empty-title").textContent = state.papers.length ? "没有匹配的论文" : "还没有论文";
  document.querySelector("#empty-description").textContent = state.papers.length
    ? "试试其他关键词或清除年份筛选。"
    : "将 JSON 元数据放入 ~/.cache/papers，然后运行同步脚本。";
}

function renderStats() {
  const years = state.papers.map((paper) => Number(paper.year)).filter(Boolean);
  const venues = new Set(state.papers.map((paper) => paper.venue).filter(Boolean));
  document.querySelector("#paper-count").textContent = state.papers.length;
  document.querySelector("#venue-count").textContent = venues.size;
  document.querySelector("#year-range").textContent = years.length ? `${Math.min(...years)}–${Math.max(...years)}` : "—";
  const filter = document.querySelector("#year-filter");
  for (const year of [...new Set(years)].sort((a, b) => b - a)) {
    const option = document.createElement("option");
    option.value = option.textContent = year;
    filter.append(option);
  }
}

async function loadPapers() {
  try {
    const response = await fetch("data/papers.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    state.papers = Array.isArray(data) ? data : data.papers || [];
    renderStats();
  } catch (error) {
    document.querySelector("#empty-title").textContent = "元数据加载失败";
    document.querySelector("#empty-description").textContent = "请通过本地 HTTP 服务预览，并检查 data/papers.json。";
    console.error(error);
  }
  render();
}

document.querySelector("#search").addEventListener("input", (event) => { state.query = event.target.value.trim(); render(); });
document.querySelector("#year-filter").addEventListener("change", (event) => { state.year = event.target.value; render(); });
document.querySelector("#sort").addEventListener("change", (event) => { state.sort = event.target.value; render(); });
document.querySelector("#close-dialog").addEventListener("click", () => elements.dialog.close());
elements.dialog.addEventListener("click", (event) => { if (event.target === elements.dialog) elements.dialog.close(); });
loadPapers();
