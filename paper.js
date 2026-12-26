const detail = document.querySelector("#paper-detail");
let currentPaper;
let currentPaperId = -1;
let currentFaqs = [];
let detailMain;

const NOTE_LABEL_KEYS = {
  "问题与背景": "noteBackground",
  "主要工作": "noteMainWork",
  "创新点": "noteHighlights",
  "局限性": "noteLimitations",
  "下一步工作": "noteFutureWork",
  "阅读笔记": "noteReading",
};

function text(value) {
  return value == null ? "" : String(value);
}

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content != null) node.textContent = content;
  return node;
}

function displayValue(value) {
  if (Array.isArray(value)) return value.map(displayValue).filter(Boolean).join(" · ");
  if (value && typeof value === "object") return Object.entries(value).map(([key, item]) => `${key}: ${displayValue(item)}`).join(" · ");
  return text(value);
}

function formatted(value) {
  const content = text(value);
  return typeof formatMathText === "function" ? formatMathText(content) : content;
}

function authorsOf(paper) {
  return Array.isArray(paper.authors) ? paper.authors.join(", ") : text(paper.authors);
}

function isChinese() {
  return document.documentElement.lang.toLowerCase().startsWith("zh");
}

function formatDateTime(value) {
  if (!value) return "";
  if (/^\d{4}$/.test(text(value))) return text(value);
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return text(value);
  return new Intl.DateTimeFormat(isChinese() ? "zh-CN" : "en", {
    year: "numeric",
    month: isChinese() ? "long" : "short",
    day: "numeric",
  }).format(date);
}

function hasSubstantiveMarkdown(markdown) {
  const normalized = text(markdown).replace(/\s+/g, " ").trim();
  if (!normalized) return false;
  const content = normalized.replace(/^[-*+]\s*/, "");
  const isPlaceholder = content.length < 140 && /^由人工或 Agent (后续|自由记录)/.test(content);
  return !isPlaceholder;
}

function showError(title, description) {
  document.title = `${title} · RSI Papers`;
  detail.replaceChildren(
    element("h1", "", title),
    element("p", "detail-error", description),
  );
}

function createSection(title, id) {
  const section = element("section", "detail-section");
  section.id = id;
  section.dataset.sectionTitle = title;
  section.append(element("h2", "", title));
  return section;
}

function createMetadata(rows) {
  const list = element("dl", "metadata-list");
  for (const [label, value] of rows) {
    if (value == null || value === "" || (Array.isArray(value) && !value.length)) continue;
    const term = element("dt", "", label);
    const description = element("dd");
    if (value instanceof Node) description.append(value);
    else description.textContent = displayValue(value);
    list.append(term, description);
  }
  return list;
}

