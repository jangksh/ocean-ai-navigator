#!/usr/bin/env node
/**
 * OCEAN AI Navigator — 유형별 정적 페이지 생성기
 *
 * 실행:  node build_type_pages.js
 *
 * 생성물
 *   types/<코드>/index.html      32개 한국어 (예: types/11010/index.html → /types/11010/)
 *   en/types/<코드>/index.html   32개 영어 (예: en/types/11010/index.html → /en/types/11010/)
 *   og/types/<코드>.png (.en.png, .es.png)  유형별 1200×630 OG 이미지 (scripts/generate_og_images.py)
 *   en/index.html                영어 홈 (index.html을 변환, data-i18n 영어 SSR)
 *   en/blog/index.html, en/privacy/index.html, es/privacy/index.html, es/types/
 *   sitemap.xml                  홈+/en/+/es/ + 유형 쌍 + BLOG_URLS + /privacy/ 3어 (xhtml hreflang)
 *   index.html                   TYPE-LINKS 블록 + hreflang 마커
 *
 * 데이터 출처
 *   ocean-personas.js  마스터 페르소나(이름/한줄 요약)
 *   v2_data.js         직업군 × 유형 상세(insight_v2, AI 도구)  ← 빌드 시에만 읽는다. 페이지에는 필요한 문장만 담긴다.
 *   index.html         이모지, 영문명, 추천 AI 조합, 차원 설명, 직업군 아이콘 (상수 블록을 읽어 재사용)
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const SITE = 'https://thepersonalityai.com';
const GA_ID = 'G-180ERLEMSE';
const TODAY = new Date().toISOString().slice(0, 10);
const TYPE_UPDATED = { ko: '2026-12-03', en: '2026-12-03', es: '2026-12-03' };
const HOME_UPDATED = '2026-12-03';

// 2026-12-21 Search Console click fix: per-type <title>/meta description matched to the queries
// each page is already shown for (e.g. 'hermit test', 'cold strategist meaning', '독설가'). Keyed 'lang:code'.
const TYPE_SEO = {
  'en:00000': {
    title: 'Hermit Test: The Hermit Personality Type (Big Five 00000)',
    desc: 'What is the Hermit personality type? In the Big Five, the Hermit (OCEAN 00000) scores below 50% on all five traits. See what that looks like and take the free test: 25 questions, 3 min.',
  },
  'en:11101': {
    title: 'The Cold Strategist Meaning: Big Five Type 11101',
    desc: 'What does the Cold Strategist mean? This Big Five type (OCEAN 11101) pairs high openness, conscientiousness, extraversion and emotional stability with lower agreeableness. Free test, 3 min.',
  },
  'en:11110': {
    title: 'What Is an Anxious Dynamo? The Passionate Dynamo Type (11110)',
    desc: 'Anxious dynamo describes our Passionate Dynamo type (OCEAN 11110): high openness, conscientiousness, extraversion and agreeableness, with lower emotional stability. Free Big Five test, 3 min.',
  },
  'ko:11100': {
    title: '독설가 성격 유형: 예민한 독설가 장인 | 무료 성격 검사',
    desc: '독설가는 어떤 성격일까요? 빅파이브에서 개방성·성실성·외향성은 높고 친화성과 정서 안정성은 낮은 편인 예민한 독설가 장인 유형을 소개해요. 무료 · 25문항 · 3분.',
  },
};
const TYPE_SEO_UPDATED = { 'en:00000': '2026-12-21', 'en:11101': '2026-12-21', 'en:11110': '2026-12-21', 'ko:11100': '2026-12-21' };
const PRIVACY_UPDATED = '2026-11-19';

// 공개 유형 페이지에서 빼 둘 직업군. 지금은 없음.
// 06(IT 개발/데이터/AI)과 14(1인 창업/프리랜서)는 PR #24 한국어 문구 반영 후 다시 넣었다.
const EXCLUDED_JOB_GROUPS = new Set();

// '요약 먼저 + 접기' 새 구성을 적용할 유형. 시안 단계라 11010만. 전체에 적용하려면 'all'로 바꾼다.
const SHORT_TYPES = new Set(['11010']);
const SHORT_UPDATED = '2026-12-30';

// ───────────────────────── 데이터 로드 ─────────────────────────
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const JOB_AI = (() => { const w = {}; new Function('window', read('job_ai.js'))(w); return w.JOB_AI; })();
const loadVars = (file, names) =>
  new Function(read(file) + `\n;return {${names.join(',')}};`)();

const { OCEAN_MASTER_PERSONAS: MASTER, OCEAN_JOB_PERSONAS: JOB_PERSONAS } =
  loadVars('ocean-personas.js', ['OCEAN_MASTER_PERSONAS', 'OCEAN_JOB_PERSONAS']);
const { OCEAN_V2_DATA: V2 } = loadVars('v2_data.js', ['OCEAN_V2_DATA']);

const indexSrc = read('index.html');
function extractConst(name) {
  const re = new RegExp('const ' + name + ' = ([\\[{][\\s\\S]*?\\n[\\]}]);');
  const m = indexSrc.match(re);
  if (!m) throw new Error('index.html에서 ' + name + ' 상수를 찾지 못했습니다.');
  return new Function('return ' + m[1])();
}
const EMOJI = extractConst('PERSONA_EMOJI');
const EN_NAME = extractConst('PERSONA_EN_NAME');
const AI_REC = extractConst('PERSONA_AI_REC');
const FEATURED = extractConst('FEATURED_PERSONAS');
const DIM_META = extractConst('OCEAN_DIM_META');
const JOBS = extractConst('JOBS');

const i18nWin = {};
new Function('window', read('i18n_en.js') + '\n' + read('i18n_en_job04.js') + '\n' + read('i18n_es.js') + '\n' + read('i18n_es_job04.js') + '\n' + read('i18n_es_job05.js') + '\n' + read('i18n_es_job09.js') + '\n' + read('i18n_es_job10.js') + '\n' + read('i18n_es_job02.js'))(i18nWin);
const EN = i18nWin.EN;
const ES = i18nWin.ES;
const ES_NAME = (ES && ES.master)
  ? Object.fromEntries(Object.entries(ES.master).map(([k, v]) => [k, v.name]))
  : {};
const EN_JOB = i18nWin.EN_JOB || {};
const ES_JOB = i18nWin.ES_JOB || {};
if (!EN || !EN.master || !EN.dims) throw new Error('i18n_en.js에서 window.EN을 읽지 못했습니다.');
if (!ES || !ES.master || !ES.dims) throw new Error('i18n_es.js에서 window.ES를 읽지 못했습니다.');
const JOB_EN_NAME = Object.fromEntries(JOBS.map((j) => [String(j.id).padStart(2, '0'), j.en_label]));
const JOB_ES_NAME = Object.fromEntries(JOBS.map((j) => [String(j.id).padStart(2, '0'), j.es_label || j.en_label]));
const DIM_EN = EN.dims;
const DIM_ES = (ES && ES.dims) || DIM_EN;

const FEATURED_ALIAS = Object.fromEntries(FEATURED.map((p) => [p.code, p.name]));
const JOB_NAME = {};
JOB_PERSONAS.forEach((p) => { JOB_NAME[p.jobGroup] = p.jobGroupName; });
const JOB_ICON = Object.fromEntries(JOBS.map((j) => [String(j.id).padStart(2, '0'), j.icon]));
const JOB_GROUPS = Object.keys(JOB_NAME).filter((g) => !EXCLUDED_JOB_GROUPS.has(g)).sort();

const CODES = MASTER.map((m) => m.code);
const masterByCode = Object.fromEntries(MASTER.map((m) => [m.code, m]));

// ───────────────────────── 유틸 ─────────────────────────
const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const stripEnd = (s) => String(s).trim().replace(/[.。\s]+$/, '');
const firstSentence = (s) => {
  const t = String(s || '').trim();
  const m = t.match(/^[\s\S]*?[.!?](?=\s|$)/);
  return (m ? m[0] : t).trim();
};
const ALIAS = {
  'Perplexity AI': 'Perplexity', 'Google Gemini': 'Gemini', 'ChatGPT Enterprise': 'ChatGPT',
  'ChatGPT Plus': 'ChatGPT', 'Claude Enterprise': 'Claude', 'Canva Magic': 'Canva',
  'Canva Magic Studio': 'Canva', 'Canva AI': 'Canva', 'Suno AI': 'Suno',
};
function cleanAI(name) {
  const n = String(name || '').replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  return ALIAS[n] || n;
}
const digitsOf = (code) => code.split('').map((d) => d === '1');
const DIM_ORDER = ['O', 'C', 'E', 'A', 'N'];
const DIM_COLOR = { O: '#0B2A5B', C: '#1F4FE0', E: '#C7361A', A: '#0E7391', N: '#3F7264' };
const DIM_BG = { O: '#E4EAF6', C: '#E3EAFF', E: '#FFE6DF', A: '#DDF3FA', N: '#DFEEE9' };
const typeUrl = (code, lang) => lang === 'en' ? `${SITE}/en/types/${code}/` : lang === 'es' ? `${SITE}/es/types/${code}/` : `${SITE}/types/${code}/`;
const typePath = (code, lang) => lang === 'en' ? `/en/types/${code}/` : lang === 'es' ? `/es/types/${code}/` : `/types/${code}/`;
const homeUrl = (lang) => lang === 'en' ? `${SITE}/en/` : lang === 'es' ? `${SITE}/es/` : `${SITE}/`;
const homePath = (lang) => lang === 'en' ? '/en/' : lang === 'es' ? '/es/' : '/';
const startPath = (lang) => lang === 'en' ? '/en/?start=1' : lang === 'es' ? '/es/?start=1' : '/?start=1';

function startHref(lang, utm = {}) {
  // ?lang=ko|en|es is an explicit language choice: i18n_router.js saves it to
  // ocean_lang, and the home language-mismatch banner will not offer a switch.
  const parts = [['lang', lang], ...Object.entries(utm)]
    .filter(([, v]) => v)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`);
  return `${startPath(lang)}&amp;${parts.join('&amp;')}`;
}

function typeStartHref(lang, content) {
  return startHref(lang, { utm_source: 'type', utm_medium: 'page', utm_content: content });
}

// Internal compare-entry links. Use src=, never ref= — ref is reserved for
// friend-compare score payloads and would misfire referral_land.
function compareEntryHref(lang) {
  return startHref(lang, { src: 'type_compare' });
}

function startCtaBox(lang, pageType, href) {
  const copy = pageType === 'type'
    ? (lang === 'es'
      ? '¿También eres este tipo? Compruébalo con el test gratuito de 25 preguntas (unos&nbsp;3&nbsp;min)'
      : lang === 'en'
        ? 'Is this your type? Find out with the free 25-question test (~3&nbsp;min)'
        : '나도 이 유형일까? 25문항 무료 테스트로 확인 (약&nbsp;3분)')
    : (lang === 'en'
      ? 'Take the free Big Five test · 25 questions · ~3&nbsp;min'
      : '내 빅파이브 성향 바로 확인하기 · 25문항 · 약&nbsp;3분 · 무료');
  const btn = lang === 'es' ? 'Empezar el test →' : lang === 'en' ? 'Start the test →' : '테스트 시작하기 →';
  return `<aside class="cta-top" data-cta-position="top" data-page-type="${pageType}">
    <p>${copy}</p>
    <a class="btn" href="${href}">${btn}</a>
  </aside>`;
}

// Add lang= to /?start=1, /en/?start=1 and /es/?start=1 hrefs that lack it.
// Language follows the destination path, not the page the link sits on
// (a Korean post may point at /en/?start=1).
function startLangFromHref(href) {
  const raw = String(href).replace(/&amp;/g, '&');
  if (raw === '/es/' || raw.startsWith('/es/?') || raw.startsWith('/es/')) return 'es';
  if (raw === '/en/' || raw.startsWith('/en/?') || raw.startsWith('/en/')) return 'en';
  return 'ko';
}

function ensureStartLang(html) {
  return html.replace(/href="([^"]*start=1[^"]*)"/g, (all, href) => {
    const raw = href.replace(/&amp;/g, '&');
    if (/(?:^|[?&])lang=/.test(raw)) return all;
    const lang = startLangFromHref(href);
    return `href="${href.replace(/start=1/, `start=1&amp;lang=${lang}`)}"`;
  });
}

// Unpaired posts get a self-referencing hreflang only. x-default is added when
// an English URL exists (the site-wide default) — on English-only posts that is
// the post itself. Do not invent a pair with a different article or the index.
function blogPostHreflangTags(post) {
  const url = SITE + post.path;
  if (post.pairPath) {
    const pairUrl = SITE + post.pairPath;
    const koUrl = post.lang === 'ko' ? url : pairUrl;
    const enUrl = post.lang === 'en' ? url : pairUrl;
    return hreflangTags(koUrl, enUrl);
  }
  const tags = [`<link rel="alternate" hreflang="${post.lang}" href="${url}">`];
  if (post.lang === 'en') tags.push(`<link rel="alternate" hreflang="x-default" href="${url}">`);
  return tags.join('\n');
}

function upsertHeadHreflang(html, tags) {
  const current = [...html.matchAll(/<link rel="alternate" hreflang="[^"]+" href="[^"]*">/g)]
    .map((m) => m[0])
    .join('\n');
  if (current === tags) return html;
  html = html.replace(/\n?<link rel="alternate" hreflang="[^"]+" href="[^"]*">/g, '');
  if (!/<link rel="canonical" href="[^"]*">/.test(html)) {
    throw new Error('canonical 태그가 없어 hreflang을 넣을 수 없습니다.');
  }
  return html.replace(/(<link rel="canonical" href="[^"]*">)/, `$1\n${tags}`);
}

// 손으로 쓴 글에도 공용 스타일(site.css)과 로고를 입힌다. 다시 실행해도 결과가 같다.
const ICON_TAGS = `<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32">
<link rel="icon" href="/favicon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">`;
// 홈과 같은 상단 메뉴. 소개·유형·도구는 홈 앱의 화면이라 /?view= 로 연결한다
const SITE_MENU = {
  ko: ['/', 'OCEAN이란?', '페르소나 유형', 'AI 도구 소개'],
  en: ['/en/', 'About OCEAN', 'Persona Types', 'AI Tools'],
  es: ['/es/', '¿Qué es OCEAN?', 'Tipos de persona', 'Herramientas de IA'],
};
function siteMenu(lang) {
  const m = SITE_MENU[lang] || SITE_MENU.ko;
  return ['about', 'personas', 'tools'].map((v, i) => `<a class="mn" href="${m[0]}?view=${v}">${m[i + 1]}</a>`).join('');
}
function applySiteLook(html) {
  if (!html.includes('/site.css')) html = html.replace('</head>', '<link rel="stylesheet" href="/site.css">\n</head>');
  if (!html.includes('rel="icon"')) html = html.replace('</head>', ICON_TAGS + '\n</head>');
  else if (!html.includes('favicon-192')) html = html.replace(/(<link rel="icon" href="\/favicon-32\.png"[^>]*>)/, '$1\n<link rel="icon" href="/favicon-192.png" type="image/png" sizes="192x192">');
  html = html.replace(/(<a class="logo" href="[^"]*">)OCEAN AI Navigator<\/a>/, '$1<img src="/logo.svg" alt="OCEAN AI Navigator" width="184" height="40"></a>');
  const lang = (html.match(/<html[^>]*\blang="(\w+)/) || [])[1] || 'ko';
  html = html.replace(/<a class="mn"[^>]*>[^<]*<\/a>/g, '');
  html = html.replace(/(<header class="site-header">[\s\S]*?<nav>)/, `$1${siteMenu(lang)}`);
  return html.replace(/(<header class="site-header">[\s\S]*?)<a (href="[^"]*[?]start=1[^"]*")>/, '$1<a class="go" $2>');
}
// 블로그 목록 머리: 왼쪽 제목, 오른쪽 3D 고리
function blogIndexHero(html) {
  html = html.replace('<body>', '<body class="p-list">');
  if (!html.includes('/shape.js')) html = html.replace('</head>', '<script src="/mark.js" defer></script>\n<script src="/shape.js" defer></script>\n</head>');
  if (!html.includes('data-shape=')) html = html.replace(/<header class="hero">([\s\S]*?)<\/header>/, (m, inner) => `${SHAPE_DEFS}<header class="hero"><div class="ht">${inner}</div>
    <div class="shape" data-shape="01011" data-ground="#FFB49E" aria-hidden="true">${shapeSVG('01011')}</div>
  </header>`);
  return html;
}

function patchBlogPages() {
  const indexes = [
    { file: 'blog/index.html', tags: hreflangTags(SITE + '/blog/', SITE + '/en/blog/') },
    { file: 'en/blog/index.html', tags: hreflangTags(SITE + '/blog/', SITE + '/en/blog/') },
  ];
  indexes.forEach(({ file, tags }) => {
    writeFile(file, blogIndexHero(applySiteLook(ensureStartLang(upsertHeadHreflang(read(file), tags)))));
  });
  BLOG_POSTS.forEach((p) => {
    const file = p.path.replace(/^\//, '') + 'index.html';
    writeFile(file, applySiteLook(ensureStartLang(upsertHeadHreflang(read(file), blogPostHreflangTags(p)))));
  });
}

function hreflangTags(koUrl, enUrl, esUrl) {
  const tags = [
    `<link rel="alternate" hreflang="ko" href="${koUrl}">`,
    `<link rel="alternate" hreflang="en" href="${enUrl}">`,
  ];
  if (esUrl) tags.push(`<link rel="alternate" hreflang="es" href="${esUrl}">`);
  tags.push(`<link rel="alternate" hreflang="x-default" href="${enUrl}">`);
  return tags.join('\n');
}

function xhtmlLinks(koUrl, enUrl, esUrl) {
  const tags = [
    `    <xhtml:link rel="alternate" hreflang="ko" href="${koUrl}"/>`,
    `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}"/>`,
  ];
  if (esUrl) tags.push(`    <xhtml:link rel="alternate" hreflang="es" href="${esUrl}"/>`);
  tags.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}"/>`);
  return tags.join('\n');
}

function neighbors(code) {
  return code.split('').map((_, i) => {
    const flipped = code.slice(0, i) + (code[i] === '1' ? '0' : '1') + code.slice(i + 1);
    return { code: flipped, dimIndex: i };
  });
}

// ───────────────────────── 직업군 × 유형 데이터 ─────────────────────────
function toolsOf(v) {
  const t = v.ai_tools;
  if (Array.isArray(t)) {
    return t.filter(Boolean).map((x) => ({ role: x.type, name: cleanAI(x.name), blurb: x.tagline || '' }));
  }
  const out = [];
  if (t && t.main) out.push({ role: '메인', name: cleanAI(t.main.name), blurb: firstSentence(t.main.usage) });
  ((t && t.specialists) || []).forEach((s) =>
    out.push({ role: '전문', name: cleanAI(s.name), blurb: firstSentence(s.usage) }));
  return out;
}

// v2 상세 문장 중 일부는 코드와 반대로 서술돼 있다(예: 정서안정성 0인데 '낮은 신경성·흔들리지 않는다').
// 보완용으로 쓸 때는 명시적 모순이 없는 문장만 허용한다.
function contradictsCode(code, text) {
  const t = String(text);
  const has = (re) => re.test(t);
  const dims = [['개방성', 0], ['성실성', 1], ['외향성', 2], ['친화성', 3]];
  for (const [n, i] of dims) {
    const hi = has(new RegExp('높은 ?' + n)) || has(new RegExp(n + '(이|은|도)? ?(매우 )?높'));
    const lo = has(new RegExp('낮은 ?' + n)) || has(new RegExp(n + '(이|은|도)? ?(매우 )?낮'));
    if (code[i] === '1' && lo && !hi) return true;
    if (code[i] === '0' && hi && !lo) return true;
  }
  // 코드의 5번째 자리는 신경성이 아니라 정서안정성(1=안정)
  const hiNeu = has(/높은 ?(신경성|신경증)|(신경성|신경증)(이|은|도)? ?(매우 )?높|민감한 ?(신경성|신경증)/);
  const loNeu = has(/낮은 ?(신경성|신경증)|(신경성|신경증)(이|은|도)? ?(매우 )?낮|안정적인 ?(신경성|신경증)|(신경성|신경증)(이|은|도)? ?(매우 )?안정/);
  if (code[4] === '0' && loNeu && !hiNeu) return true;
  if (code[4] === '1' && hiNeu && !loNeu) return true;
  const hiStab = has(/높은 ?정서안정성|정서안정성(이|은)? ?(매우 )?높|강철 멘탈|정서적으로 ?(매우 )?안정|흔들리지 않|침착/);
  const loStab = has(/낮은 ?정서안정성|정서안정성(이|은)? ?(매우 )?낮|유리 ?멘탈|정서적으로 ?(매우 )?(불안정|예민)|감정 기복|예민/);
  if (code[4] === '0' && hiStab && !loStab) return true;
  if (code[4] === '1' && loStab && !hiStab) return true;
  return false;
}

// 문장 안의 '개방성 95%', 'O 95%' 같은 수치가 코드의 높음/낮음과 어긋나면 false (신경성 수치는 해석이 갈려 검사하지 않음)
function percentsMatchCode(code, text) {
  const KO = { 개방성: 0, 성실성: 1, 외향성: 2, 친화성: 3 };
  const LT = { O: 0, C: 1, E: 2, A: 3 };
  const re = /(개방성|성실성|외향성|친화성)[^%.\d]{0,14}?(\d{1,3})\s?%|\b([OCEA])\s?(\d{1,3})\s?%/g;
  let m;
  while ((m = re.exec(text))) {
    const idx = m[1] ? KO[m[1]] : LT[m[3]];
    const pct = Number(m[1] ? m[2] : m[4]);
    if ((pct >= 50) !== (code[idx] === '1')) return false;
  }
  // 위 형식으로 해석되지 않는 수치(예: 신경성 85%)가 남아 있으면 안전하게 제외
  const rest = text.replace(re, '');
  return !/\d{2,3}\s?%/.test(rest);
}

// v2 문장에서 코드와 모순되는 문장, 수치(%)가 붙은 문장(수치 라벨이 뒤섞인 경우가 있음)을 걸러 낸다.
function cleanV2Insight(code, text) {
  const sentences = String(text).trim().split(/(?<=[.!?])\s+/);
  const keep = sentences.filter((x) => !contradictsCode(code, x) && percentsMatchCode(code, x));
  const out = keep.join(' ');
  return keep.length >= 3 && out.length >= 140 && !contradictsCode(code, out) ? out : null;
}

// 기본 출처: ocean-personas.js 직업군 페르소나 (코드와 일치하는 큐레이션 문장)
// 보완 출처: v2_data.js (직업군 페르소나가 없거나 데이터가 깨진 칸만, 모순 검사를 통과할 때)
function jobEntry(jj, code) {
  const jp = JOB_PERSONAS.find((p) => p.jobGroup === jj && p.code === code);
  const base = { jj, label: JOB_NAME[jj], icon: JOB_ICON[jj] || '💼' };
  const specsOk = jp && Array.isArray(jp.specialistAIs) && jp.specialistAIs.length >= 1 && jp.specialistAIs.length <= 4;
  if (jp && jp.mainAI && specsOk && !contradictsCode(code, jp.insight)) {
    return {
      ...base, source: 'persona', title: jp.title, insight: String(jp.insight).trim(),
      main: { name: cleanAI(jp.mainAI.name), blurb: jp.mainAI.reason },
      specs: jp.specialistAIs.slice(0, 2).map((s) => ({ name: cleanAI(s.name), blurb: s.reason })),
    };
  }
  const v = V2[jj + '_' + code];
  if (!v) return null;
  const insight = cleanV2Insight(code, v.insight_v2);
  if (!insight) return null;
  const tools = toolsOf(v);
  if (!tools.length) return null;
  const main = tools.find((t) => t.role === '메인') || tools[0];
  return {
    ...base, source: 'v2', title: jp ? jp.title : '', insight,
    main, specs: tools.filter((t) => t !== main).slice(0, 2),
  };
}

function tally(names) {
  const m = new Map();
  names.forEach((n) => m.set(n, (m.get(n) || 0) + 1));
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

// ───────────────────────── 페이지 템플릿 ─────────────────────────
// 모양은 site.css에 있다. 유형 로고 도형은 index.html의 oc-m00/01/10/11과 같은 것을 쓴다.
const SHAPE_PATHS = ['00', '01', '10', '11'].map((k) => {
  const m = indexSrc.match(new RegExp('<path id="oc-m' + k + '" d="([^"]+)"'));
  if (!m) throw new Error('index.html에서 로고 도형 oc-m' + k + '를 찾지 못했습니다.');
  return `<path id="oc-m${k}" d="${m[1]}"/>`;
}).join('');
const SHAPE_DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${SHAPE_PATHS}</defs></svg>`;
const SHAPE_COLORS = ['#0B2A5B', '#1F4FE0', '#FF5A3A', '#5CC6E6', '#EDF6F3'];
const TYPE_GROUNDS = [['#F6C9B8', '#0B2A5B'], ['#BFE7F0', '#0B2A5B'], ['#B9C6FA', '#0B2A5B'], ['#FFB49E', '#0B2A5B'], ['#0B2A5B', '#EDF6F3']];
function shapeSVG(code, mono) {
  const uses = [0, 1, 2, 3, 4].map((i) => `<use href="#oc-m${code[i]}${code[(i + 1) % 5]}" transform="rotate(${72 * i})"${mono ? (code[i] === '1' ? '' : ' opacity=".38"') : ` fill="${SHAPE_COLORS[i]}"`}/>`).join('');
  return `<svg class="ty" viewBox="-185 -185 370 370" fill="currentColor" aria-hidden="true">${uses}</svg>`;
}

// 국내 서비스는 영어·스페인어 페이지에서 로마자 상표명으로 보여 준다.
const KR_TOOL_LATIN = {
  '캐시노트': 'Cashnote', '네이버 예약': 'Naver Booking', '네이버 스마트플레이스': 'Naver Smart Place',
  '아이템스카우트': 'Itemscout', '클래스카드': 'Classcard', '스마트스토어 판매자센터': 'Naver Smart Store Seller Center',
  '배민셀프서비스': 'Baemin Self-Service', '삼쩜삼': '3o3', '아이디어스': 'idus', '스티비': 'Stibee',
};

function latinName(s) {
  if (KR_TOOL_LATIN[s]) return KR_TOOL_LATIN[s];
  const cleaned = String(s || '').replace(/[\uac00-\ud7a3]+/g, ' ').replace(/\s+/g, ' ').trim();
  return cleaned || s;
}

function jobEntryEn(jj, code) {
  const ko = jobEntry(jj, code);
  const label = JOB_EN_NAME[jj] || (ko && ko.label) || jj;
  const icon = (ko && ko.icon) || JOB_ICON[jj] || '💼';
  const ej = EN_JOB[jj + '_' + code];
  const master = EN.master[code] || ['', ''];
  const toolsFrom = (entry) => {
    if (!entry) return { main: { name: 'ChatGPT', blurb: '' }, specs: [] };
    return {
      main: { name: latinName(entry.main.name), blurb: '' },
      specs: (entry.specs || []).map((s) => ({ name: latinName(s.name), blurb: '' })),
    };
  };
  if (ej) {
    const mainName = latinName((ej.mainAI && ej.mainAI.name) || (ko && ko.main && ko.main.name) || 'ChatGPT');
    const specs = (ej.specialistAIs || []).slice(0, 2).map((s) => ({
      name: latinName(s.name),
      blurb: s.reason || '',
    }));
    const tools = (ej.v2 && Array.isArray(ej.v2.ai_tools)) ? ej.v2.ai_tools : [];
    const mainTool = tools.find((t) => t.type === 'main');
    const specTools = tools.filter((t) => t !== mainTool).slice(0, 2);
    return {
      jj, label, icon, source: 'en_job',
      title: ej.title || '',
      insight: String(ej.insight || '').trim(),
      main: { name: mainName, blurb: (ej.mainAI && ej.mainAI.reason) || (mainTool && mainTool.tagline) || '' },
      specs: specs.length ? specs : specTools.map((s) => ({ name: latinName(s.name), blurb: s.tagline || '' })),
    };
  }
  if (!ko) return null;
  const tools = toolsFrom(ko);
  const insight = `${master[1] || master[0]} In ${label}, this type often pairs well with ${tools.main.name}. A longer English job-group write-up is available after you take the test; the Korean page has the full field guide.`.trim();
  return {
    jj, label, icon, source: 'en_fallback',
    title: '',
    insight,
    main: tools.main,
    specs: tools.specs,
  };
}


function jobEntryEs(jj, code) {
  const ko = jobEntry(jj, code);
  const label = JOB_ES_NAME[jj] || JOB_EN_NAME[jj] || (ko && ko.label) || jj;
  const icon = (ko && ko.icon) || JOB_ICON[jj] || '💼';
  const ej = ES_JOB[jj + '_' + code] || EN_JOB[jj + '_' + code];
  const fromEs = !!ES_JOB[jj + '_' + code];
  const master = (ES && ES.master && ES.master[code]) || {};
  const toolsFrom = (entry) => {
    if (!entry) return { main: { name: 'ChatGPT', blurb: '' }, specs: [] };
    return {
      main: { name: latinName(entry.main.name), blurb: '' },
      specs: (entry.specs || []).map((s) => ({ name: latinName(s.name), blurb: '' })),
    };
  };
  if (ej) {
    const mainName = latinName((ej.mainAI && ej.mainAI.name) || (ko && ko.main && ko.main.name) || 'ChatGPT');
    const specs = (ej.specialistAIs || []).slice(0, 2).map((s) => ({
      name: latinName(s.name),
      blurb: s.reason || '',
    }));
    const tools = (ej.v2 && Array.isArray(ej.v2.ai_tools)) ? ej.v2.ai_tools : [];
    const mainTool = tools.find((t) => t.type === 'main');
    const specTools = tools.filter((t) => t !== mainTool).slice(0, 2);
    return {
      jj, label, icon, source: fromEs ? 'es_job' : 'en_job',
      title: ej.title || '',
      insight: String(ej.insight || '').trim(),
      main: { name: mainName, blurb: (ej.mainAI && ej.mainAI.reason) || (mainTool && mainTool.tagline) || '' },
      specs: specs.length ? specs : specTools.map((s) => ({ name: latinName(s.name), blurb: s.tagline || '' })),
    };
  }
  if (!ko) return null;
  const tools = toolsFrom(ko);
  const insight = `${master.insight || master.summary || ''} En ${label}, este tipo suele combinar bien con ${tools.main.name}. Una guía más extensa por área profesional estará disponible más adelante; la página en coreano tiene la guía completa.`.trim();
  return {
    jj, label, icon, source: 'es_fallback',
    title: '',
    insight,
    main: tools.main,
    specs: tools.specs,
  };
}


function contactMailto(lang) {
  const label = lang === 'en' ? 'Contact' : lang === 'es' ? 'Contacto' : '문의';
  return `${label}: <a href="mailto:oceanainavigator@gmail.com">oceanainavigator@gmail.com</a>`;
}

function pageFor(code, lang) {
  const isEn = lang === 'en';
  const isEs = lang === 'es';
  const loc = isEn || isEs;
  const m = masterByCode[code];
  const nameKo = m.name;
  const nameEn = EN_NAME[code] || code;
  const nameEs = (ES_NAME && ES_NAME[code]) || nameEn;
  const name = isEs ? nameEs : isEn ? nameEn : nameKo;
  const emoji = EMOJI[code] || '✨';
  const ground = TYPE_GROUNDS[parseInt(code, 2) % 5];
  const pair = AI_REC[code] || 'ChatGPT';
  const on = digitsOf(code);
  const masterEn = EN.master[code] || [nameEn, ''];
  const masterEs = (ES && ES.master && ES.master[code]) || { name: nameEs, summary: masterEn[0], insight: masterEn[1] || '' };
  const summary = isEs
    ? (masterEs.summary + (masterEs.insight ? ' ' + masterEs.insight : ''))
    : isEn ? (masterEn[0] + (masterEn[1] ? ' ' + masterEn[1] : '')) : m.summary;
  const lead = isEs ? masterEs.summary : isEn ? masterEn[0] : m.summary;
  const dimSource = isEs ? DIM_ES : isEn ? DIM_EN : null;
  const dimMeta = dimSource
    ? dimSource.map((d, i) => ({
        key: DIM_ORDER[i],
        icon: DIM_META[i].icon,
        label: d.label,
        highInsight: d.hi,
        lowInsight: d.lo,
      }))
    : DIM_META;
  const highDims = dimMeta.filter((_, i) => on[i]).map((d) => d.label);
  const lowDims = dimMeta.filter((_, i) => !on[i]).map((d) => d.label);
  const alias = !loc && FEATURED_ALIAS[code] && FEATURED_ALIAS[code] !== nameKo ? FEATURED_ALIAS[code] : '';

  const jobs = isEs
    ? JOB_GROUPS.map((jj) => jobEntryEs(jj, code)).filter(Boolean)
    : isEn
      ? JOB_GROUPS.map((jj) => jobEntryEn(jj, code)).filter(Boolean)
      : JOB_GROUPS.map((jj) => jobEntry(jj, code)).filter(Boolean);
  if (lang === 'ko') {
    jobs.forEach((j) => { STATS[j.source] += 1; });
    STATS.skipped += JOB_GROUPS.length - jobs.length;
  } else if (lang === 'en') {
    jobs.forEach((j) => { STATS[j.source] = (STATS[j.source] || 0) + 1; });
  }
  const mainTally = tally(jobs.map((j) => j.main.name));
  const specTally = tally(jobs.flatMap((j) => j.specs.map((s) => s.name))).slice(0, 3);
  const mainSummary = loc
    ? mainTally.slice(0, 3).map(([n, c]) => `${esc(n)} (${c})`).join(', ')
    : mainTally.slice(0, 3).map(([n, c]) => `${esc(n)} ${c}곳`).join(', ');
  const specSummary = specTally.map(([n]) => esc(n)).join(', ');
  const mainSentence = isEs
    ? (mainTally.length === 1
      ? `En las ${jobs.length} guías por área profesional, la IA principal es ${esc(mainTally[0][0])} en todos los casos.`
      : `En las ${jobs.length} guías por área profesional, la IA principal suele ser ${mainSummary}.`)
    : isEn
      ? (mainTally.length === 1
        ? `Across ${jobs.length} job-group guides, the main AI is ${esc(mainTally[0][0])} in every case.`
        : `Across ${jobs.length} job-group guides, the main AI is most often ${mainSummary}.`)
      : (mainTally.length === 1
        ? `직업군별 상세 처방 ${jobs.length}개의 메인 AI는 모두 ${esc(mainTally[0][0])}입니다.`
        : `직업군별 상세 처방 ${jobs.length}개에서 메인 AI는 ${mainSummary} 순으로 많이 추천됩니다.`);

  // SERP snippet: type hook + free 25-question / ~3 min test (CTR fix).
  // Title ~60 chars; KO meta ~80; EN/ES meta ~155. og:title stays a share card.
  const seoOverride = TYPE_SEO[`${lang}:${code}`] || {};
  const title = seoOverride.title ? seoOverride.title : isEs
    ? `${nameEs} | Test gratuito de 25 preguntas`
    : isEn
      ? `${nameEn}: free Big Five test, 25 questions`
      : `${nameKo} 유형 | 무료 25문항 3분 테스트 | OCEAN AI Navigator`;
  const desc = seoOverride.desc ? seoOverride.desc : isEs
    ? `${stripEnd(lead)}. Haz el test gratuito de 25 preguntas (unos 3 minutos).`
    : isEn
      ? `${stripEnd(lead)}. Free, 25 questions, about 3 minutes, no sign-up.`
      : `${stripEnd(m.summary)}. 무료 25문항, 약 3분이면 내 유형과 어울리는 AI를 알 수 있어요.`;
  // Facebook/Twitter preview (keep <title> SEO-oriented; og:title is written for the share card)
  const ogTitle = isEs
    ? `Soy «${nameEs}» | Mi resultado OCEAN AI Navigator`
    : isEn
      ? `I'm ${nameEn} | My OCEAN AI Navigator result`
      : `나는 ‘${nameKo}’ 유형이에요 | OCEAN AI Navigator`;
  const ogDesc = isEs
    ? `${stripEnd(lead)}. Haz el test gratuito (25 preguntas, unos 3 minutos) y descubre tu tipo y la IA que mejor te va.`
    : isEn
      ? `${stripEnd(lead)}. Free, 25 questions, about 3 minutes, no sign-up.`
      : `${stripEnd(m.summary)}. 무료 25문항, 약 3분이면 내 유형과 어울리는 AI를 알 수 있어요.`;
  const ogImage = isEs
    ? `${SITE}/og/types/${code}.es.png`
    : isEn
      ? `${SITE}/og/types/${code}.en.png`
      : `${SITE}/og/types/${code}.png`;
  const ogAlt = isEs
    ? `Resultado OCEAN AI Navigator: ${nameEs} (OCEAN ${code})`
    : isEn
      ? `OCEAN AI Navigator result: ${nameEn} (OCEAN ${code})`
      : `OCEAN AI Navigator 결과: ${nameKo} (OCEAN ${code})`;
  const url = typeUrl(code, lang);
  const koUrl = typeUrl(code, 'ko');
  const enUrl = typeUrl(code, 'en');
  const esUrl = typeUrl(code, 'es');
  const hiWord = isEs ? 'Alta' : isEn ? 'High' : '높음';
  const loWord = isEs ? 'Baja' : isEn ? 'Low' : '낮음';

  const pills = dimMeta.map((d, i) =>
    `<span class="pill${on[i] ? '' : ' off'}">${esc(d.label)} ${on[i] ? hiWord : loWord}</span>`
  ).join('');

  const dimRows = dimMeta.map((d, i) => `
      <div class="dim"><div><b style="color:${DIM_COLOR[d.key]}">${esc(d.label)}</b><span class="st" style="background:${DIM_BG[d.key]};color:${DIM_COLOR[d.key]}">${on[i] ? hiWord : loWord}</span><p>${esc(on[i] ? d.highInsight : d.lowInsight)}</p></div></div>`
  ).join('');

  const structureLine = isEs
    ? (highDims.length === 5 ? 'Las cinco dimensiones llegan al 50% o más.'
      : lowDims.length === 5 ? 'Las cinco dimensiones quedan por debajo del 50%.'
      : `Dimensiones altas: ${highDims.join(', ')}. Dimensiones bajas: ${lowDims.join(', ')}.`)
    : isEn
      ? (highDims.length === 5 ? 'All five dimensions score at or above 50%.'
        : lowDims.length === 5 ? 'All five dimensions score below 50%.'
        : `High dimensions: ${highDims.join(', ')}. Low dimensions: ${lowDims.join(', ')}.`)
      : (highDims.length === 5 ? '다섯 차원이 모두 50% 이상인 조합입니다.'
        : lowDims.length === 5 ? '다섯 차원이 모두 50% 미만인 조합입니다.'
        : `높은 차원은 ${highDims.join('·')}, 낮은 차원은 ${lowDims.join('·')}입니다.`);

  const isShort = SHORT_TYPES === 'all' || SHORT_TYPES.has(code);
  const mainLabel = isEs ? 'IA principal' : isEn ? 'Main AI' : '메인 AI';
  const specLabel = isEs ? 'IA especializada' : isEn ? 'Specialist' : '전문 AI';
  const jobCards = jobs.map((j) => `
      <article class="card job">
        <h3>${esc(j.label)}</h3>
        ${j.title ? `<div class="ttl">“${esc(j.title)}”</div>` : ''}
        <p>${esc(j.insight)}</p>
        <p class="ai"><strong>${mainLabel}</strong> ${esc(j.main.name)}${j.main.blurb ? ` — ${esc(j.main.blurb)}` : ''}</p>
        ${j.specs.map((s) => `<p class="ai"><strong>${specLabel}</strong> ${esc(s.name)}${s.blurb ? ` — ${esc(s.blurb)}` : ''}</p>`).join('\n        ')}
      </article>`).join('');

  const near = neighbors(code).map(({ code: c, dimIndex }) => {
    const nm = masterByCode[c];
    const st = c[dimIndex] === '1' ? hiWord : loWord;
    const nearName = isEs ? (ES_NAME[c] || EN_NAME[c] || c) : isEn ? (EN_NAME[c] || c) : nm.name;
    const nearSum = isEs
      ? ((ES.master[c] && ES.master[c].summary) || '')
      : isEn ? ((EN.master[c] && EN.master[c][0]) || '') : nm.summary;
    const dimBit = isEs
      ? `Solo ${esc(dimMeta[dimIndex].label)}: ${st}`
      : isEn
        ? `${esc(dimMeta[dimIndex].label)} only ${st}`
        : `${esc(dimMeta[dimIndex].label)} 만 ${st}`;
    return `<li><a href="${typePath(c, lang)}">${shapeSVG(c, true)}<b>${esc(nearName)}</b></a><span>${dimBit} · ${esc(nearSum)}</span></li>`;
  }).join('');

  const all = CODES.map((c) => {
    const label = isEs ? (ES_NAME[c] || EN_NAME[c] || c) : isEn ? (EN_NAME[c] || c) : masterByCode[c].name;
    return c === code
      ? `<li><span class="cur" aria-current="page">${shapeSVG(c, true)}${esc(label)}</span></li>`
      : `<li><a href="${typePath(c, lang)}">${shapeSVG(c, true)}${esc(label)}</a></li>`;
  }).join('');

  const crumbHome = isEs ? 'Inicio' : isEn ? 'Home' : '홈';
  const crumbTypes = isEs ? '32 tipos OCEAN' : isEn ? '32 OCEAN types' : 'OCEAN 32가지 유형';
  const navStart = isEs ? 'Empezar el test' : isEn ? 'Start the test' : '테스트 시작';
  const blogHref = (isEn || isEs) ? '/en/blog/' : '/blog/';
  const blogLabel = (isEn || isEs) ? 'Blog' : '블로그';
  const langSwitch = [
    { id: 'ko', href: typePath(code, 'ko'), label: 'KO' },
    { id: 'en', href: typePath(code, 'en'), label: 'EN' },
    { id: 'es', href: typePath(code, 'es'), label: 'ES' },
  ].map((i) => i.id === lang
    ? `<span class="lang-switch" aria-current="page">${i.label}</span>`
    : `<a class="lang-switch" href="${i.href}" hreflang="${i.id}" lang="${i.id}">${i.label}</a>`
  ).join('');
  const logoHref = homePath(lang);
  const ctaHref = startPath(lang);
  const hrefHeader = typeStartHref(lang, 'header');
  const hrefHero = typeStartHref(lang, 'hero');
  const hrefTop = typeStartHref(lang, 'top');
  const hrefBottom = typeStartHref(lang, 'bottom');
  const hrefCompareEntry = compareEntryHref(lang);
  const topCta = startCtaBox(lang, 'type', hrefTop);
  const compareEntryBox = isEs ? '' : `
  <aside class="compare-entry-box">
    <a href="${hrefCompareEntry}" data-compare-entry="type">${isEn
      ? 'Curious where your friend lands? Both take the test, then compare.'
      : '이 유형, 친구는 어떨까? 둘 다 테스트하고 비교해 보세요'}</a>
  </aside>`;
  const ogLocale = isEs ? 'es_419' : isEn ? 'en_US' : 'ko_KR';
  const ogAlts = (isEs ? ['en_US', 'ko_KR'] : isEn ? ['ko_KR', 'es_419'] : ['en_US', 'es_419'])
    .map((c) => `<meta property="og:locale:alternate" content="${c}">`).join('\n');
  const fontLink = loc
    ? 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;800;900&family=Noto+Sans+KR:wght@400;500;700;800;900&display=swap'
    : 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;800;900&display=swap';
  const htmlLang = isEs ? 'es' : isEn ? 'en' : 'ko';

  const bareName = String(name).replace(/^(The|El|La|Los|Las)\s+/i, '');
  const h2Structure = isEs
    ? `Cómo se construye el tipo ${esc(bareName)} (${code})`
    : isEn
      ? `How the ${esc(String(name).replace(/^The\s+/i, ''))} type is built (${code})`
      : `${esc(nameKo)} 유형의 성향 구조 (${code})`;
  const codeExplain = isEs
    ? `El código enumera Apertura, Responsabilidad, Extraversión, Amabilidad y Estabilidad emocional, en ese orden. Un puntaje de 50% o más es 1; por debajo de 50% es 0. ${esc(structureLine)}`
    : isEn
      ? `The code lists Openness, Conscientiousness, Extraversion, Agreeableness and Emotional Stability in that order. A score at or above 50% is 1; below 50% is 0. ${esc(structureLine)}`
      : `코드는 개방성·성실성·외향성·친화성·정서안정성 순서이며, 각 점수가 50% 이상이면 1, 미만이면 0입니다. ${esc(structureLine)}`;
  const h2Ai = isEs ? `IA recomendada para ${esc(name)}` : isEn ? `AI pairing for ${esc(name)}` : `${esc(nameKo)}에게 어울리는 AI 조합`;
  const recLabel = isEs ? 'Combinación sugerida: ' : isEn ? 'Default pairing: ' : '기본 추천 조합: ';
  const specLine = isEs
    ? `${mainSentence} Entre las herramientas especializadas que aparecen a menudo están ${specSummary}.`
    : isEn
      ? `${mainSentence} Specialist tools that appear often include ${specSummary}.`
      : `${mainSentence} 보조 AI로는 ${specSummary} 등이 자주 등장합니다.`;
  const h2Jobs = isEs ? `Notas por área profesional para ${esc(name)}` : isEn ? `Job-group notes for ${esc(name)}` : `직업군별 ${esc(nameKo)} 가이드`;
  const ctaH = isEs ? `¿Tu resultado también es ${esc(name)}?` : isEn ? `Is your result ${esc(name)} too?` : `내 결과도 ${esc(nameKo)}일까요?`;
  const ctaP = isEs
    ? 'Son 25 preguntas, unos 3 minutos y es gratis. Recibe un plan de IA para tu área profesional.'
    : isEn
      ? 'Answer 25 questions (about 3 minutes, free) and get an AI plan for your job group.'
      : '25문항 · 약&nbsp;3분 · 무료. 내 직업군에 맞춘 AI 처방전을 받을 수 있습니다.';
  const ctaBtn = isEs ? 'Empezar el test →' : isEn ? 'Start the test →' : '테스트 시작하기 →';
  // START-RATE: the hero button used to say 'AI DNA analysis', which did not say it starts the personality test.
  // Use the same clear wording as the CTA box right below it.
  const heroBtn = ctaBtn;
  const h2Near = isEs ? 'Tipos vecinos (cambia una sola dimensión)' : isEn ? 'Neighbor types (one dimension flipped)' : '한 차원만 다른 이웃 유형';
  const h2All = isEs ? 'Los 32 tipos OCEAN' : isEn ? 'All 32 OCEAN types' : 'OCEAN 32가지 유형 전체';
  const footer = isEs
    ? `Esta página sugiere herramientas de IA a partir del modelo Big Five (OCEAN). No es un diagnóstico psicológico. · <a href="${logoHref}">Inicio OCEAN AI Navigator</a> · ${contactMailto('es')}`
    : isEn
      ? `This page suggests AI tools from the Big Five (OCEAN) model. It is not a psychological diagnosis. · <a href="${logoHref}">OCEAN AI Navigator home</a> · ${contactMailto('en')}`
      : `이 페이지는 Big Five(OCEAN) 성향 모델을 바탕으로 AI 도구를 제안하는 참고 자료이며, 심리 진단이 아닙니다. · <a href="${logoHref}">OCEAN AI Navigator 홈</a> · ${contactMailto('ko')}`;
  const aliasLine = alias ? `<p class="alias">메인 화면 카드 이름: ‘${esc(alias)}’</p>` : '';

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'OCEAN AI Navigator', item: homeUrl(lang) },
      { '@type': 'ListItem', position: 2, name: `${name} (${code})`, item: url },
    ],
  };
  const typeUpdated = isShort ? SHORT_UPDATED : TYPE_SEO_UPDATED[`${lang}:${code}`] || TYPE_UPDATED[lang] || TYPE_UPDATED.ko;
  const updatedLabel = isEs ? 'Última actualización' : isEn ? 'Last updated' : '최종 업데이트';

  const lcFirst = (t) => t.charAt(0).toLowerCase() + t.slice(1);
  const enFaqs = [
    {
      q: `What is the ${String(name).replace(/^The\s+/i, '')} (${code}) type like?`,
      a: `The short version: “${stripEnd(lead)}.” Here is how the Big Five (OCEAN) pattern breaks down. ${structureLine} Two people with the same five-digit code can still work differently, because the exact percentage on each dimension matters.`,
    },
    {
      q: 'What is this test based on, and how accurate is it?',
      a: 'It is built on the Big Five (OCEAN) five-factor model, which is widely used in personality psychology. The 25 questions draw on the IPIP (International Personality Item Pool), a public item bank used in academic research. It is a short screener for self-reflection and AI guidance, not a medical or psychological diagnosis.',
    },
    {
      q: 'Is the test free, and how long does it take?',
      a: 'Yes. It is free, with no sign-up or payment. There are 25 questions and it usually takes about 3 minutes. At the end you choose your job group and see your OCEAN scores and tailored AI recommendations right away.',
    },
    {
      q: 'How is the Big Five (OCEAN) different from MBTI?',
      a: `MBTI sorts people into 16 either/or types. The Big Five instead scores five dimensions (Openness, Conscientiousness, Extraversion, Agreeableness and Emotional Stability), each on a continuous 0–100% scale. The ${code} code on this page only summarizes which side of 50% each dimension falls on; your actual result also shows the detailed percentage for each one.`,
    },
  ];
  const esFaqs = [
    {
      q: `¿Cómo es el tipo ${bareName} (${code})?`,
      a: `En pocas palabras: «${stripEnd(lead)}.» Así se reparte su patrón en el modelo Big Five (OCEAN). ${structureLine} Dos personas con el mismo código de cinco dígitos pueden trabajar de forma distinta, porque lo que cuenta es el porcentaje exacto de cada dimensión.`,
    },
    {
      q: '¿En qué se basa este test y qué tan preciso es?',
      a: 'Se basa en el modelo Big Five (cinco factores, OCEAN), muy usado en psicología de la personalidad. Las 25 preguntas se apoyan en el IPIP (International Personality Item Pool), un repositorio público de ítems empleado en investigación académica. Es un cuestionario breve para la reflexión personal y la orientación sobre IA, no un diagnóstico médico ni psicológico.',
    },
    {
      q: '¿El test es gratis? ¿Cuánto tarda?',
      a: 'Sí, es gratis y no necesitas registrarte ni pagar. Tiene 25 preguntas y suele llevar unos 3 minutos. Al final eliges tu área profesional y ves enseguida tus puntajes OCEAN y recomendaciones de IA a tu medida.',
    },
    {
      q: '¿En qué se diferencian el MBTI y el Big Five (OCEAN)?',
      a: `El MBTI clasifica a las personas en 16 tipos de «uno u otro». El Big Five, en cambio, mide cinco dimensiones (Apertura, Responsabilidad, Extraversión, Amabilidad y Estabilidad emocional), cada una en una escala continua de 0 a 100%. El código ${code} de esta página solo resume de qué lado del 50% queda cada dimensión; en tu resultado real también verás el porcentaje detallado de cada una.`,
    },
  ];
  const faqH2 = isEs ? `Preguntas frecuentes sobre ${lcFirst(name)}` : isEn ? `Frequently asked questions about ${name}` : `${nameKo} 자주 묻는 질문`;
  const evidence = isEs
    ? {
        h: 'Fuentes y referencias',
        p: 'La estructura de esta página se apoya en el modelo de cinco factores de la personalidad (Big Five / OCEAN). No es un diagnóstico médico ni clínico; sirve para conocerte mejor y orientar el uso de la IA.',
        ipip: 'repositorio público de ítems para medir la personalidad, de uso académico',
        costa: 'NEO-PI-R y el modelo de cinco factores',
      }
    : isEn
      ? {
          h: 'Evidence and references',
          p: 'The structure of this page draws on the five-factor model of personality (Big Five / OCEAN). It is not a medical or clinical diagnosis; it is meant for self-understanding and as a guide to using AI.',
          ipip: 'a public item bank for personality measurement, used in academic research',
          costa: 'the NEO-PI-R and the five-factor model',
        }
      : {
          h: '근거 및 참고 문헌',
          p: '본 페이지의 성향 구조는 심리학의 5요인 모델(Big Five / OCEAN)을 참고해 설계했습니다. 의학적·임상적 진단이 아니며 자기 이해와 AI 활용 참고용입니다.',
          ipip: '학술 연구용 공개 성격 측정 문항 저장소',
          costa: 'NEO-PI-R 및 5요인 모델',
        };

  let faqSectionHtml = '';
  let faqLdTag = '';
  {
    const koFaqs = isEs ? esFaqs : isEn ? enFaqs : [
      {
        q: `${nameKo}(${code}) 유형은 어떤 성향인가요?`,
        a: `${nameKo}(${code})는 ‘${String(lead).replace(/[.。]+$/, "")}’ 특징을 보이는 유형으로, Big Five(OCEAN) 기준으로 ${structureLine} 같은 5자리 코드라도 각 차원 점수(%)의 높낮이에 따라 실제 일하는 방식은 조금씩 달라집니다.`,
      },
      {
        q: '이 검사는 어떤 근거를 바탕으로 하며 얼마나 정확한가요?',
        a: '현대 성격심리학에서 널리 검증된 Big Five(5요인) 모델을 바탕으로, 학술 연구에 쓰이는 공개 문항 저장소 IPIP(International Personality Item Pool) 프레임워크를 참조해 한국어 25문항으로 구성했습니다. 다만 본 검사는 의학적·심리적 진단이 아니라 성향 경향과 AI 도구 활용 방향을 살펴보는 참고용 검사입니다.',
      },
      {
        q: '테스트는 무료인가요? 소요 시간은 얼마나 걸리나요?',
        a: '네, 회원가입이나 결제 없이 무료로 이용할 수 있습니다. 총 25문항으로 이루어져 있어 보통 약 3분이면 완료되며, 마지막에 직업군을 선택하면 내 OCEAN 점수와 맞춤 AI 추천을 바로 확인할 수 있습니다.',
      },
      {
        q: 'MBTI와 OCEAN(빅파이브) 유형은 무엇이 다른가요?',
        a: `MBTI가 성향을 양자택일형 16가지 유형으로 분류한다면, 빅파이브(OCEAN)는 개방성(O)·성실성(C)·외향성(E)·친화성(A)·정서안정성(N) 다섯 가지 차원을 각각 연속 점수(0~100%)로 측정합니다. 이 페이지의 ${code} 코드는 50% 기준을 요약한 안내표이며, 실제 검사 결과에서는 각 차원의 세부 퍼센트를 함께 확인할 수 있습니다.`,
      },
    ];
    const faqLd = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: koFaqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    };
    faqLdTag = `\n<script type="application/ld+json">${JSON.stringify(faqLd)}</script>`;
    const faqCards = koFaqs.map((item) => `
      <article class="card">
        <h3>${esc(item.q)}</h3>
        <p>${esc(item.a)}</p>
      </article>`).join('');
    faqSectionHtml = `
  <section aria-labelledby="type-faq-h">
    <h2 id="type-faq-h">${esc(faqH2)}</h2>
    <div class="faq-list">${faqCards}
    </div>
    <aside class="card evidence-box">
      <h3>${evidence.h}</h3>
      <p>${evidence.p}</p>
      <ul>
        <li><a href="https://ipip.ori.org/" target="_blank" rel="noopener noreferrer">IPIP (International Personality Item Pool)</a> — ${evidence.ipip}</li>
        <li><a href="https://eric.ed.gov/?id=EJ495688" target="_blank" rel="noopener noreferrer">Goldberg, L. R. (1992)</a>, “The development of markers for the Big-Five factor structure,” <em>Psychological Assessment</em>, 4(1), 26–42</li>
        <li><a href="https://doi.org/10.1016/0191-8869(92)90236-I" target="_blank" rel="noopener noreferrer">Costa, P. T. Jr., &amp; McCrae, R. R. (1992)</a>, “Four ways five factors are basic,” <em>Personality and Individual Differences</em>, 13(6), 653–665 (${evidence.costa})</li>
      </ul>
    </aside>
  </section>
`;
  }

  // 요약 먼저: 3줄 요약 → AI 3개 → 성향 → 직업(접기) → FAQ(접기)
  const keys = dimMeta.map((d, i) => d.key + (on[i] ? '+' : '-'));
  const picks = JOB_AI.pick(keys);
  const t3 = (ko, en, es) => (isEs ? es : isEn ? en : ko);
  const list = (a) => a.length < 2 ? a.join('') : isEs ? `${a.slice(0, -1).join(', ')} y ${a[a.length - 1]}` : isEn ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a.join('·');
  const traitLine = !lowDims.length ? t3('다섯 성향이 모두 높은 편이에요.', 'All five traits are on the higher side.', 'Los cinco rasgos están en el lado alto.')
    : !highDims.length ? t3('다섯 성향이 모두 낮은 편이에요.', 'All five traits are on the lower side.', 'Los cinco rasgos están en el lado bajo.')
    : t3(`${list(highDims)}은 높고, ${list(lowDims)}은 낮은 편이에요.`, `Higher in ${list(highDims)}; lower in ${list(lowDims)}.`, `Más alto en ${list(highDims)}; más bajo en ${list(lowDims)}.`);
  const fold = (h, body) => `<details class="fold"><summary>${h}</summary><div>${body}</div></details>`;
  const shortMain = !isShort ? '' : `
  <section class="brief">
    <h2>${t3('3줄 요약', 'In 3 lines', 'En 3 líneas')}</h2>
    <dl>
      <div><dt>${t3('성향', 'Traits', 'Rasgos')}</dt><dd>${esc(traitLine)}</dd></div>
      <div><dt>${t3('먼저 써 볼 AI', 'AI to try first', 'IA para empezar')}</dt><dd>${picks.map(({ x }) => esc(x.tool)).join(', ')}</dd></div>
      <div><dt>${t3('쓰는 요령', 'How to use it', 'Cómo usarla')}</dt><dd>${esc(JOB_AI.style[keys[1]].use[lang])}</dd></div>
    </dl>
  </section>

  <section>
    <h2>${t3(`${esc(nameKo)}에게 맞는 AI 3개`, `3 AI tools for ${esc(name)}`, `3 IA para ${esc(name)}`)}</h2>
    <ol class="ai3">${picks.map(({ k, x }, n) => {
      const prompt = x[lang][2] + (JOB_AI.chat.indexOf(x.tool) >= 0 ? `\n${JOB_AI.style[k].ask[lang]}` : '');
      return `
      <li><details class="fold"${n ? '' : ' open'}><summary><b>${esc(x.tool)}</b><span>${esc(x[lang][0])}</span></summary><div class="aip"><p>${esc(x[lang][1])}</p><pre>${esc(prompt)}</pre><a href="${JOB_AI.tools[x.tool]}" target="_blank" rel="noopener noreferrer" data-ai-copy="type_${n}">${t3(`복사하고 ${x.tool} 열기`, `Copy and open ${x.tool}`, `Copiar y abrir ${x.tool}`)} ↗</a><button type="button" data-ai-copy="type_${n}">${t3('문장만 복사', 'Copy only', 'Solo copiar')}</button></div></details></li>`;
    }).join('')}
    </ol>
    <p class="muted">${t3('성향에 맞춰 저희가 정한 추천이며, 효과를 측정한 결과는 아닙니다.', 'These are our own editorial picks for each trait, not measured results.', 'Son recomendaciones editoriales según cada rasgo, no resultados medidos.')}</p>
    <div class="cta-slot">
    ${topCta}
    </div>
  </section>

  <section>
    <h2>${h2Structure}</h2>
    <div class="dims is-one">${dimRows}
    </div>
    ${fold(t3('코드 읽는 법', 'How to read the code', 'Cómo leer el código'), `<p>${codeExplain}</p>`)}
  </section>

  <section>
    <h2>${h2Jobs}</h2>
    <p class="muted">${t3('내 직업을 눌러 보세요.', 'Tap your field.', 'Toca tu área.')} ${mainSentence}</p>
    <div class="folds">${jobs.map((j) => fold(`<h3>${esc(j.label)}</h3><span>${esc(j.main.name)}</span>`, `
        ${j.title ? `<p class="ttl">“${esc(j.title)}”</p>` : ''}
        <p>${esc(j.insight)}</p>
        <p class="ai"><strong>${mainLabel}</strong> ${esc(j.main.name)}${j.main.blurb ? ` — ${esc(j.main.blurb)}` : ''}</p>
        ${j.specs.map((s) => `<p class="ai"><strong>${specLabel}</strong> ${esc(s.name)}${s.blurb ? ` — ${esc(s.blurb)}` : ''}</p>`).join('\n        ')}`)).join('\n      ')}
    </div>
  </section>
${faqSectionHtml
    .replace(/<article class="card">\s*(<h3>[\s\S]*?<\/h3>)\s*(<p>[\s\S]*?<\/p>)\s*<\/article>/g, (m, h, p) => fold(h, p))
    .replace('class="faq-list"', 'class="folds"')
    .replace(/<aside class="card evidence-box">\s*(<h3>[\s\S]*?<\/h3>)([\s\S]*?)<\/aside>/, (m, h, b) => `<div class="folds">${fold(h, b)}</div>`)}`;

  return `<!DOCTYPE html>
<html lang="${htmlLang}">
<head>
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '${GA_ID}');
</script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
${hreflangTags(koUrl, enUrl, esUrl)}
<meta property="og:type" content="article">
<meta property="og:locale" content="${ogLocale}">
${ogAlts}
<meta property="og:site_name" content="OCEAN AI Navigator">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(ogTitle)}">
<meta property="og:description" content="${esc(ogDesc)}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(ogTitle)}">
<meta name="twitter:description" content="${esc(ogDesc)}">
<meta name="twitter:image" content="${ogImage}">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32">
<link rel="icon" href="/favicon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${fontLink}">
<script src="/i18n_router.js"></script>
<script src="/cta_track.js" defer></script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>${faqLdTag}
<link rel="stylesheet" href="/site.css">
<script src="/mark.js" defer></script>
<script src="/shape.js" defer></script>${isShort ? '\n<script src="/ai_prompt.js" defer></script>' : ''}
</head>
<body class="p-type" style="--hg:${ground[0]};--hi:${ground[1]}">
${SHAPE_DEFS}
<header class="site-header"><div class="in"><a class="logo" href="${logoHref}"><img src="/logo.svg" alt="OCEAN AI Navigator" width="184" height="40"></a><nav>${siteMenu(isEs ? 'es' : isEn ? 'en' : 'ko')}<a href="${blogHref}">${blogLabel}</a><a class="go" href="${hrefHeader}">${navStart}</a>${langSwitch}</nav></div></header>
<main>
  <nav class="crumbs" aria-label="breadcrumb"><a href="${logoHref}">${crumbHome}</a> › ${crumbTypes} › ${esc(name)}</nav>

  <div class="hero">
    <div class="shape" data-shape="${code}" data-ground="${ground[0]}" aria-hidden="true">${shapeSVG(code)}</div>
    <div class="ht">
    <p class="eyebrow">OCEAN ${code}${isEn ? '' : ` · ${esc(nameEn)}`}</p>
    <h1>${esc(name)}</h1>
    <p class="lead">${esc(lead)}</p>
    <p class="updated-meta">${updatedLabel}: <time datetime="${typeUpdated}">${typeUpdated}</time></p>
    <div class="pills">${pills}</div>
    <a class="btn" href="${hrefHero}">${heroBtn}</a>
    </div>
  </div>

${isShort ? shortMain : `  <div class="cta-slot">
    ${topCta}
  </div>

  <section>
    <h2>${h2Structure}</h2>
    <p class="muted">${codeExplain}</p>
    <div class="dims">${dimRows}
    </div>
  </section>

  <section>
    <h2>${h2Ai}</h2>
    <div class="card">
      <p style="margin:0 0 8px"><strong>${recLabel}${esc(pair)}</strong></p>
      <p class="muted" style="margin:0">${specLine}</p>
    </div>
  </section>

  <section>
    <h2>${h2Jobs}</h2>
    <div class="jobs">${jobCards}
    </div>
  </section>
${faqSectionHtml}`}
  <div class="cta">
    <h2 style="margin-bottom:6px">${ctaH}</h2>
    <p>${ctaP}</p>
    <a class="btn" href="${hrefBottom}">${ctaBtn}</a>
  </div>

  <section>
    <h2>${h2Near}</h2>
    <ul class="near">${near}</ul>
  </section>

  <section>
    ${isShort ? `<details class="fold is-all"><summary><h2>${h2All}</h2></summary><div><ul class="all">${all}</ul></div></details>` : `<h2>${h2All}</h2>
    <ul class="all">${all}</ul>`}
  </section>
${compareEntryBox}</main>
<footer>${footer}</footer>
</body>
</html>
`;
}

// ───────────────────────── 출력 ─────────────────────────
function writeFile(rel, content) {
  const abs = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content);
}

const STATS = { persona: 0, v2: 0, skipped: 0, en_job: 0, en_fallback: 0 };
function buildTypePages() {
  CODES.forEach((code) => {
    writeFile(`types/${code}/index.html`, pageFor(code, 'ko'));
    writeFile(`en/types/${code}/index.html`, pageFor(code, 'en'));
    writeFile(`es/types/${code}/index.html`, pageFor(code, 'es'));
  });
}

// 손으로 쓴 정적 블로그 글. lang으로 목록을 나눈다: /blog/는 ko만, /en/blog/는 en만.
// 글 본문은 생성기가 만들지 않으므로 글을 고치면 여기 lastmod도 함께 바꾼다.
// 옛 URL /blog/big-five-personality-test-for-careers/ 는 리다이렉트 스텁이므로 sitemap에 넣지 않는다.
const BLOG_POSTS = [
  {
    lang: 'ko',
    path: '/blog/careernet-aptitude-test-vs-personality-test/',
    lastmod: '2026-12-21',
    datePublished: '2026-12-21',
  },
  {
    lang: 'ko',
    path: '/blog/personality-type-test-free/',
    lastmod: '2026-12-15',
    datePublished: '2026-12-15',
  },
  {
    lang: 'ko',
    path: '/blog/mbti-test-vs-bigfive/',
    lastmod: '2026-12-15',
    datePublished: '2026-12-15',
  },
  {
    lang: 'ko',
    path: '/blog/agreeableness-careers-bigfive/',
    lastmod: '2026-12-21',
    datePublished: '2026-12-10',
  },
  {
    lang: 'ko',
    path: '/blog/ocean-test/',
    lastmod: '2026-12-15',
    datePublished: '2026-12-04',
  },
  {
    lang: 'ko',
    path: '/blog/bigfive-job-aptitude-test-3min/',
    lastmod: '2026-12-21',
    datePublished: '2026-12-03',
  },
  {
    lang: 'ko',
    path: '/blog/emotional-stability-careers-bigfive/',
    lastmod: '2026-12-17',
    datePublished: '2026-12-03',
  },
  {
    lang: 'ko',
    path: '/blog/openness-careers-bigfive/',
    pairPath: '/en/blog/openness-to-experience-careers/',
    lastmod: '2026-12-30',
    datePublished: '2026-11-29',
  },
  {
    lang: 'ko',
    path: '/blog/bigfive-job-seeker-resume-strengths/',
    lastmod: '2026-12-19',
    datePublished: '2026-11-28',
  },
  {
    lang: 'ko',
    path: '/blog/extraversion-introversion-careers-bigfive/',
    pairPath: '/en/blog/extraversion-introversion-at-work-careers/',
    lastmod: '2026-12-21',
    datePublished: '2026-11-28',
  },
  {
    lang: 'ko',
    path: '/blog/job-aptitude-test-vs-bigfive/',
    pairPath: '/en/blog/riasec-vs-big-five-career-test/',
    lastmod: '2026-12-21',
    datePublished: '2026-11-25',
  },
  {
    lang: 'ko',
    path: '/blog/sbti-vs-bigfive-ocean/',
    lastmod: '2026-12-10',
    datePublished: '2026-11-17',
  },
  {
    lang: 'ko',
    path: '/blog/free-personality-test-career-bigfive/',
    lastmod: '2026-12-15',
    datePublished: '2026-11-16',
  },
  {
    lang: 'ko',
    path: '/blog/mbti-vs-bigfive-ocean/',
    lastmod: '2026-12-15',
    datePublished: '2026-11-14',
  },
  {
    lang: 'en',
    path: '/en/blog/riasec-vs-big-five-career-test/',
    pairPath: '/blog/job-aptitude-test-vs-bigfive/',
    lastmod: '2026-12-11',
    datePublished: '2026-12-11',
    dateLabel: 'December 11, 2026',
    kicker: 'Guide',
    title: 'RIASEC (Holland Code) vs Big Five: Which Career Personality Test Should You Use?',
    excerpt: 'RIASEC shows what work draws you; the Big Five shows how you work. Learn how the two career tests differ, which to take first, and how to combine them.',
  },
  {
    lang: 'en',
    path: '/en/blog/openness-to-experience-careers/',
    pairPath: '/blog/openness-careers-bigfive/',
    lastmod: '2026-12-21',
    datePublished: '2026-12-11',
    dateLabel: 'December 11, 2026',
    kicker: 'Guide',
    title: 'Openness to Experience and Careers: What a High or Low Big Five Score Means for Work',
    excerpt: 'Does a high openness score mean you need a creative job? Learn how to read a high, middle, or low Big Five openness score as questions about novelty, freedom of method, and room to learn at work.',
  },
  {
    lang: 'en',
    path: '/en/blog/personality-ai/',
    lastmod: '2026-12-21',
    datePublished: '2026-12-05',
    dateLabel: 'December 5, 2026',
    kicker: 'Guide',
    title: 'What Is Personality AI? How a Big Five Test Uses AI',
    excerpt: 'Personality AI measures your traits and uses AI to interpret them — it does not invent a persona or predict a career. See how OCEAN AI Navigator’s free Big Five test works.',
  },
  {
    lang: 'en',
    path: '/en/blog/extraversion-introversion-at-work-careers/',
    pairPath: '/blog/extraversion-introversion-careers-bigfive/',
    lastmod: '2026-12-11',
    datePublished: '2026-12-05',
    dateLabel: 'December 5, 2026',
    kicker: 'Guide',
    title: 'Introvert or Extravert at Work? What Your Big Five Score Says About Careers',
    excerpt: 'Extraversion is a score from 0 to 100%, not an E or I label. Learn how to turn your Big Five extraversion score into questions about a job’s people time, communication style, and quiet focus.',
  },
  {
    lang: 'en',
    path: '/en/blog/is-a-free-big-five-test-accurate/',
    lastmod: '2026-12-18',
    datePublished: '2026-11-29',
    dateLabel: 'November 29, 2026',
    kicker: 'Guide',
    title: 'Is a Free Personality Test Accurate? What IPIP Research Says',
    excerpt: 'Some free personality tests are built carefully and some are not. Here is what accuracy means for a short Big Five test, what IPIP research says about test length, and how to judge the result you get.',
  },
  {
    lang: 'en',
    path: '/en/blog/ocean-personality-types-explained/',
    lastmod: '2026-12-21',
    datePublished: '2026-11-28',
    dateLabel: 'November 28, 2026',
    kicker: 'Guide',
    title: 'Type OCEAN: What Your OCEAN Personality Type Means',
    excerpt: 'Your OCEAN type is a five-digit code built from five Big Five percentages. See how the code is made, what each digit means, where the 50% cutoff can mislead you, and how the 32 types relate.',
  },
  {
    lang: 'en',
    path: '/en/blog/conscientiousness-at-work-job-search/',
    lastmod: '2026-12-20',
    datePublished: '2026-11-27',
    dateLabel: 'November 27, 2026',
    kicker: 'Guide',
    title: 'Conscientiousness at Work: Reading Your Score From a Career Personality Test',
    excerpt: 'A career personality test based on the Big Five gives you a Conscientiousness score, not a verdict. Here is what a high, middle or lower score should change about how you look for work.',
  },
  {
    lang: 'en',
    path: '/en/blog/interpret-big-five-scores/',
    lastmod: '2026-12-21',
    datePublished: '2026-11-18',
    dateLabel: 'November 18, 2026',
    kicker: 'Guide',
    title: 'How to Interpret Your Big Five Scores (Without Turning Them Into a Label)',
    excerpt: 'Your Big Five result is five percentages, not a verdict. Learn how to read OCEAN scores, treat the middle range honestly, and use a type code without turning it into a label.',
  },
  {
    lang: 'en',
    path: '/en/blog/big-five-personality-test-for-careers/',
    lastmod: '2026-12-22',
    datePublished: '2026-11-14',
    dateLabel: 'November 14, 2026',
    kicker: 'Career guide',
    title: 'Career Personality Test: Reading Your Big Five Scores',
    excerpt: 'A career personality test built on the Big Five shows how you tend to work, not which job is yours. See how to read each score and what to do with your result this week.',
  },
];

const BLOG_URLS = [
  { loc: SITE + '/blog/', lastmod: '2026-12-23', pair: SITE + '/en/blog/' },
  ...BLOG_POSTS.map((p) => {
    const u = { loc: SITE + p.path, lastmod: p.lastmod };
    if (p.pairPath) {
      u.ko = SITE + (p.lang === 'ko' ? p.path : p.pairPath);
      u.en = SITE + (p.lang === 'en' ? p.path : p.pairPath);
    }
    return u;
  }),
  { loc: SITE + '/en/blog/', lastmod: '2026-12-22', pairKo: SITE + '/blog/' },
];

function buildSitemap() {
  const xhtmlHome = [
    `    <xhtml:link rel="alternate" hreflang="ko" href="${SITE}/"/>`,
    `    <xhtml:link rel="alternate" hreflang="en" href="${SITE}/en/"/>`,
    `    <xhtml:link rel="alternate" hreflang="es" href="${SITE}/es/"/>`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/en/"/>`,
  ].join('\n');
  const paired = [
    { loc: SITE + '/', lastmod: HOME_UPDATED, home: true },
    { loc: SITE + '/en/', lastmod: HOME_UPDATED, home: true },
    { loc: SITE + '/es/', lastmod: HOME_UPDATED, home: true },
    ...CODES.map((code) => ({ loc: typeUrl(code, 'ko'), lastmod: TYPE_SEO_UPDATED[`ko:${code}`] || TYPE_UPDATED.ko, ko: typeUrl(code, 'ko'), en: typeUrl(code, 'en'), es: typeUrl(code, 'es') })),
    ...CODES.map((code) => ({ loc: typeUrl(code, 'en'), lastmod: TYPE_SEO_UPDATED[`en:${code}`] || TYPE_UPDATED.en, ko: typeUrl(code, 'ko'), en: typeUrl(code, 'en'), es: typeUrl(code, 'es') })),
    ...CODES.map((code) => ({ loc: typeUrl(code, 'es'), lastmod: TYPE_UPDATED.es, ko: typeUrl(code, 'ko'), en: typeUrl(code, 'en'), es: typeUrl(code, 'es') })),
  ];
  const blogEntries = BLOG_URLS.map((u) => {
    if (u.pair) return { loc: u.loc, lastmod: u.lastmod, ko: u.loc, en: u.pair };
    if (u.ko && u.en) return { loc: u.loc, lastmod: u.lastmod, ko: u.ko, en: u.en };
    if (u.pairKo) return { loc: u.loc, lastmod: u.lastmod, ko: u.pairKo, en: u.loc };
    return { loc: u.loc, lastmod: u.lastmod };
  });
  // Append after existing URLs so order and hreflang of current entries stay the same.
  const privacyEntries = [
    { loc: SITE + '/privacy/', lastmod: PRIVACY_UPDATED, ko: SITE + '/privacy/', en: SITE + '/en/privacy/', es: SITE + '/es/privacy/' },
    { loc: SITE + '/en/privacy/', lastmod: PRIVACY_UPDATED, ko: SITE + '/privacy/', en: SITE + '/en/privacy/', es: SITE + '/es/privacy/' },
    { loc: SITE + '/es/privacy/', lastmod: PRIVACY_UPDATED, ko: SITE + '/privacy/', en: SITE + '/en/privacy/', es: SITE + '/es/privacy/' },
  ];
  const urls = paired.concat(blogEntries).concat(privacyEntries);
  const body = urls.map((u) => {
    const links = u.home ? '\n' + xhtmlHome : (u.ko && u.en ? '\n' + xhtmlLinks(u.ko, u.en, u.es) : '');
    return `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>${links}\n  </url>`;
  }).join('\n');
  writeFile('sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`);
}

const NAV_START = '<!-- TYPE-LINKS:START (build_type_pages.js가 생성 — 직접 수정하지 마세요) -->';
const NAV_END = '<!-- TYPE-LINKS:END -->';
function typeLinksBlock(lang) {
  const isEn = lang === 'en';
  const isEs = lang === 'es';
  const nameOf = (c) => isEs ? (ES_NAME[c] || EN_NAME[c] || c) : isEn ? (EN_NAME[c] || c) : masterByCode[c].name;
  const sumOf = (c) => isEs ? ES.master[c].summary : isEn ? EN.master[c][0] : masterByCode[c].summary;
  const hrefLang = lang;
  const items = CODES.map((c) =>
    `      <li><a href="${typePath(c, hrefLang)}" data-code="${c}" data-s="${esc(sumOf(c))}"><span class="tl-name">${esc(nameOf(c))}</span></a></li>`).join('\n');
  const label = isEs ? '32 tipos OCEAN, 32 formas' : isEn ? '32 OCEAN types, 32 shapes' : 'OCEAN 32가지 유형, 32가지 모양';
  const title = label;
  return `${NAV_START}
    <nav class="type-links-section" aria-label="${label}" lang="${isEs ? 'es' : isEn ? 'en' : 'ko'}" data-g="#0B2A5B" data-i="#EDF6F3">
      <h2 class="tl-title">${title}</h2>
      <ul class="tl-grid">
${items}
      </ul>
    </nav>
    ${NAV_END}`;
}

function injectTypeLinks() {
  let html = read('index.html');
  const block = typeLinksBlock('ko');
  const s = html.indexOf('<!-- TYPE-LINKS:START');
  const e = html.indexOf(NAV_END);
  if (s !== -1 && e !== -1) {
    html = html.slice(0, s) + block + html.slice(e + NAV_END.length);
  } else {
    const anchor = 'data-i18n="ts_btn">모든 유형 탐색하기</button>\n    </div>\n';
    if (!html.includes(anchor)) throw new Error('index.html에서 유형 쇼케이스 위치를 찾지 못했습니다.');
    html = html.replace(anchor, anchor + '\n    ' + block + '\n');
  }
  fs.writeFileSync(path.join(ROOT, 'index.html'), html);
}

const HREFLANG_START = '<!-- HREFLANG:START -->';
const HREFLANG_END = '<!-- HREFLANG:END -->';
const HOME_HREFLANG = `${HREFLANG_START}
<link rel="alternate" hreflang="ko" href="${SITE}/">
<link rel="alternate" hreflang="en" href="${SITE}/en/">
<link rel="alternate" hreflang="es" href="${SITE}/es/">
<link rel="alternate" hreflang="x-default" href="${SITE}/en/">
${HREFLANG_END}`;

function patchKoreanHome(html) {
  if (!html.includes('src="/i18n_router.js"')) {
    html = html.replace('<meta charset="UTF-8">', '<script src="/i18n_router.js"></script>\n<script src="/cta_track.js" defer></script>\n<meta charset="UTF-8">');
  }
  if (!html.includes('property="og:locale"')) {
    html = html.replace(
      '<meta property="og:type" content="website">',
      '<meta property="og:type" content="website">\n<meta property="og:locale" content="ko_KR">\n<meta property="og:locale:alternate" content="en_US">'
    );
  }
  const hs = html.indexOf(HREFLANG_START);
  const he = html.indexOf(HREFLANG_END);
  if (hs !== -1 && he !== -1) {
    html = html.slice(0, hs) + HOME_HREFLANG + html.slice(he + HREFLANG_END.length);
  } else {
    html = html.replace(
      '<link rel="canonical" href="https://thepersonalityai.com/">',
      '<link rel="canonical" href="https://thepersonalityai.com/">\n' + HOME_HREFLANG
    );
  }
  html = html.replace(/<script src="(ocean-personas\.js|v2_data\.js|i18n_en\.js|i18n_en_job04\.js|subscribe_config\.js)"/g, '<script src="/$1"');
  return html;
}

function extractStrings(html) {
  const m = html.match(/const STRINGS = ({[\s\S]*?})\s*;\s*\nfunction setLang/);
  if (!m) throw new Error('index.html에서 STRINGS를 추출하지 못했습니다.');
  return new Function('return ' + m[1])();
}

function applyDataI18n(html, map) {
  return html.replace(/<([a-zA-Z][\w:-]*)([^>]*?\sdata-i18n="([^"]+)"[^>]*)>([\s\S]*?)<\/\1>/g, (all, tag, attrs, key) => {
    if (map[key] === undefined) return all;
    return '<' + tag + attrs + '>' + map[key] + '</' + tag + '>';
  });
}


const FAQ_LD_START = '<!-- FAQ-LD:START -->';
const FAQ_LD_END = '<!-- FAQ-LD:END -->';
function replaceFaqLd(html, ldObj) {
  const s = html.indexOf(FAQ_LD_START);
  const e = html.indexOf(FAQ_LD_END);
  if (s === -1 || e === -1) return html;
  return html.slice(0, s) + FAQ_LD_START + '\n<script type="application/ld+json">' + JSON.stringify(ldObj) + '</script>\n' + FAQ_LD_END + html.slice(e + FAQ_LD_END.length);
}
function homeFaqLdFromStrings(map) {
  const mainEntity = [1, 2, 3, 4].map((i) => ({
    '@type': 'Question',
    name: map['faq_q' + i],
    acceptedAnswer: { '@type': 'Answer', text: map['faq_a' + i] },
  })).filter((x) => x.name && x.acceptedAnswer.text);
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity };
}

// 첫 화면 '모양 고르기' 결과 칸의 기본값도 그 언어로 둔다 (스크립트 실행 전·검색엔진이 읽는 글자).
function localizePickResult(html, lang) {
  const name = lang === 'es' ? (ES_NAME['10110'] || EN_NAME['10110']) : EN_NAME['10110'];
  const out = html
    .replace(/(<h3 id="oc-rn">)[^<]*(<\/h3>)/, (m, x, y) => x + esc(name) + y)
    .replace('id="oc-ra" href="/types/10110/"', `id="oc-ra" href="/${lang}/types/10110/"`);
  if (out === html) throw new Error('oc-rn 기본값을 찾지 못했습니다.');
  return out;
}

function buildEnHome() {
  let html = read('index.html');
  const strings = extractStrings(html);
  html = applyDataI18n(html, strings.en);
  html = replaceFaqLd(html, homeFaqLdFromStrings(strings.en));
  html = html.replace('<html lang="ko">', '<html lang="en">');
  html = html.replace(/<title>[^<]*<\/title>/, '<title>Free Personality Test (Big Five, 3 Min) | OCEAN AI Navigator</title>');
  const enDesc = 'A free Big Five (OCEAN) personality test: 25 questions, about 3 minutes. See career directions that fit how you work, plus AI tool ideas for your type.';
  html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(enDesc)}">`);
  html = html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${SITE}/en/">`);
  const hl = `${HREFLANG_START}
<link rel="alternate" hreflang="ko" href="${SITE}/">
<link rel="alternate" hreflang="en" href="${SITE}/en/">
<link rel="alternate" hreflang="es" href="${SITE}/es/">
<link rel="alternate" hreflang="x-default" href="${SITE}/en/">
${HREFLANG_END}`;
  const hs = html.indexOf(HREFLANG_START);
  const he = html.indexOf(HREFLANG_END);
  if (hs !== -1 && he !== -1) html = html.slice(0, hs) + hl + html.slice(he + HREFLANG_END.length);

  html = html.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${SITE}/en/">`);
  html = html.replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="Free Personality Test (Big Five, 3 Min) | OCEAN AI Navigator">');
  html = html.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(enDesc)}">`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*">/, '<meta name="twitter:title" content="Free Personality Test (Big Five, 3 Min) | OCEAN AI Navigator">');
  html = html.replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${esc(enDesc)}">`);
  html = html.replace(/<meta property="og:image:alt" content="[^"]*">/, '<meta property="og:image:alt" content="OCEAN AI Navigator — Get AI tools matched to your Big Five personality.">');
  html = html.replace(/<meta property="og:locale" content="[^"]*">/, '<meta property="og:locale" content="en_US">');
  html = html.replace(/<meta property="og:locale:alternate" content="[^"]*">/, '<meta property="og:locale:alternate" content="ko_KR">');

  // Replace Korean type-link block with the English one (same markers).
  const s = html.indexOf('<!-- TYPE-LINKS:START');
  const e = html.indexOf(NAV_END);
  if (s !== -1 && e !== -1) {
    html = html.slice(0, s) + typeLinksBlock('en') + html.slice(e + NAV_END.length);
  }

  html = html.replace(
    'onclick="toggleLangMenu(event)">KO</button>',
    'onclick="toggleLangMenu(event)">EN</button>'
  );
  html = html.replace(/data-oc-blog href="\/blog\/"/g, 'data-oc-blog href="/en/blog/"');
  html = html.replace(
    'href="/?start=1&amp;lang=ko&amp;src=home_compare"',
    'href="/en/?start=1&amp;lang=en&amp;src=home_compare"'
  );
  const quizEn = [
    ['id="progressText">질문 1–5 / 25<', 'id="progressText">Questions 1–5 / 25<'],
    ['id="progressPage">1 / 5 페이지<', 'id="progressPage">Page 1 / 5<'],
    ['id="btnPrev" onclick="prevQuestion()">← 이전<', 'id="btnPrev" onclick="prevQuestion()">← Back<'],
    ['id="btnNext" onclick="nextQuestion()">다음 →<', 'id="btnNext" onclick="nextQuestion()">Next →<'],
    ['id="loadTitle">항로 분석 중...<', 'id="loadTitle">Charting your course…<'],
    ['id="loadSub">OCEAN Navigator가 당신의 성향을 탐색합니다<', 'id="loadSub">OCEAN Navigator is exploring your personality<'],
    ['id="ls1"><span class="loading-step-icon">⚓</span> OCEAN 5차원 측정 중<', 'id="ls1"><span class="loading-step-icon">⚓</span> Measuring 5 OCEAN dimensions<'],
    ['id="ls2"><span class="loading-step-icon">🗺️</span> 항로 설정 &amp; 페르소나 생성<', 'id="ls2"><span class="loading-step-icon">🗺️</span> Plotting your course &amp; generating persona<'],
    ['id="ls3"><span class="loading-step-icon">🤖</span> AI 도구 매칭 중<', 'id="ls3"><span class="loading-step-icon">🤖</span> Matching AI tools<'],
    ['id="ls4"><span class="loading-step-icon">⭐</span> 항해 지도 완성 중<', 'id="ls4"><span class="loading-step-icon">⭐</span> Completing your navigation chart<'],
  ];
  quizEn.forEach(([a, b]) => {
    if (!html.includes(a)) throw new Error('English home quiz chrome 원문을 찾지 못했습니다: ' + a);
    html = html.replace(a, b);
  });
  writeFile('en/index.html', localizePickResult(html, 'en'));
}

function buildEsHome() {
  let html = read('index.html');
  const strings = extractStrings(html);
  const map = Object.assign({}, strings.en || {}, strings.es || {});
  html = applyDataI18n(html, map);
  html = replaceFaqLd(html, homeFaqLdFromStrings(map));
  html = html.replace('<html lang="ko">', '<html lang="es">');
  html = html.replace(/<title>[^<]*<\/title>/, '<title>Test de personalidad Big Five gratis, sin registro</title>');
  const esDesc = 'Test de personalidad Big Five (OCEAN) gratis. 25 preguntas, unos 3 minutos, sin registro. Mira tu perfil y qué tipo de trabajo encaja contigo.';
  html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(esDesc)}">`);
  html = html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${SITE}/es/">`);
  const hs = html.indexOf(HREFLANG_START);
  const he = html.indexOf(HREFLANG_END);
  if (hs !== -1 && he !== -1) html = html.slice(0, hs) + HOME_HREFLANG + html.slice(he + HREFLANG_END.length);

  html = html.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${SITE}/es/">`);
  html = html.replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="Test de personalidad Big Five gratis, sin registro">');
  html = html.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(esDesc)}">`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*">/, '<meta name="twitter:title" content="Test de personalidad Big Five gratis, sin registro">');
  html = html.replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${esc(esDesc)}">`);
  html = html.replace(/<meta property="og:image:alt" content="[^"]*">/, '<meta property="og:image:alt" content="OCEAN AI Navigator — Encuentra las herramientas de IA que van con tu personalidad.">');
  html = html.replace(/<meta property="og:locale" content="[^"]*">/, '<meta property="og:locale" content="es_419">');
  html = html.replace(/<meta property="og:locale:alternate" content="[^"]*">/, '<meta property="og:locale:alternate" content="en_US">');

  const s = html.indexOf('<!-- TYPE-LINKS:START');
  const e = html.indexOf(NAV_END);
  if (s !== -1 && e !== -1) {
    html = html.slice(0, s) + typeLinksBlock('es') + html.slice(e + NAV_END.length);
  }

  html = html.replace(
    'onclick="toggleLangMenu(event)">KO</button>',
    'onclick="toggleLangMenu(event)">ES</button>'
  );
  html = html.replace(/data-oc-blog href="\/blog\/"/g, 'data-oc-blog href="/en/blog/"');
  html = html.replace(
    'href="/?start=1&amp;lang=ko&amp;src=home_compare"',
    'href="/es/?start=1&amp;lang=es&amp;src=home_compare"'
  );
  const quizEs = [
    ['id="progressText">질문 1–5 / 25<', 'id="progressText">Preguntas 1–5 / 25<'],
    ['id="progressPage">1 / 5 페이지<', 'id="progressPage">Página 1 / 5<'],
    ['id="btnPrev" onclick="prevQuestion()">← 이전<', 'id="btnPrev" onclick="prevQuestion()">← Atrás<'],
    ['id="btnNext" onclick="nextQuestion()">다음 →<', 'id="btnNext" onclick="nextQuestion()">Siguiente →<'],
    ['id="loadTitle">항로 분석 중...<', 'id="loadTitle">Trazando tu rumbo…<'],
    ['id="loadSub">OCEAN Navigator가 당신의 성향을 탐색합니다<', 'id="loadSub">OCEAN Navigator está explorando tu personalidad<'],
    ['id="ls1"><span class="loading-step-icon">⚓</span> OCEAN 5차원 측정 중<', 'id="ls1"><span class="loading-step-icon">⚓</span> Midiendo las 5 dimensiones OCEAN<'],
    ['id="ls2"><span class="loading-step-icon">🗺️</span> 항로 설정 &amp; 페르소나 생성<', 'id="ls2"><span class="loading-step-icon">🗺️</span> Trazando tu rumbo y creando tu persona<'],
    ['id="ls3"><span class="loading-step-icon">🤖</span> AI 도구 매칭 중<', 'id="ls3"><span class="loading-step-icon">🤖</span> Enlazando herramientas de IA<'],
    ['id="ls4"><span class="loading-step-icon">⭐</span> 항해 지도 완성 중<', 'id="ls4"><span class="loading-step-icon">⭐</span> Completando tu carta de navegación<'],
  ];
  quizEs.forEach(([a, b]) => {
    if (!html.includes(a)) throw new Error('Spanish home quiz chrome 원문을 찾지 못했습니다: ' + a);
    html = html.replace(a, b);
  });
  writeFile('es/index.html', localizePickResult(html, 'es'));
}

function buildEnBlogIndex() {
  const title = 'OCEAN AI Navigator Blog | Big Five (OCEAN) personality and AI guides';
  const desc = 'Guides on the Big Five (OCEAN) personality model, careers, and choosing AI tools that fit your type.';
  const posts = BLOG_POSTS
    .filter((p) => p.lang === 'en')
    .slice()
    .sort((a, b) => String(b.datePublished).localeCompare(String(a.datePublished)));
  const cards = posts.map((p, i) => `    <article class="card"${i ? ' style="margin-top:14px"' : ''}>
      <p class="meta"><time datetime="${p.datePublished}">${esc(p.dateLabel)}</time> · ${esc(p.kicker)}</p>
      <h2 style="margin:6px 0 8px"><a href="${p.path}" style="text-decoration:none">${esc(p.title)}</a></h2>
      <p style="margin:0 0 10px">${esc(p.excerpt)}</p>
      <a href="${p.path}">Read the article →</a>
    </article>`).join('\n');
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '${GA_ID}');
</script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}/en/blog/">
${hreflangTags(SITE + '/blog/', SITE + '/en/blog/')}
<meta property="og:type" content="website">
<meta property="og:locale" content="en_US">
<meta property="og:locale:alternate" content="ko_KR">
<meta property="og:site_name" content="OCEAN AI Navigator">
<meta property="og:url" content="${SITE}/en/blog/">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${SITE}/og-image.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;800;900&family=Noto+Sans+KR:wght@400;500;700;800;900&display=swap">
<script src="/i18n_router.js"></script>
<script src="/cta_track.js" defer></script>
<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'OCEAN AI Navigator Blog',
    url: SITE + '/en/blog/',
    inLanguage: 'en',
    publisher: { '@type': 'Organization', name: 'OCEAN AI Navigator', url: SITE + '/' },
    blogPost: posts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: SITE + p.path,
      datePublished: p.datePublished,
      inLanguage: 'en',
    })),
  })}</script>
<link rel="stylesheet" href="/site.css">
</head>
<body>
<header class="site-header"><div class="in"><a class="logo" href="/en/"><img src="/logo.svg" alt="OCEAN AI Navigator" width="184" height="40"></a><nav><a href="/en/blog/">Blog</a><a href="/en/?start=1&amp;lang=en&amp;utm_source=blog&amp;utm_medium=article&amp;utm_campaign=en-blog-index&amp;utm_content=header">Start the test</a><a class="lang-switch" href="/blog/" hreflang="ko" lang="ko">KO</a></nav></div></header>
<main>
  <nav class="crumbs" aria-label="breadcrumb"><a href="/en/">Home</a> › Blog</nav>
  <header class="hero">
    <p class="eyebrow">OCEAN AI Navigator Blog</p>
    <h1>OCEAN AI Navigator Blog</h1>
    <p class="meta">Big Five (OCEAN) personality, careers, and AI tools that fit your type.</p>
  </header>
  <section style="margin-top:28px">
${cards}
  </section>
  <div class="cta">
    <h2 style="margin-bottom:6px">Curious about your OCEAN type?</h2>
    <p>Answer 25 questions and get an AI plan for your job group.</p>
    <a class="btn" href="/en/?start=1&amp;lang=en&amp;utm_source=blog&amp;utm_medium=article&amp;utm_campaign=en-blog-index&amp;utm_content=blog_index">Start the test →</a>
  </div>
</main>
<footer>This is a reference based on the Big Five (OCEAN) model, not a psychological diagnosis. MBTI is a trademark of its owners; OCEAN AI Navigator is not affiliated with the official Myers-Briggs Type Indicator. · <a href="/en/">OCEAN AI Navigator home</a> · <a href="/en/blog/">Blog</a> · <a href="/en/privacy/">Privacy</a> · ${contactMailto('en')}</footer>
</body>
</html>
`;
  writeFile('en/blog/index.html', html);
}

function buildPrivacy() {
  let html = read('privacy/index.html');
  if (!html.includes('i18n_router.js')) {
    html = html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<script src="/i18n_router.js"></script>\n<script src="/cta_track.js" defer></script>');
  }
  html = html.replace(/\n?<link rel="canonical" href="[^"]*">/g, '');
  html = html.replace(/\n?<link rel="alternate" hreflang="[^"]+" href="[^"]*">/g, '');
  const hl = hreflangTags(SITE + '/privacy/', SITE + '/en/privacy/', SITE + '/es/privacy/');
  html = html.replace(
    /<title>[^<]*<\/title>/,
    '<title>__TITLE__</title>\n<link rel="canonical" href="__CANON__">\n' + hl
  );
  html = html.replace(/<div class="lang">[\s\S]*?<\/div>/,
    '<div class="lang"><a href="/en/privacy/" hreflang="en">EN</a> · <a href="/privacy/" hreflang="ko" lang="ko">KO</a> · <a href="/es/privacy/" hreflang="es" lang="es">ES</a></div>');
  html = html.replace(
    /function setLang\(l\) \{ document\.body\.className = l; document\.documentElement\.lang = l; \}[\s\S]*?\}\)\(\);/,
    `function setLang(l) { document.body.className = l; document.documentElement.lang = l; }
  (function () {
    var l = (typeof oceanPathLang === 'function' ? oceanPathLang(location.pathname) : '__LANG__');
    setLang(l);
  })();`
  );

  const titles = { ko: '개인정보 안내 | OCEAN AI Navigator', en: 'Privacy | OCEAN AI Navigator', es: 'Privacidad | OCEAN AI Navigator' };
  const canons = { ko: SITE + '/privacy/', en: SITE + '/en/privacy/', es: SITE + '/es/privacy/' };
  const homes = { ko: '/', en: '/en/', es: '/es/' };

  function variant(lang) {
    let out = html;
    out = out.replace('__TITLE__', titles[lang]);
    out = out.replace('__CANON__', canons[lang]);
    out = out.replace('__LANG__', lang);
    out = out.replace(/<html lang="[^"]*">/, '<html lang="' + lang + '">');
    out = out.replace(/<body class="[^"]*">/, '<body class="' + lang + '">');
    out = out.replace(/<p><a href="[^"]*">← thepersonalityai.com<\/a><\/p>/,
      '<p><a href="' + homes[lang] + '">← thepersonalityai.com</a></p>');
    // 영어·스페인어 페이지에는 자기 언어 블록만 남긴다 (한국어 원본 파일은 세 언어를 모두 가진다).
    if (lang !== 'ko') out = out.replace(/\n?<div data-l="(en|ko|es)">[\s\S]*?\n<\/div>/g, (m, l) => (l === lang ? m : ''));
    return out;
  }
  html = applySiteLook(html);
  if (!html.includes('class="logo"')) html = html.replace(/(<body class="[^"]*">\n)/, '$1<a class="logo" href="/"><img src="/logo.svg" alt="OCEAN AI Navigator" width="184" height="40"></a>\n');
  writeFile('privacy/index.html', variant('ko'));
  writeFile('en/privacy/index.html', variant('en'));
  writeFile('es/privacy/index.html', variant('es'));
}

function patchKoreanHomeFile() {
  const html = patchKoreanHome(read('index.html'));
  fs.writeFileSync(path.join(ROOT, 'index.html'), html);
}

patchKoreanHomeFile();
buildTypePages();
injectTypeLinks();
buildEnHome();
buildEsHome();
buildEnBlogIndex();
buildPrivacy();
writeFile('404.html', applySiteLook(read('404.html')));
patchBlogPages();
buildSitemap();
const sitemapCount = 3 + CODES.length * 3 + BLOG_URLS.length + 3;
console.log(`생성 완료: types/ ${CODES.length}개, en/types/ ${CODES.length}개, es/types/ ${CODES.length}개, en/index.html, es/index.html, sitemap.xml ${sitemapCount} URL`);
console.log(`직업군 ${JOB_GROUPS.length}개 사용(${JOB_GROUPS.join(',')}), 제외 ${[...EXCLUDED_JOB_GROUPS].join(',')}`);
console.log(`직업군 섹션 ${STATS.persona + STATS.v2}개: 페르소나 ${STATS.persona}, v2 보완 ${STATS.v2}, 품질 검사로 제외 ${STATS.skipped}`);
console.log(`영어 직업군 섹션: EN_JOB ${STATS.en_job}, 요약 대체 ${STATS.en_fallback}`);
