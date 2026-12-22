#!/usr/bin/env python3
import argparse
import json
from pathlib import Path, PurePosixPath, PureWindowsPath

SITE_URL = "https://awesome-rsi.github.io/RSI-papers"

FIELDS = (
    "title", "nickname", "authors", "institutions", "year", "published_at", "updated_at",
    "collection_added_at", "venue", "publication_status", "abstract", "abstract_zh",
    "summary", "summary_zh", "doi", "url", "pdf", "tags", "research_directions",
    "research_keywords", "arxiv_categories", "arxiv_id", "citation_count",
    "citation_source", "citation_checked_at", "github", "rsi_taxonomy",
    "collection_metadata", "metadata_sources", "extracted_at", "warnings",
)


def is_local_repository_path(value):
    """识别不应写入公开论文数据的本机仓库路径。"""
    if not isinstance(value, str):
        return False
    return (
        value.startswith(("~/", "file://"))
        or PurePosixPath(value).is_absolute()
        or PureWindowsPath(value).is_absolute()
    )


def sanitize_collection_metadata(metadata):
    if not isinstance(metadata, dict):
        return metadata
    sanitized = dict(metadata)
    if is_local_repository_path(sanitized.get("repository")):
        del sanitized["repository"]
    return sanitized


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
    if "collection_metadata" in normalized:
        normalized["collection_metadata"] = sanitize_collection_metadata(normalized["collection_metadata"])
    return {field: normalized[field] for field in FIELDS if normalized.get(field) not in (None, "", [])}


def merge_records(existing, incoming):
    for key, value in incoming.items():
        if key not in existing:
            existing[key] = value
        elif isinstance(existing[key], dict) and isinstance(value, dict):
            merge_records(existing[key], value)
        elif isinstance(existing[key], list) and isinstance(value, list):
            seen = {json.dumps(item, ensure_ascii=False, sort_keys=True) for item in existing[key]}
            for item in value:
                serialized = json.dumps(item, ensure_ascii=False, sort_keys=True)
                if serialized not in seen:
                    existing[key].append(item)
                    seen.add(serialized)
        elif key == "citation_count":
            existing[key] = max(existing[key], value)
        elif isinstance(existing[key], str) and isinstance(value, str) and len(value) > len(existing[key]):
            existing[key] = value
    return existing


def paper_key(record):
    if record.get("arxiv_id"):
        return f"arxiv:{record['arxiv_id'].lower()}"
    if record.get("doi"):
        doi = record["doi"].lower().removeprefix("https://doi.org/").removeprefix("http://doi.org/")
        return f"doi:{doi}"
    return f"title:{' '.join(record.get('title', '').casefold().split())}"


def deduplicate(records):
    papers = {}
    for record in records:
        key = paper_key(record)
        papers[key] = merge_records(papers[key], record) if key in papers else record
    return list(papers.values())


def load_papers(source):
    paths = sorted(source.rglob("*.json"))
    papers = []
    for path in paths:
        with path.open(encoding="utf-8") as file:
            data = json.load(file)
        records = data if isinstance(data, list) else data.get("papers", [data]) if isinstance(data, dict) else []
        if not isinstance(records, list):
            raise ValueError(f"{path}: papers 必须是数组")
        papers.extend(normalize(record) for record in records)
    return deduplicate(papers)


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
