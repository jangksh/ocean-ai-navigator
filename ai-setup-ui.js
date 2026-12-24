/* ═══════════════════════════════════════════════════════
 *  OCEAN AI Navigator — AI Setup Guide Shared UI Module
 *  Renders the AI Setup Guide card, 12-week plan, share card PNG download,
 *  and "친구와 AI 궁합" pairing block.
 * ═══════════════════════════════════════════════════════ */
(function (root) {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function langOf(explicit) {
    var l = explicit || root.LANG || 'ko';
    return l === 'en' ? 'en' : l === 'es' ? 'es' : 'ko';
  }

  function tr(lang, ko, en, es) {
    if (lang === 'en') return en;
    if (lang === 'es') return es;
    return ko;
  }

  function emitTrack(name, params) {
    try {
      if (typeof root.track === 'function') root.track(name, params || {});
      else if (typeof root.gtag === 'function') root.gtag('event', name, params || {});
    } catch (e) {}
  }

  function copyText(text, btn, meta) {
    var lang = langOf(meta && meta.lang);
    var doneLabel = tr(lang, '복사됨 ✓', 'Copied ✓', 'Copiado ✓');
    var orig = btn ? btn.getAttribute('data-orig-label') || btn.textContent : '';
    if (btn && !btn.getAttribute('data-orig-label')) btn.setAttribute('data-orig-label', orig);
    function markDone() {
      if (btn) {
        btn.classList.add('copied');
        btn.textContent = doneLabel;
        setTimeout(function () {
          btn.classList.remove('copied');
          btn.textContent = orig;
        }, 1800);
      }
      if (meta && meta.event) emitTrack(meta.event, meta.params || {});
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markDone).catch(function () {
        fallbackCopy(text);
        markDone();
      });
    } else {
      fallbackCopy(text);
      markDone();
    }
  }

  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (e) {}
  }

  function buildShareCardCanvas(typeObj, scores, code, lang) {
    var c = document.createElement('canvas');
    c.width = 1200; c.height = 630;
    var ctx = c.getContext('2d');
    var l = langOf(lang);
    var accent = typeObj.color || '#4C6EF5';
    // Background
    ctx.fillStyle = '#F7F8FC';
    ctx.fillRect(0, 0, 1200, 630);
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, 1200, 12);
    // Card
    ctx.fillStyle = '#FFFFFF';
    roundRect(ctx, 48, 42, 1104, 518, 28);
    ctx.fill();
    ctx.strokeStyle = '#E4E9F5';
    ctx.lineWidth = 2;
    ctx.stroke();
    // Right panel
    ctx.fillStyle = typeObj.bg || '#EEF2FF';
    roundRect(ctx, 760, 74, 360, 454, 22);
    ctx.fill();
    // Header brand
    ctx.fillStyle = accent;
    roundRect(ctx, 88, 80, 26, 26, 6);
    ctx.fill();
    ctx.fillStyle = '#1A1B2E';
    ctx.font = '800 20px "Inter", "Noto Sans KR", sans-serif';
    ctx.fillText('OCEAN AI Navigator', 126, 100);
    // Eyebrow
    ctx.fillStyle = accent;
    ctx.font = '800 20px "Inter", "Noto Sans KR", sans-serif';
    ctx.fillText(tr(l, '내 성향 전용 AI 설정서', 'PERSONAL AI SETUP GUIDE', 'GUÍA DE IA PERSONALIZADA'), 88, 158);
    // Name
    ctx.fillStyle = '#1A1B2E';
    ctx.font = '900 54px "Inter", "Noto Sans KR", sans-serif';
    ctx.fillText(typeObj.name[l], 88, 236);
    // Tagline wrapped
    ctx.fillStyle = '#5C6676';
    ctx.font = '500 24px "Inter", "Noto Sans KR", sans-serif';
    drawWrapped(ctx, typeObj.tagline[l], 88, 290, 630, 34, 2);
    // Role
    ctx.fillStyle = accent;
    ctx.font = '800 17px "Inter", "Noto Sans KR", sans-serif';
    ctx.fillText(tr(l, '추천 AI 역할', 'BEST AI ROLE', 'ROL IDEAL DE IA'), 88, 396);
    ctx.fillStyle = '#1A1B2E';
    ctx.font = '700 22px "Inter", "Noto Sans KR", sans-serif';
    ctx.fillText(typeObj.aiRole[l], 88, 430);
    // Code pill
    ctx.fillStyle = accent;
    roundRect(ctx, 88, 468, 220, 42, 21);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 18px "Inter", "Noto Sans KR", sans-serif';
    ctx.fillText('OCEAN ' + code, 128, 496);
    // Right panel bars
    var dims = ['O', 'C', 'E', 'A', 'N'];
    var dLabels = l === 'ko'
      ? ['개방성', '성실성', '외향성', '친화성', '정서안정성']
      : l === 'en'
        ? ['Openness', 'Conscientiousness', 'Extraversion', 'Agreeableness', 'Stability']
        : ['Apertura', 'Responsabilidad', 'Extraversión', 'Amabilidad', 'Estabilidad'];
    var dColors = ['#7048E8', '#1971C2', '#E67700', '#0CA678', '#C92A2A'];
    var sObj = scores || root.AI_SETUP.scoresFromCode(code);
    ctx.fillStyle = '#1A1B2E';
    ctx.font = '800 20px "Inter", "Noto Sans KR", sans-serif';
    ctx.fillText('OCE ' + typeObj.oce, 895, 124);
    var y = 172;
    dims.forEach(function (k, i) {
      var val = Math.round(Number((sObj && sObj[k]) || 50));
      ctx.fillStyle = '#343A40';
      ctx.font = '700 17px "Inter", "Noto Sans KR", sans-serif';
      ctx.fillText(dLabels[i], 790, y);
      ctx.fillText(val + '%', 1052, y);
      ctx.fillStyle = '#FFFFFF';
      roundRect(ctx, 790, y + 12, 300, 14, 7);
      ctx.fill();
      ctx.fillStyle = dColors[i];
      roundRect(ctx, 790, y + 12, Math.max(12, Math.round(3 * val)), 14, 7);
      ctx.fill();
      y += 66;
    });
    // Footer
    ctx.fillStyle = '#5C6676';
    ctx.font = '600 18px "Inter", "Noto Sans KR", sans-serif';
    ctx.fillText(tr(l, '무료 · 약 3분 · thepersonalityai.com/ai-setup', 'Free · about 3 min · thepersonalityai.com/en/ai-setup', 'Gratis · unos 3 min · thepersonalityai.com/es/ai-setup'), 370, 594);
    return c;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawWrapped(ctx, text, x, y, maxW, lh, maxLines) {
    var words = String(text || '').split(' ');
    var line = '';
    var row = 0;
    for (var i = 0; i < words.length; i++) {
      var test = (line ? line + ' ' : '') + words[i];
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, x, y + row * lh);
        line = words[i];
        row++;
        if (row >= maxLines) return;
      } else {
        line = test;
      }
    }
    if (line && row < maxLines) ctx.fillText(line, x, y + row * lh);
  }

  function renderSetupCard(container, opts) {
    if (!container || !root.AI_SETUP) return null;
    opts = opts || {};
    var lang = langOf(opts.lang);
    var input = opts.scores || opts.code || '11010';
    var code = root.AI_SETUP.toCode(input);
    var typeObj = opts.typeId ? (root.AI_SETUP.getTypeById(opts.typeId) || root.AI_SETUP.getType(code)) : root.AI_SETUP.getType(code);
    if (opts.typeId && !opts.scores && !opts.code) code = typeObj.oce + '10';
    var scores = (opts.scores && typeof opts.scores === 'object') ? opts.scores : root.AI_SETUP.scoresFromCode(code);
    var mods = root.AI_SETUP.getModifiers(opts.scores || code, lang);
    var inst = root.AI_SETUP.buildFullInstructions(typeObj, opts.scores || code, lang);
    var weeksAll = (root.AI_SETUP_WEEKS && root.AI_SETUP_WEEKS[lang]) || (root.AI_SETUP.WEEKS && root.AI_SETUP.WEEKS[lang]) || {};
    var weeks = weeksAll[typeObj.id] || [];
    var source = opts.source || 'result';
    var shareUrl = (opts.shareUrl) || (location.origin + root.AI_SETUP.setupPageUrl(typeObj.id, lang, opts.scores || null));
    var cardImgUrl = root.AI_SETUP.shareCardPath(typeObj.id, lang);
    var inviteUrl = opts.inviteUrl || '';
    var uid = 'ais_' + Math.random().toString(36).slice(2, 8);

    var modPills = mods.map(function (m) {
      return '<span class="ais-mod-pill">' + esc(m.label) + '</span>';
    }).join('');

    var phaseLabels = {
      all: tr(lang, '전체 12주', 'All 12 weeks', '12 semanas'),
      1: tr(lang, '1–4주 기초', 'W1–4 Setup', 'Sem 1–4'),
      2: tr(lang, '5–8주 심화', 'W5–8 Flow', 'Sem 5–8'),
      3: tr(lang, '9–12주 회고', 'W9–12 Review', 'Sem 9–12')
    };

    var weeksHtml = weeks.map(function (w, i) {
      return '<details class="ais-week" data-phase="' + w.phase + '"' + (i === 0 ? ' open' : '') + '>' +
        '<summary><span class="ais-wk-num">W' + w.week + '</span><span class="ais-wk-title">' + esc(w.title) + '</span><span aria-hidden="true">▾</span></summary>' +
        '<div class="ais-wk-body">' +
        '<p class="ais-wk-goal">🎯 ' + esc(w.goal) + '</p>' +
        '<div class="ais-box" style="margin-bottom:0">' +
        '<div class="ais-box-head"><span class="ais-box-label">' + tr(lang, '복사해서 쓸 프롬프트', 'Ready-to-paste prompt', 'Prompt listo para copiar') + '</span>' +
        '<button type="button" class="ais-copy-btn" data-copy-target="week" data-week="' + w.week + '">' + tr(lang, '복사', 'Copy', 'Copiar') + '</button></div>' +
        '<pre class="ais-pre" data-prompt-week="' + w.week + '">' + esc(w.prompt) + '</pre>' +
        '</div></div></details>';
    }).join('');

    var fullPageLink = root.AI_SETUP.setupPageUrl(typeObj.id, lang, opts.scores || null);
    var showFullPageBtn = source === 'result';

    container.innerHTML =
      '<section class="ais-wrap" id="aiSetupCard" data-ai-type="' + esc(typeObj.id) + '">' +
        '<div class="ais-head" style="background:linear-gradient(150deg,' + esc(typeObj.bg) + ' 0%,#fff 85%);border-color:' + esc(typeObj.color) + '33">' +
          '<div style="min-width:0;flex:1 1 260px">' +
            '<div class="ais-eyebrow" style="color:' + esc(typeObj.color) + '">' + tr(lang, '내 성향 전용 AI 설정서', 'PERSONAL AI SETUP GUIDE', 'GUÍA DE IA PERSONALIZADA') + '</div>' +
            '<div class="ais-title-row">' +
              '<span class="ais-emoji" style="background:' + esc(typeObj.color) + '" aria-hidden="true">' + esc(typeObj.emoji) + '</span>' +
              '<h2 class="ais-name" style="color:' + esc(typeObj.color) + '">' + esc(typeObj.name[lang]) + '</h2>' +
              '<span class="ais-oce-pill">OCE ' + esc(typeObj.oce) + ' · ' + esc(code) + '</span>' +
            '</div>' +
            '<p class="ais-tagline">' + esc(typeObj.tagline[lang]) + '</p>' +
            '<p class="ais-summary">' + esc(typeObj.summary[lang]) + '</p>' +
            '<div class="ais-role-bar" style="color:' + esc(typeObj.color) + '"><span>' + tr(lang, '추천 AI 역할:', 'Best AI role:', 'Rol ideal:') + '</span><span style="color:#1A1B2E">' + esc(typeObj.aiRole[lang]) + '</span></div>' +
          '</div>' +
        '</div>' +
        '<p class="ais-honest">ℹ️ ' + tr(lang,
          '성향 결과는 의학적·심리적 진단이 아니라 AI와 일하는 방식을 조정하기 위한 참고 자료입니다. (O·C·E ≥ 50% 기준으로 8개 유형 배정, A·N 점수로 톤·점검 보정) 맞지 않는 문장은 자유롭게 수정해 쓰세요.',
          'This profile is for practical reference, not a medical or psychological diagnosis. (Assigned deterministically from O·C·E ≥ 50% into 8 types; A & N fine-tune tone.) Edit anything that does not match your work.',
          'Este perfil es una referencia práctica, no un diagnóstico médico ni psicológico. (Asignado por O·C·E ≥ 50% en 8 tipos; A y N ajustan el tono.) Edita lo que necesites.'
        ) + '</p>' +
        '<div class="ais-traits-grid">' +
          '<div class="ais-mini-card"><h3 class="ais-mini-h">✨ ' + tr(lang, '강점', 'Strengths', 'Fortalezas') + '</h3><ul class="ais-mini-list">' + typeObj.strengths[lang].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
          '<div class="ais-mini-card"><h3 class="ais-mini-h">⚠️ ' + tr(lang, '조심할 함정', 'Blind spots', 'Puntos ciegos') + '</h3><ul class="ais-mini-list">' + typeObj.blindSpots[lang].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
        '</div>' +
        '<div class="ais-tabs" role="tablist">' +
          '<button type="button" class="ais-tab on" role="tab" aria-selected="true" data-tab="claude">Claude ' + tr(lang, '맞춤 지침', 'Instructions', 'Instrucciones') + '</button>' +
          '<button type="button" class="ais-tab" role="tab" aria-selected="false" data-tab="chatgpt">ChatGPT ' + tr(lang, '맞춤 설정', 'Custom Setup', 'Configuración') + '</button>' +
          '<button type="button" class="ais-tab" role="tab" aria-selected="false" data-tab="weeks">' + tr(lang, '12주 프롬프트', '12-Week Plan', 'Plan 12 sem.') + '</button>' +
          '<button type="button" class="ais-tab" role="tab" aria-selected="false" data-tab="card">' + tr(lang, '공유 카드', 'Share Card', 'Tarjeta') + '</button>' +
        '</div>' +
        '<div class="ais-panel on" data-panel="claude">' +
          (modPills ? '<div class="ais-mod-row">' + modPills + '</div>' : '') +
          '<div class="ais-box">' +
            '<div class="ais-box-head"><span class="ais-box-label">Claude Projects / ' + tr(lang, '사용자 지침에 붙여넣기', 'Paste into Custom Instructions', 'Pegar en instrucciones') + '</span>' +
            '<button type="button" class="ais-copy-btn" data-copy-target="claude">' + tr(lang, '지침 복사', 'Copy Claude', 'Copiar Claude') + '</button></div>' +
            '<pre class="ais-pre" id="' + uid + '_claude">' + esc(inst.claude) + '</pre>' +
          '</div>' +
        '</div>' +
        '<div class="ais-panel" data-panel="chatgpt">' +
          (modPills ? '<div class="ais-mod-row">' + modPills + '</div>' : '') +
          '<div class="ais-box">' +
            '<div class="ais-box-head"><span class="ais-box-label">1. ' + tr(lang, '나에 대해 ChatGPT가 알아야 할 내용', 'What should ChatGPT know about you?', '¿Qué debería saber ChatGPT de ti?') + '</span>' +
            '<button type="button" class="ais-copy-btn" data-copy-target="chatgpt_about">' + tr(lang, '복사', 'Copy', 'Copiar') + '</button></div>' +
            '<pre class="ais-pre" id="' + uid + '_cg_about">' + esc(inst.chatgptAbout) + '</pre>' +
          '</div>' +
          '<div class="ais-box">' +
            '<div class="ais-box-head"><span class="ais-box-label">2. ' + tr(lang, 'ChatGPT가 어떻게 응답하길 원하시나요?', 'How should ChatGPT respond?', '¿Cómo debería responder ChatGPT?') + '</span>' +
            '<button type="button" class="ais-copy-btn" data-copy-target="chatgpt_how">' + tr(lang, '복사', 'Copy', 'Copiar') + '</button></div>' +
            '<pre class="ais-pre" id="' + uid + '_cg_how">' + esc(inst.chatgptHow) + '</pre>' +
          '</div>' +
        '</div>' +
        '<div class="ais-panel" data-panel="weeks">' +
          '<div class="ais-phase-row">' +
            '<button type="button" class="ais-phase-btn on" data-phase="all">' + phaseLabels.all + '</button>' +
            '<button type="button" class="ais-phase-btn" data-phase="1">' + phaseLabels[1] + '</button>' +
            '<button type="button" class="ais-phase-btn" data-phase="2">' + phaseLabels[2] + '</button>' +
            '<button type="button" class="ais-phase-btn" data-phase="3">' + phaseLabels[3] + '</button>' +
          '</div>' +
          '<div class="ais-weeks">' + weeksHtml + '</div>' +
        '</div>' +
        '<div class="ais-panel" data-panel="card">' +
          '<p class="ais-summary" style="margin-bottom:8px">' + tr(lang,
            '아래 이미지를 저장하거나 유형 설정서 링크를 친구·팀과 공유해 보세요.',
            'Download your card image or share this setup guide link with a friend or teammate.',
            'Descarga tu tarjeta o comparte el enlace de tu guía con un amigo o colega.'
          ) + '</p>' +
          '<img class="ais-card-preview" src="' + esc(cardImgUrl) + '" alt="' + esc(typeObj.name[lang]) + ' AI Setup Card" width="1200" height="630" loading="lazy">' +
          '<div class="ais-share-strip" style="border-top:none;padding-top:10px;margin-top:4px">' +
            '<button type="button" class="ais-action-btn primary" data-ais-dl="1">🖼️ ' + tr(lang, '내 점수 카드 PNG 저장', 'Download personal card PNG', 'Descargar tarjeta PNG') + '</button>' +
            '<button type="button" class="ais-action-btn secondary" data-copy-target="share_url">🔗 ' + tr(lang, '설정서 링크 복사', 'Copy setup link', 'Copiar enlace') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="ais-share-strip">' +
          (showFullPageBtn ? '<a class="ais-action-btn secondary" href="' + esc(fullPageLink) + '">📄 ' + tr(lang, '전용 페이지에서 보기', 'Open full setup page', 'Abrir página completa') + '</a>' : '') +
          '<button type="button" class="ais-action-btn primary" data-ais-compat-invite="1">🤝 ' + tr(lang, '친구와 AI 궁합 링크 복사', 'Copy friend AI pairing link', 'Copiar enlace de compatibilidad IA') + '</button>' +
        '</div>' +
      '</section>';

    // Bind tabs
    var tabs = container.querySelectorAll('.ais-tab');
    var panels = container.querySelectorAll('.ais-panel');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var name = tab.getAttribute('data-tab');
        tabs.forEach(function (b) {
          var on = b === tab;
          b.classList.toggle('on', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        panels.forEach(function (p) {
          p.classList.toggle('on', p.getAttribute('data-panel') === name);
        });
      });
    });

    // Bind phase filter
    var pBtns = container.querySelectorAll('.ais-phase-btn');
    var wkEls = container.querySelectorAll('.ais-week');
    pBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var ph = btn.getAttribute('data-phase');
        pBtns.forEach(function (b) { b.classList.toggle('on', b === btn); });
        wkEls.forEach(function (w) {
          w.style.display = (ph === 'all' || w.getAttribute('data-phase') === ph) ? '' : 'none';
        });
      });
    });

    // Bind copy buttons
    container.querySelectorAll('.ais-copy-btn, [data-copy-target="share_url"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-copy-target');
        var text = '';
        var params = { target: target, type: typeObj.id, lang: lang };
        if (target === 'claude') text = inst.claude;
        else if (target === 'chatgpt_about') text = inst.chatgptAbout;
        else if (target === 'chatgpt_how') text = inst.chatgptHow;
        else if (target === 'share_url') text = shareUrl;
        else if (target === 'week') {
          var wn = Number(btn.getAttribute('data-week'));
          var found = weeks.find(function (x) { return x.week === wn; });
          text = found ? found.prompt : '';
          params.week = wn;
        }
        copyText(text, btn, { lang: lang, event: 'ai_setup_copy', params: params });
      });
    });

    // Bind friend AI pairing invite
    var inviteBtn = container.querySelector('[data-ais-compat-invite]');
    if (inviteBtn) {
      inviteBtn.addEventListener('click', function () {
        var url = inviteUrl;
        if (!url && typeof root.shareResultUrl === 'function') {
          url = root.shareResultUrl('copy', 'ai_compat');
        }
        if (!url) {
          var ref = root.AI_SETUP.encodeRef(scores);
          var prefix = lang === 'en' ? '/en/' : lang === 'es' ? '/es/' : '/';
          url = location.origin + prefix + '?start=1&lang=' + lang + (ref ? '&ref=' + encodeURIComponent(ref) : '') + '&utm_source=copy&utm_medium=referral&utm_campaign=friend_compare&utm_content=ai_compat';
        }
        copyText(url, inviteBtn, { lang: lang, event: 'ai_compat_share', params: { type: typeObj.id, lang: lang } });
      });
    }

    // Bind PNG card download
    var dlBtn = container.querySelector('[data-ais-dl]');
    if (dlBtn) {
      dlBtn.addEventListener('click', function () {
        try {
          var canvas = buildShareCardCanvas(typeObj, scores, code, lang);
          var a = document.createElement('a');
          a.download = 'ocean-ai-setup-' + typeObj.id + '-' + lang + '.png';
          a.href = canvas.toDataURL('image/png');
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          emitTrack('ai_setup_card_download', { type: typeObj.id, code: code, lang: lang });
        } catch (e) {}
      });
    }

    if (!opts.skipViewTrack) {
      emitTrack('ai_setup_view', { type: typeObj.id, code: code, source: source, lang: lang });
    }
    return typeObj;
  }

  function buildCompatHTML(selfScores, peerScores, lang) {
    if (!root.AI_SETUP || !selfScores || !peerScores) return '';
    var l = langOf(lang);
    var p = root.AI_SETUP.getPairing(selfScores, peerScores, l);
    var selfRole = tr(l, '나', 'Me', 'Yo');
    var peerRole = tr(l, '친구', 'Friend', 'Amigo');
    return {
      meta: {
        self_type: p.selfType.id,
        peer_type: p.peerType.id,
        pairing_id: p.archetype.id,
        same_type: p.sameType ? 1 : 0,
        lang: l
      },
      duoPrompt: p.duoPrompt,
      html:
        '<section class="aic-wrap" id="aiCompatCard" data-pairing="' + esc(p.archetype.id) + '">' +
          '<span class="aic-badge">🤖 ' + esc(p.archetype.badge) + '</span>' +
          '<h3 class="aic-title">' + tr(l, '친구와 AI 궁합', 'AI Work Style Pairing', 'Compatibilidad IA') + '</h3>' +
          '<div class="aic-pair">' +
            '<div class="aic-person"><div class="aic-role">' + peerRole + '</div><div class="aic-pemoji">' + esc(p.peerType.emoji) + '</div><div class="aic-pname">' + esc(p.peerType.name[l]) + '</div><div class="aic-pcode">' + esc(p.peerCode) + '</div></div>' +
            '<div class="aic-x" aria-hidden="true">×</div>' +
            '<div class="aic-person"><div class="aic-role">' + selfRole + '</div><div class="aic-pemoji">' + esc(p.selfType.emoji) + '</div><div class="aic-pname">' + esc(p.selfType.name[l]) + '</div><div class="aic-pcode">' + esc(p.selfCode) + '</div></div>' +
          '</div>' +
          '<p class="aic-summary">' + esc(p.archetype.summary) + '</p>' +
          '<ul class="aic-tips">' + p.tips.map(function (tip) { return '<li>' + esc(tip) + '</li>'; }).join('') + '</ul>' +
          '<div class="ais-box" style="margin-bottom:0;background:#fff">' +
            '<div class="ais-box-head"><span class="ais-box-label">💬 ' + tr(l, '둘이 같이 쓰는 협업 프롬프트', 'Shared duo AI prompt', 'Prompt para trabajar juntos') + '</span>' +
            '<button type="button" class="ais-copy-btn" data-aic-copy="1">' + tr(l, '복사', 'Copy', 'Copiar') + '</button></div>' +
            '<pre class="ais-pre">' + esc(p.duoPrompt) + '</pre>' +
          '</div>' +
        '</section>'
    };
  }

  function bindCompatCard(container, duoPrompt, meta) {
    if (!container) return;
    var btn = container.querySelector('[data-aic-copy]');
    if (btn) {
      btn.addEventListener('click', function () {
        copyText(duoPrompt, btn, {
          lang: meta.lang,
          event: 'ai_setup_copy',
          params: { target: 'compat_prompt', type: meta.self_type, peer_type: meta.peer_type, lang: meta.lang }
        });
      });
    }
    emitTrack('ai_compat_view', meta);
  }

  root.AI_SETUP_UI = {
    renderSetupCard: renderSetupCard,
    buildCompatHTML: buildCompatHTML,
    bindCompatCard: bindCompatCard,
    copyText: copyText
  };
})(typeof window !== 'undefined' ? window : globalThis);
