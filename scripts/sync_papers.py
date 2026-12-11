#!/usr/bin/env python3
import argparse
import json
from pathlib import Path

FIELDS = (
    "title", "authors", "year", "venue", "abstract", "doi", "url", "pdf", "tags",
    "arxiv_id", "citation_count", "github",
)


def normalize(record):
    authors = record.get("authors", [])
    if isinstance(authors, str):
        authors = [author.strip() for author in authors.split(",") if author.strip()]
    else:
        authors = [author.get("name", "") if isinstance(author, dict) else str(author) for author in authors]
    tags = record.get("tags", record.get("research_keywords", []))
    if isinstance(tags, str):
        tags = [tag.strip() for tag in tags.split(",") if tag.strip()]
    normalized = dict(record)
    normalized.update({
        "authors": authors,
        "year": record.get("year") or str(record.get("published_at", ""))[:4] or None,
        "url": record.get("url") or record.get("arxiv_url"),
        "pdf": record.get("pdf") or record.get("pdf_url"),
        "tags": tags,
        "github": record.get("github") or (record.get("github_links") or [None])[0],
    })
    return {field: normalized[field] for field in FIELDS if normalized.get(field) not in (None, "", [])}


def load_papers(source):
    aggregate_files = sorted(source.rglob("papers.json"))
    paths = aggregate_files or sorted(source.rglob("*.json"))
    papers = []
    for path in paths:
        with path.open(encoding="utf-8") as file:
            data = json.load(file)
        records = data if isinstance(data, list) else data.get("papers", [data]) if isinstance(data, dict) else []
        if not isinstance(records, list):
            raise ValueError(f"{path}: papers 必须是数组")
        papers.extend(normalize(record) for record in records)
    return papers


def main():
    parser = argparse.ArgumentParser(description="将论文 JSON 元数据同步到网站")
    parser.add_argument("--source", type=Path, default=Path.home() / ".cache" / "papers")
    parser.add_argument("--output", type=Path, default=Path(__file__).resolve().parents[1] / "data" / "papers.json")
    args = parser.parse_args()
    papers = load_papers(args.source)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(papers, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"已同步 {len(papers)} 篇论文到 {args.output}")


if __name__ == "__main__":
    main()
