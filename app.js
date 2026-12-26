const PAGE_SIZE = 20;
const state = { papers: [], covers: new Map(), query: "", year: "", venue: "", tag: "", topVenueOnly: false, githubOnly: false, sort: "recently_updated", page: 1 };

const elements = {
  list: document.querySelector("#papers"),
  empty: document.querySelector("#empty"),
  template: document.querySelector("#paper-template"),
  pagination: document.querySelector("#pagination"),
};

function text(value) {
  return value == null ? "" : String(value);
}

function authorsOf(paper, limit) {
  const authors = Array.isArray(paper.authors) ? paper.authors : text(paper.authors).split(",").filter(Boolean);
  if (!limit || authors.length <= limit) return authors.join(", ");
  return t("authorsMore", { authors: authors.slice(0, limit).join(", "), count: authors.length });
}

function summaryOf(paper) {
  return text(currentLanguage === "zh"
    ? paper.summary_zh || paper.abstract_zh || paper.summary || paper.abstract
    : paper.summary || paper.abstract || paper.summary_zh || paper.abstract_zh);
}

function tagsOf(paper) {
  return [...new Set([...(paper.tags || []), ...(paper.research_directions || []), ...(paper.research_keywords || [])])];
}

function paperKey(paper) {
  if (paper.arxiv_id) return `arxiv:${text(paper.arxiv_id).toLowerCase()}`;
  if (paper.doi) return `doi:${text(paper.doi).toLowerCase().replace(/^https?:\/\/doi\.org\//, "")}`;
  return `title:${text(paper.title).toLowerCase().replace(/\s+/g, " ").trim()}`;
}

function publicationDate(paper) {
  return text(paper.published_at || paper.year).slice(0, 10);
}

function publicationYear(paper) {
  return publicationDate(paper).slice(0, 4);
}

function dateValue(paper, field) {
  const value = paper[field] || (field === "published_at" ? paper.year : "");
  const timestamp = Date.parse(text(value));
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

function filteredPapers() {
  const query = state.query.toLocaleLowerCase();
  return state.papers
    .filter((paper) => !state.year || publicationYear(paper) === state.year)
    .filter((paper) => !state.venue || paper.venue === state.venue)
    .filter((paper) => !state.topVenueOnly || venueInfo(paper.venue).kind === "top")
    .filter((paper) => !state.tag || tagsOf(paper).includes(state.tag))
    .filter((paper) => !state.githubOnly || paper.github)
    .filter((paper) => {
      const haystack = [paper.title, paper.nickname, authorsOf(paper), paper.abstract, paper.abstract_zh, paper.summary, paper.summary_zh, paper.venue, ...tagsOf(paper)]
        .join(" ").toLocaleLowerCase();
      return haystack.includes(query);
    })
    .sort((a, b) => {
      const titleOrder = text(a.nickname || a.title).localeCompare(text(b.nickname || b.title));
      if (state.sort === "title") return titleOrder;
      if (state.sort === "nickname") return text(a.nickname || "￿").localeCompare(text(b.nickname || "￿")) || titleOrder;
      if (state.sort === "venue") return text(a.venue || "￿").localeCompare(text(b.venue || "￿")) || titleOrder;
      if (state.sort === "citations") return (Number(b.citation_count) || 0) - (Number(a.citation_count) || 0) || titleOrder;
      if (state.sort === "recently_added") return dateValue(b, "collection_added_at") - dateValue(a, "collection_added_at") || titleOrder;
      if (state.sort === "recently_updated") return dateValue(b, "markdown_updated_at") - dateValue(a, "markdown_updated_at") || titleOrder;
      const difference = dateValue(b, "published_at") - dateValue(a, "published_at");
      return (state.sort === "oldest" ? -difference : difference) || titleOrder;
    });
}

function renderPagination(total) {
  const pageCount = Math.ceil(total / PAGE_SIZE);
  elements.pagination.replaceChildren();
  elements.pagination.hidden = pageCount <= 1;
  if (pageCount <= 1) return;

  const addButton = (label, page, current = false) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.dataset.page = page;
    button.disabled = page < 1 || page > pageCount;
    if (current) {
      button.className = "current";
      button.setAttribute("aria-current", "page");
    } else {
      button.setAttribute("aria-label", t("pageAria", { page }));
    }
    elements.pagination.append(button);
  };
  const addEllipsis = () => {
    const ellipsis = document.createElement("span");
    ellipsis.textContent = "…";
    elements.pagination.append(ellipsis);
  };

  addButton(t("previous"), state.page - 1);
  const pages = new Set([1, pageCount, ...Array.from({ length: 5 }, (_, index) => state.page - 2 + index)]);
  let previous = 0;
  for (const page of [...pages].filter((page) => page >= 1 && page <= pageCount).sort((a, b) => a - b)) {
    if (previous && page - previous > 1) addEllipsis();
    addButton(page, page, page === state.page);
    previous = page;
  }
  addButton(t("next"), state.page + 1);
}

