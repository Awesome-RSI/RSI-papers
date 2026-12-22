// Google Analytics 4: 需要在页面 <head> 中先加载 gtag.js 和 gtag('config', 'G-HJMMY85DBF')
// 这里只提供统一的自定义事件封装（必须在本文件加载前完成 config，否则会丢失自动 page_view）
window.trackEvent = function (eventName, params) {
  if (typeof gtag === 'function') {
    gtag('event', eventName, params || {});
  }
};

// 论文详情页浏览（paper.html / faq.html 动态内容加载完成后调用）
window.trackDetailView = function (type, title) {
  trackEvent('view_' + type, { item_title: title });
};

// 全局点击埋点：给元素加 data-track="名称" 即可自动上报
document.addEventListener('click', function (e) {
  const el = e.target.closest('[data-track]');
  if (el) {
    trackEvent('click', {
      track_name: el.dataset.track,
      link_url: el.href || undefined
    });
  }
});

// 页面访问量展示（不蒜子 busuanzi）：站点总 PV + 当前页 PV
(function initPageViews() {
  const script = document.createElement('script');
  script.src = 'https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js';
  script.async = true;
  document.head.appendChild(script);

  const footer = document.querySelector('footer');
  if (!footer) return;
  const stats = document.createElement('span');
  stats.className = 'site-stats';
  footer.append(stats);

  const sitePv = document.createElement('span');
  sitePv.id = 'busuanzi_value_site_pv';
  const pagePv = document.createElement('span');
  pagePv.id = 'busuanzi_value_page_pv';

  function renderStats() {
    const site = t('siteViews').split('{pv}');
    const page = t('pageViews').split('{pv}');
    stats.replaceChildren(
      document.createTextNode(site[0]), sitePv,
      document.createTextNode(site[1] + ' · ' + page[0]), pagePv,
      document.createTextNode(page[1])
    );
  }
  renderStats();
  document.addEventListener('languagechange', renderStats);
})();
