// Code.gs 의 발송 로직을 Apps Script 없이 검증한다. 사용법: node email/test_engine.js
const fs = require('fs'), vm = require('vm'), path = require('path'), assert = require('assert');
const content = require('./content.json');

// ── Apps Script 서비스 가짜 구현 ──
let rows = [], sent = [], props = {};
const fakeRange = (r0, c0, nr, nc) => ({
  getValues: () => rows.slice(r0 - 1, r0 - 1 + nr).map(r => nc ? r.slice(c0 - 1, c0 - 1 + nc) : r.slice()),
  setValue: v => { rows[r0 - 1][c0 - 1] = v; },
  setNumberFormat: () => {},
  setValues: vs => { vs.forEach((v, i) => { rows[r0 - 1 + i][c0 - 1] = v[0]; }); },
});
const sheet = {
  getLastRow: () => rows.length, getMaxRows: () => 1000,
  appendRow: r => rows.push(r),
  getRange: (r, c, nr, nc) => (nr ? fakeRange(r, c, nr, nc) : fakeRange(r, c, 1)),
};
const ctx = {
  console, Date, JSON, Math, String, Number, RegExp, Object, Array,
  SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: () => sheet, insertSheet: () => sheet }) },
  LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
  CacheService: { getScriptCache: () => ({ get: () => null, put() {} }) },
  UrlFetchApp: { fetch: () => ({ getResponseCode: () => 200, getContentText: () => JSON.stringify(content) }) },
  ScriptApp: { getService: () => ({ getUrl: () => 'https://script.example/exec' }) },
  Utilities: { getUuid: () => require('crypto').randomUUID() },
  ContentService: { createTextOutput: s => ({ text: s }) },
  HtmlService: { createHtmlOutput: h => ({ html: h, setTitle() { return this; } }) },
  MailApp: { sendEmail: (to, subject, text, o) => sent.push({ to, subject, text, html: o.htmlBody }), getRemainingDailyQuota: () => 100 },
  PropertiesService: { getScriptProperties: () => ({ getProperty: k => props[k], setProperty: (k, v) => { props[k] = v; } }) },
  Session: { getEffectiveUser: () => ({ getEmail: () => 'me@example.com' }) },
};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, 'apps_script/Code.gs'), 'utf8'), ctx);
const run = s => vm.runInContext(s, ctx);
const H = 3600e3, D = 24 * H;

// 1) 스케줄 규칙
const ns = (n, gapMs) => ctx.nextStep_(n, 0, gapMs, 10);
assert.deepStrictEqual(JSON.parse(JSON.stringify(ns(0, 99 * D))), { kind: 'course', day: 1 }); // 확인됐지만 1일차 보류(주소 없음) → 주소 생기면 1일차
assert.deepStrictEqual(JSON.parse(JSON.stringify(ns(1, 21 * H))), { kind: 'course', day: 2 });
assert.strictEqual(ns(1, 10 * H), null);
assert.deepStrictEqual(JSON.parse(JSON.stringify(ns(4, 21 * H))), { kind: 'course', day: 5 });
assert.strictEqual(ns(5, 3 * D), null);
assert.deepStrictEqual(JSON.parse(JSON.stringify(ns(5, 7 * D))), { kind: 'tip', week: 1 });
assert.deepStrictEqual(JSON.parse(JSON.stringify(ns(14, 7 * D))), { kind: 'tip', week: 10 });
assert.strictEqual(ns(15, 99 * D), null);