function render() {
  const papers = filteredPapers();
  const pageCount = Math.max(1, Math.ceil(papers.length / PAGE_SIZE));
  state.page = Math.min(state.page, pageCount);
  const start = (state.page - 1) * PAGE_SIZE;
  const visiblePapers = papers.slice(start, start + PAGE_SIZE);
  elements.list.replaceChildren();
  for (const paper of visiblePapers) {
    const card = elements.template.content.cloneNode(true);
    card.querySelector(".paper-nickname").textContent = text(paper.nickname);
    card.querySelector(".paper-year").textContent = publicationDate(paper) || t("unknownDate");
    const venue = venueInfo(paper.venue);
    const venueBadge = card.querySelector(".paper-venue");
    venueBadge.textContent = paper.venue || t("unknownVenue");
    venueBadge.classList.add("venue-badge", `venue-${venue.kind}`);
    card.querySelector(".paper-citations").textContent = paper.citation_count != null ? t("citations", { count: Number(paper.citation_count).toLocaleString() }) : t("unknownCitations");
    card.querySelector(".paper-title").textContent = (typeof formatMathText === "function" ? formatMathText(text(paper.title)) : text(paper.title)) || t("unknownTitle");
    card.querySelector(".paper-authors").textContent = authorsOf(paper, 3);
    card.querySelector(".paper-abstract").textContent = summaryOf(paper);
    const tags = tagsOf(paper);
    if (paper.rsi_taxonomy?.artifact) tags.unshift(...[].concat(paper.rsi_taxonomy.artifact));
    if (paper.rsi_taxonomy?.mode) tags.unshift(...[].concat(paper.rsi_taxonomy.mode));
    for (const tag of tags.slice(0, 3)) {
      const badge = document.createElement("span");
      badge.className = "tag";
      badge.textContent = tag;
      card.querySelector(".paper-tags").append(badge);
    }
    if (tags.length > 3) {
      const more = document.createElement("span");
      more.className = "tag more-tags";
      more.textContent = `+${tags.length - 3}`;
      card.querySelector(".paper-tags").append(more);
    }
    const detailUrl = paperDetailUrl(paper, state.papers.indexOf(paper));
    const cover = state.covers.get(paperKey(paper));
    if (cover) {
      const article = card.querySelector(".paper-card");
      const link = card.querySelector(".paper-cover");
      const image = card.querySelector(".paper-cover-image");
      article.classList.add("has-cover");
      link.href = detailUrl;
      link.hidden = false;
      image.src = cover.src;
      image.alt = cover.alt || (typeof formatMathText === "function" ? formatMathText(text(paper.title)) : text(paper.title));
      image.addEventListener("error", () => {
        article.classList.remove("has-cover");
        link.hidden = true;
      }, { once: true });
    }
    card.querySelector(".paper-title").href = detailUrl;
    card.querySelector(".details-button").href = detailUrl;
    card.querySelector(".details-button").textContent = `${t("details")} ↗`;
    for (const [selector, key] of [[".paper-pdf", "pdf"], [".paper-github", "github"]]) {
      const link = card.querySelector(selector);
      link.hidden = !paper[key];
      if (paper[key]) {
        link.href = paper[key];
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
    }
    elements.list.append(card);
  }
  document.querySelector("#result-count").textContent = papers.length;
  renderPagination(papers.length);
  elements.empty.hidden = papers.length > 0;
  document.querySelector("#empty-title").textContent = state.papers.length ? t("noMatches") : t("emptyTitle");
  document.querySelector("#empty-description").textContent = state.papers.length ? t("noMatchesDescription") : t("emptyDescription");
}

function fillFilter(selector, values, counts = {}) {
  const select = document.querySelector(selector);
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = counts[value] ? `${value} (${counts[value]})` : value;
    select.append(option);
  }
}

function renderStats() {
  const years = state.papers.map((paper) => Number(publicationYear(paper))).filter(Boolean);
  const venues = new Set(state.papers.map((paper) => paper.venue).filter(Boolean));
  document.querySelector("#paper-count").textContent = state.papers.length;
  document.querySelector("#venue-count").textContent = venues.size;
  document.querySelector("#year-range").textContent = years.length ? `${Math.min(...years)}–${Math.max(...years)}` : "—";
  const options = document.querySelector("#year-options");
  const counts = state.papers.reduce((result, paper) => {
    const year = publicationYear(paper);
    if (year) result[year] = (result[year] || 0) + 1;
    return result;
  }, {});
  for (const [value, label, count] of [["", t("allYears"), state.papers.length], ...Object.entries(counts).sort((a, b) => b[0] - a[0]).map(([year, count]) => [year, year, count])]) {
    const option = document.createElement("label");
    option.className = "filter-option";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "year";
    input.value = value;
    input.checked = !value;
    const name = document.createElement("span");
    name.textContent = label;
    const total = document.createElement("span");
    total.className = "filter-count";
    total.textContent = count;
    option.append(input, name, total);
    options.append(option);
  }
  fillFilter("#venue-filter", [...venues].sort((a, b) => a.localeCompare(b)));
  const tagCounts = state.papers.reduce((counts, paper) => {
    for (const tag of tagsOf(paper)) counts[tag] = (counts[tag] || 0) + 1;
    return counts;
  }, {});
  const tags = Object.keys(tagCounts).sort((a, b) => tagCounts[b] - tagCounts[a] || a.localeCompare(b));
  fillFilter("#tag-filter", tags, tagCounts);
}

