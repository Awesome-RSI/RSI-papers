#!/usr/bin/env python3
"""把新增页面 URL 提交给搜索引擎（尽力而为，失败不阻断部署）。

用法: python3 scripts/submit_indexing.py new_urls.json

按需启用（缺哪个凭据就跳过哪个）:
- IndexNow（Bing 等）: 仓库根目录托管 <INDEXNOW_KEY>.txt，key 通过 INDEXNOW_KEY 传入
- Google Indexing API: GOOGLE_SA_JSON（service account JSON），且该账号需在
  Search Console 中被加为站点所有者；需 pip install google-auth requests
- 百度: BAIDU_TOKEN + BAIDU_SITE（如 https://awesome-rsi.github.io/RSI-papers）
"""

import json
import os
import sys
import urllib.parse
import urllib.request

HOST = "awesome-rsi.github.io"
SITEMAP_PREFIX = f"https://{HOST}/RSI-papers/"


def log(message):
    print(f"[submit-indexing] {message}", flush=True)


def post_json(url, payload, headers=None, timeout=30):
    request = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json", **(headers or {})},
    )
    with urllib.request.urlopen(request, timeout=timeout) as response:
        return response.status, response.read().decode("utf-8", "ignore")[:500]


def submit_indexnow(urls, key):
    endpoint = "https://www.bing.com/indexnow"
    payload = {"host": HOST, "key": key, "keyLocation": f"{SITEMAP_PREFIX}{key}.txt", "urlList": urls}
    try:
        status, body = post_json(endpoint, payload)
        log(f"IndexNow: HTTP {status} {body}")
    except Exception as error:  # 404 响应在 urlopen 里会抛 HTTPError
        log(f"IndexNow failed: {error}")


def submit_google(urls, service_account_json):
    try:
        from google.oauth2 import service_account
        from google.auth.transport.requests import AuthorizedSession, Request
    except ImportError:
        log("google-auth 未安装，跳过 Google（workflow 里需 pip install google-auth requests）")
        return

    try:
        info = json.loads(service_account_json)
        credentials = service_account.Credentials.from_service_account_info(
            info, scopes=["https://www.googleapis.com/auth/indexing"]
        )
        credentials.refresh(Request())
        session = AuthorizedSession(credentials)
        for url in urls:
            response = session.post(
                "https://indexing.googleapis.com/v3/urlNotifications:publish",
                json={"url": url, "type": "URL_UPDATED"},
                timeout=30,
            )
            log(f"Google Indexing API {url}: HTTP {response.status_code} {response.text[:200]}")
    except Exception as error:
        log(f"Google Indexing API failed: {error}")


def submit_baidu(urls, token, site):
    endpoint = f"http://data.zz.baidu.com/urls?site={urllib.parse.quote(site, safe='')}&token={token}"
    request = urllib.request.Request(
        endpoint,
        data="\n".join(urls).encode("utf-8"),
        headers={"Content-Type": "text/plain"},
    )
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            log(f"Baidu: HTTP {response.status} {response.read().decode('utf-8', 'ignore')[:300]}")
    except Exception as error:
        log(f"Baidu failed: {error}")


def main():
    if len(sys.argv) < 2:
        log("缺少 new_urls.json 参数")
        return 0
    urls = json.load(open(sys.argv[1]))
    urls = [u for u in urls if u.startswith(SITEMAP_PREFIX)]
    if not urls:
        log("没有新增 URL，跳过")
        return 0
    log(f"新增 URL {len(urls)} 个")

    key = os.environ.get("INDEXNOW_KEY", "")
    if key:
        submit_indexnow(urls, key)
    else:
        log("未配置 INDEXNOW_KEY，跳过 IndexNow")

    service_account_json = os.environ.get("GOOGLE_SA_JSON", "")
    if service_account_json:
        submit_google(urls, service_account_json)
    else:
        log("未配置 GOOGLE_SA_JSON，跳过 Google")

    baidu_token = os.environ.get("BAIDU_TOKEN", "")
    baidu_site = os.environ.get("BAIDU_SITE", "")
    if baidu_token and baidu_site:
        submit_baidu(urls, baidu_token, baidu_site)
    else:
        log("未配置 BAIDU_TOKEN/BAIDU_SITE，跳过百度")

    return 0


if __name__ == "__main__":
    sys.exit(main())
