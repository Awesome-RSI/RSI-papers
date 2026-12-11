const detail = document.querySelector("#paper-detail");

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
  const title = text(paper.title) || "未命名论文";
  document.title = `${title} · RSI Papers`;

  const meta = document.createElement("div");
  meta.className = "paper-meta";
  const published = document.createElement("span");
  published.textContent = formatDateTime(paper.published_at || paper.year);
  const venue = venueInfo(paper.venue);
  const venueBadge = document.createElement("span");
  venueBadge.className = `venue-badge venue-${venue.kind}`;
  venueBadge.textContent = venue.label;
  const citations = document.createElement("span");
  citations.textContent = paper.citation_count != null ? `${Number(paper.citation_count).toLocaleString()} 次引用` : "引用数未知";
  meta.append(published, venueBadge, citations);
  const heading = document.createElement("h1");
  heading.textContent = title;
  const authors = document.createElement("p");
  authors.className = "detail-authors";
  authors.textContent = authorsOf(paper);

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

  const basic = createSection("基本信息");
  basic.append(createMetadata([
    ["方法简称", paper.nickname],
    ["集合类型", paper.collection_metadata?.type],
    ["arXiv ID", paper.arxiv_id],
    ["首次发布", formatDateTime(paper.published_at || paper.year)],
    ["最近更新", formatDateTime(paper.updated_at)],
    ["收录日期", formatDateTime(paper.collection_added_at)],
    ["发表场所", paper.venue],
    ["发表类型", { top: "顶会主会", workshop: "Workshop", findings: "Findings", preprint: "预印本", journal: "期刊", other: "其他" }[venue.kind]],
    ["发表状态", paper.publication_status],
    ["DOI", paper.doi],
    ["引用数", paper.citation_count],
    ["引用来源", paper.citation_source],
    ["引用查询时间", formatDateTime(paper.citation_checked_at)],
  ]));
  detail.replaceChildren(meta, heading, authors, links, basic);

  if (paper.institutions?.length) {
    const institutions = createSection("作者与机构");
    institutions.append(createMetadata([["机构", paper.institutions], ["作者人数", paper.authors?.length], ["机构数量", paper.institutions.length]]));
    detail.append(institutions);
  }

  for (const [key, label] of [["abstract", "英文摘要"], ["abstract_zh", "中文摘要"], ["summary", "内容概述"], ["summary_zh", "中文内容概述"]]) {
    if (!paper[key]) continue;
    const section = createSection(label);
    const paragraph = document.createElement("p");
    paragraph.className = "detail-abstract";
    paragraph.textContent = paper[key];
    section.append(paragraph);
    detail.append(section);
  }

  const taxonomyLabels = {
    artifact: "改进对象", mode: "RSI 模式", topology: "拓扑结构", selection: "候选选择方式",
    updater: "更新执行者", source: "经验来源", feedback: "反馈类型", frequency: "更新频率", scope: "适用范围",
  };
  if (paper.rsi_taxonomy && Object.keys(paper.rsi_taxonomy).length) {
    const taxonomy = createSection("RSI 分类画像");
    taxonomy.append(createMetadata(Object.entries(taxonomyLabels).map(([key, label]) => [label, paper.rsi_taxonomy[key]])));
    detail.append(taxonomy);
  }

  const topics = [...new Set([...(paper.tags || []), ...(paper.research_directions || []), ...(paper.research_keywords || []), ...(paper.arxiv_categories || [])])];
  if (topics.length) {
    const research = createSection("研究主题");
    research.append(createTagGroup(topics));
    detail.append(research);
  }

  if (paper.metadata_sources || paper.extracted_at || paper.warnings?.length) {
    const source = document.createElement("details");
    source.className = "data-notes";
    const summary = document.createElement("summary");
    summary.textContent = "数据说明";
    source.append(summary, createMetadata([["元数据来源", paper.metadata_sources], ["提取时间", paper.extracted_at], ["警告", paper.warnings]]));
    detail.append(source);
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
      showError("未找到论文", "该论文不存在或链接已失效，请返回论文库重新选择。");
      return;
    }
    renderPaper(papers[id]);
  } catch (error) {
    showError("详情加载失败", "请稍后重试，或返回论文库。");
    console.error(error);
  }
}

loadPaper();
