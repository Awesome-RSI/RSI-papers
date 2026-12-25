import json
import tempfile
import unittest
from pathlib import Path

from scripts.sync_papers import (
    SyncError,
    parse_faq_markdown,
    parse_paper_markdown,
    parse_yaml,
    sync,
)


PAPER_MARKDOWN = """---
title: "Example Paper: A Study"
authors:
- "Alice"
- "Bob"
year: 2026
arxiv_id: "2601.00001"
tags:
- "RSI"
collection_metadata:
  collection: "awesome-rsi"
  type: "method"
  repository: "/Users/example/local-repo"
---

## 摘要

这是一篇**示例论文**的中文摘要。

## 核心思路

核心思路内容。

## 创新点

- 不进入网站数据。
"""


class ParseYamlTest(unittest.TestCase):
    def test_parses_nested_mapping_and_lists(self):
        meta = parse_yaml(
            'title: "T"\nauthors:\n- "A"\n- "B"\nrsi_taxonomy:\n  artifact:\n  - "Parametric"\nyear: 2026\n',
            "test",
        )
        self.assertEqual(meta["authors"], ["A", "B"])
        self.assertEqual(meta["rsi_taxonomy"], {"artifact": ["Parametric"]})
        self.assertEqual(meta["year"], 2026)

    def test_parses_block_scalar(self):
        meta = parse_yaml('abstract: |-\n  第一行\n  第二行\n', "test")
        self.assertEqual(meta["abstract"], "第一行\n第二行")

    def test_parses_multi_line_quoted_scalar(self):
        meta = parse_yaml('institutions:\n- "Salesforce AI Research 长文本\\\n  \\ 续行"\n', "test")
        self.assertEqual(meta["institutions"], ["Salesforce AI Research 长文本 续行"])

    def test_rejects_duplicate_fields(self):
        with self.assertRaisesRegex(SyncError, "重复"):
            parse_yaml('title: "A"\ntitle: "B"\n', "test")

    def test_rejects_tab_indentation(self):
        with self.assertRaisesRegex(SyncError, "制表符"):
            parse_yaml('title: "A"\n\tyear: 2026\n', "test")


class ParsePaperMarkdownTest(unittest.TestCase):
    def setUp(self):
        self.temporary_directory = tempfile.TemporaryDirectory()
        self.root = Path(self.temporary_directory.name)
        self.source = self.root / "papers-markdown"
        self.source.mkdir()
        self.faqs = self.root / "faqs"
        self.faqs.mkdir()
        self.output = self.root / "data" / "papers.json"

    def tearDown(self):
        self.temporary_directory.cleanup()

    def write_paper(self, content, name="example.md"):
        path = self.source / name
        path.write_text(content, encoding="utf-8")
        return path

    def write_faq(self, content, name="faq.md"):
        path = self.faqs / name
        path.write_text(content, encoding="utf-8")
        return path

    def test_parses_sections_and_yaml(self):
        paper = parse_paper_markdown(self.write_paper(PAPER_MARKDOWN))

        self.assertEqual(paper["title"], "Example Paper: A Study")
        self.assertEqual(paper["abstract_zh"], "这是一篇**示例论文**的中文摘要。")
        self.assertEqual(paper["summary_zh"], "核心思路内容。")
        self.assertEqual(paper["notes"], {"创新点": "- 不进入网站数据。"})
        self.assertNotIn("repository", paper["collection_metadata"])

    def test_treats_placeholder_section_as_empty(self):
        paper = parse_paper_markdown(self.write_paper(
            '---\ntitle: "T"\n---\n\n## 摘要\n\n由人工或 Agent 后续编写的中文摘要。Paperflow 不自动覆盖。\n'
        ))
        self.assertNotIn("abstract_zh", paper)

    def test_rejects_wrong_list_item_type(self):
        with self.assertRaisesRegex(SyncError, "字符串"):
            parse_paper_markdown(self.write_paper('---\ntitle: "T"\ntags:\n- 2026\n---\n'))

    def test_rejects_missing_title(self):
        with self.assertRaisesRegex(SyncError, "title"):
            parse_paper_markdown(self.write_paper('---\nyear: 2026\n---\n'))

    def test_rejects_duplicate_paper_keys(self):
        self.write_paper(PAPER_MARKDOWN, "a.md")
        self.write_paper(PAPER_MARKDOWN.replace("Example Paper", "Other"), "b.md")
        with self.assertRaisesRegex(SyncError, "重复论文标识"):
            sync(self.source, self.faqs, self.output)

    def test_sync_attaches_faqs_and_keeps_old_file_on_failure(self):
        self.write_paper(PAPER_MARKDOWN)
        self.write_faq("---\npaper: arxiv:2601.00001\ntitle: 示例问答\n---\n## 问题一\n回答一\n")
        self.output.parent.mkdir(parents=True)
        self.output.write_text("[]\n", encoding="utf-8")

        snapshot = sync(self.source, self.faqs, self.output, root=self.root)

        self.assertEqual(snapshot[0]["slug"], "example-paper-a-study")
        faq = snapshot[0]["faqs"][0]
        self.assertEqual(faq["title"], "示例问答")
        self.assertEqual(faq["questions"], [{"title": "问题一", "content": "回答一"}])
        self.assertEqual(faq["source"], f"{self.faqs.name}/faq.md")

        self.write_faq("---\npaper: arxiv:unknown\n---\n## 问题\n回答\n", "orphan.md")
        with self.assertRaisesRegex(SyncError, "未匹配到任何论文"):
            sync(self.source, self.faqs, self.output, root=self.root)
        # 失败后保留原有 papers.json
        self.assertEqual(json.loads(self.output.read_text(encoding="utf-8")), snapshot)

    def test_rejects_faq_without_paper_and_empty_answer(self):
        with self.assertRaisesRegex(SyncError, "缺少 paper 字段"):
            self.write_faq("---\ntitle: 无关联\n---\n## 问题\n回答\n")
            parse_faq_markdown(self.faqs / "faq.md")
        with self.assertRaisesRegex(SyncError, "缺少答案"):
            self.write_faq("---\npaper: arxiv:2601.00001\n---\n## 问题\n")
            parse_faq_markdown(self.faqs / "faq.md")

    def test_output_omits_empty_optional_fields(self):
        self.write_paper('---\ntitle: "Only Title"\n---\n')

        snapshot = sync(self.source, self.faqs, self.output, root=self.root)

        self.assertEqual(list(snapshot[0].keys()), ["title", "slug", "markdown_updated_at"])
        self.assertNotIn("faqs", snapshot[0])
        self.assertRegex(snapshot[0]["markdown_updated_at"], r"^\d{4}-\d{2}-\d{2}T")


if __name__ == "__main__":
    unittest.main()
