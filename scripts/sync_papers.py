#!/usr/bin/env python3
"""唯一同步入口：解析论文 Markdown 与 FAQ Markdown，生成 data/papers.json。

职责：
- 扫描 papers-markdown/**/*.md，严格解析 YAML Front Matter。
- 提取正文 "## 摘要" / "## 核心思路" 为 abstract_zh / summary_zh。
- 提取正文笔记小节（## 创新点 / ## 局限性 / ## 下一步工作 / ## 阅读笔记）为 notes。
- 检查稳定论文标识重复，为每篇论文生成唯一 slug。
- 扫描 faqs/**/*.md，解析问题并关联到论文。
- 全部校验成功后原子写入 data/papers.json；任何失败保留旧文件。
"""
import argparse
import json
import os
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path, PurePosixPath, PureWindowsPath

SITE_URL = "https://awesome-rsi.github.io/RSI-papers"

ROOT = Path(__file__).resolve().parents[1]
PAPERS_SOURCE = ROOT / "papers-markdown"
FAQS_SOURCE = ROOT / "faqs"
OUTPUT = ROOT / "data" / "papers.json"

# papers.json 论文字段规范顺序（slug、faqs 由同步阶段生成）
FIELDS = (
    "title", "nickname", "authors", "institutions", "year", "published_at", "updated_at",
    "collection_added_at", "venue", "publication_status", "abstract", "abstract_zh",
    "summary", "summary_zh", "doi", "url", "pdf", "tags", "research_directions",
    "research_keywords", "arxiv_categories", "arxiv_id", "citation_count",
    "citation_source", "citation_checked_at", "github", "rsi_taxonomy",
    "collection_metadata", "metadata_sources", "extracted_at", "warnings",
    "notes",
)

STRING_FIELDS = {
    "nickname", "published_at", "updated_at", "collection_added_at", "venue",
    "publication_status", "abstract", "summary", "doi", "url", "pdf", "arxiv_id",
    "citation_source", "citation_checked_at", "extracted_at",
}
INT_FIELDS = {"year", "citation_count"}
LIST_FIELDS = {
    "authors", "institutions", "tags", "research_directions", "research_keywords",
    "arxiv_categories", "github", "metadata_sources", "warnings",
}
TAXONOMY_FIELDS = (
    "artifact", "mode", "topology", "selection", "updater",
    "source", "feedback", "frequency", "scope",
)

FRONT_MATTER_RE = re.compile(r"\A---[ \t]*\n(.*?)\n---[ \t]*(?:\n|\Z)", re.DOTALL)

# Paperflow 创建的小节引导文字，视为“尚未编写”，不进入 papers.json
PENDING_SECTION_TEXTS = {
    "由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。",
    "由人工或 Agent 后续整理论文解决的问题、核心机制，以及方法如何运行。Paperflow 不自动覆盖。",
}


class SyncError(ValueError):
    pass


# ---------------------------------------------------------------------------
# 严格 YAML 子集解析（Paperflow 输出格式：映射、字符串数组、块字符串、基本标量）
# ---------------------------------------------------------------------------

def _split_inline_comment(value):
    match = re.search(r"(^|\s)#(\s|$)", value)
    return value[: match.start()].rstrip() if match else value


def _unquote_double(text):
    out, index = [], 0
    escapes = {"n": "\n", "t": "\t", '"': '"', "\\": "\\", "0": "\0"}
    while index < len(text):
        char = text[index]
        if char == "\\" and index + 1 < len(text):
            out.append(escapes.get(text[index + 1], text[index + 1]))
            index += 2
        else:
            out.append(char)
            index += 1
    return "".join(out)


def _find_closing_quote(text, quote):
    """返回 text 中结束引号下标（考虑转义），未找到返回 -1。"""
    index = 1
    while index < len(text):
        char = text[index]
        if quote == '"' and char == "\\":
            index += 2
            continue
        if char == quote:
            if quote == "'" and index + 1 < len(text) and text[index + 1] == "'":
                index += 2
                continue
            return index
        index += 1
    return -1


