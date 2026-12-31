# AI-OCEAN 커리어 나침반

## 프로젝트 개요
Big 5(OCEAN) 심리 측정 기반의 성향 분석 웹사이트.
사용자의 직업군(15종)과 OCEAN 점수로 맞춤형 AI 도구를 처방한다.

## 파일 구조
```
/
├── index.html          # 메인 앱 (UI + 퀴즈 + 결과 렌더링 로직)
├── ocean-personas.js   # 32종 페르소나 데이터 + 직업군별 AI 추천 DB (444개)
├── v2_data.js          # 직업군×유형 480개 상세 문장/AI 도구 (약 4MB, 결과 화면에서 로드)
├── home.css, home.js   # 첫 화면(#screen-landing.oc) 스타일·움직임
├── app.css             # 퀴즈·로딩·직업군·결과·소개·유형·도구 화면 스타일
├── shape.js            # 유형별 3D 모양을 화면 곳곳에 끼우는 공용 캔버스 (window.oceanShape, [data-shape])
├── site.css, logo.svg  # 유형 페이지·블로그·개인정보·404 공용 스타일과 머리글 로고
├── mark.js             # 3D 로고(다섯 파도 고리) WebGL 렌더러. 외부 라이브러리 없음
├── i18n_en.js          # 영어 문항·결과 화면 문구·32유형 영어 요약
├── i18n_en_job04.js    # 직군 04(금융/재무/회계) 영어 결과 본문 32개 (다른 직군은 영어 본문 없음 → 유형 요약 + 안내 문구 표시)
├── i18n_router.js      # / ↔ /en/ 경로·?lang= 클라이언트 리다이렉트 (UTM·start·job 유지)
├── job_ai.js          # 결과 화면 '내 직업에 맞는 AI': 직업군 15 × 할 일 4 (ko/en/es), 도구 주소, 성향별 사용법
├── ai_prompt.js        # 유형 페이지·블로그 AI 카드의 '복사하고 열기' 버튼 ([data-ai-copy])
├── subscribe_config.js # 이메일 구독 endpoint (비어 있으면 결과 화면 구독 카드 숨김)
├── email/              # 5일 강의 + 주간 팁 원고(copy.js), 생성물 content.json, 발송기 apps_script/Code.gs, README.md(설정)
├── privacy/index.html  # 개인정보 안내 (한국어 URL). 영어는 en/privacy/
├── build_type_pages.js # 한/영/스 유형 페이지 + /en/ /es/ 홈 + sitemap.xml 생성기 (node로 실행)
├── scripts/            # OG 이미지 생성 (generate_og_images.py, export_og_meta.js)
├── og/types/           # 유형별 1200×630 공유 이미지 (ko/en/es)
├── types/<코드>/index.html     # 생성물: 32개 한국어 유형 페이지 (예: /types/11010/)
├── en/index.html, en/types/, en/blog/, en/privacy/  # 생성물: 영어 인덱스 URL. 영어 블로그 글은 en/blog/<slug>/
├── blog/               # 손으로 쓴 정적 한국어 블로그 (index.html은 한국어 글만). sitemap 항목은 build_type_pages.js의 BLOG_POSTS/BLOG_URLS
├── blog/big-five-personality-test-for-careers/  # 이전 /blog/ 영어 글 경로 리다이렉트(noindex, canonical → /en/blog/…)
├── big-five-personality-test-for-careers/index.html  # 더 옛 URL 리다이렉트(noindex, canonical → /en/blog/…); GitHub Pages는 서버 리다이렉트 없음
├── robots.txt, sitemap.xml  # 검색엔진용 (sitemap.xml은 생성기가 덮어씀; BLOG_URLS로 블로그 URL 유지)
├── package.json        # 로컬 dev 서버용
└── CLAUDE.md           # 이 파일
```

## 핵심 로직

### 1. 점수 계산 (index.html > `computeScores()`)
- 25문항 IPIP 기반, 리커트 5점 척도
- 각 차원 5문항 평균 → 0~100% 변환
- N 차원은 '정서안정성'으로 반전 표시 (높을수록 안정)

