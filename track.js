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