def _typed_scalar(token, where):
    if token == "" or token in ("~", "null", "Null", "NULL"):
        return None
    if token in ("true", "True", "TRUE"):
        return True
    if token in ("false", "False", "FALSE"):
        return False
    if re.fullmatch(r"[-+]?\d+", token):
        return int(token)
    if re.fullmatch(r"[-+]?(\d+\.\d*|\.\d+|\d+)([eE][-+]?\d+)?", token):
        return float(token)
    return token


def _meaningful_lines(text, source):
    """过滤空行与整行注释，返回 [(lineno, indent, content)]。"""
    lines = []
    for lineno, raw in enumerate(text.split("\n"), start=1):
        if not raw.strip():
            continue
        stripped = raw.lstrip(" \t")
        leading = raw[: len(raw) - len(stripped)]
        if "\t" in leading:
            raise YamlError(f"{source}: 第 {lineno} 行: 缩进不能使用制表符")
        if stripped.startswith("#"):
            continue
        indent = len(leading)
        lines.append((lineno, indent, stripped.rstrip()))
    return lines


class YamlError(SyncError):
    pass


def parse_yaml(text, source):
    """解析 Paperflow 严格 YAML 子集，返回 {key: value}。重复字段报错。"""
    lines = _meaningful_lines(text, source)
    if not lines:
        return {}

    def parse_quoted(start_index, first_token, parent_indent):
        """解析引号字符串，允许跨行（续行缩进必须大于 parent_indent）。返回 (value, end_index)。"""
        quote = first_token[0]
        closing = _find_closing_quote(first_token, quote)
        if closing >= 0:
            body = first_token[1:closing]
            rest = first_token[closing + 1:].strip()
            if rest:
                raise YamlError(f"{source}: 第 {lines[start_index][0]} 行: 引号后存在多余内容: {rest!r}")
            value = _unquote_double(body) if quote == '"' else body.replace("''", "'")
            return value, start_index

        parts, index = [first_token[1:]], start_index
        while _find_closing_quote(parts[-1], quote) < 0:
            index += 1
            if index >= len(lines) or lines[index][1] <= parent_indent:
                raise YamlError(f"{source}: 第 {lines[start_index][0]} 行: 引号未闭合")
            parts.append(lines[index][2])
        # 闭合行可能还有多余内容
        last = parts[-1]
        closing = _find_closing_quote(last, quote)
        if last[closing + 1:].strip():
            raise YamlError(f"{source}: 第 {lines[index][0]} 行: 引号后存在多余内容: {last[closing + 1:].strip()!r}")
        parts[-1] = last[:closing]
        # 折叠：以 `\` 结尾的行直接拼接，否则以空格连接
        folded = []
        for part in parts:
            if part.endswith("\\"):
                folded.append(part[:-1])
            else:
                folded.append(part + " ")
        body = "".join(folded).rstrip(" ")
        value = _unquote_double(body) if quote == '"' else body.replace("''", "'")
        return value, index

    def parse_block_scalar(start_index, indicator, key_indent):
        """解析 |- / | / >- / > 块字符串，消费后续缩进大于 key_indent 的行。返回 (value, end_index)。"""
        folded = indicator.startswith(">")
        strip_mode = indicator[1:] if len(indicator) > 1 else ""
        collected = []
        index = start_index
        block_indent = None
        while index + 1 < len(lines):
            lineno, indent, content = lines[index + 1]
            if indent <= key_indent:
                break
            if block_indent is None:
                block_indent = indent
            collected.append(" " * max(0, indent - block_indent) + content)
            index += 1
        if folded:
            paragraphs, current = [], []
            for line in collected:
                if line.strip():
                    current.append(line.strip())
                elif current:
                    paragraphs.append(" ".join(current))
                    current = []
            if current:
                paragraphs.append(" ".join(current))
            value = "\n\n".join(paragraphs)
        else:
            value = "\n".join(collected)
        value = value.rstrip("\n")
        if strip_mode != "-":
            value += "\n"
        return value, index

    def parse_value_after_key(index, indent, rest):
        """解析 key 之后同一行的值，返回 (value, next_index)。"""
        lineno = lines[index][0]
        where = f"{source}: 第 {lineno} 行"
        if rest.startswith(("|-", "|+", ">-", ">+")) or rest in ("|", ">"):
            value, end_index = parse_block_scalar(index, rest, indent)
            return value, end_index + 1
        if rest.startswith(("'", '"')):
            value, end_index = parse_quoted(index, rest, indent)
            return value, end_index + 1
        return _typed_scalar(_split_inline_comment(rest).strip(), where), index + 1

    def parse_child(index, indent):
        lineno, _, content = lines[index]
        if content == "-" or content.startswith("- "):
            return parse_list(index, indent)
        return parse_mapping(index, indent)

    def parse_mapping(index, indent):
        mapping, key_lines = {}, {}
        while index < len(lines):
            lineno, line_indent, content = lines[index]
            if line_indent < indent:
                break
            if line_indent > indent:
                raise YamlError(f"{source}: 第 {lineno} 行: 意外缩进: {content!r}")
            if content == "-" or content.startswith("- "):
                raise YamlError(f"{source}: 第 {lineno} 行: 此处不允许数组项: {content!r}")
            if ":" not in content:
                raise YamlError(f"{source}: 第 {lineno} 行: 字段必须使用 key: value 格式: {content!r}")
            key, rest = content.split(":", 1)
            key, rest = key.strip(), rest.strip()
            if not key:
                raise YamlError(f"{source}: 第 {lineno} 行: 字段名不能为空")
            if key in mapping:
                raise YamlError(
                    f"{source}: 第 {lineno} 行: 字段 {key!r} 重复（首次出现在第 {key_lines[key]} 行）"
                )
            key_lines[key] = lineno
            if rest:
                value, index = parse_value_after_key(index, indent, rest)
            else:
                index += 1
                if index < len(lines) and (
                    lines[index][1] > indent
                    or (lines[index][1] == indent and lines[index][2].startswith("-"))
                ):
                    value, index = parse_child(index, lines[index][1])
                else:
                    value = None
            mapping[key] = value
        return mapping, index

    def parse_list(index, indent):
        items = []
        while index < len(lines):
            lineno, line_indent, content = lines[index]
            if line_indent < indent:
                break
            if line_indent > indent:
                raise YamlError(f"{source}: 第 {lineno} 行: 数组项缩进错误: {content!r}")
            if not (content == "-" or content.startswith("- ")):
                break  # 同缩进的非数组项行结束本序列，交还给外层映射
            rest = content[1:].strip()
            if not rest:
                raise YamlError(f"{source}: 第 {lineno} 行: 数组项不能为空（仅支持字符串数组）")
            value, index = parse_value_after_key(index, indent, rest)
            items.append(value)
        return items, index

    result, end = parse_mapping(0, lines[0][1])
    if end != len(lines):
        lineno, _, content = lines[end]
        raise YamlError(f"{source}: 第 {lineno} 行: 无法解析: {content!r}")
    return result