function metadataLink(label, href) {
  const link = element("a", "metadata-link", label);
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function createTagGroup(values) {
  const tags = element("div", "paper-tags");
  for (const value of [].concat(values || [])) {
    tags.append(element("span", "tag", displayValue(value)));
  }
  return tags;
}

function externalLink(href, label, trackingKey, primary = false) {
  const link = element("a", primary ? "detail-link-primary" : "", label);
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  if (trackingKey) link.dataset.track = trackingKey;
  return link;
}

function createActionLinks(paper) {
  const links = element("div", "detail-links");
  const entries = [
    ["url", t("paperPage"), "paper_link_url"],
    ["pdf", t("readPdf"), "paper_link_pdf"],
  ];
  let hasPrimary = false;
  for (const [key, label, trackingKey] of entries) {
    if (!paper[key]) continue;
    links.append(externalLink(paper[key], label, trackingKey, !hasPrimary));
    hasPrimary = true;
  }
  const repos = [...new Set([].concat(paper.github || []).filter(Boolean))];
  if (repos.length === 1) {
    links.append(externalLink(repos[0], t("codeRepository"), "paper_link_github"));
  } else {
    for (const repository of repos) {
      const label = t("codeRepositoryName", { repository: repositoryName(repository) });
      links.append(externalLink(repository, label, "paper_link_github"));
    }
  }
  return links;
}

function bibtexOf(paper) {
  const authors = Array.isArray(paper.authors) ? paper.authors : [];
  const surname = (authors[0] || "paper").trim().split(/\s+/).pop().toLowerCase().replace(/[^a-z0-9]/g, "") || "paper";
  const method = (paper.nickname || paper.title || "rsi").replace(/[^a-zA-Z0-9]/g, " ").trim().split(/\s+/)[0].toLowerCase() || "rsi";
  const key = `${surname}${paper.year || "nd"}${method}`;
  const fields = [
    ["title", text(paper.title)],
    ["author", authors.join(" and ")],
    ["year", text(paper.year)],
    ["eprint", paper.arxiv_id],
    ["archivePrefix", paper.arxiv_id ? "arXiv" : ""],
    ["primaryClass", paper.arxiv_categories?.[0]],
    ["doi", paper.doi],
    ["url", paper.url],
  ].filter(([, value]) => value);
  return `@article{${key},\n${fields.map(([name, value]) => `  ${name} = {${value}}`).join(",\n")}\n}`;
}

async function copyToClipboard(value) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(value);
      return;
    } catch {
      // Permission policies or automation can reject the modern API; use the DOM fallback.
    }
  }
  const textarea = element("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.className = "clipboard-fallback";
  document.body.append(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  if (!copied) throw new Error("Copy failed");
}

function createCitationDetails(paper) {
  const details = element("details", "citation-details");
  const summary = element("summary", "", t("citePaper"));
  const body = element("div", "citation-body");
  const heading = element("div", "citation-heading");
  heading.append(element("strong", "", "BibTeX"));
  const copy = element("button", "citation-copy", t("copyCitation"));
  copy.type = "button";
  copy.setAttribute("aria-live", "polite");
  copy.addEventListener("click", async () => {
    copy.disabled = true;
    let copied = false;
    try {
      await copyToClipboard(bibtexOf(paper));
      copy.textContent = t("codeCopied");
      copy.dataset.state = "copied";
      copied = true;
    } catch {
      copy.textContent = t("codeCopyFailed");
      copy.dataset.state = "error";
    } finally {
      copy.disabled = false;
      if (typeof trackEvent === "function") trackEvent("copy_citation", { item_title: text(paper.nickname || paper.title), result: copied ? "copied" : "failed" });
      window.setTimeout(() => {
        copy.textContent = t("copyCitation");
        delete copy.dataset.state;
      }, 1800);
    }
  });
  heading.append(copy);
  const pre = element("pre", "citation-code", bibtexOf(paper));
  pre.tabIndex = 0;
  body.append(heading, pre);
  details.append(summary, body);
  return details;
}

function createQuickFacts(paper) {
  const facts = element("dl", "detail-quick-facts");
  const citationValue = paper.citation_count == null ? "—" : Number(paper.citation_count).toLocaleString();
  const identifier = paper.arxiv_id
    ? [t("arxivId"), paper.arxiv_id]
    : ["DOI", paper.doi || "—"];
  const rows = [
    [t("publishedAt"), formatDateTime(paper.published_at || paper.year)],
    [t("citationCount"), citationValue],
    identifier,
    [t("collectionType"), displayValue(paper.collection_metadata?.type || paper.publication_status || "—")],
  ];
  for (const [label, value] of rows) {
    if (!value) continue;
    const item = element("div", "quick-fact");
    item.append(element("dt", "", label), element("dd", "", value));
    facts.append(item);
  }
  return facts;
}

function createIdentity(paper) {
  const identity = element("div", "paper-identity");
  identity.setAttribute("aria-hidden", "true");
  identity.append(
    element("span", "identity-kicker", `RSI / ${paper.year || "RESEARCH"}`),
    element("strong", "identity-name", formatted(paper.nickname || "RSI")),
    element("span", "identity-caption", displayValue(paper.collection_metadata?.type || "research")),
  );
  return identity;
}

function createMarkdownSection(title, markdown, id, expanded = false) {
  const section = element("section", "detail-section");
  section.id = id;
  section.dataset.sectionTitle = title;
  const header = element("div", "detail-section-header");
  const heading = element("h2", "", title);
  const toggle = element("button", "detail-section-toggle", expanded ? t("collapse") : t("expand"));
  toggle.type = "button";
  toggle.setAttribute("aria-expanded", expanded ? "true" : "false");
  toggle.addEventListener("click", () => {
    const collapsed = section.classList.toggle("is-collapsed");
    toggle.textContent = collapsed ? t("expand") : t("collapse");
    toggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
    if (typeof trackEvent === "function") trackEvent("section_toggle", { section: title, expanded: collapsed ? "false" : "true" });
  });
  header.append(heading, toggle);
  section.append(header);
  if (!expanded) section.classList.add("is-collapsed");
  const body = element("div", "markdown-body");
  if (typeof renderMarkdown === "function") {
    renderMarkdown(markdown, body, { baseUrl: new URL("../papers-markdown/", window.location.href).href });
  }
  else body.textContent = markdown;
  section.append(body);
  return section;
}

function createTaxonomySection(paper, taxonomyLabels) {
  const section = createSection(t("taxonomy"), "rsi-taxonomy");
  const grid = element("div", "taxonomy-grid");
  for (const [key, label] of Object.entries(taxonomyLabels)) {
    const values = paper.rsi_taxonomy?.[key];
    if (!values?.length) continue;
    const group = element("div", "taxonomy-group");
    group.append(element("div", "taxonomy-label", label), createTagGroup(values));
    grid.append(group);
  }
  section.append(grid);
  return section;
}

function createAsideHeading(title, count) {
  const heading = element("h2", "", title);
  if (count != null) heading.append(element("span", "aside-count", String(count)));
  return heading;
}

function createBasicInfoCard(paper) {
  const card = element("section", "detail-aside-box detail-info-card");
  card.append(createAsideHeading(t("publicationDetails")));
  const venue = venueInfo(paper.venue);
  const type = t({ top: "typeTop", workshop: "typeWorkshop", findings: "typeFindings", preprint: "typePreprint", journal: "typeJournal", other: "typeOther" }[venue.kind]);
  const citations = paper.citation_count == null
    ? t("unknownCitations")
    : `${Number(paper.citation_count).toLocaleString()}${paper.citation_source ? ` · ${paper.citation_source}` : ""}`;
  card.append(createMetadata([
    [t("publishedAt"), formatDateTime(paper.published_at || paper.year)],
    [t("updatedAt"), formatDateTime(paper.updated_at)],
    [t("venueLabel"), paper.venue],
    [t("typeLabel"), type],
    [t("publicationStatus"), paper.publication_status],
    [t("arxivId"), paper.arxiv_id ? metadataLink(paper.arxiv_id, paper.url || `https://arxiv.org/abs/${paper.arxiv_id}`) : ""],
    ["DOI", paper.doi ? metadataLink(paper.doi, text(paper.doi).startsWith("http") ? paper.doi : `https://doi.org/${paper.doi}`) : ""],
    [t("citationCount"), citations],
  ]));
  return card;
}

function repositoryName(repository) {
  try {
    const url = new URL(repository);
    return url.pathname.replace(/^\/|\.git$/g, "").replace(/\/$/, "") || url.hostname;
  } catch {
    return repository;
  }
}

function createRepositoriesCard(paper) {
  const repositories = [...new Set([].concat(paper.github || []).filter(Boolean))];
  if (!repositories.length) return null;
  const card = element("section", "detail-aside-box");
  card.append(createAsideHeading(t("codeRepositories"), repositories.length));
  const list = element("ul", "repository-list");
  repositories.forEach((repository, index) => {
    const item = element("li");
    const link = externalLink(repository, repositoryName(repository), index === 0 ? "paper_link_github" : "");
    link.append(element("span", "repository-arrow", "↗"));
    item.append(link);
    list.append(item);
  });
  card.append(list);
  return card;
}

function createTopicsCard(paper) {
  const topics = [...new Set([
    ...(paper.tags || []),
    ...(paper.research_directions || []),
    ...(paper.research_keywords || []),
    ...(paper.arxiv_categories || []),
  ])];
  if (!topics.length) return null;
  const card = element("section", "detail-aside-box");
  card.append(createAsideHeading(t("researchTopics")), createTagGroup(topics));
  return card;
}

function createInstitutionsCard(paper) {
  if (!paper.institutions?.length) return null;
  const card = element("section", "detail-aside-box");
  card.append(createAsideHeading(t("authorsInstitutions"), paper.institutions.length));
  const list = element("ul", "institution-list");
  for (const institution of paper.institutions) list.append(element("li", "", institution));
  card.append(list);
  return card;
}

function createCollectionCard(paper) {
  const details = element("details", "detail-aside-box detail-aside-details");
  const summary = element("summary", "", t("collectionInfo"));
  details.append(summary);
  details.append(createMetadata([
    [t("nickname"), formatted(paper.nickname)],
    [t("collectionType"), paper.collection_metadata?.type],
    [t("collection"), paper.collection_metadata?.collection],
    [t("addedAt"), formatDateTime(paper.collection_added_at)],
    [t("citationCheckedAt"), formatDateTime(paper.citation_checked_at)],
    [t("extractedAt"), formatDateTime(paper.extracted_at)],
    [t("metadataSources"), paper.metadata_sources],
  ]));
  if (paper.warnings?.length) {
    const warningTitle = element("h3", "warning-title", t("dataWarnings"));
    const list = element("ul", "detail-warnings");
    for (const warning of paper.warnings) list.append(element("li", "", warning));
    details.append(warningTitle, list);
  }
  return details;
}

function createTableOfContents(main) {
  const sections = [...main.querySelectorAll("[data-section-title]")];
  if (sections.length < 2) return null;
  const nav = element("nav", "detail-aside-box detail-toc");
  nav.setAttribute("aria-label", t("onThisPage"));
  nav.append(createAsideHeading(t("onThisPage")));
  const list = element("ul");
  for (const section of sections) {
    const item = element("li");
    const link = element("a", "", section.dataset.sectionTitle);
    link.href = `#${section.id}`;
    item.append(link);
    list.append(item);
  }
  nav.append(list);
  list.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const target = main.querySelector(link.getAttribute("href"));
    if (!target || !target.classList.contains("is-collapsed")) return;
    target.classList.remove("is-collapsed");
    const toggle = target.querySelector(":scope > .detail-section-header .detail-section-toggle");
    if (toggle) {
      toggle.textContent = t("collapse");
      toggle.setAttribute("aria-expanded", "true");
    }
  });
  return nav;
}

