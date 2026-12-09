#!/usr/bin/env node
'use strict';
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const files = ['index.html', 'en/index.html', 'es/index.html'];
let failed = 0;
function check(cond, msg) {
  if (!cond) {
    failed++;
    console.error('FAIL:', msg);
  } else {
    console.log('ok  ', msg);
  }
}

const defaults = {
  'index.html': { cta: '무료 테스트 시작', trust: '무료 · 약 3분 · 가입 없이 바로 시작' },
  'en/index.html': { cta: 'Start free test', trust: 'Free · about 3 min · no sign-up' },
  'es/index.html': { cta: 'Empezar test gratis', trust: 'Gratis · unos 3 min · sin registro' },
};

for (const rel of files) {
  const html = fs.readFileSync(path.join(root, rel), 'utf8');
  const prefix = rel + ': ';

  check(html.includes('id="btnStartHero"'), prefix + 'hero start button exists');
  check((html.match(/id="btnStartHero"/g) || []).length === 1, prefix + 'exactly one #btnStartHero');
  check(/id="btnStartHero"[^>]*data-cta-position="hero"/.test(html), prefix + 'hero CTA has data-cta-position=hero');
  check(/id="btnStartHero"[^>]*onclick="startQuiz\(\)"/.test(html), prefix + 'hero CTA calls startQuiz()');
  check(html.includes('data-i18n="hero_trust"'), prefix + 'trust line i18n present');
  check(html.includes(defaults[rel].cta), prefix + 'default CTA copy');
  check(html.includes(defaults[rel].trust), prefix + 'default trust copy');
  check(html.includes('id="heroStickyCta"'), prefix + 'sticky CTA bar exists');
  check(html.includes('data-cta-position="hero_sticky"'), prefix + 'sticky CTA position');
  check(html.includes("track('hero_cta_click'"), prefix + 'hero_cta_click event is fired');
  check(html.includes("track('cta_click'"), prefix + 'existing cta_click event kept');
  check(html.includes("track('test_start'"), prefix + 'existing test_start event kept');
  check(html.includes("track('job_select'"), prefix + 'existing job_select event kept');
  check(html.includes("track('quiz_progress'"), prefix + 'existing quiz_progress event kept');
  check(html.includes("track('test_complete'"), prefix + 'existing test_complete event kept');
  check(!/SAVE_RESULT_ENABLED|REPORT_PURCHASE_URL/.test(html), prefix + 'launch flags not introduced');

  const heroCtaRow = html.match(/<div class="hero-cta-row">([\s\S]*?)<\/div>/);
  check(!!heroCtaRow, prefix + 'hero-cta-row found');
  if (heroCtaRow) {
    const buttons = heroCtaRow[1].match(/<button/g) || [];
    check(buttons.length === 1, prefix + 'exactly one button in hero-cta-row (got ' + buttons.length + ')');
    check(!heroCtaRow[1].includes('btn-hero-about'), prefix + 'secondary about button removed from CTA row');
  }

  // Sticky bar must live outside .screen so position:fixed is not trapped by a hidden screen
  const stickyIdx = html.indexOf('id="heroStickyCta"');
  const lastScreenEnd = html.lastIndexOf('class="screen"');
  // Better: sticky should not be inside #screen-landing
  const landingStart = html.indexOf('id="screen-landing"');
  const landingClose = html.indexOf('<!-- ══════════════════════════════════════\n     SCREEN: JOB SELECTION');
  check(stickyIdx > landingClose && landingClose > landingStart, prefix + 'sticky CTA is outside #screen-landing');

  check(html.includes('.hero-char-side { display: none; }'), prefix + 'mobile illustration hidden so CTA stays above the fold');
  check(html.includes('padding: 104px 20px 28px'), prefix + 'tighter mobile hero top padding (104px clears the two-row mobile header)');
  check(html.includes("function updateHeroStickyCta()"), prefix + 'sticky visibility helper present');
  check(html.includes("hero_trust:"), prefix + 'hero_trust in STRINGS');
  check((html.match(/hero_cta1: '무료 테스트 시작'/g) || []).length === 1, prefix + 'KO CTA string updated once');
  check((html.match(/hero_cta1: 'Start free test'/g) || []).length === 1, prefix + 'EN CTA string updated once');
  check((html.match(/hero_cta1: 'Empezar test gratis'/g) || []).length === 1, prefix + 'ES CTA string updated once');
  check(!/hero_cta1: '무료 테스트 시작 · 3분'/.test(html), prefix + 'hero_cta1 KO no longer includes time');
  check(!/hero_cta1: 'Start free test · 3 min'/.test(html), prefix + 'hero_cta1 EN no longer includes time');
  check(!/hero_cta1: 'Empezar test gratis · 3 min'/.test(html), prefix + 'hero_cta1 ES no longer includes time');
  check((html.match(/id="btnStartHero"[^>]*>[^<]*· 3/ ) || []).length === 0, prefix + 'visible hero button does not pack time into the label');
}

// Mobile header regression: the one-row mobile header (logo + nav side by side, horizontally
// scrolling nav) cut off "AI 도구 소개" and pushed "블로그" off-screen at 320-390px.
// The mobile header must keep the logo row + nav row layout (nav may wrap, never scroll sideways).
for (const f of ['index.html', 'en/index.html', 'es/index.html']) {
  const html = fs.readFileSync(f, 'utf8');
  const m = html.match(/@media \(max-width: 768px\) \{\s*\/\* Mobile header[\s\S]*?\n\}/);
  const block = html.slice(html.indexOf('/* Mobile header:'), html.indexOf('/* Phones: keep the fixed'));
  check(block.length > 0, f + ': mobile header block present');
  check(/\.landing-logo \{[^}]*width: 100% !important/.test(block), f + ': mobile logo takes its own row');
  check(/\.landing-nav \{[^}]*flex-wrap: wrap !important/.test(block), f + ': mobile nav wraps instead of scrolling');
  check(!/\.landing-nav \{[^}]*overflow-x: auto/.test(block), f + ': mobile nav has no horizontal scroll');
  check(!/flex-wrap: nowrap !important; overflow-x: auto/.test(html), f + ': old one-row scrolling header not reintroduced');
}

if (failed) {
  console.error('\n' + failed + ' checks failed');
  process.exit(1);
}
console.log('\nAll landing quiz-entry checks passed.');