# ---------------------------------------------------------------------------
# 正文小节提取（## 摘要 / ## 核心思路）
# ---------------------------------------------------------------------------

def parse_fence(line):
    match = re.match(r"^ {0,3}(`{3,}|~{3,})([^\n]*)$", line)
    if not match:
        return None
    marker = match.group(1)[0]
    info = match.group(2).strip()
    if marker == "`" and "`" in info:
        return None
    return {"marker": marker, "length": len(match.group(1))}


def is_fence_end(line, fence):
    match = re.match(r"^ {0,3}(`{3,}|~{3,})[ \t]*$", line)
    return bool(match and match.group(1)[0] == fence["marker"] and len(match.group(1)) >= fence["length"])


def extract_sections(body):
    """提取独立二级标题小节，返回 {标题: 内容}。代码块中的标题不参与。"""
    sections = {}
    current_title, buffer, fence = None, [], None
    for line in body.split("\n"):
        if fence:
            buffer.append(line)
            if is_fence_end(line, fence):
                fence = None
            continue
        opening = parse_fence(line)
        if opening:
            fence = opening
            buffer.append(line)
            continue
        match = re.match(r"^##[ \t]+(.+?)[ \t]*$", line)
        if match:
            if current_title is not None:
                sections[current_title] = "\n".join(buffer)
            current_title, buffer = match.group(1), []
        elif current_title is not None:
            buffer.append(line)
    if current_title is not None:
        sections[current_title] = "\n".join(buffer)
    return sections


