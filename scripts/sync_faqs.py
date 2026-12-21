#!/usr/bin/env python3
"""Validate Markdown FAQs and build their stable paper associations."""

import argparse
import json
import re
from pathlib import Path

try:
    from .sync_papers import paper_key
except ImportError:  # 支持直接执行 scripts/sync_faqs.py
    from sync_papers import paper_key

FRONT_MATTER_RE = re.compile(r"\A---[ \t]*\n(.*?)\n---[ \t]*(?:\n|\Z)", re.DOTALL)
QUESTION_RE = re.compile(r"^##[ \t]+(.+?)[ \t]*$", re.MULTILINE)


def parse_front_matter(path):
    content = path.read_text(encoding="utf-8").replace("\r\n", "\n").replace("\r", "\n")
    match = FRONT_MATTER_RE.match(content)
    if not match:
        raise ValueError(f"{path}: 缺少以 --- 包围的文件头，且必须包含 paper 字段")

    metadata = {}
    for line_number, line in enumerate(match.group(1).splitlines(), start=2):
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        if ":" not in line:
            raise ValueError(f"{path}:{line_number}: 文件头字段必须使用 key: value 格式")
        key, value = line.split(":", 1)
        key, value = key.strip(), value.strip()
        if not key or not value:
            raise ValueError(f"{path}:{line_number}: 文件头字段名和值不能为空")
        if len(value) >= 2 and value[0] == value[-1] and value[0] in {'"', "'"}:
            value = value[1:-1]
        metadata[key] = value

    if not metadata.get("paper"):
        raise ValueError(f"{path}: 文件头缺少 paper 字段")
    body = content[match.end():]
    if not QUESTION_RE.search(body):
        raise ValueError(f"{path}: 至少需要一个以 ## 开头的常见问题")
    return metadata, body


def build_faq_index(papers_path, source):
    papers_data = json.loads(papers_path.read_text(encoding="utf-8"))
    papers = papers_data if isinstance(papers_data, list) else papers_data.get("papers", [])
    valid_keys = {paper_key(paper) for paper in papers}
    faqs = {}

    for path in sorted(source.rglob("*.md")):
        metadata, body = parse_front_matter(path)
        key = metadata["paper"]
        if key not in valid_keys:
            raise ValueError(f"{path}: paper 标识 {key!r} 未匹配到任何论文")
        questions = QUESTION_RE.findall(body)
        faqs.setdefault(key, []).append({
            "source": path.relative_to(source.parent).as_posix(),
            "title": metadata.get("title", "常见问题"),
            "questions": questions,
        })

    return {"faqs": faqs}


def main():
    root = Path(__file__).resolve().parents[1]
    parser = argparse.ArgumentParser(description="校验 Markdown 常见问题并生成论文关联索引")
    parser.add_argument("--papers", type=Path, default=root / "data" / "papers.json")
    parser.add_argument("--source", type=Path, default=root / "faqs")
    parser.add_argument("--output", type=Path, default=root / "data" / "faqs.json")
    args = parser.parse_args()

    index = build_faq_index(args.papers, args.source)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(index, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    count = sum(len(entries) for entries in index["faqs"].values())
    print(f"已关联 {count} 个 FAQ 文件与 {len(index['faqs'])} 篇论文，索引写入 {args.output}")


if __name__ == "__main__":
    main()