### 2. 32종 페르소나 매칭 (`scoresToCode()`)
- O/C/E/A/N 각 ≥50% → '1', <50% → '0'
- 5자리 이진 코드 생성 (예: "11010")
- `OCEAN_MASTER_PERSONAS`에서 이름·유머 요약 조회
- `OCEAN_JOB_PERSONAS`에서 직업군 맞춤 insight + AI 추천 조회
- 해당 코드 없으면 Hamming 거리 최소 페르소나로 자동 대체

### 3. ocean-personas.js 구조
```js
OCEAN_MASTER_PERSONAS[]   // 32종 { code, name, summary }
OCEAN_JOB_PERSONAS[]      // 444개 { id, jobGroup, code, title, traits, insight, mainAI, specialistAIs[] }
getJobPersona(code, jobGroup)  // 코드 + 직업군으로 페르소나 조회
getMasterPersona(code)         // 마스터 페르소나 조회
getPersonasByJobGroup(jobGroup) // 직업군 전체 페르소나 조회
```

## 화면 흐름
1. **Landing** → 직업군 15종 선택 → 시작 버튼
2. **Quiz** → 25문항 순차 진행 (이전/다음 네비게이션)
3. **Loading** → 4단계 애니메이션 (3.2초)
4. **Results** → 유형 → OCEAN 점수 막대 → 성향 리포트 → 이메일 → 친구 비교 → 직업 선택 → 그 직업의 AI·쓰는 법·4주 계획 (`jobSectionHTML`, `jobAIHTML`, 데이터 `job_ai.js`). 할 일 순서는 성향 점수로 정렬한다(편집 기준)

- 결과 첫 화면에 AI 3개(`heroAIHTML`)를 먼저 보여 준다. 직업이 없으면 `JOB_AI.pick()`(성향별 1개), 있으면 그 직업의 할 일 상위 3개. 직업 카드는 첫 장만 펼치고 나머지는 접는다.
- 유형 페이지·블로그 글은 모두 '3줄 요약 → 핵심 → AI 문장 → 접기' 구성이다. 유형 페이지는 `build_type_pages.js`의 `SHORT_TYPES`(현재 'all')로 켠다. 유형별 AI 3개는 `JOB_AI.typeKeys(code)`(남다른 성향부터) → `JOB_AI.pick()`으로 고른다.
- 새 블로그 글도 같은 뼈대로 쓴다: `.brief`(3줄) → 핵심 표(`table.env`)나 목록 → `.cta-slot` → `ol.ai3`(`data-ai-copy` 버튼, `/ai_prompt.js`) → '더 자세히' `.folds > details.fold` → FAQ `.folds`. 참고: blog/openness-careers-bigfive/.
- 소개·유형·도구 화면은 `.pg-brief`, `details.pg-fold`로 접는다. 도구 화면의 성향별 문장 10개는 `renderTraitAI()`(데이터 `job_ai.js`).

## 주요 변수/함수 (index.html)
| 이름 | 설명 |
|------|------|
| `JOBS` | 15개 직업군 배열 |
| `QUESTIONS` | 25개 IPIP 문항 배열 |
| `PERSONA_EMOJI` | 32종 코드→이모지 맵 |
| `scoresToCode(scores)` | 점수→5자리 코드 변환 |
| `lookupJobPersona(code, jobId)` | 직업군 맞춤 페르소나 조회 |
| `renderResults(scores)` | 결과 화면 렌더링 |
| `jobAIHTML(scores)` | 고른 직업의 AI 추천 (`job_ai.js`) |

## 로컬 실행
```bash
npm run dev
# → http://localhost:3000
```
> `index.html`을 직접 파일로 열면 CORS로 `ocean-personas.js` 로드가 막힐 수 있어 서버 실행 권장.