def clean_section(content):
    cleaned = content.strip("\n").strip()
    if not cleaned or cleaned in PENDING_SECTION_TEXTS:
        return ""
    return cleaned


# 论文笔记小节（Markdown 正文，原样保留进入 papers.json 的 notes 字段）
NOTE_SECTIONS = ("问题与背景", "主要工作", "创新点", "局限性", "下一步工作", "阅读笔记")


def clean_note_section(content):
    """去除列表标记后仍全部为 Paperflow 引导文字的节视为未编写。"""
    items = []
    for line in content.split("\n"):
        stripped = line.strip()
        if not stripped:
            continue
        items.append(re.sub(r"^[-*+]\s+", "", stripped))
    if not items or all(item.startswith("由人工或 Agent") for item in items):
        return ""
    return content.strip("\n").strip()


# ---------------------------------------------------------------------------
# 论文与 FAQ 解析、校验
# ---------------------------------------------------------------------------

def is_local_repository_path(value):
    if not isinstance(value, str):
        return False
    return (
        value.startswith(("~/", "file://"))
        or PurePosixPath(value).is_absolute()
        or PureWindowsPath(value).is_absolute()
    )


def _require_type(condition, path, field, expected):
    if not condition:
        raise SyncError(f"{path}: 字段 {field!r} 类型错误，应为 {expected}")


def validate_paper(meta, path):
    if not isinstance(meta.get("title"), str) or not meta["title"].strip():
        raise SyncError(f"{path}: 字段 'title' 必填且不能为空字符串")

    paper = {"title": meta["title"].strip()}
    for field in FIELDS:
        value = meta.get(field)
        if value is None:
            continue
        if field in STRING_FIELDS:
            _require_type(isinstance(value, str), path, field, "字符串")
            if not value.strip():
                continue
            paper[field] = value
        elif field in INT_FIELDS:
            _require_type(isinstance(value, int) and not isinstance(value, bool), path, field, "整数")
            paper[field] = value
        elif field in LIST_FIELDS:
            _require_type(isinstance(value, list), path, field, "字符串数组")
            items = []
            for index, item in enumerate(value):
                _require_type(isinstance(item, str), path, f"{field}[{index}]", "字符串")
                if item.strip():
                    items.append(item)
            if items:
                paper[field] = items
        elif field == "rsi_taxonomy":
            _require_type(isinstance(value, dict), path, field, "对象")
            taxonomy = {}
            for key, subvalue in value.items():
                _require_type(key in TAXONOMY_FIELDS, path, f"{field}.{key}", "RSI 分类子字段")
                _require_type(isinstance(subvalue, list), path, f"{field}.{key}", "字符串数组")
                items = []
                for index, item in enumerate(subvalue):
                    _require_type(isinstance(item, str), path, f"{field}.{key}[{index}]", "字符串")
                    if item.strip():
                        items.append(item)
                if items:
                    taxonomy[key] = items
            if taxonomy:
                paper[field] = taxonomy
        elif field == "collection_metadata":
            _require_type(isinstance(value, dict), path, field, "对象")
            metadata = {}
            for key in ("collection", "type", "repository"):
                subvalue = value.get(key)
                if subvalue is None:
                    continue
                _require_type(isinstance(subvalue, str), path, f"{field}.{key}", "字符串")
                if subvalue.strip():
                    metadata[key] = subvalue
            if "collection" not in metadata:
                raise SyncError(f"{path}: 字段 'collection_metadata.collection' 在对象存在时必填")
            if is_local_repository_path(metadata.get("repository")):
                del metadata["repository"]
            paper[field] = metadata
    return paper


