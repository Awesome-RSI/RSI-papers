const translations = {
  zh: {
    siteTitle: "RSI Papers · 论文索引", detailTitle: "论文详情 · RSI Papers", library: "论文库",
    researchLibrary: "RESEARCH LIBRARY", pageTitle: "Papers & Research", pageDescription: "探索递归自我改进的前沿研究与方法。",
    searchPlaceholder: "搜索标题、作者、摘要或关键词", year: "发表年份", venue: "发表场所", tags: "主题标签",
    publicationType: "论文类型", topOnly: "顶会主会", resources: "资源", githubOnly: "有 GitHub", filters: "筛选",
    libraryStats: "论文库", collected: "收录论文", venueCount: "发表渠道", yearRange: "年份范围",
    papersUnit: "篇论文", sort: "排序方式", recentlyUpdated: "最近更新", newest: "最新发布", oldest: "最早发布", recentlyAdded: "最近收录",
    citationsSort: "最多引用", nicknameSort: "按方法昵称排序", venueSort: "按发表场所排序", titleSort: "按标题排序",
    allYears: "全部年份", allVenues: "全部场所", allTags: "全部标签", details: "查看详情", emptyTitle: "还没有论文",
    emptyDescription: "将 JSON 元数据放入 ~/.cache/papers，然后运行同步脚本。", noMatches: "没有匹配的论文",
    noMatchesDescription: "试试其他关键词或清除筛选条件。", loadFailed: "元数据加载失败",
    loadFailedDescription: "请通过本地 HTTP 服务预览，并检查 data/papers.json。", previous: "← 上一页", next: "下一页 →",
    pageAria: "第 {page} 页", citations: "{count} 次引用", unknownCitations: "引用数未知", unknownVenue: "发表场所未知",
    unknownDate: "日期未知", unknownTitle: "未命名论文", authorsMore: "{authors} 等 {count} 位作者",
    back: "← 返回论文库", loading: "正在加载论文详情…", notFound: "未找到论文",
    notFoundDescription: "该论文不存在或链接已失效，请返回论文库重新选择。", detailLoadFailed: "详情加载失败",
    detailLoadFailedDescription: "请稍后重试，或返回论文库。", paperPage: "论文页面 ↗", readPdf: "阅读 PDF ↗",
    codeRepository: "代码仓库 ↗", codeRepositoryName: "代码：{repository} ↗", basicInfo: "基本信息", nickname: "方法简称", collectionType: "集合类型",
    arxivId: "arXiv ID", publishedAt: "首次发布", updatedAt: "最近更新", addedAt: "收录日期",
    venueLabel: "发表场所", typeLabel: "发表类型", publicationStatus: "发表状态", citationCount: "引用数",
    citationSource: "引用来源", citationCheckedAt: "引用查询时间", authorsInstitutions: "作者与机构",
    institutions: "机构", authorCount: "作者人数", institutionCount: "机构数量", abstract: "英文摘要",
    abstractZh: "摘要", summary: "英文内容概述", summaryZh: "核心思路", taxonomy: "RSI 分类画像",
    artifact: "改进对象", mode: "RSI 模式", topology: "拓扑结构", selection: "候选选择方式", updater: "更新执行者",
    source: "经验来源", feedback: "反馈类型", frequency: "更新频率", scope: "适用范围", researchTopics: "研究主题",
    faq: "常见问题", faqLoadFailed: "常见问题加载失败，请稍后重试。", faqNav: "常见问题", faqDetailTitle: "问题详情 · RSI Papers",
    faqBack: "← 返回论文详情", faqEmpty: "暂时没有常见问题。", faqsLoading: "正在加载常见问题…",
    codePlain: "代码", copyCode: "复制", codeCopied: "已复制", codeCopyFailed: "复制失败", codeScroll: "代码块，可横向滚动",
    typeTop: "顶会主会", typeWorkshop: "Workshop", typeFindings: "Findings", typePreprint: "预印本",
    typeJournal: "期刊", typeOther: "其他", builtFor: "Built for open research",
    noteBackground: "问题与背景", noteMainWork: "主要工作",
    noteHighlights: "创新点", noteLimitations: "局限性", noteFutureWork: "下一步工作", noteReading: "阅读笔记",
    expand: "展开", collapse: "收起",
    collectionInfo: "收录信息", collection: "所属合集", extractedAt: "提取时间", metadataSources: "元信息来源",
    siteViews: "本站总访问量 {pv} 次", pageViews: "本页阅读量 {pv} 次",
    researchSummary: "研究概述", publicationDetails: "论文信息", onThisPage: "本页内容",
    citePaper: "引用论文", copyCitation: "复制 BibTeX", codeRepositories: "代码与资源", dataWarnings: "数据质量提示",
  },
  en: {
    siteTitle: "RSI Papers · Research Index", detailTitle: "Paper Details · RSI Papers", library: "Papers",
    researchLibrary: "RESEARCH LIBRARY", pageTitle: "Papers & Research", pageDescription: "Explore methods and research in recursive self-improvement.",
    searchPlaceholder: "Search title, author, abstract, or keyword", year: "Publication year", venue: "Venue", tags: "Topics",
    publicationType: "Publication type", topOnly: "Top-tier main conference", resources: "Resources", githubOnly: "Has GitHub", filters: "Filters",
    libraryStats: "Library", collected: "Papers", venueCount: "Venues", yearRange: "Year range",
    papersUnit: "papers", sort: "Sort by", recentlyUpdated: "Recently updated", newest: "Newest published", oldest: "Oldest published", recentlyAdded: "Recently added",
    citationsSort: "Most cited", nicknameSort: "Method nickname", venueSort: "Venue", titleSort: "Title",
    allYears: "All years", allVenues: "All venues", allTags: "All topics", details: "View details", emptyTitle: "No papers yet",
    emptyDescription: "Add JSON metadata to ~/.cache/papers, then run the sync script.", noMatches: "No matching papers",
    noMatchesDescription: "Try another keyword or clear the filters.", loadFailed: "Failed to load metadata",
    loadFailedDescription: "Preview through a local HTTP server and check data/papers.json.", previous: "← Previous", next: "Next →",
    pageAria: "Page {page}", citations: "{count} citations", unknownCitations: "Citations unavailable", unknownVenue: "Venue unavailable",
    unknownDate: "Date unavailable", unknownTitle: "Untitled paper", authorsMore: "{authors} et al. ({count} authors)",
    back: "← Back to papers", loading: "Loading paper details…", notFound: "Paper not found",
    notFoundDescription: "This paper does not exist or the link is outdated. Return to the library and select another paper.",
    detailLoadFailed: "Failed to load details", detailLoadFailedDescription: "Try again later or return to the library.",
    paperPage: "Paper page ↗", readPdf: "Read PDF ↗", codeRepository: "Code repository ↗", codeRepositoryName: "Code: {repository} ↗", basicInfo: "Basic information",
    nickname: "Method nickname", collectionType: "Collection type", arxivId: "arXiv ID", publishedAt: "First published",
    updatedAt: "Last updated", addedAt: "Date added", venueLabel: "Venue", typeLabel: "Publication type",
    publicationStatus: "Publication status", citationCount: "Citations", citationSource: "Citation source",
    citationCheckedAt: "Citation checked at", authorsInstitutions: "Authors & institutions", institutions: "Institutions",
    authorCount: "Authors", institutionCount: "Institutions", abstract: "English abstract", abstractZh: "Abstract",
    summary: "English summary", summaryZh: "Key idea", taxonomy: "RSI taxonomy", artifact: "Artifact",
    mode: "RSI mode", topology: "Topology", selection: "Candidate selection", updater: "Updater", source: "Experience source",
    feedback: "Feedback type", frequency: "Update frequency", scope: "Scope", researchTopics: "Research topics",
    faq: "Frequently asked questions", faqLoadFailed: "Failed to load frequently asked questions. Please try again later.",
    faqNav: "FAQ", faqDetailTitle: "Question details · RSI Papers", faqBack: "← Back to paper details", faqEmpty: "No questions yet.",
    faqsLoading: "Loading frequently asked questions…",
    codePlain: "Code", copyCode: "Copy", codeCopied: "Copied", codeCopyFailed: "Copy failed", codeScroll: "code block, scroll horizontally for more",
    typeTop: "Top-tier main conference", typeWorkshop: "Workshop", typeFindings: "Findings", typePreprint: "Preprint",
    typeJournal: "Journal", typeOther: "Other", builtFor: "Built for open research",
    noteBackground: "Background", noteMainWork: "Main work",
    noteHighlights: "Highlights", noteLimitations: "Limitations", noteFutureWork: "Future work", noteReading: "Reading notes",
    expand: "Expand", collapse: "Collapse",
    collectionInfo: "Collection details", collection: "Collection", extractedAt: "Extracted at", metadataSources: "Metadata sources",
    siteViews: "Total visits {pv}", pageViews: "Page views {pv}",
    researchSummary: "Research summary", publicationDetails: "Paper details", onThisPage: "On this page",
    citePaper: "Cite paper", copyCitation: "Copy BibTeX", codeRepositories: "Code & resources", dataWarnings: "Data quality notes",
  },
};