## SEO 정적 페이지 (유형별 URL)
```bash
node build_type_pages.js   # 한/영/스 유형 페이지, en/es 홈, en/blog/, sitemap.xml(xhtml hreflang), index.html 링크·hreflang
python3 scripts/generate_og_images.py  # og/types/ 1200×630 공유 이미지 (유형·언어별). 이름/이모지가 바뀌면 다시 실행
```
- `types/`, `en/types/`, `en/index.html`, `en/blog/index.html`, `en/privacy/`, `sitemap.xml`은 **생성물**이다. 직접 고치지 말고 생성기(또는 원본 데이터)를 수정한 뒤 다시 실행해 함께 커밋한다.
- `index.html`의 `<!-- TYPE-LINKS:START -->` ~ `<!-- TYPE-LINKS:END -->`와 `<!-- HREFLANG:START -->` 블록도 생성기가 갱신한다.
- 페이지 이름·요약은 `ocean-personas.js` / `i18n_en.js`, 이모지/영문명/추천 AI 조합/차원 설명은 `index.html` 상수(`PERSONA_EMOJI` 등)를 읽어 재사용한다. 상수 이름을 바꾸면 생성기도 고쳐야 한다.
- 직업군 섹션 본문은 `ocean-personas.js` 직업군 페르소나를 우선 쓰고, 없는 칸만 `v2_data.js`로 보완한다(코드와 모순되는 문장은 제외). 영어 페이지는 직군 04만 `i18n_en_job04.js` 본문을 쓰고, 나머지는 영어 유형 요약 + AI 이름 + 안내 문구다.
- 데이터가 화면의 직업군 이름과 맞지 않아 **06, 14번 직업군은 페이지에서 제외**했다 (`EXCLUDED_JOB_GROUPS`). 데이터 정리 후 목록에서 빼면 된다.
- 테스트 시작 버튼은 한국어 페이지에서 `/?start=1`, 영어 페이지에서 `/en/?start=1`로 연결된다.

## 언어 (i18n)
- 한국어는 기존 URL(`/`, `/types/…`), 영어는 `/en/`, `/en/types/…`로 분리한다. 각 쌍에 자기 참조 canonical, 상호 hreflang(`ko`, `en`, `x-default`=영어 `/en/…`)이 있다.
- 경로가 언어의 기준이다. `/?lang=en`은 클라이언트가 `/en/`으로 리다이렉트하고, 다른 쿼리(start, job, utm_*)와 hash는 유지한다. `/en/?lang=ko`는 `/`로 보낸다.
- 홈 SPA의 KO/EN 버튼은 쌍 URL로 이동한다. 퀴즈 중간이면 sessionStorage에 상태를 저장해 복원한다. 선택은 localStorage `ocean_lang`에도 저장된다. `/`에 처음 온 방문자는 브라우저 언어가 한국어가 아니면 `/en/`으로 보낸다(언어를 알 수 없어도 영어). 한국어 브라우저·`ocean_lang=ko`는 한국어 홈에 머물고, 알려진 크롤러는 요청한 URL에 남겨 한/영 홈이 모두 크롤되게 한다.
- 번역이 없는 블로그 글은 가짜 hreflang을 붙이지 않는다. `?lang=`은 `/blog/` 또는 `/en/blog/` 목록으로 보낸다. `/blog/` 목록은 한국어 글만, `/en/blog/` 목록은 영어 글만 보여 준다(`BLOG_POSTS.lang`). 영어 `/en/blog/index.html`은 생성기다.
- 새 직군의 영어 본문은 `window.EN_JOB['<직군>_<코드>']`에 추가한다 (title, mainAI, specialistAIs, v2 구조는 i18n_en_job04.js 참고).