// 2) 32유형 × (강의 5 + 팁 10) × 2언어 렌더링
const links = { confirm: 'https://x/c', unsub: 'https://x/u' };
ctx.CONFIG.POSTAL_ADDRESS = 'AI-OCEAN, PO Box 1, Cypress, CA 90630, USA';
let n = 0; const subjects = new Set();
for (const lang of ['en', 'ko', 'es']) for (let i = 0; i < 32; i++) {
  const code = i.toString(2).padStart(5, '0');
  const steps = [1, 2, 3, 4, 5].map(day => ({ kind: 'course', day })).concat(Array.from({ length: 10 }, (_, k) => ({ kind: 'tip', week: k + 1 })));
  for (const st of steps) {
    ctx.__a = content; ctx.__s = st; ctx.__r = { code, lang }; ctx.__l = links;
    const m = run('buildEmail_(__a, __s, __r, __l)');
    for (const f of ['subject', 'html', 'text']) {
      assert.ok(m[f] && m[f].length > (f === 'subject' ? 5 : 20), `${lang} ${code} ${JSON.stringify(st)} empty ${f}`);
      assert.ok(!/\{\{|undefined|\[object|NaN/.test(m[f]), `${lang} ${code} ${JSON.stringify(st)} bad token in ${f}: ${(m[f].match(/.{20}(\{\{|undefined|\[object|NaN).{20}/) || [''])[0]}`);
    }
    assert.ok(m.html.includes('https://x/u') && m.text.includes('https://x/u'), 'unsubscribe link missing');
    assert.ok(m.text.includes('PO Box 1'), 'postal address missing');
    if (lang === 'ko' && st.kind === 'course') assert.ok(!/[A-Za-z]{4,} {1,}\(\)/.test(m.text));
    n++; subjects.add(lang + code + st.kind + (st.day || st.week));
  }
}
console.log('rendered', n, 'emails OK');

// 3) 같은 유형의 10주 팁이 서로 다른 것 (중복 없음)
for (let i = 0; i < 32; i++) {
  const code = i.toString(2).padStart(5, '0'); const seen = new Set();
  for (let w = 1; w <= 10; w++) { ctx.__c = content; ctx.__code = code; ctx.__w = w; seen.add(run('tipFor_(__c, "en", __code, __w).t')); }
  assert.strictEqual(seen.size, 10, code + ' has duplicate tips');
}
console.log('10 distinct weekly tips for each of 32 types OK');

// 4) 전체 흐름: 신청 → 확인 → 1일차 → 매일 발송
rows = []; sent = [];
const post = p => run('doPost({parameter:' + JSON.stringify(p) + '})');
post({ email: 'A@Example.com', code: '01101', job: '4', lang: 'ko' });
assert.strictEqual(rows.length, 2); assert.strictEqual(rows[1][3], 'pending'); assert.strictEqual(rows[1][1], 'a@example.com'); assert.strictEqual(rows[1][5], '04');
assert.strictEqual(sent.length, 1); assert.ok(sent[0].subject.includes('확인'));
const token = rows[1][2];
post({ email: 'a@example.com', code: '01101', lang: 'ko' });                   // 10분 안 재신청 → 무시
assert.strictEqual(sent.length, 1);
post({ email: 'bot@example.com', code: '01101', lang: 'en', company: 'x' });   // 허니팟
post({ email: 'not-an-email', code: '01101' }); post({ email: 'b@example.com', code: '999' });
assert.strictEqual(rows.length, 2);
run('doGet({parameter:{a:"confirm",t:"' + 'f'.repeat(32) + '"}})');            // 모르는 토큰
assert.strictEqual(rows[1][3], 'pending');
const page = run('doGet({parameter:{a:"confirm",t:"' + token + '"}})');
assert.strictEqual(rows[1][3], 'active'); assert.strictEqual(rows[1][8], 1); assert.strictEqual(sent.length, 2);
assert.ok(page.html.includes('결과 저장이 완료')); assert.ok(sent[1].subject.includes('환영'));
run('doGet({parameter:{a:"confirm",t:"' + token + '"}})');                      // 두 번 눌러도 중복 발송 없음
assert.strictEqual(sent.length, 2);
run('sendDue()'); assert.strictEqual(sent.length, 2);                           // 20시간 전이라 아직
rows[1][9] = new Date(Date.now() - 21 * H);
run('sendDue()'); assert.strictEqual(sent.length, 3); assert.strictEqual(rows[1][8], 2);
for (let k = 0; k < 20; k++) { rows[1][9] = new Date(Date.now() - 8 * D); run('sendDue()'); }
assert.strictEqual(rows[1][8], 15); assert.strictEqual(sent.length, 1 + 15);   // 확인 1 + 강의 5 + 팁 10
run('doGet({parameter:{a:"unsub",t:"' + token + '"}})'); assert.strictEqual(rows[1][3], 'unsub');
rows[1][8] = 5; rows[1][9] = new Date(Date.now() - 9 * D); const before = sent.length; run('sendDue()'); assert.strictEqual(sent.length, before);
post({ email: 'a@example.com', code: '01101', lang: 'ko' }); assert.strictEqual(sent.length, before);   // 취소한 주소는 다시 안 보냄
console.log('subscribe → confirm → course → weekly → unsubscribe flow OK');

// 4a) 출처(UTM) 기록
rows = []; sent = [];
post({ email: 'u@example.com', code: '11010', lang: 'en', utm: 'youtube|shorts|tc04_w1|e01_11010' });
assert.strictEqual(rows[1][10], 'youtube|shorts|tc04_w1|e01_11010');
post({ email: 'u2@example.com', code: '11010', lang: 'en', utm: '<script>' });
assert.strictEqual(rows[2][10], '');
console.log('utm recorded / unsafe utm dropped OK');

// 4c) 확인 메일 다시 받기: 10분 지나면 같은 토큰으로 재발송, 이전 링크도 유효, 만료는 30일
rows = []; sent = [];
post({ email: 'r@example.com', code: '01101', job: '5', lang: 'es' });
const tokR = rows[1][2];
post({ email: 'r@example.com', code: '01101', job: '5', lang: 'es' }); assert.strictEqual(sent.length, 1);   // 바로 다시 → 무시
rows[1][0] = new Date(Date.now() - 11 * 60e3);
post({ email: 'r@example.com', code: '01101', job: '5', lang: 'es' });
assert.strictEqual(sent.length, 2); assert.strictEqual(rows.length, 2); assert.strictEqual(rows[1][2], tokR);   // 같은 토큰
assert.ok(sent[1].html.includes(tokR) && sent[0].html.includes(tokR));
assert.ok(Date.now() - new Date(rows[1][0]).getTime() < 5000);                                              // 유효기간 다시 시작
rows[1][0] = new Date(Date.now() - 20 * D);                                                                  // 14일 넘었지만 30일 안 → 아직 유효
run('doGet({parameter:{a:"confirm",t:"' + tokR + '"}})'); assert.strictEqual(rows[1][3], 'active');
rows = []; sent = [];
post({ email: 'x30@example.com', code: '01101', lang: 'en' });
rows[1][0] = new Date(Date.now() - 31 * D);
const pageOld = run('doGet({parameter:{a:"confirm",t:"' + rows[1][2] + '"}})'); assert.strictEqual(rows[1][3], 'pending'); // 31일 → 만료
post({ email: 'x30@example.com', code: '01101', lang: 'en' }); assert.strictEqual(sent.length, 2);              // 다시 신청하면 살아남
console.log('resend with same token / 30-day expiry OK');

// 4d) 시트 서식: 앞자리 0이 사라진 code·job 복원, 한 번만 실행
rows = [['created_at', 'email', 'token', 'status', 'code', 'job', 'lang', 'confirmed_at', 'sent_count', 'last_sent_at', 'utm'], [new Date(), 'f@example.com', 'a'.repeat(32), 'pending', 1101, 5, 'es', '', 0, '', '']];
props = {};
run('fixFormats_(sheet_())');
assert.strictEqual(rows[1][4], '01101'); assert.strictEqual(rows[1][5], '05'); assert.strictEqual(props.FORMATS_V2, '1');
console.log('sheet code/job formats repaired OK');

// 4b) 한도 부족 시 신규 신청 보류
rows = []; sent = [];
ctx.MailApp.getRemainingDailyQuota = () => 5;
post({ email: 'q@example.com', code: '00000', lang: 'en' });
assert.strictEqual(rows.length, 0); assert.strictEqual(sent.length, 0);
ctx.MailApp.getRemainingDailyQuota = () => 100;
console.log('low-quota signup hold OK');

// 5) 주소 미설정: 확인 메일만 발송, 강의·팁은 보류, 주소 설정 후 1일차부터 재개
ctx.CONFIG.POSTAL_ADDRESS = ''; rows = []; sent = [];
post({ email: 'z@example.com', code: '00000', lang: 'en' });
assert.strictEqual(sent.length, 1); assert.strictEqual(rows[1][3], 'pending');           // 확인 메일은 나감
run('doGet({parameter:{a:"confirm",t:"' + rows[1][2] + '"}})');
assert.strictEqual(rows[1][3], 'active'); assert.strictEqual(rows[1][8], 0); assert.strictEqual(sent.length, 1); // 1일차 보류
run('sendDue()'); assert.strictEqual(sent.length, 1);                                     // 주소 없으면 sendDue 건너뜀
assert.throws(() => run('send_("z@example.com", {subject:"s",text:"t",html:"h"})'), /POSTAL_ADDRESS/); // 상업 메일은 거부
ctx.CONFIG.POSTAL_ADDRESS = 'AI-OCEAN, PO Box 1, Cypress, CA 90630, USA';
run('sendDue()'); assert.strictEqual(sent.length, 2); assert.strictEqual(rows[1][8], 1);  // 주소 설정 후 1일차
console.log('no postal address: confirm only, course held, resumes at day 1 OK');

// 6) 스페인어 유지, 알 수 없는 언어는 en, 빠진 문구는 en으로 대체
ctx.CONFIG.POSTAL_ADDRESS = '';
rows = []; sent = [];
post({ email: 'es@example.com', code: '01101', lang: 'es' });
assert.strictEqual(rows[1][6], 'es');
assert.strictEqual(sent[0].subject, content.es.labels.confirmSubject);
assert.ok(sent[0].html.includes(content.es.labels.confirmBtn));
const tokenEs = rows[1][2];
const pageEs = run('doGet({parameter:{a:"confirm",t:"' + tokenEs + '"}})');
assert.strictEqual(rows[1][3], 'active');
assert.ok(pageEs.html.includes(content.es.labels.confirmedTitle));
const pageUnsub = run('doGet({parameter:{a:"unsub",t:"' + tokenEs + '"}})');
assert.ok(pageUnsub.html.includes(content.es.labels.unsubTitle));
post({ email: 'fr@example.com', code: '01101', lang: 'fr' });
assert.strictEqual(rows[2][6], 'en');
assert.strictEqual(sent[1].subject, content.en.labels.confirmSubject);
ctx.CONFIG.POSTAL_ADDRESS = 'AI-OCEAN, PO Box 1, Cypress, CA 90630, USA';
rows = []; sent = [];
post({ email: 'es2@example.com', code: '11010', lang: 'es' });
run('doGet({parameter:{a:"confirm",t:"' + rows[1][2] + '"}})');
assert.strictEqual(rows[1][8], 1);
assert.ok(sent[1].subject.includes('bienvenida'), 'day-1 mail should stay in Spanish: ' + sent[1].subject);
const origSub = content.es.labels.confirmSubject;
delete content.es.labels.confirmSubject;
rows = []; sent = [];
post({ email: 'fb@example.com', code: '00000', lang: 'es' });
assert.strictEqual(rows[1][6], 'es');
assert.strictEqual(sent[0].subject, content.en.labels.confirmSubject);
content.es.labels.confirmSubject = origSub;
console.log('Spanish lang kept, unknown lang → en, missing label → en OK');

// 7) 저장 결과 링크 (확인 메일 + 확인 완료 페이지, code/job 유무, 숫자 강제변환, 홍보 문구 없음)
ctx.CONFIG.POSTAL_ADDRESS = '';
rows = []; sent = [];
post({ email: 'save_ko@example.com', code: '01101', job: '4', lang: 'ko' });
assert.ok(sent[0].html.includes('https://thepersonalityai.com/?job=04#r=01101'), 'KO confirm email missing result link');
assert.ok(sent[0].text.includes('https://thepersonalityai.com/?job=04#r=01101'), 'KO confirm text missing result link');
assert.ok(!/\$3|PDF|유료|paid/i.test(sent[0].subject + sent[0].html + sent[0].text), 'KO confirm email must stay transactional');
const tokKoSave = rows[1][2];
const pageKoSave = run('doGet({parameter:{a:"confirm",t:"' + tokKoSave + '"}})');
assert.ok(pageKoSave.html.includes('https://thepersonalityai.com/?job=04#r=01101'), 'KO confirmed page missing result link');

post({ email: 'save_en@example.com', code: '11010', job: '12', lang: 'en' });
assert.ok(sent[1].html.includes('https://thepersonalityai.com/en/?job=12#r=11010'), 'EN confirm email missing result link');
assert.ok(!/\$3|PDF|paid/i.test(sent[1].subject + sent[1].html + sent[1].text), 'EN confirm email must stay transactional');
const pageEnSave = run('doGet({parameter:{a:"confirm",t:"' + rows[2][2] + '"}})');
assert.ok(pageEnSave.html.includes('https://thepersonalityai.com/en/?job=12#r=11010'), 'EN confirmed page missing result link');

post({ email: 'save_es@example.com', code: '01101', lang: 'es' });
assert.ok(sent[2].html.includes('https://thepersonalityai.com/es/#r=01101'), 'ES confirm email without job missing result link');
assert.ok(!sent[2].html.includes('?job='), 'ES confirm email should omit empty job param');
assert.ok(!/\$3|PDF|paid|pago/i.test(sent[2].subject + sent[2].html + sent[2].text), 'ES confirm email must stay transactional');
const pageEsSave = run('doGet({parameter:{a:"confirm",t:"' + rows[3][2] + '"}})');
assert.ok(pageEsSave.html.includes('https://thepersonalityai.com/es/#r=01101'), 'ES confirmed page missing result link');

// Sheets가 앞의 0을 떼고 숫자로 저장한 경우에도 복원, 코드가 없으면 링크 생략
assert.strictEqual(run('resultUrlFor_(1101, 4, "ko")'), 'https://thepersonalityai.com/?job=04#r=01101');
assert.strictEqual(run('resultUrlFor_("", 4, "ko")'), '');
assert.strictEqual(run('resultUrlFor_(null, "", "en")'), '');
ctx.__a = content; ctx.__l = links;
const noCodeMail = run('confirmEmail_(__a, { code: "", job: "", lang: "ko" }, __l)');
assert.ok(!noCodeMail.html.includes('#r='), 'confirm email should omit result link when code missing');
rows[1][4] = '';
const pageNoCode = run('doGet({parameter:{a:"confirm",t:"' + tokKoSave + '"}})');
assert.ok(!pageNoCode.html.includes('#r='), 'confirmed page should omit result link when code missing');
console.log('Result link in confirm email + confirmed page (ko/en/es, missing code/job) OK');

if (process.argv.includes('--sample')) {
  ctx.CONFIG.POSTAL_ADDRESS = '[postal address]';
  for (const [st, r] of [[{ kind: 'course', day: 1 }, { code: '11010', lang: 'en' }], [{ kind: 'tip', week: 3 }, { code: '11010', lang: 'en' }], [{ kind: 'course', day: 4 }, { code: '01101', lang: 'ko' }]]) {
    ctx.__a = content; ctx.__s = st; ctx.__r = r; ctx.__l = links;
    const m = run('buildEmail_(__a, __s, __r, __l)');
    console.log('\n=== ' + m.subject + ' ===\n' + m.text);
  }
}
