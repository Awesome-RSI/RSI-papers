#!/usr/bin/env python3
"""为每篇论文生成独立的静态详情页（papers/<slug>.html）。

生成内容：
- <title> / meta description / canonical / ScholarlyArticle JSON-LD（利于搜索引擎收录）
- 内联 window.__PAPER__ / __PAPER_INDEX__ / __PAPER_FAQS__，paper.js 直接渲染，不再 fetch
- data/paper_slugs.json：索引 → slug 映射，供 app.js / faqs.js / faq.js 拼接链接
- sitemap.xml：静态页面 + 全部论文页
"""
import argparse
import json
import re
from datetime import date
from pathlib import Path
from urllib.parse import quote
from xml.sax.saxutils import escape

import sync_papers

ROOT = Path(__file__).resolve().parents[1]
TEMPLATE = ROOT / "paper.html"


def slugify(title, index):
    slug = re.sub(r"[^a-z0-9\u4e00-\u9fff]+", "-", str(title or "").lower()).strip("-")
    return slug or f"paper-{index}"


def unique_slugs(papers):
    slugs, used = [], set()
    for index, paper in enumerate(papers):
        base = slugify(paper.get("title"), index)
        slug, suffix = base, 2
        while slug in used:
            slug = f"{base}-{suffix}"
            suffix += 1
        used.add(slug)
        slugs.append(slug)
    return slugs


def plain_text(value):
    return re.sub(r"\s+", " ", str(value or "")).strip()


def description_of(paper):
    for key in ("abstract_zh", "summary_zh", "abstract", "summary"):
        text = plain_text(paper.get(key))
        if text:
            return text[:160] + ("…" if len(text) > 160 else "")
    return ""


def json_ld_of(paper, canonical):
    article = {
        "@context": "https://schema.org",
        "@type": "ScholarlyArticle",
        "headline": paper.get("title"),
        "url": canonical,
        "isPartOf": {"@type": "WebSite", "name": "RSI Papers", "url": sync_papers.SITE_URL + "/"},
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


def inline_faqs(paper, faqs_dir_entries):
    """返回 [{'title','source','markdown'}]，markdown 在构建期内联，页面不再发请求。"""
    entries = faqs_dir_entries or []
    inlined = []
    for entry in entries:
        source = ROOT / entry["source"]
        markdown = source.read_text(encoding="utf-8") if source.exists() else ""
        inlined.append({"title": entry.get("title", ""), "source": entry["source"], "markdown": markdown})
    return inlined


def paper_key(record):
    return sync_papers.paper_key(record)


def build_paper_page(template, paper, index, slug, site_url, faq_entries):
    canonical = f"{site_url}/papers/{quote(slug)}.html"
    title = plain_text(paper.get("title")) or "Untitled"
    description = description_of(paper)
    inline = {
        "__PAPER_INDEX__": index,
        "__PAPER__": paper,
        "__PAPER_FAQS__": inline_faqs(paper, faq_entries),
    }
    inline_script = "\n".join(f"window.{key} = {json.dumps(value, ensure_ascii=False)};" for key, value in inline.items())

    html = template
    # 生成页位于 papers/ 子目录，资源引用与站内链接需要 ../ 前缀
    for src in ("styles.css", "i18n.js", "venue.js", "markdown.js", "faq-utils.js", "paper.js", "track.js"):
        html = html.replace(f'src="{src}', f'src="../{src}').replace(f'href="{src}', f'href="../{src}')
    html = html.replace('href="./"', 'href="../"')
    # 模板里的通用 description 会被论文专属 description 替代，避免重复
    html = html.replace('  <meta name="description" content="RSI 论文详情。">\n', "")

    # 静态 head 信息：具体 title / description / canonical / JSON-LD（覆盖 data-i18n 占位）
    head = (
        f"<title>{escape(title)} · RSI Papers</title>\n"
        f'  <meta name="description" content="{escape(description, {chr(34): "&quot;"})}">\n'
        f'  <link rel="canonical" href="{escape(canonical)}">\n'
        f'  <script type="application/ld+json">{json_ld_of(paper, canonical)}</script>'
    )
    html = html.replace(
        '<title data-i18n="detailTitle">论文详情 · RSI Papers</title>',
        head,
    )
    # 内联论文数据与 FAQ 内容
    html = html.replace(
        '<script src="../track.js" defer></script>',
        f"<script>\n  {inline_script}\n  </script>\n  <script src=\"../track.js\" defer></script>",
    )
    return html


def write_sitemap(pages, site_url, output):
    today = date.today().isoformat()
    urls = [("", "weekly", "1.0"), ("faqs.html", "weekly", "0.6")]
    urls += [(f"papers/{quote(slug)}.html", "monthly", "0.8") for slug in pages]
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


def main():
    parser = argparse.ArgumentParser(description="为每篇论文生成独立静态详情页")
    parser.add_argument("--site-url", default=sync_papers.SITE_URL, help="站点根地址")
    parser.add_argument("--papers", type=Path, default=ROOT / "data" / "papers.json")
    parser.add_argument("--faqs", type=Path, default=ROOT / "data" / "faqs.json")
    parser.add_argument("--out-dir", type=Path, default=ROOT / "papers")
    args = parser.parse_args()
    site_url = args.site_url.rstrip("/")

    papers = json.loads(args.papers.read_text(encoding="utf-8"))
    papers = papers if isinstance(papers, list) else papers.get("papers", [])
    faqs_data = json.loads(args.faqs.read_text(encoding="utf-8")) if args.faqs.exists() else {}
    faqs_by_key = faqs_data.get("faqs", {})

    slugs = unique_slugs(papers)
    template = TEMPLATE.read_text(encoding="utf-8")
    args.out_dir.mkdir(parents=True, exist_ok=True)
    for index, paper in enumerate(papers):
        slug = slugs[index]
        page = build_paper_page(template, paper, index, slug, site_url, faqs_by_key.get(paper_key(paper)))
        (args.out_dir / f"{slug}.html").write_text(page, encoding="utf-8")

    (ROOT / "data" / "paper_slugs.json").write_text(json.dumps(slugs, ensure_ascii=False) + "\n", encoding="utf-8")
    write_sitemap(slugs, site_url, ROOT / "sitemap.xml")
    print(f"已生成 {len(slugs)} 个论文详情页到 {args.out_dir}，并更新 sitemap.xml 与 data/paper_slugs.json")


if __name__ == "__main__":
    main()
