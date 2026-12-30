/* 대산마켓(대산C&C) 링크 일괄 교체 스크립트
 * - HTML의 실제 href(JS 없는 AI 크롤러용)는 그대로 두고,
 *   data-store-link="..." 속성이 있는 링크만 store-links.json 값으로 덮어씁니다.
 * - 쇼핑몰을 카페24·자사몰 등으로 옮길 때 store-links.json만 수정하면 됩니다.
 * - 지원 키:
 *     store / store_mobile / blog / buyback / talkstore / naver_clip
 *     product:<products 키>   예) product:ddr3_8gb
 *     social:<social 키>      예) social:youtube_main
 */
(function () {
  var script = document.currentScript;
  if (!script) {
    var scripts = document.getElementsByTagName('script');
    script = scripts[scripts.length - 1];
  }
  var base = script && script.src ? script.src.replace(/[^/?#]*([?#].*)?$/, '') : '';

  function resolve(cfg, key) {
    if (!cfg || !key) return '';
    if (key === 'store') return cfg.primary_store_url || '';
    if (key === 'store_mobile') return cfg.primary_store_mobile_url || cfg.primary_store_url || '';
    if (key === 'blog') return cfg.fallback_blog_url || '';
    if (key === 'buyback') return cfg.purchase_blog_url || '';
    if (key === 'talkstore') return cfg.talkstore_url || (cfg.social && cfg.social.talkstore) || '';
    if (key === 'naver_clip') return cfg.naver_clip_url || (cfg.social && cfg.social.naver_clip) || '';
    var idx = key.indexOf(':');
    if (idx > 0) {
      var group = key.slice(0, idx);
      var name = key.slice(idx + 1);
      if (group === 'product' && cfg.products && cfg.products[name]) return cfg.products[name].url || '';
      if (group === 'social' && cfg.social && cfg.social[name]) return cfg.social[name] || '';
    }
    return '';
  }

  function apply(cfg) {
    var nodes = document.querySelectorAll('[data-store-link]');
    for (var i = 0; i < nodes.length; i++) {
      var url = resolve(cfg, nodes[i].getAttribute('data-store-link'));
      if (url) nodes[i].setAttribute('href', url);
    }
  }

  if (!window.fetch || !document.querySelectorAll) return;
  fetch(base + 'store-links.json', { cache: 'no-cache' })
    .then(function (res) { return res.ok ? res.json() : null; })
    .then(function (cfg) { if (cfg) apply(cfg); })
    .catch(function () { /* 실패 시 HTML에 적힌 실제 href 그대로 유지 */ });
})();
