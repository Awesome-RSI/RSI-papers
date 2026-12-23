#!/usr/bin/env python3
"""使用 data/papers.json 渲染静态页面（纯渲染，不读取任何 Markdown）。

生成内容：
- papers/<slug>.html：论文详情页（内联 window.__PAPER__）
- questions/<slug>-f<i>-q<j>.html：FAQ 问题页（内联 window.__FAQ_QUESTION__）
- faqs.html：FAQ 列表页（内联轻量 window.__FAQ_LIST__ 后原地重写）
- sitemap.xml 和 robots.txt
"""
import argparse
import json
import os
import re
from datetime import date
from pathlib import Path
from urllib.parse import quote, urljoin
from xml.sax.saxutils import escape

SITE_URL = "https://awesome-rsi.github.io/RSI-papers"

ROOT = Path(__file__).resolve().parents[1]
TEMPLATE = ROOT / "paper.html"

MATH_SUPERSCRIPTS = str.maketrans("0123456789+-=()", "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾")
MATH_SUBSCRIPTS = str.maketrans("0123456789+-=()", "₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎")


def plain_text(value):
    return re.sub(r"\s+", " ", str(value or "")).strip()


def _math_script(content, table):
    return content.translate(table)


def format_math_text(value):
    def replace(match):
        out = match.group(1).replace("\\infty", "∞").replace("\\alpha", "α").replace("\\beta", "β")
        out = re.sub(r"\^\{([^}]*)\}|\^(.?)", lambda m: _math_script(m.group(1) or m.group(2) or "", MATH_SUPERSCRIPTS), out)
        out = re.sub(r"_\{([^}]*)\}|_(.?)", lambda m: _math_script(m.group(1) or m.group(2) or "", MATH_SUBSCRIPTS), out)
        return out
    return re.sub(r"\$([^$]+)\$", replace, str(value or ""))


def description_of(paper):
    for key in ("abstract_zh", "summary_zh", "abstract", "summary"):
        text = plain_text(paper.get(key))
        if text:
            return text[:160] + ("…" if len(text) > 160 else "")
    return ""


def json_ld_of(paper, canonical, site_url):
    article = {
        "@context": "https://schema.org",
        "@type": "ScholarlyArticle",
        "headline": format_math_text(paper.get("title")),
        "url": canonical,
        "isPartOf": {"@type": "WebSite", "name": "RSI Papers", "url": site_url + "/"},
    }
    if paper.get("authors"):
        article["author"] = [{"@type": "Person", "name": name} for name in paper["authors"]]
    published = paper.get("published_at") or paper.get("year")
    if published:
        article["datePublished"] = str(published)[:10]
    abstract = plain_text(paper.get("abstract") or paper.get("summary"))
    if abstract:
        article["abstract"] = abstract[:500]
    if paper.get("citation_count") is not None:
        article["citation"] = [{"@type": "CreativeWork", "name": f"Cited {paper['citation_count']} times"}]
    return json.dumps(article, ensure_ascii=False)


def inline_script(variables):
    return "\n".join(f"window.{key} = {json.dumps(value, ensure_ascii=False)};" for key, value in variables.items())


def relativize_template(html):
    """生成页位于子目录，资源引用与站内链接需要 ../ 前缀。"""
    for src in ("styles.css", "i18n.js", "venue.js", "markdown.js", "faq-utils.js", "paper.js", "faq.js", "track.js"):
        html = html.replace(f'src="{src}', f'src="../{src}').replace(f'href="{src}', f'href="../{src}')
    return html.replace('href="./"', 'href="../"').replace('href="./faqs.html"', 'href="../faqs.html"')


