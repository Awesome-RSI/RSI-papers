const detail = document.querySelector("#paper-detail");
let currentPaper;

function text(value) {
  return value == null ? "" : String(value);
}

function displayValue(value) {
  if (Array.isArray(value)) return value.map(displayValue).filter(Boolean).join(" · ");
  if (value && typeof value === "object") return Object.entries(value).map(([key, item]) => `${key}: ${displayValue(item)}`).join(" · ");
  return text(value);
}

function authorsOf(paper) {
  return Array.isArray(paper.authors) ? paper.authors.join(", ") : text(paper.authors);
}

function formatDateTime(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return text(value);
  return `${date.toISOString().slice(0, 19).replace("T", " ")} UTC`;
}

function showError(title, description) {
  document.title = `${title} · RSI Papers`;
  const heading = document.createElement("h1");
  heading.textContent = title;
  const message = document.createElement("p");
  message.textContent = description;
  detail.replaceChildren(heading, message);
}

function createSection(title) {
  const section = document.createElement("section");
  section.className = "detail-section";
  const heading = document.createElement("h2");
  heading.textContent = title;
  section.append(heading);
  return section;
}

function createMetadata(rows) {
  const list = document.createElement("dl");
  list.className = "metadata-list";
  for (const [label, value] of rows) {
    if (value == null || value === "" || (Array.isArray(value) && !value.length)) continue;
    const term = document.createElement("dt");
    term.textContent = label;
    const description = document.createElement("dd");
    description.textContent = displayValue(value);
    list.append(term, description);
  }
  return list;
}

function createTagGroup(values) {
  const tags = document.createElement("div");
  tags.className = "paper-tags";
  for (const value of [].concat(values || [])) {
    const badge = document.createElement("span");
    badge.className = "tag";
    badge.textContent = displayValue(value);
    tags.append(badge);
  }
  return tags;
}

function renderPaper(paper) {
  const title = text(paper.title) || t("unknownTitle");
  document.title = `${title} · RSI Papers`;

  const meta = document.createElement("div");
  meta.className = "paper-meta";
  const published = document.createElement("span");
  published.textContent = formatDateTime(paper.published_at || paper.year);
  const venue = venueInfo(paper.venue);
  const venueBadge = document.createElement("span");
  venueBadge.className = `venue-badge venue-${venue.kind}`;
  venueBadge.textContent = paper.venue || t("unknownVenue");
  const citations = document.createElement("span");
  citations.textContent = paper.citation_count != null ? t("citations", { count: Number(paper.citation_count).toLocaleString() }) : t("unknownCitations");
  meta.append(published, venueBadge, citations);
  const heading = document.createElement("h1");
  heading.textContent = title;
  const authors = document.createElement("p");
  authors.className = "detail-authors";
  authors.textContent = authorsOf(paper);

  const links = document.createElement("div");
  links.className = "detail-links";
  for (const [key, label] of [["url", t("paperPage")], ["pdf", t("readPdf")], ["github", t("codeRepository")], ["doi", "DOI ↗"]]) {
    if (!paper[key]) continue;
    const link = document.createElement("a");
    link.href = key === "doi" && !text(paper[key]).startsWith("http") ? `https://doi.org/${paper[key]}` : paper[key];
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label;
    links.append(link);
  }

  const basic = createSection(t("basicInfo"));
  basic.append(createMetadata([
    [t("nickname"), paper.nickname],
    [t("collectionType"), paper.collection_metadata?.type],
    [t("arxivId"), paper.arxiv_id],
    [t("publishedAt"), formatDateTime(paper.published_at || paper.year)],
    [t("updatedAt"), formatDateTime(paper.updated_at)],
    [t("addedAt"), formatDateTime(paper.collection_added_at)],
    [t("venueLabel"), paper.venue],
    [t("typeLabel"), t({ top: "typeTop", workshop: "typeWorkshop", findings: "typeFindings", preprint: "typePreprint", journal: "typeJournal", other: "typeOther" }[venue.kind])],
    [t("publicationStatus"), paper.publication_status],
    ["DOI", paper.doi],
    [t("citationCount"), paper.citation_count],
    [t("citationSource"), paper.citation_source],
    [t("citationCheckedAt"), formatDateTime(paper.citation_checked_at)],
  ]));
  detail.replaceChildren(meta, heading, authors, links, basic);

  if (paper.institutions?.length) {
    const institutions = createSection(t("authorsInstitutions"));
    institutions.append(createMetadata([[t("institutions"), paper.institutions], [t("authorCount"), paper.authors?.length], [t("institutionCount"), paper.institutions.length]]));
    detail.append(institutions);
  }

  for (const [key, label] of [["abstract", t("abstract")], ["abstract_zh", t("abstractZh")], ["summary", t("summary")], ["summary_zh", t("summaryZh")]]) {
    if (!paper[key]) continue;
    const section = createSection(label);
    const paragraph = document.createElement("p");
    paragraph.className = "detail-abstract";
    paragraph.textContent = paper[key];
    section.append(paragraph);
    detail.append(section);
  }

  const taxonomyLabels = {
    artifact: t("artifact"), mode: t("mode"), topology: t("topology"), selection: t("selection"),
    updater: t("updater"), source: t("source"), feedback: t("feedback"), frequency: t("frequency"), scope: t("scope"),
  };
  if (paper.rsi_taxonomy && Object.keys(paper.rsi_taxonomy).length) {
    const taxonomy = createSection(t("taxonomy"));
    taxonomy.append(createMetadata(Object.entries(taxonomyLabels).map(([key, label]) => [label, paper.rsi_taxonomy[key]])));
    detail.append(taxonomy);
  }

  const topics = [...new Set([...(paper.tags || []), ...(paper.research_directions || []), ...(paper.research_keywords || []), ...(paper.arxiv_categories || [])])];
  if (topics.length) {
    const research = createSection(t("researchTopics"));
    research.append(createTagGroup(topics));
    detail.append(research);
  }
}

async function loadPaper() {
  try {
    const response = await fetch("data/papers.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const papers = Array.isArray(data) ? data : data.papers || [];
    const id = Number(new URLSearchParams(window.location.search).get("id"));
    if (!Number.isInteger(id) || id < 0 || !papers[id]) {
      showError(t("notFound"), t("notFoundDescription"));
      return;
    }
    currentPaper = papers[id];
    renderPaper(currentPaper);
  } catch (error) {
    showError(t("detailLoadFailed"), t("detailLoadFailedDescription"));
    console.error(error);
  }
}

document.addEventListener("languagechange", () => {
  if (currentPaper) renderPaper(currentPaper);
});
loadPaper();
