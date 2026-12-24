/* OCEAN AI Setup Guide — 12-week prompts (ES) */
(function (root) {
  var DATA = {
  "architect": [
    [
      1,
      1,
      "Prueba tus instrucciones",
      "Valida tu configuración en un caso real",
      "Comprueba que mis instrucciones están activas. Toma [problema actual] y responde en máx. 10 líneas: Recomendación → 3 razones → Supuestos ocultos → Primer paso mínimo."
    ],
    [
      2,
      1,
      "Borrador de 1 página al 80%",
      "Comparte antes sin pulir de más",
      "Reduce estas notas a un borrador de 1 página listo al 80% para compartir hoy. Conserva solo los 2 supuestos clave.\n\n[Pega notas]"
    ],
    [
      3,
      1,
      "Simulador de objeciones",
      "Detecta puntos ciegos temprano",
      "Propuesta: [resumen]. Actúa como un colega escéptico y un jefe ocupado: 3 objeciones fuertes de cada uno y 1 línea de respuesta."
    ],
    [
      4,
      1,
      "Reduce a 3 criterios",
      "Sal de comparar demasiadas opciones",
      "Dudo entre [Opción A / B / C]. Elige solo 3 criterios, puntúalos en tabla y recomienda una sola opción."
    ],
    [
      5,
      2,
      "Estructura material complejo",
      "Convierte textos largos en mapa claro",
      "Organiza el texto en 4 bloques: [Ideas centrales / Evidencia / Contradicciones / Qué falta verificar].\n\n[Pega doc]"
    ],
    [
      6,
      2,
      "Framework reutilizable",
      "Estandariza revisiones mensuales",
      "Cada mes hago [tarea recurrente]. Crea un prompt checklist de 5 pasos para revisarla siempre con el mismo rigor."
    ],
    [
      7,
      2,
      "Traducción a lenguaje claro",
      "Haz que cualquiera entienda en 30 seg",
      "Reescribe esto para un colega fuera de mi área en 30 segundos. Quita jerga y pon la conclusión al inicio.\n\n[Pega borrador]"
    ],
    [
      8,
      2,
      "Tabla de casos límite",
      "Prevén fallos antes de lanzar",
      "Lista 5 formas en que [proceso/idea] podría fallar. Haz una tabla probabilidad × impacto con una prevención breve."
    ],
    [
      9,
      3,
      "Versión por audiencia",
      "Adapta una idea a 3 lectores",
      "Reescribe esta propuesta en 3 versiones de 4 líneas: (1) Dirección, (2) Equipo operativo, (3) Clientes/externos.\n\n[Resumen]"
    ],
    [
      10,
      3,
      "Recorta 30% de complejidad",
      "Simplifica procesos pesados",
      "Este es mi [flujo/reporte actual]. Manteniendo el objetivo, señala el 30% de pasos o docs que puedo fusionar o quitar."
    ],
    [
      11,
      3,
      "Pre-mortem a 6 meses",
      "Pon a prueba tu plan largo",
      "Supón que mi [plan de 6 meses] falló. Dame 4 causas probables y 2 medidas preventivas para esta semana."
    ],
    [
      12,
      3,
      "Actualiza tu playbook",
      "Guarda lo que mejor funcionó",
      "En 12 semanas usé IA para [tareas]. Resume los 3 patrones más útiles y escribe 2 reglas nuevas para mis instrucciones."
    ]
  ],
  "conductor": [
    [
      1,
      1,
      "Freno de prioridades",
      "Deja activos solo 1–2 frentes clave",
      "Esto es todo lo que llevo: [lista]. Clasifícalo con firmeza en: Hacer ahora (1) / Posponer / Descartar o delegar."
    ],
    [
      2,
      1,
      "Brief de 4 líneas",
      "Delega claro y evita retrabajos",
      "Necesito delegar [tarea]. Redacta 4 líneas (Objetivo, Entregable, Fecha, Revisión) y un mensaje breve listo para enviar."
    ],
    [
      3,
      1,
      "Revisión de riesgos previa",
      "Detecta huecos antes de arrancar",
      "Lanzamos [proyecto] la próxima semana. Señala 2 riesgos clave, 1 persona que quizá olvidé y 2 preguntas difíciles del equipo."
    ],
    [
      4,
      1,
      "Agenda de 30 minutos",
      "Reuniones que sí cierran acuerdos",
      "Crea una agenda de 30 min para [tema] con [participantes]: resumen previo de 3 líneas, 2 decisiones y tiempos."
    ],
    [
      5,
      2,
      "Hoja de ruta en tabla",
      "Pasa de ideas a dueños y fechas",
      "Convierte estas notas en una tabla de 4 semanas: [Semana / Meta / Responsable / Entregable / Riesgo].\n\n[Pega notas]"
    ],
    [
      6,
      2,
      "Pitch de 1 minuto",
      "Consigue apoyo entre áreas",
      "Para [propuesta], lista 2 objeciones probables de [otra área] y redacta un pitch breve que las responda desde el inicio."
    ],
    [
      7,
      2,
      "Acta de decisiones",
      "Convierte charlas en compromisos",
      "Ordena estas notas en tabla: [Decisión / Tarea / Dueño / Fecha / Duda abierta].\n\n[Pega notas]"
    ],
    [
      8,
      2,
      "Resumen semanal ejecutivo",
      "Reporta en la mitad de tiempo",
      "Avance semanal: [notas]. Resúmelo en 8 líneas: 2 logros, 1 bloqueo + ayuda necesaria, y 2 prioridades de la próxima semana."
    ],
    [
      9,
      3,
      "Feedback claro en 1:1",
      "Cuida la motivación y el estándar",
      "Según [situación y feedback], dame 3 frases de apertura serenas que dejen claro el cambio esperado."
    ],
    [
      10,
      3,
      "Negociación de alcance",
      "Protege al equipo con opciones",
      "No cabe [nueva solicitud] en el plazo actual. Redacta una respuesta amable con 3 opciones: menor alcance, nueva fecha o apoyo extra."
    ],
    [
      11,
      3,
      "Métricas KPI claras",
      "Mide impacto real, no solo actividad",
      "Define para [proyecto] 2 indicadores adelantados, 2 de resultado y 3 preguntas semanales de seguimiento."
    ],
    [
      12,
      3,
      "Cierre de portafolio trimestral",
      "Elige qué escalar o cerrar",
      "Proyectos del trimestre: [lista]. Separa en Escalar / Delegar o automatizar / Cerrar, y ajusta 2 líneas de mis instrucciones."
    ]
  ],
  "spark": [
    [
      1,
      1,
      "De 10 ideas a 1",
      "Elige una ganadora hoy",
      "Ideas que tengo en mente: [3–5 ideas]. Puntúalas de 1 a 5 por esfuerzo y rapidez de prueba, y elige solo 1 para probar hoy."
    ],
    [
      2,
      1,
      "Primer paso de 15 min",
      "Rompe la parálisis de inicio",
      "Estoy aplazando [tarea]. Dame un primer paso mínimo de 15 minutos y qué significa “terminado” al sonar el reloj."
    ],
    [
      3,
      1,
      "Checklist de 3 pasos",
      "Cierra lo que empezaste",
      "Para terminar [trabajo], haz un checklist de 3 pasos incluyendo datos fáciles de olvidar: cifras, enlaces y destinatarios."
    ],
    [
      4,
      1,
      "Ordena una nota de voz",
      "Convierte ideas sueltas en acción",
      "Saca 1 idea principal, 3 tareas y 1 pregunta de esta nota rápida, lista para pegar en chat.\n\n[Pega nota]"
    ],
    [
      5,
      2,
      "Experimento de 1 día",
      "Valida antes de construir de más",
      "Antes de invertir 2 semanas en [idea], diseña 2 pruebas baratas de 1 día con criterio claro de seguir o frenar."
    ],
    [
      6,
      2,
      "3 ganchos iniciales",
      "Atrapa atención desde la línea 1",
      "Escribe 3 aperturas para [tema]: pregunta cercana, dato sorprendente e historia corta. Elige la mejor para [público]."
    ],
    [
      7,
      2,
      "Plantilla de presentación",
      "No reescribas siempre lo mismo",
      "Crea un resumen de 5 líneas sobre [tema] comprensible en 10 seg y respuestas cortas para 2 dudas frecuentes."
    ],
    [
      8,
      2,
      "Auditoría de detalles",
      "Caza errores antes de enviar",
      "Revisa este borrador buscando: fechas/cifras erróneas, frases vagas, falta de llamado a la acción y exageraciones.\n\n[Pega borrador]"
    ],
    [
      9,
      3,
      "1 idea → 3 formatos",
      "Reutiliza sin empezar de cero",
      "Convierte [nota/texto] en: (1) post corto para redes, (2) aviso de 5 líneas para el equipo, (3) 3 preguntas para reunión."
    ],
    [
      10,
      3,
      "Semana por energía",
      "Separa crear de cerrar",
      "Mis tareas de la semana: [lista]. Propón una agenda ligera separando bloques creativos de bloques de cierre y revisión."
    ],
    [
      11,
      3,
      "Preguntas para feedback real",
      "Evita elogios vacíos",
      "Voy a mostrar [borrador]. Dame 3 preguntas breves que revelen fallos reales en vez de un “está bien”."
    ],
    [
      12,
      3,
      "Revisión de cierres (12 sem)",
      "Detecta dónde pierdes impulso",
      "Compara lo que inicié ([lista]) vs. terminé ([lista]). Señala 2 patrones de abandono y 1 hábito semanal de cierre con IA."
    ]
  ],
  "explorer": [
    [
      1,
      1,
      "Time-box de exploración",
      "Pon fin antes de investigar",
      "Quiero explorar [tema] en 45 min. Arma un plan en 3 bloques (15m mapa / 15m prueba / 15m cierre) y criterio para parar."
    ],
    [
      2,
      1,
      "Hechos vs. hipótesis",
      "Distingue evidencia de intuición",
      "Ordena estas notas en tabla: [Hechos verificados / Mi hipótesis / Información faltante].\n\n[Pega notas]"
    ],
    [
      3,
      1,
      "Tarjeta de 30 segundos",
      "Explica fácil lo complejo",
      "Hallazgo: [idea]. Resúmelo en 30 seg: [Conclusión en 1 línea / Por qué importa / 1 ejemplo concreto]."
    ],
    [
      4,
      1,
      "5 preguntas guía",
      "Investiga con dirección",
      "Para entender [tema], dame las 5 preguntas clave en orden: bases → mecanismo → contraevidencia."
    ],
    [
      5,
      2,
      "Puente entre dos áreas",
      "Encuentra conexiones originales",
      "Busca 3 principios comunes entre [mi trabajo] y [otro interés], y propón 1 prueba pequeña para este mes."
    ],
    [
      6,
      2,
      "Síntesis en 10 líneas",
      "Extrae señal de textos largos",
      "De este texto saca: (1) tesis en 3 líneas, (2) punto más inesperado, (3) 2 afirmaciones para verificar.\n\n[Pega texto]"
    ],
    [
      7,
      2,
      "Busca evidencia contraria",
      "Evita enamorarte de una sola idea",
      "Mi hipótesis es: “[hipótesis]”. Dame 3 razones sólidas por las que podría fallar y qué pruebas suelen citar los críticos."
    ],
    [
      8,
      2,
      "Ordena notas sueltas",
      "Haz buscables tus ideas",
      "Etiqueta estas notas con hasta 3 palabras clave, agrúpalas y crea un índice con resúmenes de 1 línea.\n\n[Pega notas]"
    ],
    [
      9,
      3,
      "De estudio a entregable",
      "Publica algo antes de leer más",
      "Lo que aprendí: [resumen]. Sugiere 2 entregables pequeños que pueda cerrar esta semana sin investigar más."
    ],
    [
      10,
      3,
      "Detector de contexto faltante",
      "Evita saltos lógicos al escribir",
      "Lee este texto: [borrador]. Señala 3 puntos donde un lector nuevo se perdería y añade una frase puente en cada uno."
    ],
    [
      11,
      3,
      "Mapa trimestral de temas",
      "Conecta lo aprendido en 3 meses",
      "Temas explorados: [lista]. Agrúpalos en 3–4 ejes y elige 1 para profundizar el próximo trimestre."
    ],
    [
      12,
      3,
      "Auditoría de investigación",
      "Equilibra profundidad y cierre",
      "Compara mis búsquedas útiles vs. interminables: [ejemplos]. Redacta 2 reglas breves para saber cuándo detenerme."
    ]
  ],
  "operator": [
    [
      1,
      1,
      "Checklist estándar",
      "Elimina olvidos repetitivos",
      "Hago [tarea recurrente]. Crea una tabla checklist por etapas: [Fase / Ítem / Criterio de aprobación]."
    ],
    [
      2,
      1,
      "Auditoría de inconsistencias",
      "Detecta fallos de cifras y fechas",
      "Revisa este doc buscando: cifras/fechas contradictorias, responsables poco claros, falta de respaldo y puntos para verificar a mano.\n\n[Pega doc]"
    ],
    [
      3,
      1,
      "Plantilla con huecos",
      "Deja de redactar desde cero",
      "Crea una plantilla para [correo/reporte] dejando solo [campos entre corchetes] y añade 3 recordatorios de control."
    ],
    [
      4,
      1,
      "Piloto seguro de IA",
      "Gana velocidad sin perder control",
      "Paso manual semanal: [tarea]. Propón 1 prueba de bajo riesgo donde la IA prepare el borrador y yo mantenga la revisión final."
    ],
    [
      5,
      2,
      "Convierte notas en SOP",
      "Documenta procesos repetibles",
      "Convierte estas notas en un SOP claro: [Objetivo / Requisitos / Pasos / Excepciones / Criterio de cierre].\n\n[Pega notas]"
    ],
    [
      6,
      2,
      "Tabla comparativa de reglas",
      "Contrasta versiones sin adivinar",
      "Compara Versión A vs. B en tabla: [Ítem / Antes / Después / Impacto / Verificar]. No inventes datos.\n\n[Pega texto]"
    ],
    [
      7,
      2,
      "Matriz de excepciones",
      "Responde con calma a fallos",
      "Lista 5 errores comunes en [proceso] en tabla: [Síntoma / Primera revisión / Escalado / Respuesta]."
    ],
    [
      8,
      2,
      "Revisión de fórmulas",
      "Valida lógica y bordes",
      "Revisa esta fórmula o regla: [detalle]. Comprueba ceros/vacíos/duplicados, supuestos ocultos y una versión más limpia."
    ],
    [
      9,
      3,
      "Filtro de revisión en 2 niveles",
      "Enfócate en lo de alto riesgo",
      "Clasifica [ítems] en riesgo Alto/Medio/Bajo y separa qué puede prefiltrar la IA y qué debo revisar yo."
    ],
    [
      10,
      3,
      "Mejora reversible de 1 semana",
      "Prueba cambios con seguridad",
      "El cuello de botella en [proceso] es [paso]. Diseña una prueba reversible de 1 semana con 2 métricas claras."
    ],
    [
      11,
      3,
      "Control final de 5 min",
      "Revisión fría antes de entregar",
      "Lee este borrador como auditor estricto. Separa [Imprescindible corregir] de [Mejora opcional].\n\n[Pega borrador]"
    ],
    [
      12,
      3,
      "Inventario de 12 semanas",
      "Cataloga tus activos reutilizables",
      "Plantillas y SOP creados: [lista]. Ordénalos por uso y sugiere 2 tareas seguras para estandarizar pronto."
    ]
  ],
  "captain": [
    [
      1,
      1,
      "Notas → tabla de acciones",
      "Cierra seguimientos en 3 min",
      "Convierte estas notas en tabla: [Decisión / Acción / Dueño / Fecha / Pendiente] y añade resumen de 5 líneas.\n\n[Pega notas]"
    ],
    [
      2,
      1,
      "Borrador RACI",
      "Elimina dudas de quién hace qué",
      "Para [proyecto], arma una tabla RACI y marca roles duplicados o vacíos."
    ],
    [
      3,
      1,
      "Solicitud clara y amable",
      "Pide con fecha sin fricción",
      "Redacta un mensaje a [persona] pidiendo [entregable] para [fecha], con propósito, archivos y dónde avisar bloqueos."
    ],
    [
      4,
      1,
      "Check-in semanal de 4 preguntas",
      "Reuniones de 10 min útiles",
      "Crea 4 preguntas semanales para [equipo] sobre avance, bloqueos, prioridades y traspasos."
    ],
    [
      5,
      2,
      "Aviso de cambio de fecha",
      "Cuida la confianza ante retrasos",
      "[Proyecto] se retrasa [tiempo] por [motivo]. Redacta aviso con causa real, impacto, nueva fecha y prevención."
    ],
    [
      6,
      2,
      "1 alternativa práctica",
      "Prueba algo nuevo sin riesgo",
      "Siempre hacemos [proceso] así: [método]. Sugiere 1 alternativa realista de bajo riesgo en tabla pros/contras."
    ],
    [
      7,
      2,
      "Checklist de traspaso",
      "Evita huecos entre equipos",
      "Cuando [Equipo A] pasa [tarea] a [Equipo B], arma un checklist de insumos, criterio de listo y confirmación."
    ],
    [
      8,
      2,
      "Mediación de prioridades",
      "Desbloquea choques de agenda",
      "[Área A] y [Área B] piden urgencia. Redacta un mensaje sereno proponiendo orden según meta común."
    ],
    [
      9,
      3,
      "Guía de 1 página",
      "Acelera la inducción del equipo",
      "Normas del equipo: [resumen]. Haz una guía de 1 página: tareas clave, canales y preguntas frecuentes."
    ],
    [
      10,
      3,
      "Semáforo trimestral",
      "Detecta metas en riesgo pronto",
      "Evalúa [3–5 metas] en Verde/Amarillo/Rojo y sugiere 1 ajuste realista por meta en alerta."
    ],
    [
      11,
      3,
      "Simplifica seguimiento",
      "Reduce reportes que nadie lee",
      "Reportes y reuniones actuales: [lista]. Señala duplicados y qué fusionar o eliminar."
    ],
    [
      12,
      3,
      "Retrospectiva trimestral",
      "Lleva aprendizajes al siguiente ciclo",
      "Con estos logros y fallos ([notas]), crea una retro de 1 página y 3 reglas prácticas para el próximo trimestre."
    ]
  ],
  "connector": [
    [
      1,
      1,
      "Reduce pendientes a 3",
      "Respira y ordena el caos",
      "Tengo notas mezcladas: [pega]. Ordénalas en [Top 3 hoy / Esperando respuesta / Puede esperar o salir]."
    ],
    [
      2,
      1,
      "Límites en 2 tonos",
      "Di no sin dañar la relación",
      "Necesito rechazar o mover [solicitud]. Dame versión (1) cálida y (2) clara y firme."
    ],
    [
      3,
      1,
      "Resumen en 3 líneas",
      "Fija acuerdos tras conversar",
      "Hablé con [persona] sobre: [notas]. Redacta un mensaje cercano en 3 líneas: [Acordado / Haré / Hará]."
    ],
    [
      4,
      1,
      "Humaniza textos rígidos",
      "Claridad sin frialdad",
      "Reescribe este aviso para que suene cercano y claro sin perder ninguna fecha ni norma.\n\n[Pega texto]"
    ],
    [
      5,
      2,
      "Ensayo de charla difícil",
      "Abre temas delicados con calma",
      "Debo hablar de [tema] con [persona]. Anticipa 2 reacciones y dame 3 frases iniciales respetuosas y claras."
    ],
    [
      6,
      2,
      "Respuestas rápidas humanas",
      "Contesta rápido sin sonar a bot",
      "Preguntas frecuentes que recibo: [lista]. Crea plantillas cortas y cálidas fáciles de editar."
    ],
    [
      7,
      2,
      "Resumen de 5 líneas para chat",
      "Haz que lean documentos largos",
      "Resume esto para el grupo en máx. 5 líneas: [Novedad / Qué cambia / Qué pedimos].\n\n[Pega doc]"
    ],
    [
      8,
      2,
      "Cierre de viernes (5 min)",
      "No arrastres pendientes",
      "Hazme mi cierre semanal con 3 preguntas: qué terminé, qué respuesta espero y cuál es mi primer paso del lunes."
    ],
    [
      9,
      3,
      "Seguimiento cercano",
      "Mantén vínculos sin presión",
      "Según [persona y tema], escribe un mensaje de gracias o seguimiento en versión de 2 y 4 líneas."
    ],
    [
      10,
      3,
      "Alineación de urgencias",
      "No prometas todo a todos",
      "Llegaron 2 urgencias ([A] y [B]). Redacta un mensaje amable pidiendo acordar cuál va primero."
    ],
    [
      11,
      3,
      "Tu idea en 1 página",
      "Pasa del habla fluida al papel",
      "Ordena mi idea ([notas]) en: [Problema / Propuesta / Beneficio / Primer paso pequeño]."
    ],
    [
      12,
      3,
      "Kit de comunicación (12 sem)",
      "Guarda tus mejores frases",
      "Agrupa mis mejores mensajes ([lista]) como plantillas y sugiere 1 micro-hábito con IA para el seguimiento."
    ]
  ],
  "pragmatist": [
    [
      1,
      1,
      "Resumen en 5 líneas",
      "Ahorra lectura e ir al grano",
      "Resume esto en 5 líneas sin intro: conclusión, fechas/cifras y qué me toca hacer.\n\n[Pega texto]"
    ],
    [
      2,
      1,
      "Respuesta en 10 seg",
      "Contesta sin darle vueltas",
      "Redacta una respuesta amable de 2–3 líneas diciendo [sí / no / después] a este mensaje.\n\n[Pega mensaje]"
    ],
    [
      3,
      1,
      "3 plantillas de uso diario",
      "No teclees lo mismo cada semana",
      "Situaciones frecuentes: [3 casos]. Dame 3 plantillas mínimas para cambiar solo nombre y fecha."
    ],
    [
      4,
      1,
      "Elige 1 sola tarea hoy",
      "Cero planes eternos",
      "Lista: [tareas]. Sin análisis largo: dime (1) la más urgente o rápida hoy y (2) qué pasa a mañana."
    ],
    [
      5,
      2,
      "Borrador de formularios",
      "Evita la página en blanco",
      "Debo redactar [reporte/solicitud] con estos datos: [puntos]. Dame un borrador listo para copiar sin intro."
    ],
    [
      6,
      2,
      "2 soluciones más baratas",
      "Evita herramientas innecesarias",
      "Compara 2 formas simples y baratas de resolver [problema]: [Pros / Contras / Tiempo]."
    ],
    [
      7,
      2,
      "Prep de 1 minuto",
      "Entra sabiendo qué preguntar",
      "Llamada breve con [persona] sobre [tema]. Dame 3 preguntas clave y 1 frase con mi postura."
    ],
    [
      8,
      2,
      "Check de 10 segundos",
      "Solo evita los errores caros",
      "Lista los 3 errores más graves en [tarea] para revisarlos en 10 segundos antes de enviar."
    ],
    [
      9,
      3,
      "Pulido rápido de texto",
      "Corrige sin cambiar tu voz",
      "Corrige ortografía, frases raras y texto largo sin cambiar el sentido ni añadir relleno.\n\n[Pega borrador]"
    ],
    [
      10,
      3,
      "Alerta rápida de riesgo",
      "Mira si algo puede fallar luego",
      "Mi solución rápida para [problema]: [plan]. Si puede complicarse después, dímelo en máx. 2 líneas."
    ],
    [
      11,
      3,
      "1 atajo que ahorra tiempo",
      "Menos fricción semanal",
      "Mi tarea más pesada es [tarea]. Sin automatizaciones complejas, dame 1 atajo de copiar/pegar con IA."
    ],
    [
      12,
      3,
      "Quédate con los 5 mejores",
      "Limpia lo que no usaste",
      "Prompts que sí usé en 12 semanas: [lista]. Fusiona repetidos y deja un top 5 para mis notas."
    ]
  ]
};
  function format(o) {
    var out = {};
    Object.keys(o).forEach(function (k) {
      out[k] = o[k].map(function (r) { return { week: r[0], phase: r[1], title: r[2], goal: r[3], prompt: r[4] }; });
    });
    return out;
  }
  var formatted = format(DATA);
  root.AI_SETUP_WEEKS = root.AI_SETUP_WEEKS || {};
  root.AI_SETUP_WEEKS.es = formatted;
  if (root.AI_SETUP && root.AI_SETUP.WEEKS) root.AI_SETUP.WEEKS.es = formatted;
  if (typeof module !== "undefined" && module.exports) module.exports = formatted;
})(typeof window !== "undefined" ? window : globalThis);
