import unittest

from scripts.sync_papers import normalize


class SyncPapersTest(unittest.TestCase):
    def test_removes_local_repository_paths(self):
        paths = (
            "/Users/example/wp/awesome-rsi",
            "/home/example/awesome-rsi",
            "~/projects/awesome-rsi",
            "file:///Users/example/awesome-rsi",
            r"C:\Users\example\awesome-rsi",
        )
        for path in paths:
            with self.subTest(path=path):
                record = {
                    "title": "Example Paper",
                    "collection_metadata": {
                        "collection": "awesome-rsi",
                        "type": "method",
                        "repository": path,
                    },
                }

                normalized = normalize(record)

                metadata = normalized["collection_metadata"]
                self.assertNotIn("repository", metadata)
                self.assertEqual(metadata["collection"], "awesome-rsi")
                self.assertEqual(metadata["type"], "method")

    def test_preserves_public_repository_url(self):
        url = "https://github.com/Awesome-RSI/awesome-rsi"
        record = {
            "title": "Example Paper",
            "collection_metadata": {"repository": url},
        }

        normalized = normalize(record)

        self.assertEqual(normalized["collection_metadata"]["repository"], url)


if __name__ == "__main__":
    unittest.main()