def build_paper_page(template, paper, slug, site_url):
    canonical = f"{site_url}/papers/{quote(slug)}.html"
    title = format_math_text(plain_text(paper.get("title"))) or "Untitled"
    description = description_of(paper)
    html = relativize_template(template)
    html = html.replace('  <meta name="description" content="RSI 论文详情。">\n', "")
    head = (
        f"<title>{escape(title)} · RSI Papers</title>\n"
        f'  <meta name="description" content="{escape(description, {chr(34): "&quot;"})}">\n'
        f'  <link rel="canonical" href="{escape(canonical)}">\n'
        f'  <script type="application/ld+json">{json_ld_of(paper, canonical, site_url)}</script>'
    )
    html = html.replace('<title data-i18n="detailTitle">论文详情 · RSI Papers</title>', head)
    html = html.replace('<h1 data-i18n="detailTitle">论文详情</h1>', f'<h1>{escape(title)}</h1>')
    script = inline_script({"__PAPER__": paper})
    html = html.replace(
        '<script src="../track.js" defer></script>',
        f"<script>\n  {script}\n  </script>\n  <script src=\"../track.js\" defer></script>",
    )
    return html


# ---- FAQ 列表内联数据的摘要与配图提取（与 markdown.js 的 plainMarkdownText / firstMarkdownImage 对齐） ----

def plain_markdown(markdown):
    text = re.sub(r"!\[\[[^\]\n]+\]\]|!\[[^\]\n]*\]\([^\n)]+\)", "", markdown)
    text = re.sub(r"\[([^\]\n]+)\]\([^)]+\)", r"\1", text)
    text = re.sub(r"[`*#~]", "", text)
    return plain_text(text)


def first_markdown_paragraph(markdown):
    lines = []
    for line in str(markdown).replace("\r\n", "\n").split("\n"):
        if re.match(r"^#{1,6}[ \t]", line) or re.match(r"^[ \t]*(>|[-*+][ \t]|\d+[.)][ \t]|---+|___+|\*\*\*+)", line):
            continue
        if not line.strip():
            if lines:
                break
            continue
        lines.append(line.strip())
    return plain_markdown(" ".join(lines))


IMAGE_TOKEN_RE = re.compile(r"!\[\[([^\]\n]+)\]\]|!\[([^\]\n]*)\]\(([^)\n]+)\)")


def resolve_image(source, base_url, attachment_base_url, wiki):
    base = attachment_base_url if wiki and "/" not in source else base_url
    url = urljoin(base, source)
    return url if url.startswith(("http:", "https:")) else ""


def first_markdown_image(markdown, base_url):
    """base_url 为 FAQ 源文件所在目录的站点地址，返回绝对图片地址或空字符串。"""
    attachment_base_url = urljoin(base_url, "static/")
    for match in IMAGE_TOKEN_RE.finditer(str(markdown)):
        if match.group(1) is not None:
            parts = match.group(1).split("|")
            source = parts[0].strip()
            wiki = True
        else:
            destination = match.group(3).strip()
            source = destination[1:-1] if destination.startswith("<") and destination.endswith(">") else destination.split(" ", 1)[0]
            wiki = False
        url = resolve_image(source, base_url, attachment_base_url, wiki)
        if url:
            return url
    return ""


def faq_source_base_url(site_url, source):
    directory = source.rsplit("/", 1)[0] if "/" in source else ""
    return f"{site_url}/" + (f"{directory}/" if directory else "")


def question_href(slug, faq_index, question_index):
    return f"questions/{quote(slug)}-f{faq_index}-q{question_index}.html"


def faq_list_payload(papers, site_url):
    """FAQ 列表页内联的轻量数据：论文索引、名称、问题标题、摘要、页面地址。"""
    groups = []
    for index, paper in enumerate(papers):
        faqs = paper.get("faqs") or []
        questions = []
        for faq_index, doc in enumerate(faqs):
            base_url = faq_source_base_url(site_url, doc["source"])
            for question_index, question in enumerate(doc["questions"]):
                questions.append({
                    "title": question["title"],
                    "href": question_href(paper["slug"], faq_index, question_index),
                    "excerpt": first_markdown_paragraph(question["content"])[:300],
                    "image": first_markdown_image(question["content"], base_url),
                })
        if questions:
            groups.append({
                "paperIndex": index,
                "slug": paper["slug"],
                "title": paper.get("title", ""),
                "nickname": paper.get("nickname", ""),
                "questions": questions,
            })
    return groups


