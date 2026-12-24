/* OCEAN AI Setup Guide — 12-week prompts (EN) */
(function (root) {
  var DATA = {
  "architect": [
    [
      1,
      1,
      "Stress-test your AI instructions",
      "Verify your custom instructions on a real problem",
      "Test that my custom instructions are active. Take [current work problem] and reply in 10 lines max: Recommendation → 3 reasons → Hidden assumptions → Smallest next step."
    ],
    [
      2,
      1,
      "Force an 80% 1-page draft",
      "Share early instead of over-polishing solo",
      "Compress this messy note into an 80%-ready 1-page draft I can share today. Keep only the 2 assumptions that would cause confusion if left out.\n\n[Paste notes]"
    ],
    [
      3,
      1,
      "Counterargument simulator",
      "Spot blind spots before pitching",
      "Here is my proposal: [summary]. Play both a skeptical operator and a busy decision-maker. Give 3 sharp objections from each, plus a 1-line response I can prepare."
    ],
    [
      4,
      1,
      "Narrow to 3 decision criteria",
      "Break out of endless option comparing",
      "I am stuck choosing between [Option A / B / C]. Pick just 3 decision criteria, score them in a table, and recommend one winner based on those criteria."
    ],
    [
      5,
      2,
      "Structure messy source material",
      "Turn raw docs into a decision map",
      "Read the text below and organize it into 4 blocks: [Core claims / Supporting evidence / Conflicts / Still unverified].\n\n[Paste doc]"
    ],
    [
      6,
      2,
      "Build a reusable review framework",
      "Standardize recurring analytical work",
      "I do [recurring task, e.g. proposal review] every month. Write a reusable 5-step checklist prompt I can paste into AI to review it consistently every time."
    ],
    [
      7,
      2,
      "Plain-language translation",
      "Make dense logic easy to scan in 30 seconds",
      "Rewrite this draft so a smart colleague outside my field understands it in 30 seconds. Replace jargon with plain words and put the conclusion in sentence 1.\n\n[Paste draft]"
    ],
    [
      8,
      2,
      "Edge-case failure table",
      "Catch breakdown modes before launch",
      "List 5 ways [new process/feature] could fail in real use. Put them in a likelihood × impact table with one concrete safeguard per row."
    ],
    [
      9,
      3,
      "Stakeholder version splitter",
      "Tailor one conclusion to 3 audiences",
      "Rewrite this proposal in 3 short versions (4 lines each): (1) Executives (numbers & risk), (2) Delivery team (workflow impact), (3) Customers/external (value & trust).\n\n[Summary]"
    ],
    [
      10,
      3,
      "Cut 30% complexity",
      "Simplify workflows that grew heavy",
      "Here is my current [workflow / reporting setup]. Keep the same goal, and point out the exact 30% of steps, docs, or meetings I can merge or remove."
    ],
    [
      11,
      3,
      "6-month pre-mortem",
      "Pressure-test long-term plans",
      "Assume today’s [6-month plan] failed. Give the 4 most plausible causes and 2 safeguards I should put in place this week."
    ],
    [
      12,
      3,
      "12-week playbook upgrade",
      "Lock winning patterns into instructions",
      "Over the past 12 weeks I used AI for [tasks/prompts]. Extract my top 3 highest-leverage patterns and write 2 new lines to append to my Claude/ChatGPT instructions."
    ]
  ],
  "conductor": [
    [
      1,
      1,
      "Apply a priority brake",
      "Keep only 1–2 top initiatives active",
      "Here is everything I am currently juggling: [list]. Sort it ruthlessly into: Do now (1) / Park / Drop or delegate — based on impact and deadline."
    ],
    [
      2,
      1,
      "4-line delegation brief",
      "Hand off cleanly with fewer reworks",
      "I need to hand off [task]. Write a 4-line brief (Goal, Deliverable standard, Deadline, Check-in point) plus a short Slack/chat message ready to send."
    ],
    [
      3,
      1,
      "Pre-kickoff risk check",
      "Catch gaps before rallying the team",
      "We launch [project] next week. Name 2 execution risks to verify first, 1 stakeholder I might be forgetting, and 2 tough questions my team will likely ask."
    ],
    [
      4,
      1,
      "Tight 30-min meeting agenda",
      "Turn discussions into decisions",
      "Design a 30-minute meeting for [topic] with [attendees]. Include a 3-line pre-read, 2 decisions we must close, and a time-boxed agenda."
    ],
    [
      5,
      2,
      "1-page roadmap table",
      "Turn plans into owners and dates",
      "Convert the notes below into a 4-week roadmap table: [Week / Goal / Owner / Deliverable / Main risk].\n\n[Paste notes]"
    ],
    [
      6,
      2,
      "1-minute cross-team pitch",
      "Win buy-in fast from peers",
      "For [proposal], first list 2 reasons [other team/lead] might push back. Then write a 1-minute pitch and a short Slack announcement that addresses them upfront."
    ],
    [
      7,
      2,
      "Decision-log recap",
      "Lock meeting talk into accountability",
      "Turn these meeting notes into a table: [Decision / Action item / Owner / Due date / Open question].\n\n[Paste notes]"
    ],
    [
      8,
      2,
      "Weekly exec status digest",
      "Cut reporting prep time in half",
      "Here is my team’s progress this week: [notes]. Write an 8-line leadership update: 2 wins, 1 blocker + ask, and top 2 priorities next week."
    ],
    [
      9,
      3,
      "Clear + motivating 1:1 feedback",
      "Keep standards high without friction",
      "Based on [teammate situation & feedback], draft 3 calm opening lines for a 1:1 that protect morale while making the required change unmistakable."
    ],
    [
      10,
      3,
      "Scope-cut negotiation note",
      "Protect team capacity with options",
      "I cannot fit [new request] into our current timeline. Draft a polite reply offering 3 clear options: (1) reduced scope, (2) later deadline, (3) extra support."
    ],
    [
      11,
      3,
      "Sharp KPI check",
      "Measure outcomes, not just motion",
      "For [project], define 2 leading indicators and 2 outcome metrics, plus 3 quick weekly review questions."
    ],
    [
      12,
      3,
      "Quarterly portfolio trim",
      "Decide what to scale, delegate, or end",
      "Here are the initiatives I drove this quarter: [list]. Sort them by energy vs. impact into Scale / Delegate or automate / Sunset, and suggest 2 tweaks to my AI instructions."
    ]
  ],
  "spark": [
    [
      1,
      1,
      "Cut 10 ideas down to 1",
      "Pick one winner instead of juggling all",
      "Here are ideas bouncing around in my head: [list 3–5]. Score each 1–5 on effort and speed of feedback, then pick the single best one to test today."
    ],
    [
      2,
      1,
      "One 15-minute first move",
      "Beat procrastination on big ideas",
      "I keep delaying [task]. Give me one tiny 15-minute first step I can do right now and what \"done\" looks like when the timer stops."
    ],
    [
      3,
      1,
      "3-step closing checklist",
      "Actually finish what you started",
      "To ship [in-progress work] cleanly, write a tight 3-step closing checklist that includes easy-to-miss details like numbers, links, and recipients."
    ],
    [
      4,
      1,
      "Clean up a raw voice note",
      "Turn bursts of thought into clear asks",
      "Pull 1 core takeaway, 3 action items, and 1 open question from this raw note. Format it so I can drop it straight into chat.\n\n[Paste note]"
    ],
    [
      5,
      2,
      "1-day MVP experiment",
      "Test before spending two weeks building",
      "Before spending 2 weeks on [idea], design 2 ways to test demand in a single day, with clear pass/stop numbers."
    ],
    [
      6,
      2,
      "3 storytelling hooks",
      "Find the sharpest opening line fast",
      "Write 3 opening lines for [pitch/post/doc]: (1) Relatable question, (2) Surprising fact, (3) Mini story. Recommend the best fit for [audience]."
    ],
    [
      7,
      2,
      "Reusable pitch template",
      "Stop rewriting the same intro",
      "I keep explaining [topic] from scratch. Write a crisp 5-line intro people get in 10 seconds, plus short answers to 2 common questions."
    ],
    [
      8,
      2,
      "Missing-detail audit",
      "Catch slips right before shipping",
      "Review this draft for: (1) wrong numbers/dates, (2) vague pronouns, (3) missing call to action, and (4) over-hyped claims.\n\n[Paste draft]"
    ],
    [
      9,
      3,
      "3-channel repurposing",
      "Stretch one spark across formats",
      "Turn [one idea/note] into: (1) a short social caption, (2) a 5-line teammate update, and (3) 3 discussion questions for a meeting."
    ],
    [
      10,
      3,
      "Energy-aware weekly split",
      "Separate ideation from closing work",
      "Here is my week’s task list: [list]. Suggest a light schedule that separates creative brainstorming blocks from admin/closing blocks."
    ],
    [
      11,
      3,
      "Useful feedback questions",
      "Get real critiques, not polite praise",
      "I am sharing [prototype/draft] with peers. Write 3 short questions that uncover real weak spots instead of \"Looks good!\"."
    ],
    [
      12,
      3,
      "12-week completion review",
      "Spot why threads stall halfway",
      "Compare what I started ([list]) vs. finished ([list]) over 12 weeks. Identify 2 drop-off patterns and 1 weekly AI closing habit to fix them."
    ]
  ],
  "explorer": [
    [
      1,
      1,
      "Time-box your deep dive",
      "Set a stop line before researching",
      "I want to explore [topic] in 45 minutes total. Map a 3-block plan (15m map landscape / 15m test 1 angle / 15m write takeaway) and define when to stop."
    ],
    [
      2,
      1,
      "Facts vs. hypotheses table",
      "Separate proof from intuition",
      "Sort the notes below into a table with 3 columns: [Verified facts / My interpretation or hypothesis / Missing evidence].\n\n[Paste notes]"
    ],
    [
      3,
      1,
      "30-second reader card",
      "Translate insight for busy non-experts",
      "Here is something I discovered: [insight]. Rewrite it as a 30-second card: [1-line takeaway / Why it matters / 1 concrete example]."
    ],
    [
      4,
      1,
      "5-question research tree",
      "Replace wandering with sharp inquiry",
      "To truly understand [topic], give me the 5 highest-leverage questions in order: basics → core mechanism → counter-evidence."
    ],
    [
      5,
      2,
      "Cross-field idea bridge",
      "Turn curiosity into practical experiments",
      "Find 3 shared principles between [my work field] and [another interest]. Suggest 1 tiny experiment to test at work this month."
    ],
    [
      6,
      2,
      "10-line deep-read digest",
      "Extract signal from long material",
      "From the long piece below, pull: (1) 3-line thesis, (2) the most surprising point, and (3) 2 claims worth questioning or verifying.\n\n[Paste text]"
    ],
    [
      7,
      2,
      "Disconfirming evidence search",
      "Guard against falling in love with one thesis",
      "My current hypothesis is: \"[hypothesis]\". Give 3 strong reasons it could be wrong and the kinds of evidence critics point to."
    ],
    [
      8,
      2,
      "Structure scattered notes",
      "Make old ideas searchable",
      "Tag each loose note below with up to 3 keywords, group related thoughts together, and create a short table of contents with 1-line summaries.\n\n[Paste notes]"
    ],
    [
      9,
      3,
      "Research-to-artifact bridge",
      "Ship something before reading more",
      "Here is what I learned so far: [summary]. Recommend 2 small tangible outputs I can finish this week without doing more research, ordered easiest first."
    ],
    [
      10,
      3,
      "Missing-context checker",
      "Catch jumps in logic readers miss",
      "Read this explanation: [paste draft]. Flag 3 places where a new reader might ask \"Where did that come from?\" and add 1 bridge sentence for each."
    ],
    [
      11,
      3,
      "Quarterly knowledge map",
      "Connect themes into a real body of work",
      "Here are topics I explored over 3 months: [list]. Cluster them into 3–4 bigger themes and pick 1 worth going deeper on next quarter."
    ],
    [
      12,
      3,
      "12-week research habit audit",
      "Balance depth with finishing",
      "Review my AI research sessions ([good examples / endless ones]). Write 2 crisp \"stop researching\" rules I can add to my custom instructions."
    ]
  ],
  "operator": [
    [
      1,
      1,
      "Standardize a checklist",
      "Eliminate misses in recurring work",
      "I handle [recurring task, e.g. monthly close / QA / release]. Build a repeatable checklist table: [Phase / Item / Pass criteria]."
    ],
    [
      2,
      1,
      "Draft discrepancy audit",
      "Catch mismatched numbers and terms fast",
      "Audit the doc below for: (1) conflicting dates or figures, (2) unclear owners, (3) missing proof, and (4) items requiring manual human double-check.\n\n[Paste doc]"
    ],
    [
      3,
      1,
      "Fill-in-the-blank template",
      "Stop drafting routine docs from zero",
      "Create a clean template for [routine email/report]. Leave only [bracketed fields] blank and add 3 quick QA reminders at the bottom."
    ],
    [
      4,
      1,
      "One low-risk AI pilot",
      "Improve speed without breaking standards",
      "Here is a manual step I repeat weekly: [step]. Propose 1 low-risk AI draft-prep pilot that keeps my full human review intact, plus pass criteria."
    ],
    [
      5,
      2,
      "Convert notes into an SOP",
      "Make work repeatable by anyone",
      "Turn these messy notes into a clear SOP with: [Purpose / Prerequisites / Step-by-step / Exception handling / Done criteria].\n\n[Paste notes]"
    ],
    [
      6,
      2,
      "Policy/version diff table",
      "Compare two rules without guessing",
      "Compare Version A vs. Version B below in a table: [Item / Before / After / Practical impact / Needs verification]. Do not guess missing facts.\n\n[Paste text]"
    ],
    [
      7,
      2,
      "Exception-handling matrix",
      "Stay calm when edge cases hit",
      "List 5 common exceptions or errors in [process]. Format a table: [Symptom / First check / Escalation trigger / Reply template]."
    ],
    [
      8,
      2,
      "Formula & logic sanity check",
      "Cross-check calculations before trust",
      "Review this calculation or spreadsheet logic: [paste formula/rules]. Check (1) edge cases (0, blanks, duplicates), (2) hidden assumptions, (3) a cleaner equivalent."
    ],
    [
      9,
      3,
      "2-tier review filter",
      "Save deep focus for high-risk items",
      "Sort [list of items to review] into High / Medium / Low risk. Separate what AI can pre-screen vs. what I must verify personally."
    ],
    [
      10,
      3,
      "Reversible 1-week upgrade",
      "Test process tweaks safely",
      "The slowest step in [workflow] is [bottleneck]. Design a reversible 1-week improvement test with 2 objective success metrics."
    ],
    [
      11,
      3,
      "Final 5-min quality gate",
      "Run a calm reviewer check before sending",
      "Read this final draft like a strict auditor. Split findings into [Must fix before sending] vs. [Optional polish].\n\n[Paste draft]"
    ],
    [
      12,
      3,
      "12-week asset inventory",
      "Catalog reusable templates and SOPs",
      "Here are the checklists/templates I built with AI: [list]. Rank them by reuse value and recommend the 2 safest tasks to standardize next quarter."
    ]
  ],
  "captain": [
    [
      1,
      1,
      "Notes-to-actions table",
      "Finish meeting follow-ups in 3 minutes",
      "Turn these meeting notes into a table: [Decision / Action item / Owner / Due date / Open issue], plus a 5-line recap ready to share.\n\n[Paste notes]"
    ],
    [
      2,
      1,
      "Quick RACI draft",
      "Remove owner confusion and overlap",
      "For [project], draft a RACI table (Responsible, Accountable, Consulted, Informed) and flag any duplicated or missing ownership."
    ],
    [
      3,
      1,
      "Clear & respectful ask email",
      "Set firm dates without friction",
      "Draft an email/chat asking [person] for [deliverable] by [date]. Include purpose, needed files, reply deadline, and where to flag blockers."
    ],
    [
      4,
      1,
      "4-question weekly check-in",
      "Keep 10-minute syncs sharp",
      "Write 4 weekly check-in questions for [team] covering progress, blockers, priorities, and handoffs — brief enough to finish in 10 minutes."
    ],
    [
      5,
      2,
      "Delay/change notice",
      "Keep trust steady when dates shift",
      "[Project] is delayed by [duration] due to [reason]. Write a stakeholder update: factual cause, impact, revised date, and prevention step."
    ],
    [
      6,
      2,
      "One grounded alternative",
      "Test fresh ideas without risk",
      "Our team always runs [process] this way: [current method]. Propose 1 practical, low-risk alternative worth piloting once, with a simple pros/cons table."
    ],
    [
      7,
      2,
      "Cross-team handoff checklist",
      "Stop gaps between teams",
      "When [Team A] hands [work] to [Team B], items get dropped. Create a handoff checklist covering required inputs, done criteria, and confirmation note."
    ],
    [
      8,
      2,
      "Priority-clash mediator note",
      "Resolve competing asks smoothly",
      "[Team A] and [Team B] both mark their request urgent. Draft a calm note aligning on shared goals and proposing a clear sequence."
    ],
    [
      9,
      3,
      "1-page onboarding guide",
      "Ramp new teammates faster",
      "Here are our team’s rhythms and norms: [summary]. Write a clean 1-page Day-1 guide covering core work, comms channels, and FAQs."
    ],
    [
      10,
      3,
      "Milestone traffic-light view",
      "Spot slipping goals early",
      "Review [3–5 quarterly goals] with a Green / Yellow / Red status table and suggest 1 realistic adjustment per Yellow or Red item."
    ],
    [
      11,
      3,
      "Cut coordination overhead",
      "Trim status docs nobody reads",
      "Here are our recurring status sheets, updates, and meetings: [list]. Identify duplicates and suggest which to merge or sunset."
    ],
    [
      12,
      3,
      "12-week team retro summary",
      "Carry lessons into next quarter",
      "Based on these quarterly wins and pain points ([notes]), write a 1-page team retro summary and 3 concrete operating rules for next quarter."
    ]
  ],
  "connector": [
    [
      1,
      1,
      "Sort scattered tasks to Top 3",
      "Breathe and clear mental clutter",
      "My notes and tasks are everywhere: [paste]. Sort them kindly into [Top 3 today / Waiting on someone / Okay to drop]."
    ],
    [
      2,
      1,
      "2-tone boundary message",
      "Say no without straining relationships",
      "I need to decline or reschedule [request]. Draft 2 natural versions: (1) warm and gentle, (2) clear and firm with no ambiguity."
    ],
    [
      3,
      1,
      "3-line post-chat recap",
      "Keep verbal promises documented",
      "I just talked with [person] about: [rough notes]. Turn it into a friendly 3-line follow-up: [Agreed / I’ll do / They’ll do]."
    ],
    [
      4,
      1,
      "Humanize a stiff notice",
      "Make formal text easy to read",
      "This policy/notice sounds cold: [paste text]. Keep every date and rule accurate, and rewrite it in a clear, warm human voice."
    ],
    [
      5,
      2,
      "Hard-conversation rehearsal",
      "Open sensitive talks calmly",
      "I need to discuss [sensitive topic] with [person]. Suggest 2 likely reactions and 3 calm opening sentences that state my view clearly."
    ],
    [
      6,
      2,
      "Natural FAQ reply cards",
      "Respond fast without sounding robotic",
      "Here are 2–3 questions I get repeatedly: [list]. Write short, warm, editable reply templates that still sound like a real person."
    ],
    [
      7,
      2,
      "5-line chat summary",
      "Share long docs people actually read",
      "Condense this long doc for a team Slack/chat channel in 5 lines max: [Core news / What it changes / Quick ask].\n\n[Paste doc]"
    ],
    [
      8,
      2,
      "Friday 5-min wrap-up",
      "Prevent loose threads from snowballing",
      "Act as my quick Friday check-in. Ask just 3 things: (1) what I wrapped up, (2) what replies are still pending, (3) my #1 Monday morning move."
    ],
    [
      9,
      3,
      "Warm follow-up note",
      "Nurture connections naturally",
      "Based on [person & chat topic], draft a low-pressure thank-you / check-in message in 2 lengths: 2 lines and 4 lines."
    ],
    [
      10,
      3,
      "Gentle priority alignment",
      "Avoid overpromising to everyone",
      "Two urgent requests ([A] and [B]) just landed at once. Write a respectful message asking stakeholders to agree which goes first."
    ],
    [
      11,
      3,
      "Put verbal ideas on 1 page",
      "Help great spoken pitches survive in writing",
      "My idea sounds strong aloud but flat in writing: [notes]. Format it into [Problem felt / My proposal / Expected upside / Small start]."
    ],
    [
      12,
      3,
      "12-week comms kit",
      "Save the phrasing that worked best",
      "Bundle my best-performing messages from the past 12 weeks ([list]) into reusable templates, and suggest 1 tiny AI habit to keep follow-ups tidy."
    ]
  ],
  "pragmatist": [
    [
      1,
      1,
      "5-line TL;DR summary",
      "Skip filler and grab what matters",
      "Summarize this in 5 lines flat — no intro. Keep only the conclusion, dates/numbers, and what I need to do.\n\n[Paste text]"
    ],
    [
      2,
      1,
      "10-second reply draft",
      "Clear your inbox without overthinking",
      "Draft a polite, zero-fluff 2–3 line reply saying [yes / no / maybe later] to this message.\n\n[Paste message]"
    ],
    [
      3,
      1,
      "3 everyday copy-paste templates",
      "Stop retyping the same updates",
      "I send these 3 types of messages every week: [situations]. Write 3 super-short templates where I only swap names and dates."
    ],
    [
      4,
      1,
      "Pick just 1 task for today",
      "Cut planning friction completely",
      "Here is my messy task list: [list]. Skip long analysis — tell me (1) the single best quick win or urgent task today, and (2) what can wait till tomorrow."
    ],
    [
      5,
      2,
      "First draft for boring forms",
      "Never stare at a blank page",
      "I need to draft [request/report/memo] using these facts: [bullet points]. Give me a clean copy-paste draft with zero preamble."
    ],
    [
      6,
      2,
      "Cheapest 2 practical fixes",
      "Avoid overkill tools and processes",
      "Compare just 2 realistic, low-cost ways to solve [problem] in a tiny table: [Pros / Cons / Time needed]."
    ],
    [
      7,
      2,
      "1-min call prep card",
      "Walk in knowing your 3 questions",
      "I have a quick call with [person] about [topic]. Give me 3 must-ask questions and 1 sentence summarizing my stance."
    ],
    [
      8,
      2,
      "10-second fatal-error check",
      "Minimum effort to avoid big slips",
      "List the 3 costliest mistakes to miss in [routine task] so I can eyeball them in 10 seconds before submitting."
    ],
    [
      9,
      3,
      "Tighten & proofread fast",
      "Fix typos and bloat without changing voice",
      "Clean up typos, awkward phrasing, and wordy lines below. Do not change my meaning or add fluff.\n\n[Paste draft]"
    ],
    [
      10,
      3,
      "2-line hidden-risk check",
      "Spot later headaches quickly",
      "Here is my quick fix for [issue]: [plan]. It is simple — just tell me in 2 lines if anything could blow up later."
    ],
    [
      11,
      3,
      "One time-saving shortcut",
      "Save 1+ hour/month simply",
      "My most annoying weekly chore is [task]. Skip complex automation — give me 1 simple AI copy-paste shortcut that cuts time in half."
    ],
    [
      12,
      3,
      "Keep only the 5 best shortcuts",
      "Trim what you did not actually use",
      "Here are the prompts I actually used in 12 weeks: [list]. Merge duplicates and save the top 5 in a clean notes-app cheat sheet."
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
  root.AI_SETUP_WEEKS.en = formatted;
  if (root.AI_SETUP && root.AI_SETUP.WEEKS) root.AI_SETUP.WEEKS.en = formatted;
  if (typeof module !== "undefined" && module.exports) module.exports = formatted;
})(typeof window !== "undefined" ? window : globalThis);
