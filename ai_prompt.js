/* 유형 페이지·블로그의 AI 카드: 문장 복사, 복사하고 도구 열기. [data-ai-copy] 는 같은 .aip 안의 <pre> 를 복사한다. */
(function () {
  var T = { ko: ['복사됨', '길게 눌러 복사하세요'], en: ['Copied', 'Select the text to copy'], es: ['Copiado', 'Selecciona el texto para copiar'] };
  function legacy(text) {
    var ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta); ta.select(); var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove(); return ok ? Promise.resolve() : Promise.reject();
  }
  function copy(text) {
    return navigator.clipboard && window.isSecureContext ? navigator.clipboard.writeText(text).catch(function () { return legacy(text); }) : legacy(text);
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-ai-copy]'); if (!el) return;
    var t = T[document.documentElement.lang] || T.en, box = el.closest('.aip'), btn = box.querySelector('button');
    if (!btn._l) btn._l = btn.textContent;
    function say(m) { btn.textContent = m; clearTimeout(btn._t); btn._t = setTimeout(function () { btn.textContent = btn._l; }, 2500); }
    copy(box.querySelector('pre').textContent).then(function () { say(t[0]); }, function () { say(t[1]); });
    if (window.gtag) gtag('event', 'ai_prompt_copy', { prompt_id: el.getAttribute('data-ai-copy'), method: el.tagName === 'A' ? 'copy_open' : 'copy' });
  });
})();