def faq_description(question):
    body = plain_markdown(question["content"])
    return body[:160] + ("…" if len(body) > 160 else "")


def faq_json_ld(question, canonical):
    page = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "url": canonical,
        "mainEntity": [{
            "@type": "Question",
            "name": question["title"],
            "acceptedAnswer": {"@type": "Answer", "text": plain_markdown(question["content"])[:2000]},
        }],
    }
    return json.dumps(page, ensure_ascii=False)


def build_question_page(template, paper, slug, faq_index, question_index, question, entry, site_url):
    page_slug = f"{slug}-f{faq_index}-q{question_index}"
    canonical = f"{site_url}/questions/{quote(page_slug)}.html"
    title = plain_text(question["title"]) or "FAQ"
    description = faq_description(question)
    html = relativize_template(template)
    html = html.replace('  <meta name="description" content="常见问题详情。">\n', "")
    head = (
        f"<title>{escape(title)} · RSI Papers</title>\n"
        f'  <meta name="description" content="{escape(description, {chr(34): "&quot;"})}">\n'
        f'  <link rel="canonical" href="{escape(canonical)}">\n'
        f'  <script type="application/ld+json">{faq_json_ld(question, canonical)}</script>'
    )
    html = html.replace('<title data-i18n="faqDetailTitle">问题详情 · RSI Papers</title>', head)
    html = html.replace(
        '<h1 data-i18n="faqDetailTitle">问题详情</h1>',
        f'<h1 class="faq-question-title">{escape(title)}</h1>',
    )
    script = inline_script({
        "__FAQ_QUESTION__": {
            "paper": paper,
            "paperUrl": f"../papers/{quote(slug)}.html",
            "entry": {"title": entry["title"], "source": entry["source"]},
            "question": question,
        },
    })
    html = html.replace(
        '<script src="../track.js" defer></script>',
        f"<script>\n  {script}\n  </script>\n  <script src=\"../track.js\" defer></script>",
    )
    return page_slug, html


FAQ_LIST_INLINE_RE = re.compile(r"<script>\s*window\.__FAQ_LIST__[\s\S]*?</script>\s*")


def fill_static_links(html, nav_id, label, links):
    items = "\n".join(
        f'      <li><a href="{escape(href)}">{escape(title)}</a></li>'
        for href, title in links
    )
    navigation = f'<nav id="{nav_id}" class="sr-only" aria-label="{label}">\n    <ul>\n{items}\n    </ul>\n  </nav>'
    return re.sub(
        rf'<nav id="{nav_id}" class="sr-only"[\s\S]*?</nav>',
        lambda _: navigation,
        html,
    )


def build_index_page(template_path, papers):
    html = template_path.read_text(encoding="utf-8")
    links = [
        (f'papers/{quote(paper["slug"])}.html', format_math_text(plain_text(paper.get("title"))))
        for paper in papers
    ]
    return fill_static_links(html, "paper-links", "全部论文", links)


def build_faq_list_page(template_path, papers, site_url):
    """在 faqs.html 模板中内联轻量 FAQ 列表数据（幂等，可重复构建）。"""
    html = template_path.read_text(encoding="utf-8")
    html = FAQ_LIST_INLINE_RE.sub("", html)
    links = []
    for paper in papers:
        for faq_index, entry in enumerate(paper.get("faqs") or []):
            for question_index, question in enumerate(entry["questions"]):
                page_slug = f'{paper["slug"]}-f{faq_index}-q{question_index}'
                links.append((f'questions/{quote(page_slug)}.html', plain_text(question["title"])))
    html = fill_static_links(html, "faq-links", "全部常见问题", links)
    script = f"<script>\n  window.__FAQ_LIST__ = {json.dumps(faq_list_payload(papers, site_url), ensure_ascii=False)};\n  </script>\n  "
    return html.replace('<script src="faqs.js', script + '<script src="faqs.js')


