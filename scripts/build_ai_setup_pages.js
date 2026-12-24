#!/usr/bin/env node
/**
 * Generate static, shareable AI Setup Guide pages (KO/EN/ES):
 *   ai-setup/index.html, en/ai-setup/index.html, es/ai-setup/index.html
 *   ai-setup/<typeId>/index.html, en/ai-setup/<typeId>/index.html, es/ai-setup/<typeId>/index.html
 *
 * Run: node scripts/build_ai_setup_pages.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const AI_SETUP = require('../ai-setup-data.js');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://thepersonalityai.com';

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function write(rel, content) {
  const abs = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content, 'utf8');
}

function prefixOf(lang) {
  return lang === 'en' ? '/en' : lang === 'es' ? '/es' : '';
}

function pageUrl(lang, typeId) {
  return SITE + prefixOf(lang) + '/ai-setup/' + (typeId ? typeId + '/' : '');
}

function cardUrl(lang, typeId) {
  const s = lang === 'en' ? '.en.png' : lang === 'es' ? '.es.png' : '.png';
  return SITE + '/og/ai-setup/' + (typeId || 'architect') + s;
}

function gaSnippet() {
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=G-180ERLEMSE"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  var _ocInternal = false;
  try {
    if (/[?&]internal=1(&|$)/.test(location.search)) localStorage.setItem('ocean_internal', '1');
    if (/[?&]internal=0(&|$)/.test(location.search)) localStorage.removeItem('ocean_internal');
    _ocInternal = localStorage.getItem('ocean_internal') === '1';
  } catch (e) {}
  gtag('config', 'G-180ERLEMSE', _ocInternal ? { traffic_type: 'internal' } : {});
  function track(name, params) {
    try { if (window.gtag) gtag('event', name, params || {}); } catch (e) {}
  }
</script>`;
}

function head(lang, title, desc, url, ogImg, typeId) {
  const locale = lang === 'ko' ? 'ko_KR' : lang === 'en' ? 'en_US' : 'es_MX';
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
${gaSnippet()}
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(url)}">
<link rel="alternate" hreflang="ko" href="${esc(pageUrl('ko', typeId))}">
<link rel="alternate" hreflang="en" href="${esc(pageUrl('en', typeId))}">
<link rel="alternate" hreflang="es" href="${esc(pageUrl('es', typeId))}">
<link rel="alternate" hreflang="x-default" href="${esc(pageUrl('en', typeId))}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${locale}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${esc(ogImg)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:site_name" content="OCEAN AI Navigator">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${esc(ogImg)}">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="stylesheet" href="/ai-setup-ui.css">
<style>
  :root {
    --ocean-deep: #F7F8FC;
    --ocean-mid: #EEF1F8;
    --card-bg: #FFFFFF;
    --card-border: #E9ECF3;
    --text-primary: #1A1B2E;
    --text-secondary: #6C757D;
    --wave-1: #4C6EF5;
    --wave-2: #3451D1;
    --shadow-sm: 0 1px 4px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04);
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background: var(--ocean-deep);
    color: var(--text-primary);
    font-family: 'Inter', 'Noto Sans KR', -apple-system, BlinkMacSystemFont, sans-serif;
    line-height: 1.55;
    overflow-x: hidden;
  }
  .as-nav {
    background: #fff;
    border-bottom: 1px solid #E9ECF3;
    padding: 12px 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
  }
  .as-brand {
    font-weight: 900; font-size: 16px; color: #1A1B2E; text-decoration: none;
  }
  .as-nav-links { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
  .as-nav-a {
    font-size: 13px; font-weight: 700; color: #495057; text-decoration: none;
    padding: 5px 9px; border-radius: 8px;
  }
  .as-nav-a:hover { background: #F1F3F5; color: #1A1B2E; }
  .as-nav-cta {
    background: #4C6EF5; color: #fff; text-decoration: none;
    font-size: 13px; font-weight: 800; padding: 7px 12px; border-radius: 999px;
  }
  .as-container { max-width: 860px; margin: 0 auto; padding: 20px 16px 48px; }
  .as-hero {
    background: #fff; border: 1px solid #E9ECF3; border-radius: 20px;
    padding: 22px 20px; margin-bottom: 18px;
  }
  .as-hero h1 { font-size: 26px; font-weight: 900; margin: 6px 0 8px; line-height: 1.25; }
  .as-hero p { margin: 0 0 12px; color: #495057; font-size: 14.5px; }
  .as-eyebrow {
    font-size: 12px; font-weight: 800; color: #4C6EF5;
    text-transform: uppercase; letter-spacing: 0.04em;
  }
  .as-type-grid {
    display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin: 14px 0 22px;
  }
  @media (max-width: 560px) {
    .as-type-grid { grid-template-columns: 1fr; }
    .as-hero h1 { font-size: 22px; }
  }
  .as-type-card {
    display: block; text-decoration: none; color: inherit;
    background: #fff; border: 1px solid #E4E9F5; border-radius: 14px; padding: 13px 14px;
    transition: transform 0.12s, border-color 0.12s;
  }
  .as-type-card:hover { transform: translateY(-1px); border-color: #4C6EF5; }
  .as-type-card.is-active { border-width: 2px; border-color: #4C6EF5; background: #F8FAFF; }
  .as-tc-top { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
  .as-tc-name { font-size: 15px; font-weight: 900; }
  .as-tc-oce { margin-left: auto; font-size: 11px; font-weight: 800; color: #6C757D; background: #F1F3F5; padding: 2px 7px; border-radius: 999px; }
  .as-tc-desc { font-size: 12.5px; color: #5C6676; margin: 0; }
  .as-pair-box {
    background: #fff; border: 1px solid #E4E9F5; border-radius: 18px;
    padding: 18px; margin: 20px 0;
  }
  .as-pair-controls {
    display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin: 10px 0;
  }
  .as-pair-controls select {
    padding: 8px 10px; border-radius: 10px; border: 1px solid #D0D7E6;
    font-size: 13.5px; font-weight: 700; font-family: inherit; background: #fff;
  }
  .as-rule-table {
    width: 100%; border-collapse: collapse; font-size: 12.5px; background: #fff;
    border: 1px solid #E9ECF3; border-radius: 12px; overflow: hidden; margin-top: 12px;
  }
  .as-rule-table th, .as-rule-table td {
    padding: 8px 10px; border-bottom: 1px solid #F1F3F5; text-align: left;
  }
  .as-rule-table th { background: #F7F8FC; font-weight: 800; }
  .as-footer { text-align: center; font-size: 12px; color: #6C757D; margin-top: 28px; padding-top: 18px; border-top: 1px solid #E9ECF3; }
</style>
</head>
<body>`;
}

function nav(lang, typeId) {
  const pre = prefixOf(lang);
  const home = pre ? pre + '/' : '/';
  const testHref = home + '?start=1&lang=' + lang + '&src=ai_setup_page';
  const lblTest = lang === 'ko' ? '무료 테스트 · 약 3분' : lang === 'en' ? 'Free test · ~3 min' : 'Test gratis · ~3 min';
  const lblAll = lang === 'ko' ? '8가지 유형' : lang === 'en' ? 'All 8 styles' : '8 estilos';
  const langs = ['ko', 'en', 'es'].map((l) => {
    const label = l.toUpperCase();
    const href = prefixOf(l) + '/ai-setup/' + (typeId ? typeId + '/' : '');
    return `<a class="as-nav-a" href="${href}"${l === lang ? ' style="background:#EEF2FF;color:#3451D1"' : ''}>${label}</a>`;
  }).join('');
  return `<header class="as-nav">
  <a class="as-brand" href="${home}">🌊 OCEAN AI Navigator</a>
  <nav class="as-nav-links">
    <a class="as-nav-a" href="${pre}/ai-setup/">${lblAll}</a>
    ${langs}
    <a class="as-nav-cta" href="${testHref}">${lblTest}</a>
  </nav>
</header>`;
}

function typeCardsHtml(lang, activeId) {
  const pre = prefixOf(lang);
  return '<div class="as-type-grid">' + AI_SETUP.TYPES.map((t) => `
    <a class="as-type-card${t.id === activeId ? ' is-active' : ''}" href="${pre}/ai-setup/${t.id}/">
      <div class="as-tc-top">
        <span aria-hidden="true">${esc(t.emoji)}</span>
        <span class="as-tc-name" style="color:${esc(t.color)}">${esc(t.name[lang])}</span>
        <span class="as-tc-oce">OCE ${esc(t.oce)}</span>
      </div>
      <p class="as-tc-desc">${esc(t.tagline[lang])}</p>
    </a>`).join('') + '</div>';
}

function pairSimulatorHtml(lang) {
  const opts = AI_SETUP.TYPES.map((t) => `<option value="${t.id}">${esc(t.emoji)} ${esc(t.name[lang])} (OCE ${t.oce})</option>`).join('');
  const h = lang === 'ko' ? '🤝 친구와 AI 궁합 미리보기' : lang === 'en' ? '🤝 Preview Friend AI Pairing' : '🤝 Vista previa de compatibilidad IA';
  const sub = lang === 'ko'
    ? '두 가지 AI 업무 스타일을 골라 역할 분담 팁과 공동 프롬프트를 바로 확인해 보세요.'
    : lang === 'en'
      ? 'Pick two AI work styles to preview working tips and a ready-to-paste duo prompt.'
      : 'Elige dos estilos de IA para ver consejos de colaboración y un prompt compartido.';
  const lMe = lang === 'ko' ? '내 유형' : lang === 'en' ? 'Me' : 'Yo';
  const lPeer = lang === 'ko' ? '친구/동료' : lang === 'en' ? 'Friend' : 'Amigo';
  return `<section class="as-pair-box" id="pairPreview">
  <h2 style="font-size:18px;font-weight:900;margin:0 0 4px">${h}</h2>
  <p style="font-size:13px;color:#6C757D;margin:0">${sub}</p>
  <div class="as-pair-controls">
    <label style="font-size:12.5px;font-weight:800">${lMe} <select id="pairSelf">${opts}</select></label>
    <span aria-hidden="true" style="font-weight:900;color:#7048E8">×</span>
    <label style="font-size:12.5px;font-weight:800">${lPeer} <select id="pairPeer">${opts}</select></label>
  </div>
  <div id="pairResult"></div>
</section>`;
}

function ruleTableHtml(lang) {
  const h = lang === 'ko' ? '유형 배정 규칙 (O · C · E ≥ 50%)' : lang === 'en' ? 'Type Assignment Rule (O · C · E ≥ 50%)' : 'Regla de asignación (O · C · E ≥ 50%)';
  const desc = lang === 'ko'
    ? '기존 32가지 OCEAN 이진 코드의 앞 3자리(O·C·E)로 8가지 AI 업무 스타일에 결정론적으로 배정됩니다. 각 유형에 4개의 코드가 정확히 매칭되며, A·N 점수는 Claude/ChatGPT 지침 안의 톤·점검 보정 문장으로 반영됩니다.'
    : lang === 'en'
      ? 'The first 3 digits (O, C, E) of the 32 OCEAN binary codes map deterministically to 8 AI work styles (4 codes each). Agreeableness (A) and Emotional Stability (N) fine-tune tone and risk checks inside the instructions.'
      : 'Los primeros 3 dígitos (O, C, E) de los 32 códigos OCEAN asignan de forma determinista los 8 estilos (4 códigos cada uno). A y N ajustan el tono en las instrucciones.';
  const rows = AI_SETUP.TYPES.map((t) => `<tr><td><strong>${esc(t.emoji)} ${esc(t.name[lang])}</strong></td><td><code>${t.oce}</code></td><td><code>${t.codes.join(', ')}</code></td></tr>`).join('');
  return `<section class="as-pair-box">
  <h2 style="font-size:17px;font-weight:900;margin:0 0 6px">${h}</h2>
  <p style="font-size:13px;color:#5C6676;margin:0">${desc}</p>
  <div style="overflow-x:auto">
    <table class="as-rule-table">
      <thead><tr><th>${lang === 'ko' ? 'AI 업무 스타일' : lang === 'en' ? 'AI Work Style' : 'Estilo IA'}</th><th>OCE</th><th>${lang === 'ko' ? '포함 코드 (각 4개)' : lang === 'en' ? 'Included codes (4 each)' : 'Códigos (4 c/u)'}</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </div>
</section>`;
}

function scripts(lang, initialTypeId, source) {
  return `<script src="/ai-setup-data.js"></script>
<script src="/ai-setup-weeks-${lang}.js"></script>
<script src="/ai-setup-ui.js"></script>
<script>
(function () {
  window.LANG = '${lang}';
  var initialTypeId = ${JSON.stringify(initialTypeId || '')};
  var source = ${JSON.stringify(source || 'page')};
  var q = new URLSearchParams(location.search);
  var meRef = q.get('me') ? AI_SETUP.parseRef(q.get('me')) : null;
  var peerRef = q.get('ref') ? AI_SETUP.parseRef(q.get('ref')) : null;
  var codeParam = q.get('code');
  var typeParam = q.get('type');
  var resolvedScores = meRef ? meRef.scores : (codeParam && /^[01]{5}$/.test(codeParam) ? AI_SETUP.scoresFromCode(codeParam) : null);
  var resolvedTypeId = typeParam || initialTypeId || (resolvedScores ? AI_SETUP.getType(resolvedScores).id : 'architect');
  var mount = document.getElementById('aiSetupMount');
  if (mount) {
    AI_SETUP_UI.renderSetupCard(mount, {
      lang: '${lang}',
      typeId: resolvedTypeId,
      scores: resolvedScores,
      code: resolvedScores ? AI_SETUP.toCode(resolvedScores) : (AI_SETUP.getTypeById(resolvedTypeId) || AI_SETUP.TYPES[0]).oce + '10',
      source: source,
      skipViewTrack: false
    });
  }
  var selA = document.getElementById('pairSelf');
  var selB = document.getElementById('pairPeer');
  var out = document.getElementById('pairResult');
  function renderPair() {
    if (!selA || !selB || !out) return;
    var pairParam = (q.get('pair') || '').split(',');
    var tA = AI_SETUP.getTypeById(selA.value) || AI_SETUP.TYPES[0];
    var tB = AI_SETUP.getTypeById(selB.value) || AI_SETUP.TYPES[1];
    var sA = (meRef && AI_SETUP.getType(meRef.scores).id === tA.id) ? meRef.scores : AI_SETUP.scoresFromCode(tA.oce + '10');
    var sB = (peerRef && AI_SETUP.getType(peerRef.scores).id === tB.id) ? peerRef.scores : AI_SETUP.scoresFromCode(tB.oce + '01');
    var res = AI_SETUP_UI.buildCompatHTML(sA, sB, '${lang}');
    if (res && res.html) {
      out.innerHTML = res.html;
      AI_SETUP_UI.bindCompatCard(out, res.duoPrompt, res.meta);
    }
  }
  if (selA && selB) {
    var pairQ = (q.get('pair') || '').split(',');
    selA.value = AI_SETUP.getTypeById(pairQ[0]) ? pairQ[0] : resolvedTypeId;
    var defaultPeer = peerRef ? AI_SETUP.getType(peerRef.scores).id : (resolvedTypeId === 'operator' ? 'spark' : 'operator');
    selB.value = AI_SETUP.getTypeById(pairQ[1]) ? pairQ[1] : defaultPeer;
    selA.addEventListener('change', renderPair);
    selB.addEventListener('change', renderPair);
    renderPair();
  }
})();
</script>
</body>
</html>`;
}

function footer(lang) {
  const txt = lang === 'ko'
    ? '본 페이지는 의학적·심리적 진단이 아닌 AI 활용 참고용 가이드입니다. Big Five(OCEAN) 모델 기반.'
    : lang === 'en'
      ? 'Reference guide for working better with AI — not a medical or psychological diagnosis. Based on the Big Five (OCEAN) model.'
      : 'Guía práctica para trabajar mejor con IA — no es un diagnóstico médico ni psicológico. Basado en el modelo Big Five (OCEAN).';
  return `<footer class="as-footer">${txt} · <a href="${prefixOf(lang) || '/'}" style="color:#4C6EF5">thepersonalityai.com</a></footer>`;
}

function buildAll() {
  let count = 0;
  for (const lang of ['ko', 'en', 'es']) {
    const pre = prefixOf(lang).replace(/^\//, '');
    const idxDir = pre ? pre + '/ai-setup/index.html' : 'ai-setup/index.html';
    const title = lang === 'ko'
      ? '내 성향 전용 AI 설정서 — 8가지 유형 & 12주 프롬프트 | OCEAN AI Navigator'
      : lang === 'en'
        ? 'Personal AI Setup Guide — 8 Work Styles & 12-Week Prompts | OCEAN AI Navigator'
        : 'Guía de IA Personalizada — 8 Estilos y 12 Semanas de Prompts | OCEAN AI Navigator';
    const desc = lang === 'ko'
      ? 'Big Five 성향 결과를 8가지 AI 업무 스타일로 정리해 Claude·ChatGPT 맞춤 지침, 12주 업무 프롬프트, 친구와 AI 궁합을 제공합니다.'
      : lang === 'en'
        ? 'Map your Big Five scores into 8 AI work styles with Claude & ChatGPT instructions, a 12-week prompt plan, and friend AI pairing.'
        : 'Convierte tu perfil Big Five en 8 estilos de IA con instrucciones para Claude y ChatGPT, plan de 12 semanas y compatibilidad IA.';
    const heroH1 = lang === 'ko'
      ? '내 성향 전용 AI 설정서'
      : lang === 'en'
        ? 'Personal AI Setup Guide'
        : 'Guía de IA Personalizada';
    const heroP = lang === 'ko'
      ? '32가지 OCEAN 성향 코드를 8가지 AI 업무 스타일로 묶었어요. 유형별 Claude·ChatGPT 맞춤 지침과 12주 업무 프롬프트를 바로 복사해 쓰세요.'
      : lang === 'en'
        ? 'We map all 32 OCEAN codes into 8 clear AI work styles. Copy ready-to-paste Claude & ChatGPT instructions and a 12-week work prompt plan.'
        : 'Agrupamos los 32 códigos OCEAN en 8 estilos de trabajo con IA. Copia instrucciones para Claude y ChatGPT y un plan de 12 semanas.';

    const idxHtml = [
      head(lang, title, desc, pageUrl(lang, ''), cardUrl(lang, 'architect'), ''),
      nav(lang, ''),
      '<main class="as-container">',
      `<section class="as-hero"><div class="as-eyebrow">OCEAN × AI</div><h1>${heroH1}</h1><p>${heroP}</p></section>`,
      typeCardsHtml(lang, ''),
      '<div id="aiSetupMount"></div>',
      pairSimulatorHtml(lang),
      ruleTableHtml(lang),
      footer(lang),
      '</main>',
      scripts(lang, 'architect', 'page')
    ].join('\n');
    write(idxDir, idxHtml);
    count++;

    for (const t of AI_SETUP.TYPES) {
      const rel = (pre ? pre + '/' : '') + 'ai-setup/' + t.id + '/index.html';
      const tTitle = lang === 'ko'
        ? `${t.name.ko} — 내 성향 전용 AI 설정서 | OCEAN AI Navigator`
        : lang === 'en'
          ? `${t.name.en} — Personal AI Setup Guide | OCEAN AI Navigator`
          : `${t.name.es} — Guía de IA Personalizada | OCEAN AI Navigator`;
      const tDesc = t.tagline[lang] + ' · ' + (lang === 'ko' ? 'Claude·ChatGPT 맞춤 지침과 12주 프롬프트' : lang === 'en' ? 'Claude & ChatGPT instructions + 12-week prompts' : 'Instrucciones para Claude y ChatGPT + 12 semanas');
      const tHtml = [
        head(lang, tTitle, tDesc, pageUrl(lang, t.id), cardUrl(lang, t.id), t.id),
        nav(lang, t.id),
        '<main class="as-container">',
        '<div id="aiSetupMount"></div>',
        pairSimulatorHtml(lang),
        `<h2 style="font-size:16px;font-weight:900;margin:22px 0 8px">${lang === 'ko' ? '다른 AI 업무 스타일 보기' : lang === 'en' ? 'Explore all 8 AI work styles' : 'Ver los 8 estilos de IA'}</h2>`,
        typeCardsHtml(lang, t.id),
        ruleTableHtml(lang),
        footer(lang),
        '</main>',
        scripts(lang, t.id, 'share_page')
      ].join('\n');
      write(rel, tHtml);
      count++;
    }
  }
  console.log('Generated ' + count + ' AI setup pages (3 index + 24 type share pages).');
}

buildAll();
