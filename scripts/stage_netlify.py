#!/usr/bin/env python3
"""把站点文件（含 build_pages.py 生成的 papers/、questions/）暂存到 dist/ 供 Netlify 发布。

与 GitHub Pages 直接发布仓库根目录不同，Netlify 需要明确的 publish 目录；
node_modules、.git 等不应上传，而 papers/ 等被 .gitignore 忽略但必须包含。
"""
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"

EXCLUDE_DIRS = {
    ".git", ".github", ".obsidian", "node_modules", ".vite", "dist",
    "dream-rsi-official", "scripts", "tests", "docs", "__pycache__",
}
EXCLUDE_FILES = {".DS_Store", ".gitignore", "link_check_report.txt", "package.json",
                 "package-lock.json", "netlify.toml", "vercel.json", "wrangler.toml"}


def main():
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir()
    for item in sorted(ROOT.iterdir()):
        if item.name in EXCLUDE_DIRS or item.name in EXCLUDE_FILES:
            continue
        dest = DIST / item.name
        if item.is_dir():
            shutil.copytree(item, dest, ignore=shutil.ignore_patterns(".DS_Store", "__pycache__"))
        else:
            shutil.copy2(item, dest)
    print(f"staged {sum(1 for _ in DIST.rglob('*'))} files into dist/")


if __name__ == "__main__":
    main()