function renderFaqs() {
  if (!currentFaqs.length) return;
  const section = createSection(t("faq"), "paper-faqs");
  currentFaqs.forEach((faq, faqIndex) => {
    const container = element("div", "faq-document");
    if (currentFaqs.length > 1) container.append(element("h3", "", faq.title));
    const list = element("ul", "faq-question-list");
    for (const [questionIndex, question] of (faq.questions || []).entries()) {
      const item = element("li");
      const link = element("a", "", question.title);
      link.href = `../${faqQuestionUrl(currentPaper, faqIndex, questionIndex, currentPaperId)}`;
      item.append(link);
      list.append(item);
    }
    container.append(list);
    section.append(container);
  });
  detailMain.append(section);
}

function renderPaper(paper) {
  const title = formatted(paper.title) || t("unknownTitle");
  document.title = `${title} · RSI Papers`;
  if (typeof trackDetailView === "function") trackDetailView("paper", title);

  const hero = element("div", "paper-hero");
  const heroTop = element("div", "paper-hero-top");
  const heroContent = element("div", "paper-hero-content");
  const meta = element("div", "paper-meta");
  const venue = venueInfo(paper.venue);
  const venueBadge = element("span", `venue-badge venue-${venue.kind}`, paper.venue || t("unknownVenue"));
  const typeLabel = element("span", "hero-type", t({ top: "typeTop", workshop: "typeWorkshop", findings: "typeFindings", preprint: "typePreprint", journal: "typeJournal", other: "typeOther" }[venue.kind]));
  meta.append(venueBadge, typeLabel);
  heroContent.append(meta, element("h1", "", title));

  const authors = element("p", "detail-authors", authorsOf(paper));
  heroContent.append(authors);
  if (paper.institutions?.length) {
    heroContent.append(element("p", "detail-institutions", paper.institutions.join(" · ")));
  }

  const actions = element("div", "detail-actions-row");
  actions.append(createActionLinks(paper), createCitationDetails(paper));
  heroContent.append(actions);
  heroTop.append(heroContent, createIdentity(paper));
  hero.append(heroTop, createQuickFacts(paper));

  const main = element("div", "detail-main");
  const aside = element("aside", "detail-aside");
  detailMain = main;

  if (hasSubstantiveMarkdown(paper.summary)) {
    const summary = element("section", "detail-summary");
    summary.id = "research-summary";
    summary.dataset.sectionTitle = t("researchSummary");
    summary.append(
      element("h2", "", t("researchSummary")),
      element("p", "detail-lede", formatted(paper.summary)),
    );
    main.append(summary);
  }

  if (hasSubstantiveMarkdown(paper.abstract_zh)) {
    main.append(createMarkdownSection(t("abstractZh"), paper.abstract_zh, "abstract-zh", true));
  }
  if (hasSubstantiveMarkdown(paper.summary_zh)) {
    main.append(createMarkdownSection(t("summaryZh"), paper.summary_zh, "key-idea"));
  }

  let noteIndex = 0;
  for (const [sectionTitle, content] of Object.entries(paper.notes || {})) {
    if (!hasSubstantiveMarkdown(content)) continue;
    main.append(createMarkdownSection(t(NOTE_LABEL_KEYS[sectionTitle] || sectionTitle), content, `note-${noteIndex++}`));
  }

  const taxonomyLabels = {
    artifact: t("artifact"), mode: t("mode"), topology: t("topology"), selection: t("selection"),
    updater: t("updater"), source: t("source"), feedback: t("feedback"), frequency: t("frequency"), scope: t("scope"),
  };
  if (paper.rsi_taxonomy && Object.values(paper.rsi_taxonomy).some((values) => values?.length)) {
    main.append(createTaxonomySection(paper, taxonomyLabels));
  }

  renderFaqs();

  aside.append(createBasicInfoCard(paper));
  const toc = createTableOfContents(main);
  if (toc) aside.append(toc);
  if (window.location.hash) {
    const target = main.querySelector(window.location.hash);
    if (target?.classList.contains("is-collapsed")) {
      target.classList.remove("is-collapsed");
      const toggle = target.querySelector(":scope > .detail-section-header .detail-section-toggle");
      if (toggle) {
        toggle.textContent = t("collapse");
        toggle.setAttribute("aria-expanded", "true");
      }
    }
  }
  for (const card of [
    createTopicsCard(paper),
    createRepositoriesCard(paper),
    createInstitutionsCard(paper),
    createCollectionCard(paper),
  ]) {
    if (card) aside.append(card);
  }

  const layout = element("div", "detail-layout");
  layout.append(main, aside);
  detail.replaceChildren(hero, layout);
}

async function loadPaper() {
  if (window.__PAPER__) {
    currentPaper = window.__PAPER__;
    currentPaperId = Number.isInteger(window.__PAPER_INDEX__) ? window.__PAPER_INDEX__ : -1;
    currentFaqs = currentPaper.faqs || [];
    renderPaper(currentPaper);
    return;
  }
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
    currentPaperId = id;
    currentPaper = papers[id];
    currentFaqs = currentPaper.faqs || [];
    renderPaper(currentPaper);
  } catch (error) {
    showError(t("detailLoadFailed"), t("detailLoadFailedDescription"));
    console.error(error);
  }
}

document.addEventListener("languagechange", () => {
  if (currentPaper) renderPaper(currentPaper);
});

if (typeof enableFloatingBackLink === "function") enableFloatingBackLink();
loadPaper();