## 첫 화면과 로고
- 로고: 파도 하나 = 성향 하나(위에서 시계방향 O C E A N). 높으면 굵고 낮으면 가늘다. 평면 도형은 `index.html`의 `oc-m00/01/10/11` 심벌을 72도씩 돌려 쓰고, 3D는 `mark.js`가 그린다.
- 첫 화면 문구는 `STRINGS`의 `oc_*` 키(ko/en/es)에 있다. 새 문구는 세 언어를 함께 넣고 `node build_type_pages.js`로 `/en/`, `/es/`를 다시 만든다.
- 유형 이름·요약은 생성기가 TYPE-LINKS 블록의 `.tl-name`, `data-s`에 넣고 `home.js`가 읽는다.
- `data-slot` 요소가 3D 고리의 자리, `data-g`/`data-i`가 그 구간의 배경/글자색이다. WebGL이 없으면 평면 로고, '동작 줄이기' 설정이면 정지 화면이 나온다.
- 고정 머리글·바닥글의 `opacity:.999`는 불투명 요소가 WebGL 캔버스를 덮을 때 크롬이 캔버스를 잘라 그리는 문제를 피하려는 것이다. 지우지 않는다.
- 유형 페이지·블로그·개인정보·404는 생성기의 `applySiteLook()`이 `site.css`와 로고를 넣는다. 배경색 표는 `TYPE_GROUNDS`(생성기), `DIM_GROUND`(index.html), `GROUNDS`(scripts/generate_og_images.py) 세 곳이다. 물결 색과 같은 파랑·주황은 배경으로 쓰지 않는다(물결이 묻힌다).
- 소개·유형·도구 화면은 `/?view=about|personas|tools`로 바로 열린다(블로그·유형 페이지 상단 메뉴가 쓴다, 생성기 `siteMenu()`). 머리의 3D 모양은 `.pg-shape`의 `data-code`, `data-ground`.
- 로고·메뉴·본문의 좌우 줄은 `home.css`의 `--gut`로 맞춘다. 구글 검색 아이콘은 `favicon.ico`(16~96px)와 `favicon-192.png`이고 파일 주소를 바꾸지 않는다.
- 느린 기기에서는 3D 해상도를 자동으로 낮추고, 데이터 절약 모드에서는 평면 로고를 쓴다.

## 이메일 구독 (재방문 장치)
- 결과 화면 `subscribeCardHTML()` → Google Apps Script 웹앱(`email/apps_script/Code.gs`)으로 POST. 더블 옵트인 후 5일 강의 + 10주 주간 팁 발송.
- `subscribe_config.js`의 `endpoint`가 비면 카드가 안 보인다. `?subscribe_preview=1`로 미리보기(전송 안 함).
- 원고 수정: `email/copy.js` → `node email/build_content.js` → `node email/test_engine.js`. `content.json`은 생성물.
- 홍보 링크 규칙(UTM, `?start=1&job=04` 딥링크)은 `email/UTM.md`. 마지막 UTM은 localStorage `ocean_utm`에 저장되어 구독 신청(`utm` 열)에 함께 기록된다.
- GA 이벤트: `subscribe_view`, `subscribe_submit`, `subscribe_error` (이메일 주소는 GA로 보내지 않는다). 설정 방법·한도는 `email/README.md`.

## 개발 시 주의사항
- `ocean-personas.js`는 ES module 아님 (plain script). `export` 없음.
- N 차원 점수는 내부적으로 **신경증(Neuroticism)을 반전**한 정서안정성 값임.
- 직업군 ID: `JOBS[].id`(숫자 1-15) ↔ `jobGroup`("01"-"15") 변환 필요 (`String(jobId).padStart(2,'0')`)
- 알려진 데이터 불일치 (미해결): ① 6번 직업군은 화면에서 'IT 개발/데이터/AI'인데 데이터 내용은 '건설/채굴', 14번은 '1인 창업/프리랜서'인데 직업군 페르소나 일부는 '설치/정비/수리' 내용. ② `v2_data.js` 문장 일부가 정서안정성 코드와 반대로 서술(예: 안정성 0인데 '낮은 신경성'). ③ 메인 8개 카드 이름(FEATURED_PERSONAS)과 마스터 페르소나 이름이 다름 (예: 11111 '완전 균형형' / '천상계 올라운더 리더').
