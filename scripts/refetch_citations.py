#!/usr/bin/env python3
"""重新获取引用数：筛选 warnings 中含 429（引用获取失败）的论文，
通过 OpenAlex（按 DOI 查询，失败回退 arXiv 源）补回 citation_count。

用法: python3 scripts/refetch_citations.py [--dry-run]
"""
import argparse
import json
import os
import sys
import time
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data" / "papers.json"
OPENALEX = "https://api.openalex.org/works/"
MAILTO = os.environ.get("OPENALEX_MAILTO", "")


def rate_limited_warn(paper):
    return any("429" in w or "引用数暂不可用" in w for w in paper.get("warnings", []))


def fetch_citation_count(paper):
    doi = paper.get("doi")
    arxiv_id = paper.get("arxiv_id")
    ids = []
    if doi:
        ids.append("doi:" + doi)
    if arxiv_id:
        ids.append("https://arxiv.org/abs/" + arxiv_id)
    for ident in ids:
        url = OPENALEX + urllib.parse.quote(ident, safe="")
        if MAILTO:
            url += "?mailto=" + urllib.parse.quote(MAILTO)
        try:
            with urllib.request.urlopen(url, timeout=30) as resp:
                data = json.load(resp)
            count = data.get("cited_by_count")
            if count is not None:
                return int(count), ident
        except urllib.error.HTTPError as e:
            print(f"  {paper['slug']}: OpenAlex HTTP {e.code} ({ident})", file=sys.stderr)
            if e.code == 404:
                continue
            return None, None
        except Exception as e:
            print(f"  {paper['slug']}: {e}", file=sys.stderr)
            return None, None
    return None, None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    papers = json.loads(DATA.read_text())
    targets = [p for p in papers if rate_limited_warn(p)]
    print(f"共 {len(papers)} 篇，需重取引用数 {len(targets)} 篇")

    ok, fail = 0, 0
    for i, p in enumerate(targets, 1):
        count, via = fetch_citation_count(p)
        if count is None:
            fail += 1
        else:
            p["citation_count"] = count
            p["citation_source"] = "OpenAlex"
            p["citation_checked_at"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
            ok += 1
            print(f"[{i}/{len(targets)}] {p['slug']}: {count} (via {via})")
        if i < len(targets):
            time.sleep(1.2)  # 礼貌池限速

    print(f"成功 {ok}，失败 {fail}")
    if not args.dry_run and ok:
        DATA.write_text(json.dumps(papers, ensure_ascii=False, indent=2) + "\n")
        print(f"已写回 {DATA}")


if __name__ == "__main__":
    main()