function loadPaperCovers() {
  // FAQ 配图已在同步阶段解析进 papers.json，直接取每篇论文第一个问题的第一张图
  const covers = new Map();
  for (const paper of state.papers) {
    for (const entry of paper.faqs || []) {
      const baseUrl = faqBaseUrl(entry);
      for (const question of entry.questions) {
        const image = firstMarkdownImage(question.content, { baseUrl });
        if (image) {
          covers.set(paperKey(paper), image);
          break;
        }
      }
      if (covers.has(paperKey(paper))) break;
    }
  }
  state.covers = covers;
  render();
}

async function loadPapers() {
  try {
    const response = await fetch("data/papers.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    state.papers = Array.isArray(data) ? data : data.papers || [];
    renderStats();
  } catch (error) {
    document.querySelector("#empty-title").textContent = t("loadFailed");
    document.querySelector("#empty-description").textContent = t("loadFailedDescription");
    console.error(error);
  }
  render();
  if (state.papers.length) loadPaperCovers();
}

function resetAndRender() {
  state.page = 1;
  render();
}

let searchTrackTimer;
document.querySelector("#search").addEventListener("input", (event) => {
  state.query = event.target.value.trim();
  resetAndRender();
  clearTimeout(searchTrackTimer);
  const term = state.query;
  if (!term) return;
  searchTrackTimer = setTimeout(() => {
    if (typeof trackEvent === "function") trackEvent("search", { search_term: term, results_count: filteredPapers().length });
  }, 800);
});
document.querySelector("#year-options").addEventListener("change", (event) => { state.year = event.target.value; resetAndRender(); trackFilter("year", event.target.value); });
document.querySelector("#venue-filter").addEventListener("change", (event) => { state.venue = event.target.value; resetAndRender(); trackFilter("venue", event.target.value); });
document.querySelector("#tag-filter").addEventListener("change", (event) => { state.tag = event.target.value; resetAndRender(); trackFilter("tag", event.target.value); });
document.querySelector("#top-venue-only").addEventListener("change", (event) => { state.topVenueOnly = event.target.checked; resetAndRender(); trackFilter("top_venue_only", String(event.target.checked)); });
document.querySelector("#github-only").addEventListener("change", (event) => { state.githubOnly = event.target.checked; resetAndRender(); trackFilter("github_only", String(event.target.checked)); });
document.querySelector("#sort").addEventListener("change", (event) => {
  state.sort = event.target.value;
  resetAndRender();
  if (typeof trackEvent === "function") trackEvent("sort_change", { sort: event.target.value });
});
function trackFilter(filterType, filterValue) {
  if (typeof trackEvent !== "function") return;
  trackEvent("filter_use", { filter_type: filterType, filter_value: filterValue || "all", results_count: filteredPapers().length });
}
elements.pagination.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-page]");
  if (!button || button.disabled) return;
  state.page = Number(button.dataset.page);
  render();
  if (typeof trackEvent === "function") trackEvent("pagination", { page: state.page });
  document.querySelector(".library-heading").scrollIntoView({ block: "start" });
});
// 论文卡片点击：记录选择了哪篇论文、点了哪个入口
elements.list.addEventListener("click", (event) => {
  if (typeof trackEvent !== "function") return;
  const link = event.target.closest("a");
  if (!link) return;
  const card = link.closest(".paper-card");
  const index = [...elements.list.querySelectorAll(".paper-card")].indexOf(card);
  const paper = filteredPapers().slice((state.page - 1) * PAGE_SIZE, state.page * PAGE_SIZE)[index];
  const params = paper ? { item_title: text(paper.nickname || paper.title), venue: text(paper.venue), list_position: index + 1 } : {};
  if (link.classList.contains("paper-title") || link.classList.contains("details-button") || link.classList.contains("paper-cover")) {
    trackEvent("select_item", params);
  } else if (link.classList.contains("paper-pdf")) {
    trackEvent("paper_card_pdf", params);
  } else if (link.classList.contains("paper-github")) {
    trackEvent("paper_card_github", params);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    document.querySelector("#search").focus();
  }
});
document.addEventListener("languagechange", () => {
  const allYears = document.querySelector('#year-options input[value=""]')?.nextElementSibling;
  if (allYears) allYears.textContent = t("allYears");
  render();
});
const sidebar = document.querySelector(".sidebar");
const desktopFilters = window.matchMedia("(min-width: 801px)");
function syncSidebar() {
  // 桌面端强制展开；移动端保持用户选择（默认收起，让论文列表先进入视野）
  if (desktopFilters.matches) sidebar.open = true;
}
desktopFilters.addEventListener("change", syncSidebar);
syncSidebar();
loadPapers();