let currentLanguage = localStorage.getItem("rsi-language") === "en" ? "en" : "zh";

function t(key, values = {}) {
  return Object.entries(values).reduce((text, [name, value]) => text.replace(`{${name}}`, value), translations[currentLanguage][key] || key);
}

function applyTranslations() {
  document.documentElement.lang = currentLanguage === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((element) => { element.textContent = t(element.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => { element.placeholder = t(element.dataset.i18nPlaceholder); });
  document.querySelectorAll("[data-lang]").forEach((button) => {
    const active = button.dataset.lang === currentLanguage;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active);
  });
}

function setLanguage(language) {
  if (!translations[language] || language === currentLanguage) return;
  currentLanguage = language;
  localStorage.setItem("rsi-language", language);
  applyTranslations();
  if (typeof trackEvent === "function") trackEvent("language_change", { language });
  document.dispatchEvent(new CustomEvent("languagechange", { detail: language }));
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-lang]");
  if (button) setLanguage(button.dataset.lang);
});
applyTranslations();

const MATH_SUPERSCRIPTS = { "0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹","+":"⁺","-":"⁻","=":"⁼","(":"⁽",")":"⁾","n":"ⁿ","i":"ⁱ" };
const MATH_SUBSCRIPTS = { "0":"₀","1":"₁","2":"₂","3":"₃","4":"₄","5":"₅","6":"₆","7":"₇","8":"₈","9":"₉","+":"₊","-":"₋","=":"₌","(":"₍",")":"₎" };

function mathScript(content, map) {
  return [...content].map((ch) => map[ch] ?? ch).join("");
}

function formatMathText(value) {
  return String(value ?? "").replace(/\$([^$]+)\$/g, (_, expr) => {
    let out = expr.replace(/\\infty/g, "∞").replace(/\\alpha/g, "α").replace(/\\beta/g, "β");
    out = out.replace(/\^\{([^}]*)\}|\^(.)/g, (_, a, b) => mathScript(a ?? b, MATH_SUPERSCRIPTS));
    out = out.replace(/_\{([^}]*)\}|_(.)/g, (_, a, b) => mathScript(a ?? b, MATH_SUBSCRIPTS));
    return out;
  });
}