def parse_paper_markdown(path):
    content = path.read_text(encoding="utf-8").replace("\r\n", "\n").replace("\r", "\n")
    match = FRONT_MATTER_RE.match(content)
    if not match:
        raise SyncError(f"{path}: 缺少 YAML Front Matter 或结束分隔线，无法解析")
    meta = parse_yaml(match.group(1), str(path))
    paper = validate_paper(meta, str(path))

    sections = extract_sections(content[match.end():])
    abstract_zh = clean_section(sections.get("摘要", ""))
    if abstract_zh:
        paper["abstract_zh"] = abstract_zh
    summary_zh = clean_section(sections.get("核心思路", ""))
    if summary_zh:
        paper["summary_zh"] = summary_zh
    notes = {}
    for title, section_content in sections.items():
        if title not in NOTE_SECTIONS:
            continue
        content = clean_note_section(section_content)
        if content:
            notes[title] = content
    if notes:
        paper["notes"] = notes
    return paper


def paper_key(record):
    if record.get("arxiv_id"):
        return f"arxiv:{record['arxiv_id'].lower()}"
    if record.get("doi"):
        doi = record["doi"].lower().removeprefix("https://doi.org/").removeprefix("http://doi.org/")
        return f"doi:{doi}"
    return f"title:{' '.join(record.get('title', '').casefold().split())}"


def slugify(title, index):
    slug = re.sub(r"[^a-z0-9\u4e00-\u9fff]+", "-", str(title or "").lower()).strip("-")
    return slug or f"paper-{index}"


def assign_slugs(papers):
    used, slugs = set(), []
    for index, paper in enumerate(papers):
        base = slugify(paper.get("title"), index)
        slug, suffix = base, 2
        while slug in used:
            slug = f"{base}-{suffix}"
            suffix += 1
        used.add(slug)
        slugs.append(slug)
    return slugs


def normalize_paper_key(key):
    """按稳定标识规则规范化 FAQ 关联字段：DOI/arXiv 统一小写并去除 DOI URL 前缀，标题合并空白。"""
    if key.startswith("arxiv:"):
        return "arxiv:" + key[len("arxiv:"):].strip().lower()
    if key.startswith("doi:"):
        doi = key[len("doi:"):].strip().lower()
        doi = doi.removeprefix("https://doi.org/").removeprefix("http://doi.org/")
        return f"doi:{doi}"
    if key.startswith("title:"):
        return "title:" + " ".join(key[len("title:"):].casefold().split())
    return key


def parse_faq_markdown(path):
    content = path.read_text(encoding="utf-8").replace("\r\n", "\n").replace("\r", "\n")
    match = FRONT_MATTER_RE.match(content)
    if not match:
        raise SyncError(f"{path}: 缺少以 --- 包围的文件头，且必须包含 paper 字段")
    meta = parse_yaml(match.group(1), str(path))
    key = meta.get("paper")
    if not isinstance(key, str) or not key.strip():
        raise SyncError(f"{path}: 文件头缺少 paper 字段")
    title = meta.get("title")
    if title is not None and not isinstance(title, str):
        raise SyncError(f"{path}: 字段 'title' 类型错误，应为 字符串")

    sections = extract_sections(content[match.end():])
    if not sections:
        raise SyncError(f"{path}: 至少需要一个以 ## 开头的常见问题")
    questions = []
    for question_title, answer in sections.items():
        cleaned = answer.strip("\n").strip()
        if not cleaned:
            raise SyncError(f"{path}: 问题 {question_title!r} 缺少答案内容")
        questions.append({"title": question_title, "content": cleaned})
    return normalize_paper_key(key.strip()), (title.strip() if isinstance(title, str) and title.strip() else "常见问题"), questions


