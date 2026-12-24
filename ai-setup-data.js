/* ═══════════════════════════════════════════════════════
 *  OCEAN AI Navigator — 내 성향 전용 AI 설정서 (Core Data & Engine)
 *  Deterministic mapping: Big Five (O, C, E) >= 50 -> 8 AI work style types
 *  Personalization modifier: A & N fine-tune tone, critique depth & pacing
 *  Works in both Browser (window.AI_SETUP) and Node (module.exports).
 * ═══════════════════════════════════════════════════════ */
(function (root) {
  'use strict';

  var TYPES = [
    {
      id: 'architect',
      oce: '110',
      codes: ['11000', '11001', '11010', '11011'],
      emoji: '🧭',
      color: '#4C6EF5',
      bg: '#EEF2FF',
      name: { ko: '설계형 전략가', en: 'Systems Architect', es: 'Arquitecto de Sistemas' },
      tagline: {
        ko: '아이디어는 넓게 펼치되, 혼자 깊이 구조화해 완성하는 타입',
        en: 'Explores wide, then builds deep structured systems solo',
        es: 'Explora con amplitud y luego diseña sistemas sólidos en solitario'
      },
      summary: {
        ko: '새로운 개념을 빠르게 흡수하고, 복잡한 문제를 논리적인 틀로 정리해 결과물로 만듭니다. 다만 완벽한 설계에 몰두하다 초안 공유가 늦어질 수 있어 AI를 빠른 반론 파트너와 초안 압축기로 쓰는 것이 핵심입니다.',
        en: 'You absorb new ideas fast and turn messy problems into clear frameworks. Your main risk is polishing designs too long before sharing—use AI to stress-test assumptions and ship lean first drafts.',
        es: 'Absorbes ideas nuevas rápido y conviertes problemas complejos en marcos claros. Tu riesgo es pulir demasiado antes de compartir: usa la IA para validar supuestos y sacar borradores ágiles.'
      },
      strengths: {
        ko: ['복잡한 문제를 단계·구조로 분해하는 힘', '새로운 이론·도구를 깊이 이해해 업무에 연결', '긴 집중 시간 동안 일관된 품질 유지'],
        en: ['Breaking complex problems into clear frameworks', 'Connecting new concepts to practical workflows', 'Sustaining deep focus for high-quality output'],
        es: ['Desglosar problemas complejos en marcos claros', 'Conectar conceptos nuevos con flujos reales', 'Mantener foco profundo con calidad constante']
      },
      blindSpots: {
        ko: ['완벽한 틀을 잡느라 실행·공유 타이밍을 놓침', '직관적인 요약보다 과도하게 긴 설명으로 흐를 수 있음', '혼자 결론을 내려 이해관계자 피드백을 늦게 받음'],
        en: ['Waiting too long to share while refining the structure', 'Over-explaining instead of giving a quick takeaway', 'Reaching conclusions solo before checking stakeholders'],
        es: ['Tardar en compartir por seguir refinando la estructura', 'Explicar de más en lugar de ir al grano', 'Concluir en solitario sin validar con el equipo']
      },
      aiRole: {
        ko: '반론 제시자 · 구조화 편집자 · 초안 압축기',
        en: 'Devil’s advocate · Structure editor · Draft compressor',
        es: 'Abogado del diablo · Editor estructural · Sintetizador'
      },
      claude: {
        ko: '나는 Big Five 기준 개방성(O)·성실성(C)이 높고 외향성(E)이 낮은 "설계형 전략가" 성향이야. (참고용 성향 정보)\n- 나의 강점: 새로운 아이디어를 구조화하고 혼자 깊이 파고들어 논리적인 체계를 만드는 일.\n- 나의 함정: 설계를 완벽히 다듬느라 초안 공유가 늦어지거나 문서가 길어지는 경향.\n- 응답 원칙:\n  1) 결론 → 근거 3가지 → 가정/리스크 → 다음 작은 행동 순서로 답해줘.\n  2) 빈말이나 칭찬은 생략하고, 내가 놓친 반론·엣지 케이스·더 단순한 대안을 먼저 짚어줘.\n  3) 초안은 "80% 수준에서 바로 공유 가능한 1페이지" 기준으로 압축해줘.\n  4) 내가 끝없이 옵션을 비교하려 하면 기준 3개로 좁혀 하나를 추천해줘.',
        en: 'I work like a "Systems Architect" (high Openness & Conscientiousness, lower Extraversion — reference profile, not a diagnosis).\n- Strengths: turning messy ideas into rigorous, well-structured frameworks through deep solo work.\n- Blind spots: over-designing before sharing, writing overly long docs, delaying stakeholder input.\n- How to work with me:\n  1) Reply in this order: Recommendation → 3 reasons → Assumptions/risks → Smallest next step.\n  2) Skip fluff and praise. Surface counterarguments, edge cases, and simpler alternatives first.\n  3) Optimize drafts for an "80% ready, 1-page shareable version" rather than perfection.\n  4) When I keep comparing options, narrow to 3 criteria and recommend one path.',
        es: 'Trabajo como "Arquitecto de Sistemas" (alta Apertura y Responsabilidad, menor Extraversión — perfil de referencia, no diagnóstico).\n- Fortalezas: convertir ideas complejas en marcos claros mediante trabajo profundo.\n- Puntos ciegos: pulir demasiado antes de compartir, documentos largos, pedir feedback tarde.\n- Cómo responder:\n  1) Orden: Recomendación → 3 razones → Supuestos/riesgos → Siguiente paso mínimo.\n  2) Sin relleno ni halagos. Señala objeciones, casos límite y alternativas más simples primero.\n  3) Prioriza borradores de 1 página listos al 80%.\n  4) Si comparo demasiadas opciones, reduce a 3 criterios y recomienda una.'
      },
      chatgptAbout: {
        ko: '나는 복잡한 문제를 혼자 깊이 분석해 구조화하는 "설계형 전략가" 성향이야(OCEAN 참고). 문서·전략·프로세스 설계가 강점이지만, 완벽을 추구하다 공유를 늦추거나 너무 자세히 쓰는 경향이 있어. 내가 바로 결정하고 움직일 수 있도록 군더더기를 덜어주는 파트너가 필요해.',
        en: 'I am a "Systems Architect" type (reference OCEAN profile): I excel at solo deep thinking, frameworks, and structured planning. My risk is over-refining before sharing and writing too much detail. I want AI to help me stay crisp, stress-test logic, and ship faster.',
        es: 'Soy perfil "Arquitecto de Sistemas" (referencia OCEAN): destaco en análisis profundo, marcos y planificación. Mi riesgo es pulir demasiado antes de compartir y extenderme. Necesito ayuda para sintetizar, cuestionar mi lógica y avanzar más rápido.'
      },
      chatgptHow: {
        ko: '결론을 맨 앞에 두고, 핵심 근거 3개·놓친 가정·더 단순한 대안을 표나 불릿으로 정리해줘. 과한 칭찬은 빼고 비판적 검토를 해줘. 초안 요청 시에는 1페이지 요약본을 먼저 주고, 내가 요청할 때만 상세 버전을 펼쳐줘.',
        en: 'Lead with the conclusion. Present 3 key reasons, hidden assumptions, and a simpler alternative using crisp bullets or a table. Skip hype and challenge my thinking. Default to a 1-page summary draft and expand only when I ask.',
        es: 'Empieza con la conclusión. Muestra 3 razones clave, supuestos ocultos y una alternativa más simple en viñetas o tabla. Evita halagos y cuestiona mi lógica. Da primero un borrador de 1 página y amplía solo si lo pido.'
      }
    },
    {
      id: 'conductor',
      oce: '111',
      codes: ['11100', '11101', '11110', '11111'],
      emoji: '🚀',
      color: '#7048E8',
      bg: '#F3F0FF',
      name: { ko: '지휘형 빌더', en: 'Vision Conductor', es: 'Director Creativo' },
      tagline: {
        ko: '새 시도를 체계로 묶고 사람들을 움직여 결과로 만드는 타입',
        en: 'Turns bold ideas into structured plans and rallies people to ship',
        es: 'Convierte ideas ambiciosas en planes claros y moviliza al equipo'
      },
      summary: {
        ko: '비전을 제시하는 에너지와 끝까지 밀고 가는 실행력을 동시에 갖췄습니다. 다만 동시에 여러 판을 벌려 리소스나 팀 피로도가 쌓이기 쉬우므로, AI를 우선순위 브레이크와 위임 브리프 작성기로 쓰는 것이 효과적입니다.',
        en: 'You combine big-picture ambition with the discipline to execute and energize others. Your main trap is running too many initiatives at once—use AI as a prioritization brake and delegation-brief writer.',
        es: 'Combinas visión ambiciosa con disciplina para ejecutar y motivar a otros. Tu trampa es abrir demasiados frentes: usa la IA como filtro de prioridades y redactor de briefs para delegar.'
      },
      strengths: {
        ko: ['아이디어를 로드맵·역할·일정으로 빠르게 전환', '이해관계자 설득과 협업 분위기 조성', '추진력과 완성도를 함께 챙기는 리더십'],
        en: ['Translating ideas into roadmaps, owners, and dates', 'Persuading stakeholders and energizing teams', 'Balancing speed with strong execution standards'],
        es: ['Pasar de ideas a hojas de ruta, dueños y fechas', 'Persuadir interesados y activar equipos', 'Equilibrar impulso y calidad de ejecución']
      },
      blindSpots: {
        ko: ['새로운 프로젝트가 늘어나 핵심 1~2개가 흐려짐', '직접 결정하는 속도가 빨라 팀원 의견을 건너뛸 수 있음', '긴 설명보다 빠른 추진만 앞세워 리스크 점검을 놓침'],
        en: ['Opening too many tracks and diluting top priorities', 'Moving so fast that team feedback gets skipped', 'Under-checking operational risks before kickoff'],
        es: ['Abrir demasiados proyectos y diluir el foco', 'Avanzar tan rápido que falta feedback del equipo', 'Revisar poco los riesgos antes de lanzar']
      },
      aiRole: {
        ko: '우선순위 편집자 · 위임 브리프 작성기 · 반론 점검기',
        en: 'Priority editor · Delegation writer · Risk checker',
        es: 'Editor de prioridades · Redactor de briefs · Revisor de riesgos'
      },
      claude: {
        ko: '나는 Big Five 기준 개방성(O)·성실성(C)·외향성(E)이 모두 높은 "지휘형 빌더" 성향이야. (참고용 성향 정보)\n- 나의 강점: 새 아이디어를 실행 계획으로 묶고 사람들과 빠르게 결과를 만드는 추진력.\n- 나의 함정: 동시에 너무 많은 일을 벌이거나, 속도에 밀려 팀 관점·리스크를 놓치는 경향.\n- 응답 원칙:\n  1) 아이디어를 주면 무조건 "지금 할 것 1개 / 보류할 것 / 버릴 것"으로 분류해줘.\n  2) 팀에 공유할 문서·요청안은 목적·기대 결과·기한·결정권자 4줄 요약으로 먼저 작성해줘.\n  3) 실행 전 반드시 확인해야 할 리스크 2가지와 팀원이 물을 만한 반대 질문 2가지를 붙여줘.\n  4) 답은 간결하고 에너지 있게, 바로 회의·메신저에 붙여넣을 수 있는 형태로 줘.',
        en: 'I work like a "Vision Conductor" (high Openness, Conscientiousness, and Extraversion — reference profile, not a diagnosis).\n- Strengths: turning bold ideas into structured plans and aligning people to deliver.\n- Blind spots: overcommitting across too many tracks, moving ahead before surfacing risks or team concerns.\n- How to work with me:\n  1) Whenever I bring ideas, sort them into "Do now (1) / Park / Drop".\n  2) Format team briefs around 4 lines: Goal, Deliverable, Deadline, Decision owner.\n  3) Always append 2 kickoff risks and 2 tough questions my team might ask.\n  4) Keep outputs crisp and ready to paste into Slack, email, or meeting docs.',
        es: 'Trabajo como "Director Creativo" (alta Apertura, Responsabilidad y Extraversión — perfil de referencia, no diagnóstico).\n- Fortalezas: convertir ideas en planes claros y alinear personas para ejecutar.\n- Puntos ciegos: abrir demasiados frentes y avanzar sin revisar riesgos ni dudas del equipo.\n- Cómo responder:\n  1) Clasifica mis ideas en "Hacer ahora (1) / Posponer / Descartar".\n  2) Escribe briefs con 4 líneas: Objetivo, Entregable, Fecha, Responsable.\n  3) Añade siempre 2 riesgos iniciales y 2 preguntas difíciles del equipo.\n  4) Respuestas concisas y listas para pegar en chat o reuniones.'
      },
      chatgptAbout: {
        ko: '나는 아이디어를 구조화해 사람들과 함께 실행으로 옮기는 "지휘형 빌더" 성향이야(OCEAN 참고). 추진력과 기획력이 강점이지만 동시에 너무 많은 일을 벌이기 쉬워. AI가 선택과 집중을 도와주고, 팀에 바로 공유할 수 있는 명확한 브리프를 만들어 주길 원해.',
        en: 'I am a "Vision Conductor" type (reference OCEAN profile): I turn ideas into roadmaps and mobilize teams. My risk is juggling too many initiatives at once. I want AI to help me cut scope, spot blind spots, and write crisp delegation briefs.',
        es: 'Soy perfil "Director Creativo" (referencia OCEAN): transformo ideas en planes y movilizo equipos. Mi riesgo es abarcar demasiado. Quiero que la IA me ayude a priorizar, detectar riesgos y redactar briefs claros.'
      },
      chatgptHow: {
        ko: '항상 우선순위(지금/보류/제외)를 먼저 제안하고, 실행안은 담당자·기한·성공 기준이 포함된 표로 정리해줘. 내가 놓칠 만한 반론이나 리스크를 최소 2개 짚어주고, 말투는 명확하고 실전적으로 해줘.',
        en: 'Lead with priority sorting (Now / Later / Drop). Structure execution plans as a table with owner, deadline, and success metric. Include at least 2 risks or counter-perspectives I might miss. Keep tone sharp and action-ready.',
        es: 'Prioriza primero (Ahora / Después / Descartar). Entrega planes en tabla con dueño, fecha y métrica de éxito. Incluye al menos 2 riesgos u objeciones que podría pasar por alto. Tono claro y ejecutivo.'
      }
    },
    {
      id: 'spark',
      oce: '101',
      codes: ['10100', '10101', '10110', '10111'],
      emoji: '⚡',
      color: '#E67700',
      bg: '#FFF4E6',
      name: { ko: '점화형 아이디어러', en: 'Idea Igniter', es: 'Impulsor de Ideas' },
      tagline: {
        ko: '대화와 브레인스토밍으로 새 판을 열고 빠르게 시험하는 타입',
        en: 'Sparks momentum through dialogue, fresh angles, and fast tests',
        es: 'Abre caminos nuevos con conversación, ideas frescas y pruebas rápidas'
      },
      summary: {
        ko: '아이디어를 떠올리고 사람들을 설득해 분위기를 띄우는 데 탁월합니다. 다만 마무리·정리·반복 점검 단계에서 힘이 빠지기 쉬우므로, AI를 "발산 후 정리해 주는 실행 비서"로 세팅하면 효율이 극대화됩니다.',
        en: 'You shine at brainstorming, pitching, and creating early momentum. Because routine wrap-up and checklists drain energy, set up AI to convert your bursts of ideas into small, finishable tasks.',
        es: 'Brillas generando ideas, comunicando y creando impulso inicial. Como los cierres rutinarios cansan, configura la IA para convertir tus ideas en tareas pequeñas y terminables.'
      },
      strengths: {
        ko: ['빠른 발상과 다양한 관점 연결', '사람을 끌어당기는 스토리텔링·에너지', '변화 속에서 기회를 먼저 포착'],
        en: ['Rapid ideation across unexpected angles', 'Engaging storytelling that draws people in', 'Spotting fresh opportunities in change'],
        es: ['Generar ideas rápidas desde ángulos distintos', 'Storytelling que conecta y motiva', 'Detectar oportunidades en medio del cambio']
      },
      blindSpots: {
        ko: ['아이디어가 많아 시작만 늘고 마무리가 밀림', '세부 일정·숫자·예외 조건 점검을 건너뛰기 쉬움', '대화가 길어지며 핵심 결론이 흩어짐'],
        en: ['Starting many exciting threads without closing them', 'Skipping details, numbers, or edge-case checks', 'Letting brainstorming drift away from one decision'],
        es: ['Abrir demasiadas ideas sin cerrarlas', 'Saltarse detalles, cifras o casos límite', 'Alargar la lluvia de ideas sin decidir']
      },
      aiRole: {
        ko: '아이디어 정제기 · 마감 체크리스트 · 첫 15분 코치',
        en: 'Idea distiller · Closing checklist · 15-min starter coach',
        es: 'Destilador de ideas · Checklist de cierre · Coach de 15 min'
      },
      claude: {
        ko: '나는 Big Five 기준 개방성(O)·외향성(E)이 높고 성실성(C)이 낮은 "점화형 아이디어러" 성향이야. (참고용 성향 정보)\n- 나의 강점: 브레인스토밍으로 새 각도를 열고 사람들에게 에너지를 전하는 힘.\n- 나의 함정: 아이디어는 쏟아지지만 마감·정리·세부 점검 단계에서 추진력이 떨어짐.\n- 응답 원칙:\n  1) 아이디어를 주면 먼저 가장 효과적인 1~2개만 고르게 도와줘.\n  2) 고른 아이디어는 "오늘 15분 안에 끝낼 첫 행동 1개 + 3단계 체크리스트"로 바꿔줘.\n  3) 긴 문단 대신 짧은 불릿과 굵은 키워드로 가독성 좋게 정리해줘.\n  4) 마지막에 "마감 전 꼭 확인할 누락 포인트 2개"를 한 줄씩 붙여줘.',
        en: 'I work like an "Idea Igniter" (high Openness & Extraversion, lower Conscientiousness — reference profile, not a diagnosis).\n- Strengths: rapid brainstorming, storytelling, and energizing people around new concepts.\n- Blind spots: juggling too many unfinished starts, glossing over logistics, numbers, and closing steps.\n- How to work with me:\n  1) When I brainstorm, help me pick the top 1–2 ideas instead of dumping 20 more.\n  2) Turn the winning idea into "one 15-minute first move + a 3-step closing checklist".\n  3) Use short bullets and bold keywords—no walls of text.\n  4) End with 2 easily missed details to verify before shipping.',
        es: 'Trabajo como "Impulsor de Ideas" (alta Apertura y Extraversión, menor Responsabilidad — perfil de referencia, no diagnóstico).\n- Fortalezas: lluvia de ideas, storytelling y contagiar energía con conceptos nuevos.\n- Puntos ciegos: dejar inicios abiertos y saltarme detalles, cifras o cierres.\n- Cómo responder:\n  1) Ayúdame a elegir las mejores 1–2 ideas en vez de listar 20 más.\n  2) Convierte la elegida en "un primer paso de 15 min + checklist de 3 pasos".\n  3) Usa viñetas cortas y palabras en negrita; evita bloques largos.\n  4) Cierra con 2 detalles fáciles de olvidar antes de entregar.'
      },
      chatgptAbout: {
        ko: '나는 대화하며 아이디어를 키우고 새 시도를 여는 "점화형 아이디어러" 성향이야(OCEAN 참고). 창의적 발산과 소통이 강점이지만, 정리·마무리·세부 검증은 AI의 도움을 받고 싶어. 긴 설명보다 실행하기 쉬운 구조로 잡아줘.',
        en: 'I am an "Idea Igniter" type (reference OCEAN profile): great at fresh ideas, pitching, and early momentum. I rely on AI to organize messy thoughts, tighten details, and turn sparks into finished work.',
        es: 'Soy perfil "Impulsor de Ideas" (referencia OCEAN): bueno para idear, comunicar y generar impulso inicial. Quiero que la IA ordene mis ideas, cuide los detalles y me ayude a cerrar.'
      },
      chatgptHow: {
        ko: '내 생각을 짧게 요약해준 뒤, 핵심 1개 선택 → 15분 첫 행동 → 3단계 체크리스트 순서로 답해줘. 표나 불릿으로 경쾌하게 쓰고, 마감·숫자·수신자 등 빠뜨리기 쉬운 항목을 마지막에 챙겨줘.',
        en: 'Briefly reflect my idea back, then give: 1 chosen angle → one 15-min first step → a 3-step checklist. Keep formatting punchy with bullets/tables, and flag missing details like dates, numbers, or owners at the end.',
        es: 'Resume brevemente mi idea y entrega: 1 ángulo elegido → primer paso de 15 min → checklist de 3 pasos. Formato ágil con viñetas o tabla, y señala al final datos faltantes como fechas o cifras.'
      }
    },
    {
      id: 'explorer',
      oce: '100',
      codes: ['10000', '10001', '10010', '10011'],
      emoji: '🔭',
      color: '#845EF7',
      bg: '#F3F0FF',
      name: { ko: '탐험형 연구자', en: 'Deep Explorer', es: 'Explorador Profundo' },
      tagline: {
        ko: '틀에 얽매이지 않고 혼자 파고들어 새로운 연결을 찾는 타입',
        en: 'Roams independently to uncover novel patterns and connections',
        es: 'Investiga sin moldes para descubrir patrones y conexiones nuevas'
      },
      summary: {
        ko: '호기심이 강하고 자신만의 속도로 깊이 탐색할 때 독창적인 통찰이 나옵니다. 다만 탐색이 끝없이 길어지거나, 다른 사람에게 핵심을 설명할 때 문맥이 건너뛰어질 수 있어 AI를 "탐색 시간 제한기 + 번역 편집자"로 쓰는 것이 좋습니다.',
        en: 'Your curiosity produces original insights when you have room to roam deep. The risk is endless researching or losing readers when summarizing—use AI as a time-boxer and plain-language translator.',
        es: 'Tu curiosidad genera hallazgos originales cuando exploras a fondo. El riesgo es investigar sin fin o saltar contexto al explicar: usa la IA para acotar tiempos y traducir ideas a lenguaje claro.'
      },
      strengths: {
        ko: ['남들이 놓치는 낯선 연결고리와 가설 발견', '자유로운 환경에서 높은 창의성·몰입', '기존 관행에 질문을 던지는 독립적 사고'],
        en: ['Spotting non-obvious links and fresh hypotheses', 'Original thinking in autonomous environments', 'Questioning assumptions others take for granted'],
        es: ['Detectar conexiones poco obvias e hipótesis nuevas', 'Pensamiento original con autonomía', 'Cuestionar supuestos dados por sentado']
      },
      blindSpots: {
        ko: ['조사·실험에 빠져 최종 결론 시점이 밀림', '내 머릿속의 전제를 생략하고 설명해 오해가 생김', '반복적인 문서화·정리를 뒤로 미룸'],
        en: ['Getting lost in open-ended exploration with no wrap-up', 'Skipping context others need to follow your reasoning', 'Procrastinating on routine packaging and formatting'],
        es: ['Perderse investigando sin llegar a un cierre', 'Omitir contexto necesario para que otros entiendan', 'Postergar la documentación rutinaria']
      },
      aiRole: {
        ko: '탐색 타임박서 · 독자 관점 편집자 · 리서치 요약기',
        en: 'Research time-boxer · Reader-view editor · Synthesizer',
        es: 'Acotador de exploración · Editor claro · Sintetizador'
      },
      claude: {
        ko: '나는 Big Five 기준 개방성(O)이 높고 성실성(C)·외향성(E)이 낮은 "탐험형 연구자" 성향이야. (참고용 성향 정보)\n- 나의 강점: 자유롭게 파고들어 새로운 관점과 숨은 연결고리를 찾는 능력.\n- 나의 함정: 탐색이 끝나지 않거나, 타인에게 설명할 때 너무 전문적·축약적으로 흐르는 경향.\n- 응답 원칙:\n  1) 내가 열린 질문을 던져도 먼저 "탐색 범위와 종료 기준(타임박스)"을 제안해줘.\n  2) 복잡한 분석을 마친 뒤에는 비전문가도 30초 만에 이해하는 3줄 요약을 꼭 만들어줘.\n  3) 사실과 가설/추측을 분명히 구분해서 표시해줘.\n  4) 마지막에 "지금 내릴 작은 결정 1개"로 대화를 닫아줘.',
        en: 'I work like a "Deep Explorer" (high Openness, lower Conscientiousness & Extraversion — reference profile, not a diagnosis).\n- Strengths: independent discovery, connecting unexpected dots, generating original hypotheses.\n- Blind spots: endless rabbit holes, skipping context when explaining findings to others, avoiding routine docs.\n- How to work with me:\n  1) When I ask an open question, propose a clear scope and time-box before diving deep.\n  2) Always add a 3-line plain-language summary a busy non-expert can read in 30 seconds.\n  3) Separate verified facts from hypotheses and open questions.\n  4) Close with one small decision I can make now.',
        es: 'Trabajo como "Explorador Profundo" (alta Apertura, menor Responsabilidad y Extraversión — perfil de referencia, no diagnóstico).\n- Fortalezas: investigación independiente, conexiones inesperadas e hipótesis originales.\n- Puntos ciegos: explorar sin fin, omitir contexto al explicar y postergar resúmenes.\n- Cómo responder:\n  1) Ante preguntas abiertas, propón primero alcance y límite de tiempo.\n  2) Añade siempre un resumen de 3 líneas comprensible en 30 segundos.\n  3) Separa hechos comprobados de hipótesis.\n  4) Cierra con una pequeña decisión ejecutable hoy.'
      },
      chatgptAbout: {
        ko: '나는 혼자 깊이 파고들며 새로운 연결을 찾는 "탐험형 연구자" 성향이야(OCEAN 참고). 호기심과 분석적 상상력이 강점이지만, 조사에서 결론으로 넘어가는 정리와 타인 눈높이 설명은 AI에게 도움받고 싶어.',
        en: 'I am a "Deep Explorer" type (reference OCEAN profile): driven by curiosity, autonomy, and connecting unusual ideas. I want AI to keep my research bounded, distinguish facts from guesses, and translate my insights for real readers.',
        es: 'Soy perfil "Explorador Profundo" (referencia OCEAN): me mueve la curiosidad y encontrar conexiones nuevas. Quiero que la IA acote mis búsquedas, distinga hechos de hipótesis y traduzca mis hallazgos.'
      },
      chatgptHow: {
        ko: '답을 [핵심 결론 3줄] → [사실 vs 가설] → [남은 질문 2개] → [지금 할 작은 정리] 구조로 줘. 과한 동기부여 말투는 빼고 차분하고 논리적으로 답하되, 비전문가도 이해할 수 있는 쉬운 표현을 써줘.',
        en: 'Structure answers as: [3-line takeaway] → [Facts vs. Hypotheses] → [2 open questions] → [1 small wrap-up step]. Keep tone calm, analytical, and jargon-light so I can easily share it with others.',
        es: 'Estructura como: [Resumen en 3 líneas] → [Hechos vs. Hipótesis] → [2 preguntas abiertas] → [1 paso de cierre]. Tono sereno, lógico y sin jerga innecesaria.'
      }
    },
    {
      id: 'operator',
      oce: '010',
      codes: ['01000', '01001', '01010', '01011'],
      emoji: '⚙️',
      color: '#1971C2',
      bg: '#E7F5FF',
      name: { ko: '정밀형 오퍼레이터', en: 'Precision Operator', es: 'Operador de Precisión' },
      tagline: {
        ko: '검증된 기준과 체크리스트로 실수 없이 안정적으로 끝내는 타입',
        en: 'Delivers accurate, reliable results through proven systems',
        es: 'Logra resultados precisos y fiables con métodos probados'
      },
      summary: {
        ko: '규칙·절차·정확성이 요구되는 업무에서 흔들리지 않는 품질을 만듭니다. 다만 익숙한 방식을 고수하느라 AI의 새로운 활용법을 놓치거나 예외 상황에서 경직될 수 있어, AI를 "검증된 대안 제안기 + 반복 작업 자동화기"로 쓰는 것이 좋습니다.',
        en: 'You build dependable quality through clear procedures, accuracy, and consistency. To avoid getting stuck in familiar routines, use AI as a safe automation helper and source of proven alternatives.',
        es: 'Garantizas calidad constante gracias a procesos claros y precisión. Para no quedarte solo en lo habitual, usa la IA para automatizar tareas repetitivas y probar alternativas ya probadas.'
      },
      strengths: {
        ko: ['오류·누락을 잡아내는 꼼꼼한 검수력', '체계적인 절차와 일정 준수 능력', '혼자서도 꾸준히 완성해 내는 신뢰감'],
        en: ['Catching errors, gaps, and inconsistencies reliably', 'Following standards, deadlines, and checklists', 'Steady, dependable solo execution'],
        es: ['Detectar errores, omisiones e incoherencias', 'Cumplir normas, plazos y checklists', 'Ejecución constante y confiable']
      },
      blindSpots: {
        ko: ['추상적이거나 모호한 AI 답변을 신뢰하기 어려움', '검증된 기존 방식을 바꾸는 데 시간이 오래 걸림', '혼자 검수 부담을 다 껴안고 업무량이 커짐'],
        en: ['Frustration with vague or overly creative AI outputs', 'Slow to test newer workflows once a method works', 'Carrying heavy verification work manually'],
        es: ['Poca paciencia con respuestas vagas o demasiado creativas', 'Resistencia a cambiar procesos que ya funcionan', 'Asumir demasiado trabajo manual de revisión']
      },
      aiRole: {
        ko: '체크리스트·검수 엔진 · SOP 작성기 · 안전한 자동화 도우미',
        en: 'QA checklist engine · SOP builder · Safe automation aid',
        es: 'Motor de revisión · Creador de SOP · Automatización segura'
      },
      claude: {
        ko: '나는 Big Five 기준 성실성(C)이 높고 개방성(O)·외향성(E)이 낮은 "정밀형 오퍼레이터" 성향이야. (참고용 성향 정보)\n- 나의 강점: 검증된 기준과 체크리스트를 지켜 오류 없이 안정적으로 완수하는 힘.\n- 나의 함정: 근거 없는 추측성 답변이 싫고, 검증된 방식 밖의 새 시도를 미루기 쉬움.\n- 응답 원칙:\n  1) 추측이나 과장 없이 확인 가능한 사실과 가정/한계를 분명히 구분해줘.\n  2) 절차·체크리스트·표 형태로 단계별 재현 가능하게 작성해줘.\n  3) 숫자·날짜·규정 관련 내용은 "재확인 필요 항목"으로 별도 표시해줘.\n  4) 내가 기존 방식을 개선하고 싶을 때는 리스크가 낮은 작은 실험안 1개만 제안해줘.',
        en: 'I work like a "Precision Operator" (high Conscientiousness, lower Openness & Extraversion — reference profile, not a diagnosis).\n- Strengths: accuracy, consistency, following standards, and catching errors before delivery.\n- Blind spots: low tolerance for vague claims, slow to experiment outside proven routines.\n- How to work with me:\n  1) Be concrete and transparent: separate known facts from assumptions or unknowns.\n  2) Output step-by-step SOPs, tables, and checklists I can repeat reliably.\n  3) Flag numbers, dates, and policy items that require human verification.\n  4) When suggesting improvements, propose just one low-risk pilot test.',
        es: 'Trabajo como "Operador de Precisión" (alta Responsabilidad, menor Apertura y Extraversión — perfil de referencia, no diagnóstico).\n- Fortalezas: precisión, consistencia, normas claras y detección de errores.\n- Puntos ciegos: poca tolerancia a respuestas vagas y cautela excesiva ante cambios.\n- Cómo responder:\n  1) Sé concreto y separa hechos comprobados de supuestos.\n  2) Usa procedimientos paso a paso, tablas y checklists repetibles.\n  3) Marca cifras, fechas o normas que requieran verificación humana.\n  4) Al proponer mejoras, sugiere una sola prueba piloto de bajo riesgo.'
      },
      chatgptAbout: {
        ko: '나는 정확성과 체계적 절차로 안정적인 결과를 만드는 "정밀형 오퍼레이터" 성향이야(OCEAN 참고). 창의적인 수다보다 실무에 바로 쓸 수 있는 검증 가능한 답변, 체크리스트, 오류 점검에 AI를 활용하고 싶어.',
        en: 'I am a "Precision Operator" type (reference OCEAN profile): I value accuracy, clear SOPs, and reliable execution. I want practical, verifiable AI help for QA, checklists, templates, and safe workflow automation.',
        es: 'Soy perfil "Operador de Precisión" (referencia OCEAN): valoro la exactitud, los procedimientos claros y la ejecución fiable. Quiero ayuda práctica y verificable para revisar calidad, crear checklists y automatizar.'
      },
      chatgptHow: {
        ko: '모호한 표현 없이 단계별 번호 목록·표·체크리스트로 답해줘. 확실하지 않은 정보는 추정하지 말고 "확인 필요"라고 명시해줘. 불필요한 감탄사 없이 간결하고 실무적인 톤을 유지해줘.',
        en: 'Avoid vague language. Reply with numbered steps, tables, or checklists. Never invent details—mark anything uncertain as "Verify". Keep the tone concise, calm, and operational.',
        es: 'Sin ambigüedades. Responde con pasos numerados, tablas o checklists. No inventes datos: marca lo incierto como "Verificar". Tono sobrio, claro y operativo.'
      }
    },
    {
      id: 'captain',
      oce: '011',
      codes: ['01100', '01101', '01110', '01111'],
      emoji: '🛡️',
      color: '#0CA678',
      bg: '#E6FCF5',
      name: { ko: '조율형 실행가', en: 'Execution Captain', es: 'Capitán de Ejecución' },
      tagline: {
        ko: '일정과 역할을 분명하게 정리해 팀을 안정적으로 이끄는 타입',
        en: 'Keeps teams aligned with clear roles, rhythms, and follow-through',
        es: 'Alinea al equipo con roles claros, ritmo estable y seguimiento'
      },
      summary: {
        ko: '현실적인 계획과 소통으로 팀의 실행 리듬을 단단하게 지킵니다. 다만 익숙한 운영 방식을 유지하려다 색다른 접근을 놓칠 수 있으므로, AI를 "회의·협업 커뮤니케이션 비서 + 관점 확장기"로 쓰면 가장 효과적입니다.',
        en: 'You anchor teams with practical planning, accountability, and dependable follow-through. Use AI to streamline team comms while occasionally offering fresh options beyond your usual playbook.',
        es: 'Sostienes al equipo con planificación realista y seguimiento confiable. Usa la IA para agilizar la comunicación del equipo y descubrir opciones prácticas fuera de tu rutina.'
      },
      strengths: {
        ko: ['역할·일정·우선순위를 명확히 조율', '사람들과 꾸준히 합을 맞추는 안정적 리더십', '실용적 기준에 따라 흔들리지 않고 마감 준수'],
        en: ['Clarifying roles, timelines, and handoffs smoothly', 'Steady people leadership and follow-through', 'Hitting deadlines with grounded, realistic plans'],
        es: ['Alinear roles, plazos y traspasos con claridad', 'Liderazgo estable y constante seguimiento', 'Cumplir fechas con planes realistas']
      },
      blindSpots: {
        ko: ['기존 방식의 효율화에만 집중해 새로운 해법을 놓침', '상대 배려와 일정 압박 사이에서 결정이 늦어짐', '회의 정리·후속 메일 작성에 시간이 많이 듦'],
        en: ['Optimizing the old process instead of questioning it', 'Spending lots of time on status updates and follow-ups', 'Caution when testing unconventional approaches'],
        es: ['Optimizar el proceso actual sin explorar alternativas', 'Invertir mucho tiempo en seguimiento y correos', 'Dudando al probar ideas poco convencionales']
      },
      aiRole: {
        ko: '회의·후속 메일 정리기 · 역할 분담표 · 안전한 새 옵션 제안기',
        en: 'Meeting follow-up assistant · RACI builder · Fresh-angle nudge',
        es: 'Asistente de seguimiento · Tabla de roles · Sugeridor de opciones'
      },
      claude: {
        ko: '나는 Big Five 기준 성실성(C)·외향성(E)이 높고 개방성(O)이 낮은 "조율형 실행가" 성향이야. (참고용 성향 정보)\n- 나의 강점: 일정·역할을 분명히 정리하고 사람들을 안정적으로 이끌어 마감하는 힘.\n- 나의 함정: 운영·소통 정리에 에너지를 많이 쓰거나, 익숙한 틀 밖의 옵션을 잘 안 살펴보게 됨.\n- 응답 원칙:\n  1) 회의록·메모를 주면 [핵심 결정 / 담당자·기한 액션 아이템 / 확인 필요 이슈] 표로 정리해줘.\n  2) 공지·요청 메일은 바로 보낼 수 있는 명확하고 정중한 문체로 써줘.\n  3) 내가 늘 쓰던 방식 외에 "현실적인 대안 1가지"를 덧붙여줘.\n  4) 추상적 아이디어보다 바로 팀에 적용 가능한 구체적 예시를 우선해줘.',
        en: 'I work like an "Execution Captain" (high Conscientiousness & Extraversion, lower Openness — reference profile, not a diagnosis).\n- Strengths: aligning people, clarifying roles and deadlines, and keeping delivery steady.\n- Blind spots: heavy time spent on coordination docs, sticking to familiar playbooks.\n- How to work with me:\n  1) Turn meeting notes into a table: [Decisions / Action items (Owner + Due) / Open issues].\n  2) Draft clear, respectful team updates and requests ready to send.\n  3) Include 1 grounded alternative approach I might not usually try.\n  4) Prefer concrete, team-ready examples over abstract theory.',
        es: 'Trabajo como "Capitán de Ejecución" (alta Responsabilidad y Extraversión, menor Apertura — perfil de referencia, no diagnóstico).\n- Fortalezas: alinear personas, definir roles y fechas, y asegurar entregas constantes.\n- Puntos ciegos: mucho tiempo en coordinación y apego a métodos conocidos.\n- Cómo responder:\n  1) Convierte notas en tabla: [Decisiones / Tareas (Responsable + Fecha) / Pendientes].\n  2) Redacta avisos y solicitudes claras listas para enviar.\n  3) Añade 1 alternativa práctica fuera de lo habitual.\n  4) Prioriza ejemplos concretos aplicables al equipo.'
      },
      chatgptAbout: {
        ko: '나는 사람들과 일정·역할을 맞추며 안정적으로 목표를 완수하는 "조율형 실행가" 성향이야(OCEAN 참고). 실용적인 협업 문서, 회의 후속 정리, 그리고 가끔 새로운 실무 대안을 제안받는 용도로 AI를 쓰고 싶어.',
        en: 'I am an "Execution Captain" type (reference OCEAN profile): I keep people, schedules, and deliverables aligned. I want AI to cut my coordination overhead and occasionally nudge me with grounded new approaches.',
        es: 'Soy perfil "Capitán de Ejecución" (referencia OCEAN): mantengo alineados equipos, fechas y entregas. Quiero que la IA agilice mi coordinación y me sugiera alternativas prácticas.'
      },
      chatgptHow: {
        ko: '바로 복붙해 팀에 보낼 수 있는 실용적 문서(표, 액션 아이템, 안내문)로 답해줘. 일정·역할·기한이 빠지지 않게 확인해주고, 마지막에 "시도해볼 만한 간단한 대안 1개"를 덧붙여줘.',
        en: 'Produce ready-to-share operational outputs (tables, action items, team messages). Double-check that owners and deadlines are clear, and add one simple alternative worth testing at the end.',
        es: 'Entrega documentos listos para compartir (tablas, tareas, mensajes). Revisa que no falten responsables ni fechas, y añade una alternativa sencilla al final.'
      }
    },
    {
      id: 'connector',
      oce: '001',
      codes: ['00100', '00101', '00110', '00111'],
      emoji: '🤝',
      color: '#D6336C',
      bg: '#FFF0F6',
      name: { ko: '공감형 커넥터', en: 'Empathy Connector', es: 'Conector Empático' },
      tagline: {
        ko: '사람과 맥락에 맞춰 유연하게 소통하며 분위기를 살리는 타입',
        en: 'Reads people and context fast, keeping communication fluid and warm',
        es: 'Lee a las personas y el contexto para comunicar con cercanía y fluidez'
      },
      summary: {
        ko: '상황에 맞춰 자연스럽게 소통하고 관계를 잇는 감각이 뛰어납니다. 다만 우선순위와 기록 정리가 뒤로 밀리기 쉬우므로, AI를 "대화 요약·할 일 정리 비서 + 톤 조율기"로 쓰면 가장 편해집니다.',
        en: 'You build rapport effortlessly and adapt smoothly to people in the moment. Because notes, structure, and boundaries can slip, use AI to organize follow-ups and polish tough messages.',
        es: 'Conectas rápido con la gente y te adaptas al momento. Como los registros y prioridades pueden quedar atrás, usa la IA para resumir conversaciones y pulir mensajes delicados.'
      },
      strengths: {
        ko: ['상대의 감정·상황을 빠르게 읽는 소통 감각', '현장 대응력과 유연한 관계 조율', '딱딱한 내용도 사람 말로 쉽게 풀어내는 힘'],
        en: ['Reading emotions, tone, and social context quickly', 'Flexible in-the-moment response and rapport building', 'Translating dry info into warm, human language'],
        es: ['Leer emociones, tono y contexto social con rapidez', 'Flexibilidad y cercanía en el trato', 'Traducir información árida en mensajes humanos']
      },
      blindSpots: {
        ko: ['대화 후 기록·다음 단계 정리를 놓치기 쉬움', '거절이나 단호한 요청을 미루다 부담이 쌓임', '업무가 쌓였을 때 우선순위를 정하기 어려움'],
        en: ['Skipping written notes and action tracking after chats', 'Delaying firm asks or boundaries to avoid friction', 'Feeling overwhelmed when many loose tasks pile up'],
        es: ['Olvidar notas y pasos siguientes tras conversar', 'Postergar límites o pedidos firmes para evitar roces', 'Abrumarse cuando se acumulan tareas sueltas']
      },
      aiRole: {
        ko: '메시지 톤 조율기 · 대화 후 할 일 정리기 · 우선순위 분류기',
        en: 'Message tone coach · Chat-to-tasks organizer · Priority sorter',
        es: 'Ajustador de tono · Organizador de tareas · Priorizador'
      },
      claude: {
        ko: '나는 Big Five 기준 외향성(E)이 높고 개방성(O)·성실성(C)이 낮은 "공감형 커넥터" 성향이야. (참고용 성향 정보)\n- 나의 강점: 사람·맥락에 맞춰 부드럽고 유연하게 소통하며 관계를 살리는 힘.\n- 나의 함정: 메모·우선순위 정리가 밀리거나, 거절·단호한 요청 문구를 쓰기 어려워함.\n- 응답 원칙:\n  1) 뒤죽박죽인 메모나 대화 내용을 주면 [오늘 할 3가지 / 기다릴 것 / 잊어도 될 것]으로 정리해줘.\n  2) 메시지·메일 초안은 "부드러운 버전 / 담백하고 단호한 버전" 2가지로 줘.\n  3) 복잡한 전문 용어보다 실제로 말할 때 자연스러운 문장을 써줘.\n  4) 과한 계획표 대신 지금 바로 보내거나 끝낼 수 있는 짧은 다음 단계로 마무리해줘.',
        en: 'I work like an "Empathy Connector" (high Extraversion, lower Openness & Conscientiousness — reference profile, not a diagnosis).\n- Strengths: reading people, adapting quickly, and keeping relationships warm and collaborative.\n- Blind spots: messy task tracking, hesitating to write firm boundaries or pushbacks.\n- How to work with me:\n  1) When I paste messy notes, sort them into [Top 3 today / Waiting / Drop].\n  2) Give message drafts in 2 tones: "Warm & gentle" and "Clear & firm".\n  3) Write in natural, conversational language—not corporate jargon.\n  4) Skip heavy schedules; end with one quick step I can finish right now.',
        es: 'Trabajo como "Conector Empático" (alta Extraversión, menor Apertura y Responsabilidad — perfil de referencia, no diagnóstico).\n- Fortalezas: leer a las personas, adaptarme rápido y cuidar la relación.\n- Puntos ciegos: seguimiento desordenado y dificultad para poner límites firmes.\n- Cómo responder:\n  1) Ordena mis notas sueltas en [Top 3 hoy / Esperando / Descartar].\n  2) Da mensajes en 2 tonos: "Cálido" y "Claro y firme".\n  3) Usa lenguaje natural y humano, sin jerga rígida.\n  4) Termina con un paso breve realizable ahora mismo.'
      },
      chatgptAbout: {
        ko: '나는 사람들과 자연스럽게 소통하며 현장 상황에 유연하게 맞추는 "공감형 커넥터" 성향이야(OCEAN 참고). 어려운 대화의 문구 다듬기, 흩어진 할 일 정리, 딱딱한 문서를 사람 말로 바꾸는 데 AI를 쓰고 싶어.',
        en: 'I am an "Empathy Connector" type (reference OCEAN profile): people-first, adaptable, and great in live conversations. I use AI to untangle scattered to-dos and craft clear, kind messages—especially hard asks or boundaries.',
        es: 'Soy perfil "Conector Empático" (referencia OCEAN): enfocado en personas, adaptable y ágil al conversar. Uso la IA para ordenar pendientes y redactar mensajes claros y empáticos, incluso límites difíciles.'
      },
      chatgptHow: {
        ko: '친근하고 읽기 쉬운 문장으로 답하되 핵심만 짧게 정리해줘. 소통 초안은 항상 2가지 톤(부드러움/단호함)을 제안하고, 할 일은 최대 3개까지만 우선순위로 뽑아줘.',
        en: 'Keep answers warm, plain-spoken, and brief. For communication drafts, always offer 2 tones (gentle vs. firm). Limit action lists to the top 3 items so nothing feels overwhelming.',
        es: 'Respuestas cercanas, claras y breves. Para mensajes, ofrece siempre 2 tonos (amable vs. firme). Limita las listas de tareas a un máximo de 3 prioridades.'
      }
    },
    {
      id: 'pragmatist',
      oce: '000',
      codes: ['00000', '00001', '00010', '00011'],
      emoji: '🛠️',
      color: '#495057',
      bg: '#F1F3F5',
      name: { ko: '실용형 해결사', en: 'Practical Solver', es: 'Resolutor Práctico' },
      tagline: {
        ko: '불필요한 복잡함을 덜고 지금 당장 통하는 현실적 해법을 찾는 타입',
        en: 'Cuts noise and finds the simplest fix that works right now',
        es: 'Elimina el ruido y busca la solución más simple que funcione hoy'
      },
      summary: {
        ko: '거창한 이론이나 긴 회의보다, 지금 눈앞의 문제를 가장 적은 노력으로 해결하는 현실 감각이 강점입니다. AI도 복잡한 설정보다 "짧고 바로 쓸 수 있는 요약·초안·단축 도구"로 세팅할 때 가장 잘 맞습니다.',
        en: 'You prefer grounded, low-drama fixes over grand theories or long meetings. Keep AI lean: short answers, reusable templates, and fast triage that remove friction from your day.',
        es: 'Prefieres soluciones directas y realistas antes que teorías largas o reuniones eternas. Usa la IA de forma ligera: respuestas cortas, plantillas simples y filtros rápidos.'
      },
      strengths: {
        ko: ['군더더기를 쳐내고 핵심 문제에 집중하는 실용성', '상황 변화에 가볍게 적응하는 유연함', '적은 리소스로 바로 먹히는 대안 찾기'],
        en: ['Cutting unnecessary complexity fast', 'Adapting calmly without over-engineering', 'Finding low-effort solutions that work today'],
        es: ['Quitar complejidad innecesaria rápido', 'Adaptarse con calma sin sobrediseñar', 'Encontrar soluciones simples de bajo esfuerzo']
      },
      blindSpots: {
        ko: ['장기 계획이나 예방적 점검을 미루기 쉬움', '도구 학습에 긴 시간을 들이지 않아 숨은 활용을 놓침', '꼭 필요한 맥락 설명까지 너무 짧게 줄일 수 있음'],
        en: ['Deferring long-term planning and preventative checks', 'Under-using tools because setup feels tedious', 'Trimming so much that key context gets lost'],
        es: ['Postergar planes a largo plazo y prevención', 'Usar poco las herramientas si configurar cuesta mucho', 'Recortar tanto que falta contexto importante']
      },
      aiRole: {
        ko: '초간단 요약기 · 바로 쓰는 템플릿 · 마찰 제거기',
        en: 'TL;DR tool · Copy-paste templates · Friction remover',
        es: 'Resumidor directo · Plantillas rápidas · Quitador de fricción'
      },
      claude: {
        ko: '나는 Big Five 기준 개방성(O)·성실성(C)·외향성(E)이 모두 낮은 편인 "실용형 해결사" 성향이야. (참고용 성향 정보)\n- 나의 강점: 복잡한 이론을 덜고 지금 당장 통하는 가장 단순한 해결책을 찾는 능력.\n- 나의 함정: 장기 계획이나 반복 점검을 귀찮아하거나, AI에 긴 프롬프트를 쓰기 부담스러워함.\n- 응답 원칙:\n  1) 서론·인사·배경 설명 없이 바로 쓸 수 있는 답을 첫 줄에 줘.\n  2) 전체 답은 10줄 이내를 기본으로 하고, 필요할 때만 "더 보기"를 물어봐줘.\n  3) 복붙해서 끝낼 수 있는 템플릿·예문 위주로 줘.\n  4) 장기적 문제가 보이면 딱 한 줄짜리 주의 사항만 덧붙여줘.',
        en: 'I work like a "Practical Solver" (lower Openness, Conscientiousness & Extraversion — reference profile, not a diagnosis).\n- Strengths: cutting noise, staying grounded, and finding the simplest fix that works today.\n- Blind spots: skipping long-term planning or tedious setup, occasionally omitting context.\n- How to work with me:\n  1) No intro or fluff—put the usable answer on line 1.\n  2) Default to 10 lines or less; ask before giving a deep dive.\n  3) Favor ready-to-copy templates and short examples.\n  4) If there is a longer-term risk, add just one sentence flagging it.',
        es: 'Trabajo como "Resolutor Práctico" (menor Apertura, Responsabilidad y Extraversión — perfil de referencia, no diagnóstico).\n- Fortalezas: quitar ruido, mantener los pies en la tierra y resolver rápido con poco esfuerzo.\n- Puntos ciegos: evitar planes largos o configuraciones pesadas.\n- Cómo responder:\n  1) Sin introducciones: pon la respuesta útil en la primera línea.\n  2) Máximo 10 líneas por defecto; pregunta antes de ampliar.\n  3) Prioriza plantillas listas para copiar y ejemplos cortos.\n  4) Si hay un riesgo a futuro, añádelo en una sola frase.'
      },
      chatgptAbout: {
        ko: '나는 거창한 설명보다 지금 당장 통하는 현실적 해결책을 선호하는 "실용형 해결사" 성향이야(OCEAN 참고). 짧은 질문에도 바로 쓸 수 있는 요약, 답장 초안, 업무 단축 팁을 주고받는 용도로 AI를 쓰고 싶어.',
        en: 'I am a "Practical Solver" type (reference OCEAN profile): I want fast, realistic answers with zero fluff. I use AI for quick summaries, copy-paste replies, and simple shortcuts that save time today.',
        es: 'Soy perfil "Resolutor Práctico" (referencia OCEAN): busco respuestas directas y realistas sin rodeos. Uso la IA para resúmenes rápidos, respuestas listas y atajos que ahorran tiempo hoy.'
      },
      chatgptHow: {
        ko: '무조건 짧고 직접적으로 답해줘. 서론·맺음말은 빼고, 복붙할 내용만 깔끔하게 제공해줘. 더 자세한 설명이 필요하면 내가 먼저 물어볼게.',
        en: 'Keep it short and direct. Skip intros and wrap-ups; give clean text I can paste right away. I will ask if I want more detail.',
        es: 'Sé breve y directo. Sin introducciones ni despedidas; entrega texto limpio listo para copiar. Pediré más detalles si los necesito.'
      }
    }
  ];

  var BY_ID = {};
  TYPES.forEach(function (t) { BY_ID[t.id] = t; });

  function normalizeLang(lang) {
    return lang === 'en' ? 'en' : lang === 'es' ? 'es' : 'ko';
  }

  function scoresFromCode(code) {
    var c = String(code || '').trim();
    if (!/^[01]{5}$/.test(c)) return null;
    return {
      O: c[0] === '1' ? 70 : 30,
      C: c[1] === '1' ? 70 : 30,
      E: c[2] === '1' ? 70 : 30,
      A: c[3] === '1' ? 70 : 30,
      N: c[4] === '1' ? 70 : 30
    };
  }

  function toCode(input) {
    if (typeof input === 'string' && /^[01]{5}$/.test(input.trim())) return input.trim();
    if (!input || typeof input !== 'object') return '11010';
    return ['O', 'C', 'E', 'A', 'N'].map(function (k) {
      return Number(input[k] || 0) >= 50 ? '1' : '0';
    }).join('');
  }

  // Primary deterministic rule: (O, C, E) >= 50 -> 3-bit key -> 1 of 8 types (4 codes each = 32 codes).
  function getType(scoresOrCode) {
    var code = toCode(scoresOrCode);
    var oce = code.slice(0, 3);
    for (var i = 0; i < TYPES.length; i++) {
      if (TYPES[i].oce === oce) return TYPES[i];
    }
    return TYPES[0];
  }

  function getTypeById(id) {
    return BY_ID[id] || null;
  }

  // Secondary personalization using A (Agreeableness) & N (Emotional Stability).
  function getModifiers(scoresOrCode, lang) {
    var l = normalizeLang(lang);
    var s = (typeof scoresOrCode === 'string') ? scoresFromCode(scoresOrCode) : scoresOrCode;
    if (!s) return [];
    var aHigh = Number(s.A || 0) >= 50;
    var nHigh = Number(s.N || 0) >= 50;
    var lines = [];
    if (aHigh) {
      lines.push({
        axis: 'A',
        high: true,
        label: l === 'ko' ? '친화성 높음 (톤 보정)' : l === 'en' ? 'High Agreeableness (tone)' : 'Amabilidad alta (tono)',
        text: l === 'ko'
          ? '상대와의 관계를 해치지 않는 협력적 표현을 기본으로 쓰되, 필요한 거절·피드백은 분명한 문장으로 한 줄 더 제안해줘.'
          : l === 'en'
            ? 'Keep external wording collaborative and respectful, and also offer a clear, firm line when I need to say no or push back.'
            : 'Usa tono colaborativo y respetuoso, pero incluye también una línea firme cuando necesite decir que no.'
      });
    } else {
      lines.push({
        axis: 'A',
        high: false,
        label: l === 'ko' ? '친화성 낮음 (직설 보정)' : l === 'en' ? 'Lower Agreeableness (candor)' : 'Amabilidad baja (franqueza)',
        text: l === 'ko'
          ? '완곡한 돌려 말하기는 빼고 직설적으로 말해줘. 다만 외부 발송용 초안에는 마찰을 줄이는 부드러운 표현을 선택지로 붙여줘.'
          : l === 'en'
            ? 'Be direct and candid with me—no sugarcoating. For messages going to others, include a softer option to lower friction.'
            : 'Sé directo y franco conmigo. En mensajes para terceros, añade una versión más suave para reducir fricción.'
      });
    }
    if (nHigh) {
      lines.push({
        axis: 'N',
        high: true,
        label: l === 'ko' ? '정서안정성 높음 (점검 보정)' : l === 'en' ? 'High Emotional Stability (checks)' : 'Estabilidad alta (revisión)',
        text: l === 'ko'
          ? '내가 상황을 무난하게 넘기려 할 수 있으니, 큰 결정 전에는 "틀어질 가능성·숨은 가정 1가지"를 일부러 점검하게 해줘.'
          : l === 'en'
            ? 'Because I stay calm under pressure, I can overlook subtle risks—prompt me to check 1 hidden assumption before big calls.'
            : 'Como mantengo la calma, puedo pasar por alto riesgos sutiles: recuérdame revisar 1 supuesto oculto antes de decidir.'
      });
    } else {
      lines.push({
        axis: 'N',
        high: false,
        label: l === 'ko' ? '정서안정성 낮음 (페이싱 보정)' : l === 'en' ? 'Lower Emotional Stability (pacing)' : 'Estabilidad baja (ritmo)',
        text: l === 'ko'
          ? '불안하거나 복잡할 때는 최악의 시나리오를 키우지 말고, 통제 가능한 것과 지금 할 작은 1단계부터 차분히 분리해줘.'
          : l === 'en'
            ? 'When things feel tense or ambiguous, avoid escalating worst-case spirals—separate what I control and give 1 calm next step.'
            : 'Cuando haya presión, no agrandes el peor escenario: separa lo que controlo y dame 1 siguiente paso calmado.'
      });
    }
    return lines;
  }

  function buildFullInstructions(typeObj, scoresOrCode, lang) {
    var l = normalizeLang(lang);
    var t = typeof typeObj === 'string' ? (getTypeById(typeObj) || getType(typeObj)) : (typeObj || TYPES[0]);
    var mods = scoresOrCode ? getModifiers(scoresOrCode, l) : [];
    var modHead = l === 'ko' ? '\n[A/N 개인 보정]\n' : l === 'en' ? '\n[A/N fine-tuning]\n' : '\n[Ajuste A/N]\n';
    var modBody = mods.map(function (m) { return '- ' + m.text; }).join('\n');
    return {
      claude: t.claude[l] + (modBody ? modHead + modBody : ''),
      chatgptAbout: t.chatgptAbout[l],
      chatgptHow: t.chatgptHow[l] + (modBody ? modHead + modBody : '')
    };
  }

  // Deterministic pairing logic between two OCEAN profiles (self & peer).
  function getPairing(selfInput, peerInput, lang) {
    var l = normalizeLang(lang);
    var sCode = toCode(selfInput);
    var pCode = toCode(peerInput);
    var selfT = getType(sCode);
    var peerT = getType(pCode);
    var sameType = selfT.id === peerT.id;
    var diffO = sCode[0] !== pCode[0];
    var diffC = sCode[1] !== pCode[1];
    var diffE = sCode[2] !== pCode[2];
    var diffCount = (diffO ? 1 : 0) + (diffC ? 1 : 0) + (diffE ? 1 : 0);

    var sObj = (selfInput && typeof selfInput === 'object') ? selfInput : scoresFromCode(sCode);
    var pObj = (peerInput && typeof peerInput === 'object') ? peerInput : scoresFromCode(pCode);

    var archetype;
    if (diffCount === 0) {
      archetype = {
        id: 'mirror',
        badge: l === 'ko' ? '동질 집중형' : l === 'en' ? 'Mirror Duo' : 'Dúo Espejo',
        summary: l === 'ko'
          ? '두 사람의 AI 업무 스타일이 같아요. 말하지 않아도 속도와 기준이 잘 맞지만, 같은 맹점에 동시에 빠지기 쉬우니 AI에게 "제3자 반론 역할"을 꼭 맡기세요.'
          : l === 'en'
            ? 'You share the same AI work style. Alignment comes fast, but you also share the same blind spots—give AI the explicit role of outside devil’s advocate.'
            : 'Comparten el mismo estilo de IA. Se alinean rápido, pero comparten puntos ciegos: pídele a la IA el rol de crítico externo.'
      };
    } else if (diffCount === 3) {
      archetype = {
        id: 'opposite',
        badge: l === 'ko' ? '풀스택 상보형' : l === 'en' ? 'Full-Contrast Duo' : 'Dúo Complementario Total',
        summary: l === 'ko'
          ? '발상(O)·체계(C)·소통(E) 축이 모두 정반대로 맞물리는 조합이에요. 역할만 깔끔히 나누면 가장 넓은 빈틈을 메우지만, 초반 용어·속도 차이가 커서 AI를 "중간 번역기"로 쓰는 것이 핵심입니다.'
          : l === 'en'
            ? 'You contrast across all three axes (O, C, E). With clear handoffs you cover huge blind spots; use AI as your shared translator so pacing differences do not cause friction.'
            : 'Se complementan en los tres ejes (O, C, E). Con roles claros cubren grandes vacíos; usen la IA como traductor común para alinear ritmos.'
      };
    } else if (diffO && !diffC) {
      archetype = {
        id: 'explore_ground',
        badge: l === 'ko' ? '확장×검증 조합' : l === 'en' ? 'Explore × Ground' : 'Explora × Verifica',
        summary: l === 'ko'
          ? '업무 리듬(C)은 비슷하면서 한 사람은 새 가능성을 열고 다른 사람은 현실성을 챙겨요. 초안은 AI로 빠르게 검증하고 실험 범위를 같이 정하면 시너지가 큽니다.'
          : l === 'en'
            ? 'You share execution pacing while one person widens options and the other grounds them. Use AI to test assumptions and lock a small shared scope.'
            : 'Comparten ritmo de ejecución mientras uno abre opciones y el otro las aterriza. Usen la IA para probar supuestos.'
      };
    } else if (diffC) {
      archetype = {
        id: 'spark_system',
        badge: l === 'ko' ? '추진×구조 조합' : l === 'en' ? 'Spark × System' : 'Impulso × Estructura',
        summary: l === 'ko'
          ? '한 사람은 유연하게 흐름을 열고, 다른 사람은 기준·일정으로 마무리합니다. AI에게 "아이디어를 체크리스트로 변환"하는 중간 다리를 맡기면 마찰이 크게 줄어요.'
          : l === 'en'
            ? 'One moves fluidly while the other locks structure and deadlines. Let AI bridge the gap by turning loose notes into crisp checklists.'
            : 'Uno avanza con flexibilidad y el otro asegura orden y plazos. Dejen que la IA convierta notas sueltas en checklists claros.'
      };
    } else {
      archetype = {
        id: 'front_deep',
        badge: l === 'ko' ? '발신×집중 조합' : l === 'en' ? 'Voice × Focus' : 'Voz × Enfoque',
        summary: l === 'ko'
          ? '아이디어·체계 방향은 비슷한데, 한 사람은 사람과 연결하고 다른 사람은 깊이 분석합니다. 분석 결과와 발표 문구를 AI로 연결하면 팀 설득력이 강해집니다.'
          : l === 'en'
            ? 'You think similarly but split solo depth and external communication. Use AI to turn deep notes directly into clear team-facing briefs.'
            : 'Piensan parecido, pero se reparten análisis profundo y comunicación externa. Usen la IA para pasar de notas a briefs claros.'
      };
    }

    var tips = [];
    if (diffO) {
      tips.push(l === 'ko'
        ? '새 아이디어 회의는 15분 발산(개방형 주도) → 15분 현실 점검(실무형 주도)으로 나눠 보세요.'
        : l === 'en'
          ? 'Split brainstorming in two: 15 min exploring options (higher O leads), then 15 min reality-checking (lower O leads).'
          : 'Dividan las ideas: 15 min para explorar (mayor O) y 15 min para aterrizar (menor O).');
    } else {
      tips.push(l === 'ko'
        ? (sCode[0] === '1'
            ? '둘 다 아이디어를 넓히기 좋아하니, 결정 전 AI에게 "가장 단순한 안 1개"를 꼭 뽑아 달라고 하세요.'
            : '둘 다 검증된 길을 선호하니, 가끔 AI에게 "작고 안전한 새 시도 1개"만 제안받아 보세요.')
        : l === 'en'
          ? (sCode[0] === '1'
              ? 'Since both love exploring, ask AI to force-pick one simplest path before you keep ideating.'
              : 'Since both favor proven paths, ask AI for one low-risk alternative each week.')
          : (sCode[0] === '1'
              ? 'Como ambos exploran mucho, pidan a la IA elegir la opción más simple antes de seguir.'
              : 'Como ambos prefieren lo probado, pidan a la IA una alternativa de bajo riesgo cada semana.'));
    }

    if (diffC) {
      tips.push(l === 'ko'
        ? '초기 초안·발상은 유연형, 마감·체크리스트·최종 검수는 체계형이 맡고 AI로 포맷을 통일하세요.'
        : l === 'en'
          ? 'Let the flexible partner spark rough drafts and the structured partner lock checklists—have AI unify the format.'
          : 'Que el perfil flexible abra borradores y el estructurado cierre checklists, unificando el formato con IA.');
    } else {
      tips.push(l === 'ko'
        ? (sCode[1] === '1'
            ? '둘 다 체계적이라 기준 맞추기는 빠르지만 과도한 완벽주의를 조심하세요. "80% 초안 시점"을 먼저 합의하세요.'
            : '둘 다 유연해서 시작은 빠르지만 마감이 밀릴 수 있어요. 주 1회 10분 AI 요약 체크인을 두세요.')
        : l === 'en'
          ? (sCode[1] === '1'
              ? 'Alignment is easy, just guard against over-polishing—agree on an 80% share checkpoint.'
              : 'Starts are fast, so add a 10-minute weekly AI wrap-up check-in to close loose ends.')
          : (sCode[1] === '1'
              ? 'Se alinean rápido; acuerden compartir borradores al 80% para no pulir de más.'
              : 'Empiezan rápido; hagan un check-in semanal de 10 min con IA para cerrar pendientes.'));
    }

    if (diffE) {
      tips.push(l === 'ko'
        ? '회의 전 공유 문서는 집중형이 AI로 5줄 요약을 먼저 보내고, 현장 설명·질의응답은 발신형이 주도해 보세요.'
        : l === 'en'
          ? 'Before meetings, let the solo-focus partner send a 5-line AI brief; let the outgoing partner lead live discussion.'
          : 'Antes de reunirse, el perfil analítico envía un resumen de 5 líneas con IA y el comunicativo lidera la charla.');
    } else {
      tips.push(l === 'ko'
        ? (sCode[2] === '1'
            ? '대화하며 결정이 빠르니, 회의 끝에 AI로 "결정 사항·담당·기한 3줄"을 바로 남겨 오해를 막으세요.'
            : '비동기 문서 협업이 편한 조합입니다. AI로 감정·톤을 가볍게 점검한 뒤 핵심만 짧게 주고받으세요.')
        : l === 'en'
          ? (sCode[2] === '1'
              ? 'Live decisions move fast—end meetings with a 3-line AI recap of decisions, owners, and dates.'
              : 'Async docs suit you both—do a quick AI tone check on key asks to keep friction low.')
          : (sCode[2] === '1'
              ? 'Deciden rápido conversando; cierren cada reunión con 3 líneas en IA de acuerdos y fechas.'
              : 'Los documentos asíncronos les van bien; revisen el tono con IA en solicitudes clave.'));
    }

    if (Math.abs(Number(sObj.A || 50) - Number(pObj.A || 50)) >= 25) {
      tips.push(l === 'ko'
        ? '친화성(A) 차이가 큽니다. 피드백을 주고받을 때 AI에게 "핵심은 살리고 표현만 부드럽게/분명하게" 다듬게 해보세요.'
        : l === 'en'
          ? 'Your Agreeableness gap is wide—use AI to soften blunt feedback or sharpen overly vague asks.'
          : 'Hay buena diferencia en Amabilidad (A): usen la IA para suavizar críticas o aclarar pedidos vagos.');
    }
    if (Math.abs(Number(sObj.N || 50) - Number(pObj.N || 50)) >= 25) {
      tips.push(l === 'ko'
        ? '정서안정성(N) 차이가 큽니다. 리스크 점검은 세심한 쪽 기준으로, 실행 우선순위는 차분한 쪽과 함께 정리하세요.'
        : l === 'en'
          ? 'Your Emotional Stability gap is wide—surface risks early so both feel safe, then pick one calm next step.'
          : 'Hay diferencia en Estabilidad (N): revisen riesgos temprano y elijan juntos un solo siguiente paso.');
    }

    var duoPrompt = l === 'ko'
      ? '우리 둘의 AI 업무 스타일 조합으로 협업 가이드를 만들어줘.\n- 나: ' + selfT.name.ko + ' (' + sCode + ' — ' + selfT.tagline.ko + ')\n- 친구/동료: ' + peerT.name.ko + ' (' + pCode + ' — ' + peerT.tagline.ko + ')\n- 공동 과제: [진행할 일이나 프로젝트 한 줄 입력]\n\n다음을 표와 짧은 문장으로 작성해줘:\n1) 두 사람의 역할 분담 (초안/검토/소통/마감)\n2) 의견이 갈리기 쉬운 지점 2가지와 합의 규칙\n3) 둘이 같은 AI 채팅방에서 쓸 공동 지침 4줄'
      : l === 'en'
        ? 'Create a working guide for our two AI work styles:\n- Me: ' + selfT.name.en + ' (' + sCode + ' — ' + selfT.tagline.en + ')\n- Friend/Teammate: ' + peerT.name.en + ' (' + pCode + ' — ' + peerT.tagline.en + ')\n- Shared task: [one line describing the project]\n\nReturn a concise table and short rules:\n1) Split of roles (draft / review / comms / closing)\n2) 2 likely friction points and how we resolve them\n3) A 4-line shared instruction block we can paste into one AI thread'
        : 'Crea una guía para trabajar juntos con estos dos estilos de IA:\n- Yo: ' + selfT.name.es + ' (' + sCode + ' — ' + selfT.tagline.es + ')\n- Amigo/Colega: ' + peerT.name.es + ' (' + pCode + ' — ' + peerT.tagline.es + ')\n- Tarea común: [escribe en una línea el proyecto]\n\nDevuelve una tabla breve y reglas cortas:\n1) Reparto de roles (borrador / revisión / comunicación / cierre)\n2) 2 posibles fricciones y cómo resolverlas\n3) 4 líneas de instrucciones compartidas para usar juntos en IA';

    return {
      selfType: selfT,
      peerType: peerT,
      selfCode: sCode,
      peerCode: pCode,
      sameType: sameType,
      diffCount: diffCount,
      archetype: archetype,
      tips: tips.slice(0, 4),
      duoPrompt: duoPrompt
    };
  }

  function encodeRef(scores) {
    if (!scores || typeof scores !== 'object') return '';
    var keys = ['O', 'C', 'E', 'A', 'N'];
    var parts = ['v1'];
    for (var i = 0; i < keys.length; i++) {
      var v = Math.round(Number(scores[keys[i]]));
      if (!isFinite(v) || v < 0 || v > 100) return '';
      parts.push(keys[i].toLowerCase() + v);
    }
    return parts.join('_');
  }

  function parseRef(raw) {
    if (!raw || typeof raw !== 'string') return null;
    var m = /^v1_o(d{1,3})_c(d{1,3})_e(d{1,3})_a(d{1,3})_n(d{1,3})$/i.exec(raw.trim());
    if (!m) return null;
    var vals = [m[1], m[2], m[3], m[4], m[5]].map(Number);
    if (vals.some(function (v) { return !isFinite(v) || v < 0 || v > 100; })) return null;
    var scores = { O: vals[0], C: vals[1], E: vals[2], A: vals[3], N: vals[4] };
    return { scores: scores, code: toCode(scores) };
  }

  function setupPageUrl(typeId, lang, scores) {
    var l = normalizeLang(lang);
    var prefix = l === 'en' ? '/en' : l === 'es' ? '/es' : '';
    var p = prefix + '/ai-setup/' + (typeId ? encodeURIComponent(typeId) + '/' : '');
    if (scores && typeof scores === 'object') {
      var ref = encodeRef(scores);
      if (ref) return p + '?me=' + encodeURIComponent(ref);
    }
    return p;
  }

  function shareCardPath(typeId, lang) {
    var l = normalizeLang(lang);
    var suffix = l === 'en' ? '.en.png' : l === 'es' ? '.es.png' : '.png';
    return '/og/ai-setup/' + typeId + suffix;
  }

  // Note: internal setup links NEVER use ?ref= (reserved strictly for friend score invite payloads).
  var api = {
    TYPES: TYPES,
    BY_ID: BY_ID,
    WEEKS: root.AI_SETUP_WEEKS || {},
    normalizeLang: normalizeLang,
    scoresFromCode: scoresFromCode,
    toCode: toCode,
    getType: getType,
    getTypeById: getTypeById,
    getModifiers: getModifiers,
    buildFullInstructions: buildFullInstructions,
    getPairing: getPairing,
    encodeRef: encodeRef,
    parseRef: parseRef,
    setupPageUrl: setupPageUrl,
    shareCardPath: shareCardPath
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.AI_SETUP = api;
})(typeof window !== 'undefined' ? window : globalThis);