def write_sitemap(urls, site_url, output):
    today = date.today().isoformat()
    entries = "\n".join(
        f"  <url><loc>{escape(site_url + '/' + path)}</loc>"
        + (f"<lastmod>{today}</lastmod>" if path else "")
        + f"<changefreq>{freq}</changefreq><priority>{priority}</priority></url>"
        for path, freq, priority in urls
    )
    output.write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        f"{entries}\n"
        "</urlset>\n",
        encoding="utf-8",
    )


def write_robots(site_url, output):
    output.write_text(
        "User-agent: *\nAllow: /\n\n"
        f"Sitemap: {site_url}/sitemap.xml\n",
        encoding="utf-8",
    )


def main():
    parser = argparse.ArgumentParser(description="使用 data/papers.json 渲染论文页、FAQ 页与 sitemap")
    parser.add_argument("--site-url", default=os.environ.get("SITE_URL", SITE_URL), help="站点根地址，默认读取 SITE_URL 环境变量")
    parser.add_argument("--papers", type=Path, default=ROOT / "data" / "papers.json")
    parser.add_argument("--out-dir", type=Path, default=ROOT / "papers")
    parser.add_argument("--questions-dir", type=Path, default=ROOT / "questions")
    args = parser.parse_args()
    site_url = args.site_url.rstrip("/")

    papers = json.loads(args.papers.read_text(encoding="utf-8"))
    if not isinstance(papers, list):
        raise SystemExit(f"{args.papers}: 顶层必须是论文对象数组")
    for paper in papers:
        if not paper.get("slug"):
            raise SystemExit(f"{args.papers}: 论文 {paper.get('title', '')!r} 缺少 slug，请先运行 scripts/sync_papers.py")

    template = TEMPLATE.read_text(encoding="utf-8")
    faq_template = (ROOT / "faq.html").read_text(encoding="utf-8")
    args.out_dir.mkdir(parents=True, exist_ok=True)
    args.questions_dir.mkdir(parents=True, exist_ok=True)

    urls = [("", "weekly", "1.0"), ("faqs.html", "weekly", "0.6")]
    question_count = 0
    for paper in papers:
        slug = paper["slug"]
        page = build_paper_page(template, paper, slug, site_url)
        (args.out_dir / f"{slug}.html").write_text(page, encoding="utf-8")
        urls.append((f"papers/{quote(slug)}.html", "monthly", "0.8"))
        for faq_index, entry in enumerate(paper.get("faqs") or []):
            for question_index, question in enumerate(entry["questions"]):
                page_slug, page = build_question_page(
                    faq_template, paper, slug, faq_index, question_index, question, entry, site_url,
                )
                (args.questions_dir / f"{page_slug}.html").write_text(page, encoding="utf-8")
                urls.append((f"questions/{quote(page_slug)}.html", "monthly", "0.6"))
                question_count += 1

    index_page = build_index_page(ROOT / "index.html", papers)
    (ROOT / "index.html").write_text(index_page, encoding="utf-8")
    faqs_page = build_faq_list_page(ROOT / "faqs.html", papers, site_url)
    (ROOT / "faqs.html").write_text(faqs_page, encoding="utf-8")
    write_sitemap(urls, site_url, ROOT / "sitemap.xml")
    write_robots(site_url, ROOT / "robots.txt")
    print(f"已生成 {len(papers)} 个论文详情页、{question_count} 个 FAQ 问题页，并更新 faqs.html、sitemap.xml 与 robots.txt（{site_url}）")


if __name__ == "__main__":
    main()