def markdown_last_updated(paths, root):
    """返回 {path: ISO 时间}：优先取文件最近一次 git 提交时间，未被 git 跟踪时退回文件修改时间。"""
    updated = {}
    try:
        result = subprocess.run(
            ["git", "-c", "core.quotepath=false", "log", "--format=commit-time:%cI", "--name-only", "--", "."],
            cwd=root, capture_output=True, text=True, check=True,
        )
        current_time = None
        for line in result.stdout.split("\n"):
            if line.startswith("commit-time:"):
                current_time = line[len("commit-time:"):].strip()
            elif line and current_time:
                path = root / line
                if path in paths and path not in updated:
                    updated[path] = current_time
    except (OSError, subprocess.CalledProcessError):
        pass
    for path in paths - updated.keys():
        timestamp = datetime.fromtimestamp(path.stat().st_mtime, tz=timezone.utc)
        updated[path] = timestamp.isoformat(timespec="seconds").replace("+00:00", "Z")
    return updated


def sync(papers_source=PAPERS_SOURCE, faqs_source=FAQS_SOURCE, output=OUTPUT, root=ROOT):
    papers_by_key = {}
    key_sources = {}
    for path in sorted(papers_source.rglob("*.md")):
        paper = parse_paper_markdown(path)
        key = paper_key(paper)
        if key in papers_by_key:
            raise SyncError(
                f"发现重复论文标识 {key!r}: {key_sources[key]} 与 {path}，请人工合并后重试"
            )
        papers_by_key[key] = paper
        key_sources[key] = path

    if not papers_by_key:
        raise SyncError(f"{papers_source}: 未找到任何论文 Markdown 文件")

    faq_docs = {}
    for path in sorted(faqs_source.rglob("*.md")):
        key, title, questions = parse_faq_markdown(path)
        if key not in papers_by_key:
            raise SyncError(f"{path}: paper 标识 {key!r} 未匹配到任何论文")
        source = path.relative_to(root).as_posix()
        faq_docs.setdefault(key, []).append(
            {"source": source, "title": title, "questions": questions}
        )

    # 固定排序：论文按标题（不区分大小写），FAQ 文档按 source 路径
    papers = sorted(papers_by_key.values(), key=lambda paper: paper["title"].casefold())
    slugs = assign_slugs(papers)
    markdown_times = markdown_last_updated(set(key_sources.values()), root)
    snapshot = []
    for paper, slug in zip(papers, slugs):
        record = {field: paper[field] for field in FIELDS if field in paper}
        record["slug"] = slug
        record["markdown_updated_at"] = markdown_times[key_sources[paper_key(paper)]]
        faqs = faq_docs.get(paper_key(paper))
        if faqs:
            record["faqs"] = sorted(faqs, key=lambda doc: doc["source"])
        snapshot.append(record)

    output.parent.mkdir(parents=True, exist_ok=True)
    temporary = output.with_suffix(".json.tmp")
    temporary.write_text(json.dumps(snapshot, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    os.replace(temporary, output)
    question_count = sum(len(doc["questions"]) for docs in faq_docs.values() for doc in docs)
    print(f"已同步 {len(snapshot)} 篇论文、{len(faq_docs)} 组 FAQ（{question_count} 个问题）到 {output}")
    return snapshot


def main():
    parser = argparse.ArgumentParser(description="同步论文与 FAQ Markdown，生成 data/papers.json")
    parser.add_argument("--source", type=Path, default=PAPERS_SOURCE, help="论文 Markdown 目录")
    parser.add_argument("--faqs", type=Path, default=FAQS_SOURCE, help="FAQ Markdown 目录")
    parser.add_argument("--output", type=Path, default=OUTPUT)
    args = parser.parse_args()
    try:
        sync(args.source, args.faqs, args.output)
    except (SyncError, OSError) as error:
        print(f"同步失败: {error}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
