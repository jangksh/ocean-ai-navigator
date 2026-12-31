/* 결과 화면 '내 직업에 맞는 AI' 데이터. 직업군 15개 × 할 일 4개, 한국어·영어·스페인어.
   t(도구, 성향, ko, en, es)  각 언어 = [할 일, 쓰는 법, 복사해 쓸 문장]
   성향: 'O+' = 개방성이 높을수록 먼저 보여 준다, 'E-' = 외향성이 낮을수록 먼저. (편집 기준이며 측정값이 아니다)
   도구 이름·주소가 바뀌면 TOOLS 를 고친다. 문장의 [ ] 는 사용자가 채우는 칸. */
(function () {
  var TOOLS = {
    'ChatGPT': 'https://chatgpt.com/', 'Claude': 'https://claude.ai/', 'Gemini': 'https://gemini.google.com/',
    'Perplexity': 'https://www.perplexity.ai/', 'Gemini Notebook': 'https://notebooklm.google.com/',
    'Microsoft 365 Copilot': 'https://www.microsoft.com/microsoft-365-copilot', 'Notion AI': 'https://www.notion.com/product/ai',
    'Canva': 'https://www.canva.com/', 'Gamma': 'https://gamma.app/', 'Quizlet': 'https://quizlet.com/', 'Elicit': 'https://elicit.com/',
    'MagicSchool': 'https://www.magicschool.ai/', 'Zapier': 'https://zapier.com/', 'Cursor': 'https://cursor.com/',
    'GitHub Copilot': 'https://github.com/features/copilot', 'Midjourney': 'https://www.midjourney.com/',
    'Adobe Firefly': 'https://firefly.adobe.com/', 'Figma': 'https://www.figma.com/ai/', 'Runway': 'https://runwayml.com/',
    'HubSpot': 'https://www.hubspot.com/', 'Otter.ai': 'https://otter.ai/', 'Autodesk Fusion': 'https://www.autodesk.com/products/fusion-360/',
    'Claude Code': 'https://claude.com/product/claude-code'
  };
  function t(tool, fit, ko, en, es) { return { tool: tool, fit: fit, ko: ko, en: en, es: es }; }
  function w(ko, en, es) { return { ko: ko, en: en, es: es }; }

  var J = {
    1: { teen: true,
      warn: w('숙제를 대신 쓰게 하지 말고 이해하는 데 쓰세요. 학교 규칙과 서비스별 나이 제한을 먼저 확인하고, 이름·학교·연락처는 넣지 마세요.',
        'Use it to understand, not to write your homework. Check your school’s rules and each service’s age limit first, and leave out your name, school and contact details.',
        'Úsala para entender, no para que te haga la tarea. Revisa antes las reglas de tu escuela y la edad mínima de cada servicio, y no escribas tu nombre, escuela ni datos de contacto.'),
      tasks: [
        t('Gemini Notebook', 'C+', ['시험 범위 정리하기', '교과서 필기나 프린트를 올리면 그 자료 안에서만 답합니다. 틀린 답이 섞일 위험이 줄어듭니다.', '이 자료에서 시험에 나올 만한 핵심 10개를 뽑고, 각각 한 문장으로 설명해 줘. 헷갈리기 쉬운 것은 따로 표시해 줘.'],
          ['Get ready for a test', 'Upload your notes or handouts. It answers from those pages, so you get fewer made-up answers.', 'Pull the 10 ideas most likely to be on the test from these notes. Explain each in one sentence and mark the ones people mix up.'],
          ['Prepararte para un examen', 'Sube tus apuntes. Responde a partir de esas páginas, así que inventa menos.', 'Saca de estos apuntes las 10 ideas que más probablemente entren en el examen. Explica cada una en una frase y marca las que se suelen confundir.']),
        t('Gemini', 'O+', ['어려운 개념 이해하기', '답만 묻지 말고 “왜?”를 세 번 물어보세요. 이해가 안 된 부분을 그대로 말하면 됩니다.', '[개념]을 중학생도 알게 쉬운 비유로 설명해 줘. 그다음 내가 이해했는지 확인하는 질문을 하나씩 해 줘.'],
          ['Understand a hard idea', 'Don’t stop at the answer. Ask “why?” three times and say exactly where you got lost.', 'Explain [idea] with an everyday comparison. Then ask me one question at a time to check that I really get it.'],
          ['Entender un tema difícil', 'No te quedes con la respuesta. Pregunta “¿por qué?” tres veces y di dónde te perdiste.', 'Explícame [tema] con una comparación de la vida diaria. Luego hazme preguntas de una en una para comprobar que lo entendí.']),
        t('Quizlet', 'C-', ['단어·용어 외우기', '카드 세트를 만들어 하루 10분만 돌리세요. 길게 앉아 있기 힘든 날에 좋습니다.', '[과목]의 [단원]에 나오는 용어 20개를 “용어 - 짧은 뜻” 형식으로 한 줄에 하나씩 써 줘. 카드로 옮길 거야.'],
          ['Memorize words and terms', 'Make a card set and run it for 10 minutes a day. Good for days when long study is hard.', 'List 20 terms from [unit] in [subject], one per line, as “term - short meaning”. I will paste them into flashcards.'],
          ['Memorizar palabras y términos', 'Haz un grupo de tarjetas y repásalo 10 minutos al día. Ideal cuando cuesta estudiar mucho rato.', 'Escribe 20 términos de [unidad] de [materia], uno por línea, como “término - significado corto”. Los pasaré a tarjetas.']),
        t('Canva', 'E+', ['발표 자료 만들기', '먼저 할 말을 세 줄로 적고, 그다음 디자인을 고르세요. 순서를 바꾸면 예쁘기만 한 발표가 됩니다.', '[주제]로 3분 발표를 하려고 해. 슬라이드 5장의 제목과 한 줄 내용, 내가 말할 문장을 써 줘.'],
          ['Make a class presentation', 'Write your message in three lines first, then pick a design.', 'I have a 3-minute talk on [topic]. Give me 5 slide titles, one line for each slide, and what I should say.'],
          ['Preparar una exposición', 'Primero escribe tu mensaje en tres líneas y después elige el diseño.', 'Tengo una exposición de 3 minutos sobre [tema]. Dame 5 títulos de diapositiva, una línea para cada una y lo que debo decir.'])
      ] },
    2: { warn: w('논문 인용은 반드시 원문을 열어 확인하세요. AI가 없는 논문을 지어낼 수 있습니다. 자기소개서에는 실제 경험만 쓰세요.',
        'Open every paper before you cite it; AI can invent sources. Put only real experience in your applications.',
        'Abre cada artículo antes de citarlo: la IA puede inventar fuentes. En tus solicitudes pon solo experiencia real.'),
      tasks: [
        t('Claude', 'E-', ['자기소개서 고치기', '채용 공고와 내 초안을 함께 붙여 넣으세요. 새로 써 달라고 하기보다 약한 문장을 짚어 달라고 하면 내 말투가 남습니다.', '채용 공고: [붙여넣기]\n내 초안: [붙여넣기]\n공고가 원하는 것과 내 초안이 어긋나는 곳 3군데를 짚고, 내 말투를 살려서 고친 문장을 보여 줘.'],
          ['Fix your resume or cover letter', 'Paste the job post and your draft together. Ask it to find weak lines instead of rewriting, so it still sounds like you.', 'Job post: [paste]\nMy draft: [paste]\nShow me 3 places where my draft misses what the job asks for, and fix those lines in my own voice.'],
          ['Mejorar tu CV o carta', 'Pega la oferta y tu borrador juntos. Pide que señale lo débil en vez de reescribir todo, así sigue sonando a ti.', 'Oferta: [pegar]\nMi borrador: [pegar]\nMuéstrame 3 partes donde mi borrador no responde a lo que pide la oferta y corrígelas con mi propia voz.']),
        t('ChatGPT', 'E+', ['면접 연습하기', '음성 대화로 하면 실제 면접에 가깝습니다. 답할 때마다 바로 피드백을 받으세요.', '너는 [회사/직무] 면접관이야. 질문을 하나씩 하고, 내 답마다 좋은 점 하나와 고칠 점 하나를 말해 줘. 5개 질문 뒤에 총평해 줘.'],
          ['Practice interviews', 'Use voice chat to make it feel real, and get feedback after each answer.', 'You are interviewing me for [role] at [company]. Ask one question at a time. After each answer give one strength and one fix. Sum up after 5 questions.'],
          ['Practicar entrevistas', 'Usa la voz para que se parezca a una entrevista real y pide comentarios tras cada respuesta.', 'Eres quien me entrevista para [puesto] en [empresa]. Haz una pregunta a la vez. Tras cada respuesta dime un acierto y una mejora. Haz un resumen después de 5 preguntas.']),
        t('Elicit', 'C+', ['논문 찾고 비교하기', '연구 질문을 문장으로 넣으면 관련 논문을 표로 비교해 줍니다. 초록만 믿지 말고 원문을 여세요.', '[요인]이 [결과]에 어떤 영향을 주는가?'],
          ['Find and compare papers', 'Type a full research question and compare papers in a table. Open the originals, not just the abstracts.', 'What is the effect of [factor] on [outcome]?'],
          ['Buscar y comparar artículos', 'Escribe una pregunta de investigación completa y compara artículos en una tabla. Abre los originales, no solo los resúmenes.', '¿Qué efecto tiene [factor] en [resultado]?']),
        t('Perplexity', 'O+', ['회사와 진로 알아보기', '출처 링크가 함께 나옵니다. 숫자와 날짜는 링크를 눌러 확인하세요.', '[회사]의 최근 1년 주요 소식 5가지와 [직무]에 필요한 능력을 출처와 함께 정리해 줘. 면접에서 물어볼 만한 질문 3개도 알려 줘.'],
          ['Research a company or career', 'It shows links to its sources. Click through to check numbers and dates.', 'Give me 5 key news items about [company] from the past year and the skills needed for [role], with sources. Add 3 smart questions to ask in an interview.'],
          ['Investigar una empresa o carrera', 'Muestra enlaces a sus fuentes. Ábrelos para comprobar cifras y fechas.', 'Dame 5 noticias clave de [empresa] del último año y las habilidades necesarias para [puesto], con fuentes. Añade 3 buenas preguntas para la entrevista.'])
      ] },
    3: { warn: w('학생 이름, 성적, 상담 내용은 넣지 마세요. 만든 문제는 정답을 직접 풀어 본 뒤 쓰세요.',
        'Never paste student names, grades or counseling notes. Solve any quiz it writes before you hand it out.',
        'No pegues nombres, notas ni datos de tus alumnos. Resuelve tú los ejercicios que genere antes de usarlos.'),
      tasks: [
        t('MagicSchool', 'C+', ['수업 계획 짜기', '학년, 단원, 시간을 정확히 넣을수록 바로 쓸 수 있는 계획이 나옵니다.', '[학년] [과목] “[단원]” 45분 수업 계획을 짜 줘. 도입 5분, 활동 30분, 정리 10분으로 나누고 준비물과 확인 질문 3개를 넣어 줘.'],
          ['Plan a lesson', 'The more exact the grade, unit and time, the more usable the plan.', 'Plan a 45-minute [grade] [subject] lesson on “[unit]”: 5 min opener, 30 min activity, 10 min wrap-up. Include materials and 3 check questions.'],
          ['Planear una clase', 'Cuanto más precisos sean el grado, la unidad y el tiempo, más útil será el plan.', 'Planea una clase de 45 minutos de [materia] para [grado] sobre “[unidad]”: 5 min de inicio, 30 de actividad y 10 de cierre. Incluye materiales y 3 preguntas de control.']),
        t('ChatGPT', 'A+', ['학생별로 다시 설명하기', '같은 내용을 수준 세 가지로 만들어 두면 뒤처지는 학생을 바로 도울 수 있습니다.', '“[개념]”을 세 수준으로 설명해 줘: 처음 듣는 학생, 보통 학생, 더 알고 싶은 학생. 각 수준마다 예시와 연습 문제 하나씩.'],
          ['Explain at three levels', 'Keep three versions ready so you can help whoever falls behind.', 'Explain “[concept]” at three levels: new to it, average, and ready for more. Give one example and one practice question for each.'],
          ['Explicar en tres niveles', 'Ten listas tres versiones para ayudar al momento a quien se quede atrás.', 'Explica “[concepto]” en tres niveles: principiante, medio y avanzado. Da un ejemplo y un ejercicio para cada uno.']),
        t('Gamma', 'E+', ['강의 자료 만들기', '강의 개요를 붙여 넣으면 슬라이드 초안이 나옵니다. 한 장에 한 가지만 남기고 지우세요.', '[주제] 30분 강의 슬라이드 10장. 청중은 [대상]. 각 장에 핵심 한 문장과 실제 사례 하나, 마지막 장은 바로 해 볼 과제.'],
          ['Build talk slides', 'Paste your outline to get a draft deck. Then cut each slide to one idea.', '10 slides for a 30-minute talk on [topic] for [audience]. One key sentence and one real example per slide. End with a task they can try today.'],
          ['Crear diapositivas', 'Pega tu esquema y obtén un borrador. Luego deja una sola idea por diapositiva.', '10 diapositivas para una charla de 30 minutos sobre [tema] para [público]. Una frase clave y un ejemplo real en cada una. Termina con una tarea para hacer hoy.']),
        t('Gemini Notebook', 'E-', ['교재로 질문·답변 만들기', '교재와 강의 노트를 올려 두면 자료를 근거로 답하고 어디에서 나왔는지 보여 줍니다.', '이 교재로 학생들이 자주 틀릴 만한 부분 5개를 찾고, 각각 확인 문제와 해설을 만들어 줘. 근거가 된 쪽도 적어 줘.'],
          ['Turn your material into Q&A', 'Upload your textbook and notes. It answers from them and shows where each answer came from.', 'Find 5 points in this material that students often get wrong. Write a check question and explanation for each, and cite the page.'],
          ['Convertir tu material en preguntas', 'Sube tu libro y tus notas. Responde con ese material y muestra de dónde sale.', 'Busca 5 puntos de este material en los que los alumnos suelen fallar. Escribe una pregunta y su explicación para cada uno, y cita la página.'])
      ] },
    4: { warn: w('고객 정보와 미공개 재무 자료는 회사가 승인한 AI에만 넣으세요. 금액, 기한, 법 조항은 원문과 다시 맞춰 보세요.',
        'Put client data and unreleased financials only into AI your company has approved. Check amounts, deadlines and legal citations against the original.',
        'Usa datos de clientes y cifras no publicadas solo en IA aprobada por tu empresa. Comprueba importes, plazos y leyes con el original.'),
      tasks: [
        t('Claude', 'C+', ['계약서·긴 문서 검토하기', '문서를 올리고 “원문 문장을 함께 보여 달라”고 하세요. 어디를 확인해야 하는지 바로 보입니다.', '이 계약서에서 금액, 기한, 자동 갱신, 해지 조건, 우리에게 불리한 조항을 표로 정리해 줘. 각 줄에 원문 문장과 조항 번호를 넣고, 없는 내용은 “없음”이라고 써 줘.'],
          ['Review a contract or long document', 'Upload it and ask for the original wording beside each point, so you know where to check.', 'From this contract, list amounts, deadlines, auto-renewal, termination terms and clauses that hurt us in a table. Quote the original line and clause number for each. If something is missing, write “not found”.'],
          ['Revisar un contrato o documento largo', 'Súbelo y pide el texto original junto a cada punto, para saber dónde comprobar.', 'De este contrato, pon en una tabla importes, plazos, renovación automática, condiciones de salida y cláusulas que nos perjudican. Cita la frase original y el número de cláusula. Si algo falta, escribe “no aparece”.']),
        t('Microsoft 365 Copilot', 'E-', ['엑셀 숫자 분석하기', '표에 머리글을 붙이고 합계 줄을 뺀 뒤 물어보세요. 나온 합계는 직접 한 번 더 맞춰 보세요.', '이 표에서 예산과 실제의 차이가 큰 항목 5개를 찾고, 금액과 비율, 확인해 볼 원인을 표로 만들어 줘.'],
          ['Analyze numbers in Excel', 'Give the table clear headers and remove total rows first. Re-check its totals yourself.', 'Find the 5 items with the biggest gap between budget and actual. Show the amount, the percentage and a cause to check, in a table.'],
          ['Analizar cifras en Excel', 'Pon encabezados claros y quita las filas de totales. Comprueba tú los totales.', 'Busca las 5 partidas con mayor diferencia entre presupuesto y real. Muestra importe, porcentaje y una causa por revisar, en una tabla.']),
        t('Perplexity', 'O+', ['세법·기준 찾아보기', '답이 아니라 출처를 찾는 용도로 쓰세요. 정부나 기준 제정 기관 링크만 믿으세요.', '[나라]에서 [주제]에 적용되는 현재 규정을 공식 기관 출처만 써서 정리해 줘. 시행일, 금액 기준, 예외를 나눠서 적어 줘.'],
          ['Look up tax and accounting rules', 'Use it to find the source, not the answer. Trust only links to government or standard-setting bodies.', 'Summarize the current rules on [topic] in [country] using official sources only. Separate effective dates, thresholds and exceptions.'],
          ['Consultar normas fiscales y contables', 'Úsala para encontrar la fuente, no la respuesta. Confía solo en enlaces de organismos oficiales.', 'Resume las normas vigentes sobre [tema] en [país] usando solo fuentes oficiales. Separa fechas de vigencia, límites y excepciones.']),
        t('ChatGPT', 'A+', ['어려운 숫자를 쉽게 설명하기', '숫자를 모르는 사람에게 보낼 메일이나 보고에 좋습니다. 금액은 넣기 전에 가리세요.', '아래 내용을 회계를 모르는 임원에게 보낼 메일로 써 줘. 결론 먼저, 이유 2개, 결정이 필요한 것 1개. 200자 안으로.\n[내용]'],
          ['Explain numbers in plain words', 'Good for emails and reports to people outside finance. Mask sensitive amounts first.', 'Turn this into an email for an executive who does not know accounting. Conclusion first, 2 reasons, 1 decision needed. Under 120 words.\n[content]'],
          ['Explicar cifras con palabras simples', 'Ideal para correos a gente que no es de finanzas. Oculta antes los importes sensibles.', 'Convierte esto en un correo para un directivo que no sabe de contabilidad. Primero la conclusión, 2 razones y 1 decisión pendiente. Menos de 120 palabras.\n[contenido]'])
      ] },
    5: { warn: w('직원 평가, 급여, 개인정보는 회사가 승인한 AI에만 넣으세요. 채용과 평가 결정은 사람이 하세요.',
        'Keep reviews, pay and personal data in approved AI only. People, not AI, should make hiring and rating decisions.',
        'Usa evaluaciones, sueldos y datos personales solo en IA aprobada. Las decisiones de contratación y evaluación las toma una persona.'),
      tasks: [
        t('Microsoft 365 Copilot', 'C+', ['회의와 메일 정리하기', '회의가 끝난 직후에 요청하세요. 할 일마다 담당자와 날짜가 있는지 확인하면 됩니다.', '이 회의에서 결정된 것, 할 일(담당자·기한), 아직 정하지 못한 것을 나눠서 정리해 줘. 담당자가 없는 할 일은 따로 표시해 줘.'],
          ['Sort out meetings and email', 'Ask right after the meeting. Check that each task has an owner and a date.', 'From this meeting, list decisions, tasks (owner and due date) and open questions. Flag tasks that have no owner.'],
          ['Ordenar reuniones y correos', 'Pídelo justo al terminar. Comprueba que cada tarea tenga responsable y fecha.', 'De esta reunión, separa decisiones, tareas (responsable y fecha) y temas abiertos. Marca las tareas sin responsable.']),
        t('Notion AI', 'E-', ['규정·매뉴얼 한곳에 모으기', '흩어진 문서를 한 공간에 모으면 “휴가 규정 어디 있어요?” 같은 질문을 AI가 대신 답합니다.', '이 문서들을 신입 직원용 안내로 다시 정리해 줘. 자주 묻는 질문 10개와 답, 원본 문서 링크를 넣어 줘.'],
          ['Keep policies in one place', 'Collect scattered documents in one space and let AI answer “where is the leave policy?”', 'Reorganize these documents into a guide for new hires. Include 10 common questions with answers and links to the original pages.'],
          ['Reunir políticas en un solo lugar', 'Junta los documentos dispersos y deja que la IA responda “¿dónde está la política de vacaciones?”', 'Reorganiza estos documentos como guía para nuevos empleados. Incluye 10 preguntas frecuentes con respuesta y enlaces a los originales.']),
        t('ChatGPT', 'O+', ['기획안 초안 잡기', '첫 초안보다 반대 의견을 받는 데 쓰면 더 좋습니다.', '[목표]를 위한 기획안을 한 쪽으로 써 줘: 문제, 방법 3가지 비교, 추천안, 비용, 위험. 그다음 까다로운 임원 입장에서 반대 질문 5개를 해 줘.'],
          ['Draft a proposal', 'It is even more useful for finding objections than for the first draft.', 'Write a one-page proposal for [goal]: problem, 3 options compared, recommendation, cost, risk. Then ask me 5 hard questions as a skeptical executive.'],
          ['Redactar una propuesta', 'Sirve aún más para encontrar objeciones que para el primer borrador.', 'Escribe una propuesta de una página para [objetivo]: problema, 3 opciones comparadas, recomendación, costo y riesgo. Luego hazme 5 preguntas difíciles como un directivo escéptico.']),
        t('Zapier', 'C-', ['반복 업무 자동화하기', '매주 똑같이 복사해 붙이는 일 하나만 먼저 고르세요. 한 달 뒤에 하나 더 늘리면 됩니다.', '신청서가 새로 들어오면 표에 한 줄 추가하고, 담당자에게 메시지를 보내고, 신청자에게 접수 메일을 보내는 자동화를 만들어 줘.'],
          ['Automate repeat work', 'Pick one thing you copy and paste every week. Add a second one next month.', 'When a new form response arrives, add a row to my sheet, message the person in charge, and email a receipt to the sender.'],
          ['Automatizar tareas repetidas', 'Elige una sola cosa que copias y pegas cada semana. Suma otra el mes siguiente.', 'Cuando llegue una respuesta de formulario, añade una fila a mi hoja, avisa al responsable y envía un acuse de recibo a quien la mandó.'])
      ] },
    6: { warn: w('비밀 키와 고객 데이터는 넣지 마세요. AI가 쓴 코드는 테스트를 돌리고, 한 줄씩 설명할 수 있을 때만 합치세요.',
        'Keep secrets and customer data out. Run tests on AI code and merge only what you can explain line by line.',
        'No pongas claves ni datos de clientes. Prueba el código de la IA e integra solo lo que puedas explicar línea por línea.'),
      tasks: [
        t('Cursor', 'O+', ['새 기능 빠르게 만들기', '바로 코드를 시키지 말고 계획을 먼저 받으세요. 바꿀 파일 목록을 확인한 뒤 시작하세요.', '[기능]을 추가하려고 해. 코드를 쓰기 전에 바꿀 파일, 순서, 위험한 부분을 계획으로 보여 줘. 내가 확인하면 한 단계씩 진행해 줘.'],
          ['Build a new feature', 'Ask for a plan before code. Check the list of files, then let it start.', 'I want to add [feature]. Before writing code, show me the files to change, the order and the risky parts. After I approve, go one step at a time.'],
          ['Crear una función nueva', 'Pide un plan antes del código. Revisa la lista de archivos y luego deja que empiece.', 'Quiero añadir [función]. Antes de escribir código, muéstrame qué archivos cambian, en qué orden y qué partes son riesgosas. Cuando lo apruebe, ve paso a paso.']),
        t('Claude Code', 'C+', ['큰 코드 이해하고 고치기', '터미널에서 저장소 전체를 읽고 작업합니다. 작은 변경 단위로 시키고 매번 테스트를 돌리게 하세요.', '이 저장소에서 [버그]가 생기는 원인을 찾아 줘. 고치기 전에 실패하는 테스트를 먼저 만들고, 가장 작은 변경으로 통과시켜 줘.'],
          ['Understand and fix a large codebase', 'It reads the whole repo from your terminal. Ask for small changes and have it run tests each time.', 'Find the cause of [bug] in this repo. First write a failing test, then make the smallest change that passes it.'],
          ['Entender y corregir un código grande', 'Lee todo el repositorio desde la terminal. Pide cambios pequeños y que ejecute pruebas cada vez.', 'Encuentra la causa de [error] en este repositorio. Primero escribe una prueba que falle y luego haz el cambio más pequeño que la pase.']),
        t('GitHub Copilot', 'E-', ['반복 코드 줄이기', '쓰던 편집기 안에서 이어 써 줍니다. 함수 이름과 주석을 분명히 쓰면 제안이 정확해집니다.', '이 함수의 단위 테스트를 써 줘. 정상 값, 빈 값, 경계 값, 오류 경우를 모두 넣어 줘.'],
          ['Cut boilerplate', 'It completes code in the editor you already use. Clear names and comments give better suggestions.', 'Write unit tests for this function. Cover normal, empty, boundary and error cases.'],
          ['Reducir código repetitivo', 'Completa código en tu editor. Con nombres y comentarios claros sugiere mejor.', 'Escribe pruebas unitarias para esta función. Cubre casos normales, vacíos, límite y de error.']),
        t('ChatGPT', 'A+', ['데이터 결과를 쉽게 설명하기', '표를 올려 그래프를 만들고, 개발자가 아닌 사람에게 보낼 설명까지 함께 받으세요.', '이 데이터에서 가장 중요한 변화 3가지를 찾아 그래프로 보여 줘. 그리고 개발자가 아닌 팀에 보낼 설명을 5문장으로 써 줘.'],
          ['Explain data to others', 'Upload a table, get charts, and ask for a version non-engineers can read.', 'Find the 3 most important changes in this data and chart them. Then write a 5-sentence summary for a non-technical team.'],
          ['Explicar datos a los demás', 'Sube una tabla, pide gráficos y una versión para gente no técnica.', 'Busca los 3 cambios más importantes en estos datos y haz gráficos. Luego escribe un resumen de 5 frases para un equipo no técnico.'])
      ] },
    7: { warn: w('도면과 공정 정보는 회사가 승인한 AI에만 넣으세요. 치수, 허용 하중, 안전 수치는 규격서와 담당 엔지니어가 확인해야 합니다.',
        'Use drawings and process data only in approved AI. Dimensions, loads and safety values need the standard and a responsible engineer.',
        'Usa planos y datos de proceso solo en IA aprobada. Medidas, cargas y valores de seguridad los valida la norma y un ingeniero responsable.'),
      tasks: [
        t('Claude', 'C+', ['규격서·매뉴얼에서 찾기', '긴 문서를 올리고 쪽 번호를 함께 달라고 하세요. 원문을 다시 여는 시간이 줄어듭니다.', '이 규격서에서 [부품/공정]의 요구 조건을 표로 정리해 줘. 항목, 기준값, 시험 방법, 쪽 번호. 서로 맞지 않는 내용이 있으면 따로 알려 줘.'],
          ['Search specs and manuals', 'Upload long documents and ask for page numbers so checking is quick.', 'List the requirements for [part/process] in this spec as a table: item, value, test method, page. Point out anything that conflicts.'],
          ['Buscar en normas y manuales', 'Sube documentos largos y pide el número de página para comprobar rápido.', 'Pon en una tabla los requisitos de [pieza/proceso] de esta norma: punto, valor, método de prueba y página. Avisa si algo se contradice.']),
        t('Autodesk Fusion', 'O+', ['설계안 여러 개 비교하기', '하중, 재료, 만드는 방법을 조건으로 넣고 여러 형상을 비교합니다. 마지막 선택과 검증은 직접 하세요.', '[부품]을 더 가볍게 만들고 싶어. 재료 [재료], 하중 [값], 가공 방법 [방법]일 때 비교해 볼 설계 방향 3가지와 각각의 단점을 알려 줘.'],
          ['Compare design options', 'Set loads, material and process as limits, then compare shapes. You make and verify the final choice.', 'I want to make [part] lighter. With material [material], load [value] and process [process], give me 3 design directions to compare and the downside of each.'],
          ['Comparar diseños', 'Pon cargas, material y proceso como límites y compara formas. Tú eliges y verificas.', 'Quiero aligerar [pieza]. Con material [material], carga [valor] y proceso [proceso], dame 3 direcciones de diseño para comparar y la desventaja de cada una.']),
        t('ChatGPT', 'A+', ['불량 원인 좁히기', '증상, 시작 시점, 바뀐 것을 함께 적으세요. 정보가 많을수록 질문이 날카로워집니다.', '불량: [증상]. 시작: [언제]. 최근 바뀐 것: [내용]. 사람·기계·재료·방법으로 나눠 가능한 원인을 적고, 가장 먼저 확인할 3가지를 확인 방법과 함께 알려 줘.'],
          ['Narrow down a defect', 'Give the symptom, when it began and what changed.', 'Defect: [symptom]. Started: [when]. Recent changes: [what]. List possible causes by people, machine, material and method, then the first 3 checks and how to do them.'],
          ['Acotar la causa de un defecto', 'Escribe el síntoma, cuándo empezó y qué cambió.', 'Defecto: [síntoma]. Empezó: [cuándo]. Cambios recientes: [qué]. Enumera causas por personas, máquina, material y método, y las 3 primeras comprobaciones con su forma de hacerlas.']),
        t('Microsoft 365 Copilot', 'E-', ['작업 표준서·보고서 쓰기', '현장에서 말한 내용이나 메모를 붙여 넣고 정해진 양식으로 바꾸세요.', '이 메모를 작업 표준서로 바꿔 줘. 단계마다 할 일, 확인할 것, 위험, 필요한 보호구를 넣고, 빠진 정보는 물음표로 표시해 줘.'],
          ['Write work instructions', 'Paste field notes and turn them into your standard format.', 'Turn these notes into a work instruction. For each step give action, check, hazard and protective gear. Mark missing information with a question mark.'],
          ['Escribir instrucciones de trabajo', 'Pega notas de planta y pásalas a tu formato estándar.', 'Convierte estas notas en una instrucción de trabajo. En cada paso pon acción, control, riesgo y equipo de protección. Marca con un signo de interrogación lo que falte.'])
      ] },
    8: { warn: w('화주 정보와 단가는 회사가 승인한 AI에만 넣으세요. 통관 규정과 위험물 분류는 공식 기관에서 확인하세요.',
        'Put shipper data and rates only in approved AI. Confirm customs rules and hazmat classes with the official agency.',
        'Usa datos de clientes y tarifas solo en IA aprobada. Confirma normas de aduana y mercancías peligrosas con la autoridad oficial.'),
      tasks: [
        t('Microsoft 365 Copilot', 'C+', ['재고·배송 숫자 보기', '날짜, 품목, 수량이 있는 표면 충분합니다. 품절 위험부터 물어보세요.', '이 재고표에서 2주 안에 떨어질 품목, 3개월 넘게 안 움직인 품목을 찾아 줘. 계산한 방법도 보여 줘.'],
          ['Check stock and delivery numbers', 'A table with date, item and quantity is enough. Start with stock-out risk.', 'From this stock table, find items that will run out within 2 weeks and items that have not moved for 3 months. Show how you calculated it.'],
          ['Revisar inventario y entregas', 'Basta una tabla con fecha, producto y cantidad. Empieza por el riesgo de agotarse.', 'En esta tabla de inventario, busca lo que se agotará en 2 semanas y lo que lleva 3 meses sin moverse. Muestra cómo lo calculaste.']),
        t('Claude', 'E-', ['운송 서류 맞춰 보기', '송장, 포장 명세서, 선하증권을 함께 올려 서로 다른 곳을 찾게 하세요.', '이 서류들의 수량, 무게, 품명, 주소, 날짜를 비교해 줘. 서로 다른 곳만 표로 보여 주고 어느 서류의 어느 줄인지 적어 줘.'],
          ['Cross-check shipping documents', 'Upload the invoice, packing list and bill of lading together and ask for mismatches.', 'Compare quantity, weight, description, address and date across these documents. Show only mismatches in a table, with the document and line.'],
          ['Cotejar documentos de envío', 'Sube juntos la factura, la lista de empaque y el conocimiento de embarque, y pide las diferencias.', 'Compara cantidad, peso, descripción, dirección y fecha entre estos documentos. Muestra solo las diferencias en una tabla, con documento y línea.']),
        t('ChatGPT', 'A+', ['지연 안내 메시지 쓰기', '사실, 새 도착 시간, 고객이 고를 수 있는 것을 넣으면 문의가 줄어듭니다.', '배송이 [이유]로 [기간] 늦어져. 고객에게 보낼 문자(짧게)와 메일(자세히)을 써 줘. 새 도착 예정일 [날짜]와 고객이 고를 수 있는 방법 2가지를 넣어 줘.'],
          ['Write delay notices', 'Give the facts, the new arrival time and the customer’s choices. You will get fewer calls.', 'A delivery is [time] late because of [reason]. Write a short text and a longer email to the customer. Include the new date [date] and 2 choices they have.'],
          ['Avisar de retrasos', 'Da los hechos, la nueva llegada y las opciones del cliente. Recibirás menos llamadas.', 'Una entrega se retrasa [tiempo] por [motivo]. Escribe un mensaje corto y un correo más largo para el cliente. Incluye la nueva fecha [fecha] y 2 opciones que tiene.']),
        t('Perplexity', 'O+', ['항로·규정·유가 소식 확인하기', '매일 아침 같은 질문을 하면 변화만 빨리 볼 수 있습니다. 날짜와 출처를 꼭 보세요.', '[구간/나라]의 운송에 영향을 주는 이번 주 소식(파업, 날씨, 규정, 유가)을 날짜와 출처와 함께 5개로 정리해 줘.'],
          ['Track routes, rules and fuel', 'Ask the same thing every morning to spot changes. Always look at the date and source.', 'List 5 items from this week that affect shipping on [route/country]: strikes, weather, rules, fuel prices. Include dates and sources.'],
          ['Seguir rutas, normas y combustible', 'Pregunta lo mismo cada mañana para ver los cambios. Mira siempre fecha y fuente.', 'Dame 5 novedades de esta semana que afecten al transporte en [ruta/país]: huelgas, clima, normas, combustible. Incluye fechas y fuentes.'])
      ] },
    9: { warn: w('고객 연락처와 계약 조건은 회사가 승인한 AI에만 넣으세요. 통화를 녹음하기 전에는 상대의 동의를 받으세요.',
        'Put customer contacts and deal terms only in approved AI. Get consent before recording a call.',
        'Usa contactos y condiciones de clientes solo en IA aprobada. Pide permiso antes de grabar una llamada.'),
      tasks: [
        t('HubSpot', 'C+', ['고객 관리와 후속 연락', '연락할 날짜를 AI가 챙기게 하세요. 영업은 첫 연락보다 다음 연락에서 자주 놓칩니다.', '지난 14일 동안 연락하지 않은 진행 중 고객을 보여 주고, 각 고객에게 보낼 짧은 후속 메일 초안을 써 줘.'],
          ['Track customers and follow up', 'Let AI watch the dates. Deals often slip at the second contact, not the first.', 'Show open deals with no contact in the past 14 days and draft a short follow-up email for each.'],
          ['Seguir clientes y dar continuidad', 'Deja que la IA vigile las fechas. Muchas ventas se pierden en el segundo contacto, no en el primero.', 'Muestra las oportunidades abiertas sin contacto en 14 días y redacta un correo breve de seguimiento para cada una.']),
        t('Otter.ai', 'E+', ['통화·미팅 기록하기', '받아쓰기를 맡기면 듣는 데 집중할 수 있습니다. 상대에게 먼저 기록한다고 말하세요.', '이 미팅에서 고객이 말한 문제, 걸리는 점, 약속한 것, 다음 단계를 나눠 정리해 줘. 고객이 실제로 한 말을 하나씩 붙여 줘.'],
          ['Record calls and meetings', 'It takes the notes so you can listen. Tell the other side first.', 'From this meeting, separate the customer’s problems, concerns, promises made and next steps. Add one real quote for each.'],
          ['Registrar llamadas y reuniones', 'Toma las notas para que tú escuches. Avisa antes a la otra persona.', 'De esta reunión, separa problemas del cliente, dudas, compromisos y próximos pasos. Añade una frase textual para cada uno.']),
        t('Claude', 'E-', ['고객별 제안서 쓰기', '고객 홈페이지 내용과 지난 대화 메모를 함께 넣으면 누구에게나 보내는 제안서가 되지 않습니다.', '고객: [회사 소개]\n지난 대화: [메모]\n우리 제품: [설명]\n이 고객의 문제에서 시작하는 한 쪽 제안서를 써 줘. 확인되지 않은 숫자는 만들지 말고 [ ]로 비워 둬.'],
          ['Write a tailored proposal', 'Add the customer’s website text and your notes, so it does not read like a mass mailing.', 'Customer: [about them]\nLast talk: [notes]\nOur product: [description]\nWrite a one-page proposal that starts from their problem. Do not invent numbers; leave [ ] instead.'],
          ['Escribir una propuesta a medida', 'Añade el texto de su web y tus notas para que no parezca un envío masivo.', 'Cliente: [quiénes son]\nÚltima charla: [notas]\nNuestro producto: [descripción]\nEscribe una propuesta de una página que parta de su problema. No inventes cifras; deja [ ].']),
        t('ChatGPT', 'A-', ['거절 대응 연습하기', '까다로운 고객 역할을 시키세요. 미팅 전날 10분이면 충분합니다.', '너는 “비싸다”고 말하는 까다로운 고객이야. 우리 제품은 [설명]. 한 번에 한마디씩 반대하고, 5번 주고받은 뒤 내 답에서 약했던 점을 알려 줘.'],
          ['Practice handling objections', 'Have it play a tough customer. Ten minutes the day before is enough.', 'You are a tough customer who says it costs too much. Our product: [description]. Object one line at a time. After 5 rounds, tell me where my answers were weak.'],
          ['Practicar objeciones', 'Que haga de cliente difícil. Bastan diez minutos el día anterior.', 'Eres un cliente difícil que dice que es caro. Nuestro producto: [descripción]. Pon una objeción a la vez. Tras 5 rondas, dime dónde fallaron mis respuestas.'])
      ] },
    10: { warn: w('효과나 순위를 주장하는 문구는 근거가 있어야 합니다. 이미지는 상업적 사용 조건과 비슷한 상표가 없는지 확인하세요.',
        'Claims about results or rankings need proof. Check commercial-use terms and look-alike trademarks for images.',
        'Las afirmaciones sobre resultados necesitan pruebas. En imágenes, revisa el uso comercial y posibles marcas parecidas.'),
      tasks: [
        t('ChatGPT', 'O+', ['캠페인 아이디어 넓히기', '한 번에 20개를 받고 17개를 버리세요. 첫 번째 답은 누구나 받는 답입니다.', '[제품]을 [고객]에게 알리는 아이디어 20개를 한 줄씩 써 줘. 흔한 것 10개, 의외인 것 10개. 그다음 예산이 적을 때 가장 해 볼 만한 3개를 골라 이유를 말해 줘.'],
          ['Widen campaign ideas', 'Ask for 20 and drop 17. The first answer is the one everyone gets.', 'Give me 20 one-line ideas to promote [product] to [audience]: 10 common, 10 surprising. Then pick the best 3 for a small budget and say why.'],
          ['Ampliar ideas de campaña', 'Pide 20 y descarta 17. La primera respuesta es la que reciben todos.', 'Dame 20 ideas de una línea para promocionar [producto] a [público]: 10 comunes y 10 sorprendentes. Luego elige las 3 mejores para poco presupuesto y explica por qué.']),
        t('Claude', 'E-', ['브랜드 말투로 글쓰기', '잘 쓴 글 3개를 먼저 보여 주세요. “친근하게”보다 예시가 훨씬 정확합니다.', '우리 글 3개야: [붙여넣기]\n말투의 특징 5가지를 먼저 정리하고, 그 말투로 [주제] 글을 써 줘. 과장된 말은 빼 줘.'],
          ['Write in your brand voice', 'Show it 3 good posts first. Examples work far better than “make it friendly”.', 'Here are 3 of our posts: [paste]\nFirst list 5 traits of the voice, then write a post about [topic] in that voice. No hype.'],
          ['Escribir con la voz de tu marca', 'Muéstrale antes 3 textos buenos. Los ejemplos funcionan mucho mejor que “hazlo cercano”.', 'Aquí van 3 textos nuestros: [pegar]\nPrimero enumera 5 rasgos de la voz y luego escribe sobre [tema] con esa voz. Sin exagerar.']),
        t('Canva', 'E+', ['광고 이미지 여러 크기로 만들기', '기준 디자인 하나를 먼저 정하고 크기만 바꾸세요. 색과 글꼴이 흔들리지 않습니다.', '[행사] 홍보 이미지 문구를 써 줘. 큰 제목 8자 안팎 5개, 보조 문장 5개, 버튼 문구 3개.'],
          ['Make ads in many sizes', 'Fix one master design, then only change the size. Colors and fonts stay consistent.', 'Write copy for a [event] promo image: 5 headlines under 5 words, 5 supporting lines and 3 button labels.'],
          ['Crear anuncios en varios tamaños', 'Fija un diseño base y cambia solo el tamaño. Así colores y letras no varían.', 'Escribe textos para una imagen de [evento]: 5 titulares de menos de 6 palabras, 5 frases de apoyo y 3 textos de botón.']),
        t('Perplexity', 'C+', ['시장·경쟁사 조사하기', '같은 질문을 매달 하고 표로 남기면 변화가 보입니다.', '[분야]의 경쟁사 5곳을 표로 비교해 줘: 대상 고객, 가격, 내세우는 말, 최근 3개월 움직임. 출처 링크를 줄마다 넣어 줘.'],
          ['Research the market', 'Ask the same thing monthly and keep the tables to see change.', 'Compare 5 competitors in [field] in a table: audience, price, main message, moves in the last 3 months. Put a source link on every row.'],
          ['Investigar el mercado', 'Haz la misma pregunta cada mes y guarda las tablas para ver cambios.', 'Compara 5 competidores de [sector] en una tabla: público, precio, mensaje principal y novedades de los últimos 3 meses. Pon un enlace de fuente en cada fila.'])
      ] },
    11: { warn: w('특정 작가의 이름을 넣어 똑같이 그리게 하지 마세요. 납품 전에는 고객에게 AI 사용 여부와 상업적 이용 조건을 확인하세요.',
        'Don’t ask for a copy of a named artist’s style. Before delivery, confirm AI use and commercial terms with the client.',
        'No pidas copiar el estilo de un artista concreto. Antes de entregar, aclara con el cliente el uso de IA y las condiciones comerciales.'),
      tasks: [
        t('Midjourney', 'O+', ['시안 방향 넓히기', '완성작이 아니라 분위기를 고르는 데 쓰세요. 빛, 재료, 구도를 말로 적으면 원하는 쪽으로 갑니다.', '[대상], [빛: 늦은 오후 옆빛], [재료: 거친 종이와 잉크], [구도: 위에서 본 넓은 장면], 차분한 색 두 가지'],
          ['Explore directions', 'Use it to choose a mood, not to finish. Name light, material and framing.', '[subject], [light: late afternoon side light], [material: rough paper and ink], [framing: wide view from above], two muted colors'],
          ['Explorar direcciones', 'Úsala para elegir un ambiente, no para terminar. Nombra luz, material y encuadre.', '[sujeto], [luz: luz lateral de tarde], [material: papel áspero y tinta], [encuadre: plano amplio desde arriba], dos colores apagados']),
        t('Adobe Firefly', 'C+', ['사진·이미지 다듬기', '배경 늘리기나 물건 지우기처럼 손이 많이 가는 일부터 맡기세요. 원본은 따로 두세요.', '배경을 왼쪽으로 넓혀 줘. 같은 빛 방향과 같은 벽 질감을 유지하고 새 물건은 넣지 마.'],
          ['Retouch photos and images', 'Start with slow jobs such as extending a background or removing objects. Keep the original.', 'Extend the background to the left. Keep the same light direction and wall texture. Add no new objects.'],
          ['Retocar fotos e imágenes', 'Empieza por lo más lento, como ampliar fondos o quitar objetos. Guarda el original.', 'Amplía el fondo hacia la izquierda. Mantén la misma dirección de luz y la textura de la pared. No añadas objetos.']),
        t('Figma', 'A+', ['화면 시안 빠르게 만들기', '사용자가 할 일을 먼저 적으세요. “예쁘게”보다 “세 번 안에 예약 끝내기”가 좋은 지시입니다.', '[서비스]의 예약 화면을 만들어 줘. 사용자는 [대상]이고 세 번 안에 예약을 끝내야 해. 화면은 3개, 화면마다 가장 중요한 버튼은 하나.'],
          ['Draft app screens', 'Write what the user must do. “Book in three taps” beats “make it pretty”.', 'Design the booking flow for [service]. The user is [who] and must finish in three taps. 3 screens, one main button on each.'],
          ['Bocetar pantallas', 'Escribe lo que debe lograr el usuario. “Reservar en tres toques” es mejor que “que sea bonito”.', 'Diseña la reserva de [servicio]. El usuario es [quién] y debe terminar en tres toques. 3 pantallas, un botón principal en cada una.']),
        t('Runway', 'E+', ['짧은 영상 만들기', '한 번에 한 동작만 시키세요. 짧은 장면 여러 개를 이어 붙이는 편이 자연스럽습니다.', '카메라가 천천히 앞으로 다가간다. [대상]은 가만히 있고 커튼만 바람에 흔들린다. 아침 빛, 5초.'],
          ['Make short video', 'Ask for one movement at a time. Joining short shots looks more natural.', 'The camera moves slowly forward. [Subject] stays still while only the curtain moves in the wind. Morning light, 5 seconds.'],
          ['Crear video corto', 'Pide un solo movimiento a la vez. Unir tomas cortas se ve más natural.', 'La cámara avanza despacio. [Sujeto] no se mueve y solo la cortina se agita con el viento. Luz de mañana, 5 segundos.'])
      ] },
    12: { warn: w('환자를 알아볼 수 있는 정보는 넣지 마세요. AI는 진단이나 처방을 대신할 수 없습니다. 용량과 치료 기준은 공식 지침에서 확인하세요.',
        'Never enter anything that identifies a patient. AI does not replace diagnosis or prescribing. Confirm doses and treatment in official guidelines.',
        'No escribas nada que identifique a un paciente. La IA no sustituye el diagnóstico ni la receta. Confirma dosis y tratamientos en guías oficiales.'),
      tasks: [
        t('Perplexity', 'C+', ['지침·논문 찾기', '학회, 정부, 학술지 링크만 골라 여세요. 요약은 어디를 읽을지 정하는 데만 쓰세요.', '[주제]에 대한 최신 공식 진료 지침을 찾아 줘. 발행 기관, 연도, 권고 강도, 링크를 표로. 기관마다 다른 부분은 따로 적어 줘.'],
          ['Find guidelines and papers', 'Open only society, government and journal links. Use the summary to decide what to read.', 'Find the latest official clinical guidelines on [topic]. Table: organization, year, strength of recommendation, link. Note where they disagree.'],
          ['Buscar guías y artículos', 'Abre solo enlaces de sociedades, gobiernos y revistas. Usa el resumen para decidir qué leer.', 'Busca las guías clínicas oficiales más recientes sobre [tema]. Tabla: organización, año, fuerza de la recomendación y enlace. Señala en qué no coinciden.']),
        t('ChatGPT', 'A+', ['환자·회원에게 쉽게 설명하기', '전문 용어를 빼고, 병원에 다시 와야 하는 경우를 꼭 넣으세요. 보내기 전에 직접 확인하세요.', '[검사/운동/관리법]을 처음 듣는 사람에게 설명하는 안내문을 써 줘. 쉬운 말, 5문장, 하면 안 되는 것 2가지, 바로 연락해야 하는 신호는 비워 두면 내가 채울게.'],
          ['Explain care in plain words', 'Drop the jargon and always say when to come back. Check it yourself before sending.', 'Write a handout that explains [test/exercise/care step] to someone new to it. Plain words, 5 sentences, 2 things to avoid. Leave a blank for warning signs; I will fill that in.'],
          ['Explicar cuidados con palabras simples', 'Quita los tecnicismos y di siempre cuándo volver. Revísalo antes de enviarlo.', 'Escribe una hoja que explique [prueba/ejercicio/cuidado] a alguien que no lo conoce. Palabras simples, 5 frases, 2 cosas que evitar. Deja en blanco las señales de alarma; las completo yo.']),
        t('Claude', 'E-', ['기록·보고서 양식 정리하기', '이름과 번호를 지운 메모만 쓰세요. 메모에 없는 내용은 비워 두게 하는 것이 중요합니다.', '이름을 지운 이 메모를 [양식] 순서로 정리해 줘. 메모에 없는 내용은 추측하지 말고 “기록 없음”이라고 써 줘.\n[메모]'],
          ['Structure notes and reports', 'Use de-identified notes only, and make it leave gaps blank.', 'Arrange these de-identified notes in [format] order. Do not guess. Write “not recorded” for anything missing.\n[notes]'],
          ['Ordenar notas e informes', 'Usa solo notas sin datos personales y pide que deje los huecos en blanco.', 'Ordena estas notas anónimas según [formato]. No supongas. Escribe “no registrado” en lo que falte.\n[notas]']),
        t('Gemini Notebook', 'O+', ['공부 자료로 배우기', '교육 자료나 공개 논문을 올려 음성 요약을 들으세요. 출퇴근 시간에 쓰기 좋습니다.', '이 자료에서 현장에서 바로 달라지는 점 5가지와 근거 문장을 뽑아 줘. 예전 방식과 어떻게 다른지도 적어 줘.'],
          ['Learn from study material', 'Upload training material or open papers and listen to an audio summary on your commute.', 'From this material, list 5 things that change in daily practice, with the supporting sentence. Say how each differs from the old way.'],
          ['Aprender con material de estudio', 'Sube material de formación o artículos abiertos y escucha un resumen en audio de camino al trabajo.', 'De este material, enumera 5 cambios para la práctica diaria con la frase que los apoya. Di en qué se diferencian de lo anterior.'])
      ] },
    13: { warn: w('민원인 정보와 비공개 문서는 기관이 승인한 AI에만 넣으세요. 법령과 기한은 공식 법령 사이트에서 다시 확인하세요.',
        'Put citizen data and internal documents only in AI your agency has approved. Re-check laws and deadlines on the official site.',
        'Usa datos de ciudadanos y documentos internos solo en IA aprobada por tu organismo. Comprueba leyes y plazos en el sitio oficial.'),
      tasks: [
        t('Claude', 'C+', ['법령·지침 비교하기', '옛 문서와 새 문서를 함께 올려 달라진 조항만 뽑으세요.', '이 두 문서를 비교해서 바뀐 조항만 표로 보여 줘: 조항 번호, 이전 문장, 새 문장, 우리 업무에 생기는 변화.'],
          ['Compare rules and guidance', 'Upload the old and new versions and pull out only what changed.', 'Compare these two documents. Show only changed clauses in a table: number, old text, new text, effect on our work.'],
          ['Comparar normas y guías', 'Sube la versión anterior y la nueva, y extrae solo lo que cambió.', 'Compara estos dos documentos. Muestra solo las cláusulas que cambiaron: número, texto anterior, texto nuevo y efecto en nuestro trabajo.']),
        t('ChatGPT', 'A+', ['민원 답변 쉽게 쓰기', '결론, 이유, 다음에 할 일의 순서로 쓰면 다시 묻는 일이 줄어듭니다.', '아래 민원에 답할 글을 써 줘. 결론 먼저, 이유는 쉬운 말로, 다음에 할 일과 준비물을 순서대로. 확인되지 않은 약속은 하지 마.\n[개인정보를 지운 민원]'],
          ['Answer citizens in plain words', 'Answer, reason, next step. That order cuts repeat questions.', 'Write a reply to this request. Answer first, the reason in plain words, then next steps and documents needed in order. Make no unconfirmed promises.\n[request with personal data removed]'],
          ['Responder a ciudadanos con claridad', 'Respuesta, motivo y siguiente paso. Ese orden evita que vuelvan a preguntar.', 'Escribe una respuesta a esta solicitud. Primero la respuesta, luego el motivo en palabras simples y los pasos y documentos en orden. No prometas nada sin confirmar.\n[solicitud sin datos personales]']),
        t('Microsoft 365 Copilot', 'E-', ['보고서·회의록 만들기', '기관 양식 하나를 예시로 주면 형식을 고치는 시간이 줄어듭니다.', '이 자료를 한 쪽 보고서로 만들어 줘: 배경 2줄, 현황 표, 문제점 3개, 건의 2개. 숫자마다 어느 자료에서 왔는지 적어 줘.'],
          ['Write reports and minutes', 'Give one report in your agency’s format as an example.', 'Turn this into a one-page report: 2 lines of background, a status table, 3 issues, 2 recommendations. State the source of every number.'],
          ['Redactar informes y actas', 'Dale como ejemplo un informe con el formato de tu organismo.', 'Convierte esto en un informe de una página: 2 líneas de contexto, tabla de situación, 3 problemas y 2 propuestas. Indica la fuente de cada cifra.']),
        t('Gamma', 'O+', ['정책을 한눈에 보여 주기', '정책이 바뀌면 생활이 어떻게 달라지는지 한 사람의 예로 보여 주세요.', '[정책]을 시민에게 설명하는 슬라이드 6장. 누가 대상인지, 무엇이 달라지는지, 언제부터인지, 신청 방법, 예시 인물 한 명, 문의처.'],
          ['Show a policy at a glance', 'Use one person’s example to show what changes in daily life.', '6 slides that explain [policy] to the public: who it covers, what changes, when, how to apply, one example person, contact.'],
          ['Mostrar una política de un vistazo', 'Usa el ejemplo de una persona para mostrar qué cambia en su vida.', '6 diapositivas que expliquen [política] al público: a quién cubre, qué cambia, desde cuándo, cómo solicitarla, una persona de ejemplo y contacto.'])
      ] },
    14: { warn: w('세금, 계약, 법 문제는 전문가에게 확인하세요. 유료 도구는 한 번에 하나만 결제하고, 한 달 뒤에 쓴 만큼 남길지 정하세요.',
        'Check tax, contract and legal questions with a professional. Pay for one tool at a time and review it after a month.',
        'Consulta impuestos, contratos y temas legales con un profesional. Paga una sola herramienta a la vez y revísala al mes.'),
      tasks: [
        t('Claude', 'O+', ['사업 아이디어 따져 보기', '응원 말고 반대를 부탁하세요. 돈을 쓰기 전에 약점을 찾는 것이 목적입니다.', '내 사업: [설명]. 고객: [대상]. 가격: [금액]. 너는 투자를 거절하려는 사람이야. 실패할 이유 5개와, 돈을 거의 쓰지 않고 일주일 안에 확인할 방법을 하나씩 알려 줘.'],
          ['Stress-test your idea', 'Ask for objections, not cheering. Find the weak spot before you spend.', 'My business: [description]. Customer: [who]. Price: [amount]. Act as an investor who wants to say no. Give 5 reasons it fails and a cheap one-week test for each.'],
          ['Poner a prueba tu idea', 'Pide objeciones, no aplausos. Encuentra el punto débil antes de gastar.', 'Mi negocio: [descripción]. Cliente: [quién]. Precio: [importe]. Actúa como un inversor que quiere decir que no. Da 5 razones por las que fracasa y una prueba barata de una semana para cada una.']),
        t('ChatGPT', 'E+', ['홍보 글과 고객 답장 쓰기', '글 하나를 블로그, 짧은 게시물, 메일로 나눠 쓰면 매일 새로 쓰지 않아도 됩니다.', '이 내용으로 블로그 글 1개(600자), 짧은 게시물 3개, 고객 메일 1개를 만들어 줘. 말투는 담백하게.\n[내용]'],
          ['Write posts and replies', 'Turn one piece into a blog post, short posts and an email.', 'From this, make 1 blog post (300 words), 3 short posts and 1 customer email. Keep the tone plain.\n[content]'],
          ['Escribir publicaciones y respuestas', 'Convierte un solo texto en blog, publicaciones cortas y correo.', 'Con esto, haz 1 artículo de blog (300 palabras), 3 publicaciones cortas y 1 correo a clientes. Tono sencillo.\n[contenido]']),
        t('Zapier', 'C-', ['잊기 쉬운 일 자동화하기', '주문, 입금 확인, 후기 요청처럼 깜빡하면 손해인 일부터 연결하세요.', '새 주문이 들어오면 표에 기록하고 나에게 알림을 보내고, 7일 뒤 고객에게 후기 요청 메일을 보내는 자동화를 만들어 줘.'],
          ['Automate what you forget', 'Start with things that cost you when missed: orders, payments, review requests.', 'When a new order comes in, log it in my sheet, notify me, and 7 days later email the customer to ask for a review.'],
          ['Automatizar lo que se olvida', 'Empieza por lo que cuesta dinero si se olvida: pedidos, pagos y reseñas.', 'Cuando entre un pedido, regístralo en mi hoja, avísame y a los 7 días envía un correo al cliente para pedir una reseña.']),
        t('Notion AI', 'C+', ['고객·일정·돈 한곳에서 보기', '표 세 개면 충분합니다: 고객, 할 일, 수입과 지출. 더 만들면 관리가 일이 됩니다.', '1인 사업용으로 고객, 할 일, 수입·지출 표 3개를 만들어 줘. 매주 월요일에 볼 요약(받을 돈, 마감, 연락할 고객)도 만들어 줘.'],
          ['See clients, tasks and money together', 'Three tables are enough: clients, tasks, income and costs.', 'Create 3 tables for a one-person business: clients, tasks, income and costs. Add a Monday summary: money owed, deadlines, clients to contact.'],
          ['Ver clientes, tareas y dinero juntos', 'Bastan tres tablas: clientes, tareas, ingresos y gastos.', 'Crea 3 tablas para un negocio de una persona: clientes, tareas, ingresos y gastos. Añade un resumen de los lunes: cobros pendientes, plazos y clientes por contactar.'])
      ] },
    15: { warn: w('비밀번호, 계좌 번호, 주민번호 같은 정보는 절대 넣지 마세요. 약과 건강, 큰돈이 걸린 결정은 전문가에게 물어보세요.',
        'Never type passwords, bank or ID numbers. Ask a professional about medicine, health and big money decisions.',
        'Nunca escribas contraseñas, cuentas bancarias ni números de identidad. Consulta a un profesional sobre medicinas, salud y decisiones de mucho dinero.'),
      tasks: [
        t('Gemini', 'C+', ['일주일 식단과 장보기', '냉장고에 있는 재료를 사진으로 보여 줘도 됩니다. 못 먹는 음식을 꼭 알려 주세요.', '냉장고에 [재료]가 있어. [명수]명 저녁 5일 식단을 짜 줘. 못 먹는 것: [음식]. 새로 살 것만 장보기 목록으로 따로 적어 줘.'],
          ['Plan meals and shopping', 'You can show it a photo of your fridge. Say what your family cannot eat.', 'I have [ingredients]. Plan 5 dinners for [number] people. We cannot eat [food]. List only what I need to buy.'],
          ['Planear comidas y compras', 'Puedes mostrarle una foto de tu nevera. Di qué no puede comer tu familia.', 'Tengo [ingredientes]. Planea 5 cenas para [número] personas. No podemos comer [alimento]. Haz una lista solo con lo que debo comprar.']),
        t('ChatGPT', 'E+', ['새 취미·언어 배우기', '음성으로 대화하면 글을 치지 않아도 됩니다. 하루 10분이면 충분합니다.', '[취미/언어]를 처음 배워. 하루 10분, 2주 계획을 짜 줘. 첫날 할 것부터 하나씩 알려 주고, 내가 “다음”이라고 하면 이어서 해 줘.'],
          ['Learn a hobby or language', 'Talk to it by voice, no typing needed. Ten minutes a day is enough.', 'I am new to [hobby/language]. Make a 2-week plan, 10 minutes a day. Start with day one and continue when I say “next”.'],
          ['Aprender una afición o idioma', 'Háblale por voz, sin escribir. Bastan diez minutos al día.', 'Empiezo con [afición/idioma]. Haz un plan de 2 semanas, 10 minutos al día. Empieza por el primer día y sigue cuando diga “siguiente”.']),
        t('Canva', 'A+', ['가족 사진·초대장 만들기', '틀을 고르고 사진과 글만 바꾸면 됩니다. 글씨가 작지 않은지 휴대폰으로 확인하세요.', '[행사] 초대 문구를 써 줘. 따뜻하게, 3줄, 날짜 [날짜]와 장소 [장소] 포함. 짧은 문자용도 하나 더.'],
          ['Make family cards and invitations', 'Pick a template and change only the photo and text. Check the text size on a phone.', 'Write an invitation for [event]. Warm, 3 lines, with date [date] and place [place]. Add a short version for text messages.'],
          ['Hacer tarjetas e invitaciones', 'Elige una plantilla y cambia solo foto y texto. Revisa el tamaño de letra en el teléfono.', 'Escribe una invitación para [evento]. Cálida, 3 líneas, con fecha [fecha] y lugar [lugar]. Añade una versión corta para mensajes.']),
        t('Claude', 'E-', ['어려운 안내문 쉽게 읽기', '보험 안내나 관리비 고지서에서 이름과 번호를 가린 뒤 올리세요.', '이 안내문을 쉬운 말로 설명해 줘. 내가 해야 할 일, 언제까지, 돈이 얼마나 드는지, 전화해서 물어볼 것 3가지를 알려 줘.'],
          ['Understand confusing letters', 'Cover names and numbers on insurance or bill letters before you upload.', 'Explain this letter in plain words. What do I need to do, by when, what does it cost, and what 3 things should I ask on the phone?'],
          ['Entender cartas complicadas', 'Tapa nombres y números en cartas de seguros o facturas antes de subirlas.', 'Explícame esta carta con palabras simples. ¿Qué debo hacer, para cuándo, cuánto cuesta y qué 3 cosas debo preguntar por teléfono?'])
      ] }
  };

  /* 성향별 사용법. use = 화면에 보이는 조언, ask = 복사 문장 끝에 붙는 한 줄 */
  var STYLE = {
    'O+': { use: w('아이디어가 많은 편이라 이것저것 써 보다 끝날 수 있어요. 한 달은 도구 하나만 쓰세요.', 'You like new things, so you may hop between tools. Stay with one for a month.', 'Te gusta lo nuevo y puedes saltar de una herramienta a otra. Quédate con una durante un mes.'),
      ask: w('흔한 답 말고 의외의 방법도 하나 넣어 줘.', 'Include one unexpected option too.', 'Incluye también una opción inesperada.') },
    'O-': { use: w('검증된 방법을 좋아하니 이미 하던 일 하나에만 AI를 붙이세요. 새로 배울 것이 적습니다.', 'You prefer proven ways. Add AI to one task you already do, so there is little new to learn.', 'Prefieres lo probado. Suma la IA a una tarea que ya haces y tendrás poco que aprender.'),
      ask: w('이미 많이 쓰이는 검증된 방법만 알려 줘.', 'Stick to proven, widely used methods.', 'Usa solo métodos probados y comunes.') },
    'C+': { use: w('꼼꼼한 편이니 잘 된 문장을 저장해 나만의 양식으로 만드세요. 다만 완벽하게 고치느라 시간을 더 쓰지 마세요.', 'You are careful. Save prompts that work as templates, but don’t spend longer polishing than you saved.', 'Eres cuidadoso. Guarda lo que funciona como plantilla, pero no gastes en pulir más tiempo del que ahorraste.'),
      ask: w('확인할 항목을 체크리스트로 붙여 줘.', 'Add a checklist of things to verify.', 'Añade una lista de puntos por comprobar.') },
    'C-': { use: w('계획보다 즉흥이 편하니 AI에게 순서를 맡기세요. “지금 할 것 하나만”이라고 물으면 됩니다.', 'You prefer to improvise, so let AI hold the order. Ask for “just the next step”.', 'Prefieres improvisar, así que deja que la IA lleve el orden. Pide “solo el siguiente paso”.'),
      ask: w('지금 바로 할 수 있는 작은 단계 3개로 나눠 줘.', 'Break it into 3 small steps I can start now.', 'Divídelo en 3 pasos pequeños para empezar ya.') },
    'E+': { use: w('말하면서 생각이 정리되는 편이니 음성 대화로 쓰세요. 결과는 동료와 함께 보세요.', 'You think by talking, so use voice chat, then share the result with someone.', 'Piensas hablando: usa la voz y luego comparte el resultado con alguien.'),
      ask: w('다른 사람과 이야기할 질문 2개를 끝에 넣어 줘.', 'End with 2 questions I can discuss with others.', 'Termina con 2 preguntas para comentar con otras personas.') },
    'E-': { use: w('혼자 집중할 때 힘이 나니 회의 전에 AI와 먼저 생각을 정리하세요. 글로 준비하면 말하기가 편해집니다.', 'You do your best work alone. Sort your thoughts with AI before a meeting and speaking gets easier.', 'Rindes mejor a solas. Ordena tus ideas con la IA antes de una reunión y hablar será más fácil.'),
      ask: w('회의 없이 글로 처리할 수 있게 정리해 줘.', 'Lay it out so I can handle it in writing, without a meeting.', 'Preséntalo para resolverlo por escrito, sin reunión.') },
    'A+': { use: w('부탁을 잘 들어주는 편이라 일이 쌓이기 쉬워요. 정중한 거절 문장을 AI에게 맡기세요.', 'You say yes easily and work piles up. Let AI draft your polite “no”.', 'Dices que sí con facilidad y se te acumula el trabajo. Deja que la IA redacte tu “no” amable.'),
      ask: w('내가 너무 많이 떠맡는 부분이 있으면 솔직히 말해 줘.', 'Tell me plainly if I am taking on too much.', 'Dime con claridad si estoy asumiendo demasiado.') },
    'A-': { use: w('솔직하고 빠른 편이니 보내기 전에 “받는 사람은 어떻게 느낄까?”를 물어보세요.', 'You are direct. Before sending, ask AI how the reader will take it.', 'Eres directo. Antes de enviar, pregunta a la IA cómo lo tomará quien lo lea.'),
      ask: w('읽는 사람이 불편할 수 있는 표현도 짚어 줘.', 'Point out any wording that may put the reader off.', 'Señala las frases que puedan molestar a quien lee.') },
    'N+': { use: w('침착한 편이라 위험을 가볍게 볼 수 있어요. AI에게 일부러 반대 의견을 시키세요.', 'You stay calm and may underrate risk. Ask AI to argue against you.', 'Mantienes la calma y puedes restar importancia al riesgo. Pide a la IA que te lleve la contraria.'),
      ask: w('내 생각의 약한 점을 돌려 말하지 말고 알려 줘.', 'Be blunt about the weak points in my thinking.', 'Sé directo con los puntos débiles de mi idea.') },
    'N-': { use: w('걱정이 많아지면 AI에게 계속 되묻기 쉬워요. 같은 질문은 두 번까지만 하고, 중요한 것은 사람에게 물으세요.', 'When you worry, it is easy to keep asking AI. Ask the same thing twice at most, then ask a person.', 'Cuando te preocupas es fácil preguntar sin parar. Haz la misma pregunta dos veces como máximo y luego consulta a una persona.'),
      ask: w('문제없는 부분을 먼저 말하고, 고칠 것은 급한 순서로 알려 줘.', 'Start with what is fine, then list fixes by urgency.', 'Empieza por lo que está bien y luego ordena los arreglos por urgencia.') }
  };
  // 직업을 고르기 전에 보여 주는 AI. 성향(높음 +, 낮음 -)마다 하나씩, 점수가 뚜렷한 성향부터 3개를 고른다. 유형 페이지도 같이 쓴다.
  // 각 언어 = [할 일, 한 줄 이유, 복사해 쓸 문장]
  function g(tool, ko, en, es) { return { tool: tool, ko: ko, en: en, es: es }; }
  var GENERAL = {
    'O+': g('Perplexity', ['새로운 분야 알아보기', '답에 출처 링크가 붙어서 궁금한 것을 이어서 파고들기 좋아요.', '[주제]를 처음 배우는 사람에게 설명해 줘. 꼭 알아야 할 5가지와 요즘 의견이 갈리는 점 2가지를 출처와 함께 알려 줘.'], ['Explore a new subject', 'Answers come with source links, so you can keep following your curiosity.', 'Explain [topic] to a beginner. Give me the 5 things to know and 2 points people disagree on, with sources.'], ['Explorar un tema nuevo', 'Responde con enlaces a sus fuentes, así puedes seguir tu curiosidad.', 'Explícame [tema] como a un principiante. Dame 5 cosas que debo saber y 2 puntos en los que no hay acuerdo, con fuentes.']),
    'O-': g('Microsoft 365 Copilot', ['쓰던 엑셀과 워드에서 바로 쓰기', '새 앱을 배우지 않고 익숙한 문서 안에서 쓸 수 있어요.', '이 표에서 지난달과 가장 크게 달라진 항목 5개를 찾아 줘. 달라진 금액과 비율을 표로 정리하고, 내가 확인할 칸도 알려 줘.'], ['Add AI to Excel and Word', 'It works inside files you already know, with no new app to learn.', 'Find the 5 items in this table that changed most from last month. Show the amount and percentage in a table, and tell me which cells to check.'], ['Sumar IA a Excel y Word', 'Funciona en los archivos que ya conoces, sin aprender otra app.', 'Encuentra en esta tabla los 5 conceptos que más cambiaron frente al mes pasado. Muestra importe y porcentaje en una tabla y dime qué celdas revisar.']),
    'C+': g('Notion AI', ['할 일과 기록 정리하기', '메모와 일정을 한곳에 모아 두고 찾거나 요약할 수 있어요.', '아래 메모를 할 일, 담당자, 마감일 표로 정리해 줘. 빠진 정보는 “확인 필요”라고 써 줘.\n메모: [붙여넣기]'], ['Organize tasks and notes', 'Keep notes and plans in one place, then search or summarize them.', 'Turn these notes into a table of tasks, owners and due dates. Write “to confirm” where something is missing.\nNotes: [paste]'], ['Ordenar tareas y notas', 'Reúne notas y planes en un solo lugar, y luego búscalos o resúmelos.', 'Convierte estas notas en una tabla de tareas, responsables y fechas. Escribe “por confirmar” donde falte algo.\nNotas: [pegar]']),
    'C-': g('ChatGPT', ['큰일을 작은 단계로 나누기', '“지금 할 것 하나만” 물으면 시작이 쉬워져요.', '[해야 할 일]을 해야 하는데 시작이 안 돼. 10분 안에 끝낼 첫 단계 하나만 알려 줘. 내가 끝냈다고 하면 다음 단계를 알려 줘.'], ['Break a big job into steps', 'Ask for “just the next step” and starting gets easier.', 'I need to [task] but can’t get started. Give me just one first step I can finish in 10 minutes. When I say done, give me the next one.'], ['Dividir algo grande en pasos', 'Pide “solo el siguiente paso” y empezar será más fácil.', 'Tengo que [tarea] y no logro empezar. Dame solo un primer paso que pueda terminar en 10 minutos. Cuando diga listo, dame el siguiente.']),
    'E+': g('Gemini', ['말하면서 생각 정리하기', '음성으로 주고받으며 아이디어를 다듬을 수 있어요.', '[아이디어]에 대해 이야기하고 싶어. 질문을 한 번에 하나씩 해 줘. 5번 주고받은 뒤 내 생각을 세 줄로 정리해 줘.'], ['Think out loud', 'Talk an idea through by voice and shape it as you go.', 'I want to talk through [idea]. Ask me one question at a time. After 5 rounds, sum up my thinking in three lines.'], ['Pensar en voz alta', 'Conversa por voz y ve dando forma a la idea.', 'Quiero conversar sobre [idea]. Hazme una pregunta a la vez. Después de 5 rondas, resume lo que pienso en tres líneas.']),
    'E-': g('Claude', ['긴 글을 차분히 다듬기', '문서를 올리고 글로 주고받으며 혼자서도 초안을 고칠 수 있어요.', '아래 글에서 뜻이 흐린 문장 3개를 짚고, 내 말투를 살려 고쳐 줘. 왜 고쳤는지도 한 줄씩 알려 줘.\n글: [붙여넣기]'], ['Work through long writing', 'Upload a document and improve the draft in writing, at your own pace.', 'Point out 3 unclear sentences in this draft and fix them in my own voice. Add one line on why you changed each.\nDraft: [paste]'], ['Trabajar textos largos', 'Sube un documento y mejora el borrador por escrito, a tu ritmo.', 'Señala 3 frases poco claras de este borrador y corrígelas con mi propia voz. Añade una línea con el motivo de cada cambio.\nBorrador: [pegar]']),
    'A+': g('Canva', ['함께 볼 자료 만들기', '링크로 공유해서 여럿이 같이 고칠 수 있어요.', '[주제]를 팀에 공유할 한 장짜리 안내문을 만들어 줘. 제목, 핵심 3가지, 함께 정할 질문 1개를 넣어 줘.'], ['Make something to share', 'Send a link and edit it together.', 'Make a one-page handout on [topic] to share with my team. Include a title, 3 key points and 1 question to decide together.'], ['Crear algo para compartir', 'Envía un enlace y edítenlo juntos.', 'Crea una hoja informativa sobre [tema] para mi equipo. Incluye un título, 3 puntos clave y 1 pregunta para decidir juntos.']),
    'A-': g('ChatGPT', ['보내기 전에 말투 점검하기', '받는 사람에게 어떻게 읽힐지 미리 물어볼 수 있어요.', '아래 메시지를 받는 사람이 어떻게 느낄지 말해 줘. 할 말은 그대로 두고 더 부드러운 문장으로 고쳐 줘.\n메시지: [붙여넣기]'], ['Check your tone before sending', 'Ask how your message will land with the reader.', 'Tell me how the reader may feel about this message. Keep my point and make the wording kinder.\nMessage: [paste]'], ['Revisar el tono antes de enviar', 'Pregunta cómo lo tomará quien lo lea.', 'Dime cómo podría sentirse quien reciba este mensaje. Mantén lo que quiero decir y suaviza la redacción.\nMensaje: [pegar]']),
    'N+': g('Perplexity', ['결정 전에 반대 근거 찾기', '놓친 위험을 출처와 함께 확인할 수 있어요.', '나는 [결정]을 하려고 해. 이 결정이 틀릴 수 있는 이유 5가지를 출처와 함께 알려 주고, 가장 먼저 확인할 것 하나를 골라 줘.'], ['Find the case against your plan', 'See risks you may have missed, with sources.', 'I plan to [decision]. Give me 5 reasons it could be wrong, with sources, and pick the one thing I should check first.'], ['Buscar argumentos en contra', 'Descubre riesgos que quizá no viste, con fuentes.', 'Pienso [decisión]. Dame 5 razones por las que podría ser un error, con fuentes, y elige lo primero que debería comprobar.']),
    'N-': g('Gemini Notebook', ['내 자료 안에서만 답 받기', '답마다 원문 위치를 눌러 확인할 수 있어 마음이 놓여요.', '올린 자료에서 [질문]에 대한 답을 찾아 줘. 자료에 없는 내용은 “없음”이라고 말하고, 답의 근거가 된 부분을 보여 줘.'], ['Get answers from your own files', 'Click through to the source passage and check each answer.', 'Find the answer to [question] in my files. Say “not found” if it isn’t there, and show the passage you used.'], ['Obtener respuestas de tus archivos', 'Abre el pasaje de origen y comprueba cada respuesta.', 'Busca en mis archivos la respuesta a [pregunta]. Di “no está” si no aparece y muestra el pasaje que usaste.'])
  };
  // keys: 뚜렷한 성향부터 ['C+','E-',…] → 도구가 겹치지 않게 3개
  function pick(keys) {
    var seen = {}, out = [];
    keys.forEach(function (k) { var x = GENERAL[k]; if (x && out.length < 3 && !seen[x.tool]) { seen[x.tool] = 1; out.push({ k: k, x: x }); } });
    return out;
  }
  // 유형 코드('11010')용 순서: 다섯 성향 중 수가 적은 쪽(남다른 쪽)부터, 그다음 O C E A N 순서
  function typeKeys(code) {
    var ks = code.split('').map(function (d, i) { return 'OCEAN'[i] + (d === '1' ? '+' : '-'); });
    var hi = ks.filter(function (k) { return k[1] === '+'; }), lo = ks.filter(function (k) { return k[1] === '-'; });
    return hi.length < lo.length ? hi.concat(lo) : lo.concat(hi);
  }
  window.JOB_AI = { typeKeys: typeKeys, tools: TOOLS, jobs: J, style: STYLE, general: GENERAL, pick: pick,
    // 성향 문장을 덧붙일 수 있는 대화형 도구
    chat: ['ChatGPT', 'Claude', 'Gemini', 'Gemini Notebook', 'Perplexity', 'Microsoft 365 Copilot', 'MagicSchool'] };
})();
