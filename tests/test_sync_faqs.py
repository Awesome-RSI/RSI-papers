import json
import tempfile
import unittest
from pathlib import Path

from scripts.sync_faqs import build_faq_index, parse_front_matter


class SyncFaqsTest(unittest.TestCase):
    def setUp(self):
        self.temporary_directory = tempfile.TemporaryDirectory()
        self.root = Path(self.temporary_directory.name)
        self.source = self.root / "faqs"
        self.source.mkdir()
        self.papers = self.root / "papers.json"
        self.papers.write_text(json.dumps([
            {"title": "Example Paper", "arxiv_id": "2601.00001"},
            {"title": "Title Only Paper"},
        ]), encoding="utf-8")

    def tearDown(self):
        self.temporary_directory.cleanup()

    def write_faq(self, content, name="example.md"):
        path = self.source / name
        path.write_text(content, encoding="utf-8")
        return path

    def test_builds_index_with_stable_key_and_questions(self):
        self.write_faq("---\npaper: arxiv:2601.00001\ntitle: 示例问答\n---\n## 问题一\n回答一\n## 问题二\n回答二\n")

        index = build_faq_index(self.papers, self.source)

        entry = index["faqs"]["arxiv:2601.00001"][0]
        self.assertEqual(entry["source"], "faqs/example.md")
        self.assertEqual(entry["title"], "示例问答")
        self.assertEqual(entry["questions"], ["问题一", "问题二"])

    def test_supports_normalized_title_association(self):
        self.write_faq("---\npaper: title:title only paper\n---\n## 问题\n回答\n")

        index = build_faq_index(self.papers, self.source)

        self.assertIn("title:title only paper", index["faqs"])

    def test_rejects_unknown_paper(self):
        self.write_faq("---\npaper: arxiv:unknown\n---\n## 问题\n回答\n")

        with self.assertRaisesRegex(ValueError, "未匹配到任何论文"):
            build_faq_index(self.papers, self.source)

    def test_rejects_markdown_without_questions(self):
        path = self.write_faq("---\npaper: arxiv:2601.00001\n---\n只有回答，没有问题。\n")

        with self.assertRaisesRegex(ValueError, "至少需要一个"):
            parse_front_matter(path)

    def test_rejects_missing_association(self):
        path = self.write_faq("## 问题\n回答\n")

        with self.assertRaisesRegex(ValueError, "缺少以"):
            parse_front_matter(path)


if __name__ == "__main__":
    unittest.main()
