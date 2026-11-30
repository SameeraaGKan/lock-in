import type { Deadline, Session } from '@/lib/types'

// Finals push: Nov 30 – Dec 14, 2026 (built around the class/work calendar)
export const SEED_SESSIONS: Session[] = [
  {
    "id": "f1",
    "date": "2026-11-30",
    "start": "11:10",
    "end": "11:50",
    "task": "Submit Venture Scholars (due today) + email UT recommenders (letters due 12/20)",
    "category": "Grad apps",
    "done": false
  },
  {
    "id": "f2",
    "date": "2026-11-30",
    "start": "14:00",
    "end": "14:40",
    "task": "Ch 5.1 CFGs + derivations: Neso at 1.5x, then write grammars for aⁿbⁿ, palindromes, balanced parens",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+context+free+grammar",
    "done": false
  },
  {
    "id": "f3",
    "date": "2026-11-30",
    "start": "15:00",
    "end": "15:40",
    "task": "Ch 5.2–5.4 parse trees + ambiguity: show a grammar is ambiguous, then fix it",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+ambiguous+grammar",
    "done": false
  },
  {
    "id": "f4",
    "date": "2026-11-30",
    "start": "19:30",
    "end": "20:10",
    "task": "OBHR After-class #8: Try Negotiation Once (due 11:59 PM tonight)",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "f5",
    "date": "2026-11-30",
    "start": "20:30",
    "end": "21:10",
    "task": "Send Claude your SE Exam 3 slides/topics → get the study guide, first read-through",
    "category": "SE",
    "done": false
  },
  {
    "id": "f6",
    "date": "2026-11-30",
    "start": "21:30",
    "end": "22:10",
    "task": "OS Project 3: read the spec + HW 6, sketch the code structure",
    "category": "OS",
    "done": false
  },
  {
    "id": "f7",
    "date": "2026-12-01",
    "start": "08:00",
    "end": "08:40",
    "task": "SE study guide: section 1, then close notes and recall",
    "category": "SE",
    "done": false
  },
  {
    "id": "f8",
    "date": "2026-12-01",
    "start": "09:00",
    "end": "09:40",
    "task": "SE study guide: section 2 + recall",
    "category": "SE",
    "done": false
  },
  {
    "id": "f9",
    "date": "2026-12-01",
    "start": "14:00",
    "end": "14:40",
    "task": "Ch 5 problems from HW: grammar design + leftmost/rightmost derivations",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+derivation+tree",
    "done": false
  },
  {
    "id": "f10",
    "date": "2026-12-01",
    "start": "15:00",
    "end": "15:40",
    "task": "Ch 6.1–6.2 PDA definition, IDs, final-state vs empty-stack acceptance",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+pushdown+automata",
    "done": false
  },
  {
    "id": "f11",
    "date": "2026-12-01",
    "start": "16:00",
    "end": "16:40",
    "task": "OS Project 3: start coding the core structure",
    "category": "OS",
    "done": false
  },
  {
    "id": "f12",
    "date": "2026-12-01",
    "start": "19:30",
    "end": "20:10",
    "task": "SE study guide: rest of the sections + recall",
    "category": "SE",
    "done": false
  },
  {
    "id": "f13",
    "date": "2026-12-01",
    "start": "20:30",
    "end": "21:10",
    "task": "Build 3 PDAs for HW-style languages",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+pushdown+automata+example",
    "done": false
  },
  {
    "id": "f14",
    "date": "2026-12-01",
    "start": "21:30",
    "end": "22:10",
    "task": "SE: practice questions on your weakest topics",
    "category": "SE",
    "done": false
  },
  {
    "id": "f15",
    "date": "2026-12-02",
    "start": "08:00",
    "end": "08:40",
    "task": "SE: flashcards on definitions + diagrams",
    "category": "SE",
    "done": false
  },
  {
    "id": "f16",
    "date": "2026-12-02",
    "start": "10:00",
    "end": "10:40",
    "task": "SE: practice exam questions, timed",
    "category": "SE",
    "done": false
  },
  {
    "id": "f17",
    "date": "2026-12-02",
    "start": "11:00",
    "end": "11:40",
    "task": "SE: fix weak spots from the practice set",
    "category": "SE",
    "done": false
  },
  {
    "id": "f18",
    "date": "2026-12-02",
    "start": "12:00",
    "end": "12:40",
    "task": "Ch 6.3 CFG ↔ PDA equivalence: convert 1 grammar into a PDA",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+cfg+to+pda+conversion",
    "done": false
  },
  {
    "id": "f19",
    "date": "2026-12-02",
    "start": "14:00",
    "end": "14:40",
    "task": "OS Project 3: core implementation",
    "category": "OS",
    "done": false
  },
  {
    "id": "f20",
    "date": "2026-12-02",
    "start": "15:00",
    "end": "15:40",
    "task": "HW 5: read every problem, map each to a chapter, solve the easiest one",
    "category": "HW 5",
    "done": false
  },
  {
    "id": "f21",
    "date": "2026-12-02",
    "start": "19:30",
    "end": "20:10",
    "task": "SE: final full review",
    "category": "SE",
    "done": false
  },
  {
    "id": "f22",
    "date": "2026-12-02",
    "start": "20:30",
    "end": "21:10",
    "task": "Ch 7.1 Chomsky Normal Form: convert 2 grammars to CNF",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+chomsky+normal+form",
    "done": false
  },
  {
    "id": "f23",
    "date": "2026-12-02",
    "start": "21:30",
    "end": "22:00",
    "task": "SE: light skim, then sleep early",
    "category": "SE",
    "done": false
  },
  {
    "id": "f24",
    "date": "2026-12-03",
    "start": "08:00",
    "end": "08:40",
    "task": "SE: last skim of the study guide (no new material)",
    "category": "SE",
    "done": false
  },
  {
    "id": "f25",
    "date": "2026-12-03",
    "start": "10:00",
    "end": "11:15",
    "task": "🎯 SE EXAM 3",
    "category": "Exam",
    "done": false
  },
  {
    "id": "f26",
    "date": "2026-12-03",
    "start": "14:00",
    "end": "14:40",
    "task": "Ch 7.2 CFL pumping lemma: 2 proofs (e.g. aⁿbⁿcⁿ)",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+pumping+lemma+context+free+languages",
    "done": false
  },
  {
    "id": "f27",
    "date": "2026-12-03",
    "start": "15:00",
    "end": "15:40",
    "task": "Ch 7.3–7.4 CFL closure + CYK: run CYK on one string by hand",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+cyk+algorithm",
    "done": false
  },
  {
    "id": "f28",
    "date": "2026-12-03",
    "start": "16:00",
    "end": "16:40",
    "task": "OS Project 3: keep building",
    "category": "OS",
    "done": false
  },
  {
    "id": "f29",
    "date": "2026-12-03",
    "start": "22:00",
    "end": "22:15",
    "task": "Quick journal page, then sleep",
    "category": "Journal",
    "done": false
  },
  {
    "id": "f30",
    "date": "2026-12-04",
    "start": "08:00",
    "end": "08:40",
    "task": "GOVT Q5 prep (quiz in class at 9)",
    "category": "GOVT",
    "done": false
  },
  {
    "id": "f31",
    "date": "2026-12-04",
    "start": "10:00",
    "end": "10:40",
    "task": "Ch 8.1–8.2 TM definition + IDs: build a TM for 0ⁿ1ⁿ",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+turing+machine",
    "done": false
  },
  {
    "id": "f32",
    "date": "2026-12-04",
    "start": "11:00",
    "end": "11:40",
    "task": "Ch 8.3–8.4 TM techniques, multitape + nondeterministic TMs",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+multitape+turing+machine",
    "done": false
  },
  {
    "id": "f33",
    "date": "2026-12-04",
    "start": "12:00",
    "end": "12:40",
    "task": "HW 5: solve 2 problems",
    "category": "HW 5",
    "done": false
  },
  {
    "id": "f34",
    "date": "2026-12-04",
    "start": "14:00",
    "end": "14:40",
    "task": "HW 5: solve 2 more problems",
    "category": "HW 5",
    "done": false
  },
  {
    "id": "f35",
    "date": "2026-12-04",
    "start": "15:00",
    "end": "15:40",
    "task": "OS Project 3: finish features",
    "category": "OS",
    "done": false
  },
  {
    "id": "f36",
    "date": "2026-12-04",
    "start": "16:00",
    "end": "16:40",
    "task": "SE P3 (MidMeet): sync with the team on the final report, tests + demo split",
    "category": "SE",
    "done": false
  },
  {
    "id": "f37",
    "date": "2026-12-04",
    "start": "19:00",
    "end": "19:40",
    "task": "OS Project 3: test the edge cases",
    "category": "OS",
    "done": false
  },
  {
    "id": "f38",
    "date": "2026-12-04",
    "start": "20:00",
    "end": "20:40",
    "task": "OBHR Ch 15: notes + key terms",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "f39",
    "date": "2026-12-05",
    "start": "09:00",
    "end": "09:40",
    "task": "Ch 9.1–9.2 diagonalization + universal language, why L_u is undecidable",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+undecidability+halting+problem",
    "done": false
  },
  {
    "id": "f40",
    "date": "2026-12-05",
    "start": "10:00",
    "end": "10:40",
    "task": "Ch 9.3 reductions + Rice's theorem: 2 practice problems",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=rice%27s+theorem+undecidability",
    "done": false
  },
  {
    "id": "f41",
    "date": "2026-12-05",
    "start": "11:00",
    "end": "11:40",
    "task": "HW 5: finish + clean write-up",
    "category": "HW 5",
    "done": false
  },
  {
    "id": "f42",
    "date": "2026-12-05",
    "start": "13:00",
    "end": "13:40",
    "task": "OS Project 3: final testing + README",
    "category": "OS",
    "done": false
  },
  {
    "id": "f43",
    "date": "2026-12-05",
    "start": "14:00",
    "end": "14:40",
    "task": "SE P3 (MidMeet): your part of the report/tests",
    "category": "SE",
    "done": false
  },
  {
    "id": "f44",
    "date": "2026-12-05",
    "start": "15:00",
    "end": "15:40",
    "task": "GOVT: prep for the E1 retake",
    "category": "GOVT",
    "done": false
  },
  {
    "id": "f45",
    "date": "2026-12-05",
    "start": "16:00",
    "end": "16:40",
    "task": "GOVT: take the E1 retake + 1 quiz (window ends Sun 11:30 PM)",
    "category": "GOVT",
    "done": false
  },
  {
    "id": "f46",
    "date": "2026-12-05",
    "start": "19:00",
    "end": "19:40",
    "task": "OBHR Ch 16: notes + key terms",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "f47",
    "date": "2026-12-06",
    "start": "10:00",
    "end": "10:40",
    "task": "OBHR Ch 18: notes + key terms",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "f48",
    "date": "2026-12-06",
    "start": "11:00",
    "end": "11:40",
    "task": "OS HW 6: first half",
    "category": "OS",
    "done": false
  },
  {
    "id": "f49",
    "date": "2026-12-06",
    "start": "13:00",
    "end": "13:40",
    "task": "OS HW 6: second half",
    "category": "OS",
    "done": false
  },
  {
    "id": "f50",
    "date": "2026-12-06",
    "start": "14:00",
    "end": "14:40",
    "task": "Automata: mixed set, 1 problem per chapter (Ch 5–9), no notes",
    "category": "Automata",
    "done": false
  },
  {
    "id": "f51",
    "date": "2026-12-06",
    "start": "15:00",
    "end": "15:40",
    "task": "SE P3 (MidMeet): report + AI-use log",
    "category": "SE",
    "done": false
  },
  {
    "id": "f52",
    "date": "2026-12-06",
    "start": "16:00",
    "end": "16:40",
    "task": "Automata: redo HW 3–4 problems cold, send Claude any you can't check",
    "category": "Automata",
    "done": false
  },
  {
    "id": "f53",
    "date": "2026-12-06",
    "start": "19:00",
    "end": "19:40",
    "task": "OBHR After-class #9: Best Self Reflection (due 11:59 PM)",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "f54",
    "date": "2026-12-06",
    "start": "20:00",
    "end": "20:40",
    "task": "UT SOP: outline (why an MS, AI/ML + agents, Predica + hackathons, why UT)",
    "category": "Grad apps",
    "done": false
  },
  {
    "id": "f55",
    "date": "2026-12-07",
    "start": "08:00",
    "end": "08:40",
    "task": "OBHR: flashcards Ch 15",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "f56",
    "date": "2026-12-07",
    "start": "10:00",
    "end": "10:40",
    "task": "OBHR: flashcards Ch 16",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "f57",
    "date": "2026-12-07",
    "start": "11:00",
    "end": "11:40",
    "task": "OBHR: flashcards Ch 18",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "f58",
    "date": "2026-12-07",
    "start": "12:00",
    "end": "12:40",
    "task": "Automata: redo HW 5 problems cold",
    "category": "Automata",
    "done": false
  },
  {
    "id": "f59",
    "date": "2026-12-07",
    "start": "14:00",
    "end": "14:40",
    "task": "SE P3 (MidMeet): final report pass",
    "category": "SE",
    "done": false
  },
  {
    "id": "f60",
    "date": "2026-12-07",
    "start": "15:00",
    "end": "15:40",
    "task": "Automata: starred Ch 6–7 textbook exercises, check against the book's solutions",
    "category": "Automata",
    "done": false
  },
  {
    "id": "f61",
    "date": "2026-12-07",
    "start": "19:30",
    "end": "20:10",
    "task": "OBHR: TF/MC practice (exam is 20 TF + 25 MC, best 40 count)",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "f62",
    "date": "2026-12-07",
    "start": "20:30",
    "end": "21:10",
    "task": "Submit HW 5, OS Project 3 + OS HW 6 early, get them off Wednesday",
    "category": "Admin",
    "done": false
  },
  {
    "id": "f63",
    "date": "2026-12-07",
    "start": "21:30",
    "end": "22:10",
    "task": "Automata: weak spots from Sunday's mixed set",
    "category": "Automata",
    "done": false
  },
  {
    "id": "f64",
    "date": "2026-12-08",
    "start": "08:00",
    "end": "08:40",
    "task": "OBHR: full review of all 3 chapters",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "f65",
    "date": "2026-12-08",
    "start": "09:00",
    "end": "09:40",
    "task": "OBHR: practice questions + weak terms",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "f66",
    "date": "2026-12-08",
    "start": "11:30",
    "end": "12:40",
    "task": "Automata: timed 75-min mock (in two halves with no break)",
    "category": "Automata",
    "done": false
  },
  {
    "id": "f67",
    "date": "2026-12-08",
    "start": "14:00",
    "end": "14:40",
    "task": "Automata: grade the mock, redo every miss",
    "category": "Automata",
    "done": false
  },
  {
    "id": "f68",
    "date": "2026-12-08",
    "start": "15:00",
    "end": "15:40",
    "task": "OBHR: last skim (closed book, so key terms only)",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "f69",
    "date": "2026-12-08",
    "start": "17:30",
    "end": "18:45",
    "task": "🎯 OBHR EXAM 3 (Ch 15, 16, 18)",
    "category": "Exam",
    "done": false
  },
  {
    "id": "f70",
    "date": "2026-12-08",
    "start": "19:30",
    "end": "20:10",
    "task": "GOVT Test 5: take it (open book, Ch 12–15, window ends 12/10)",
    "category": "GOVT",
    "done": false
  },
  {
    "id": "f71",
    "date": "2026-12-08",
    "start": "20:30",
    "end": "21:10",
    "task": "Automata: one-page summary of constructions + proof templates",
    "category": "Automata",
    "done": false
  },
  {
    "id": "f72",
    "date": "2026-12-08",
    "start": "21:30",
    "end": "22:00",
    "task": "Automata: light skim, then sleep early",
    "category": "Automata",
    "done": false
  },
  {
    "id": "f73",
    "date": "2026-12-09",
    "start": "08:00",
    "end": "08:40",
    "task": "Automata: review your one-page summary",
    "category": "Automata",
    "done": false
  },
  {
    "id": "f74",
    "date": "2026-12-09",
    "start": "10:00",
    "end": "10:40",
    "task": "Automata: redo 3 problems you missed before",
    "category": "Automata",
    "done": false
  },
  {
    "id": "f75",
    "date": "2026-12-09",
    "start": "11:00",
    "end": "11:40",
    "task": "Automata: PDA + TM construction warm-ups",
    "category": "Automata",
    "done": false
  },
  {
    "id": "f76",
    "date": "2026-12-09",
    "start": "12:00",
    "end": "12:40",
    "task": "SE P3 (MidMeet): final check + submit (due 11:59 PM)",
    "category": "SE",
    "done": false
  },
  {
    "id": "f77",
    "date": "2026-12-09",
    "start": "14:00",
    "end": "14:40",
    "task": "Automata: light skim only, no new problems",
    "category": "Automata",
    "done": false
  },
  {
    "id": "f78",
    "date": "2026-12-09",
    "start": "16:00",
    "end": "17:15",
    "task": "🎯 AUTOMATA E2",
    "category": "Exam",
    "done": false
  },
  {
    "id": "f79",
    "date": "2026-12-09",
    "start": "17:30",
    "end": "18:45",
    "task": "OS class: Exam 3 review session, don't skip it",
    "category": "OS",
    "done": false
  },
  {
    "id": "f80",
    "date": "2026-12-09",
    "start": "20:00",
    "end": "20:30",
    "task": "Make sure HW 5, OS P3, OS HW 6 + SE P3 all show as submitted",
    "category": "Admin",
    "done": false
  },
  {
    "id": "f81",
    "date": "2026-12-10",
    "start": "09:00",
    "end": "09:40",
    "task": "OS Ch 9: tabbed notes (uniprocessor scheduling)",
    "category": "OS",
    "done": false
  },
  {
    "id": "f82",
    "date": "2026-12-10",
    "start": "10:00",
    "end": "10:40",
    "task": "OS Ch 10: tabbed notes (multiprocessor, multicore, real-time)",
    "category": "OS",
    "done": false
  },
  {
    "id": "f83",
    "date": "2026-12-10",
    "start": "11:00",
    "end": "11:40",
    "task": "OBHR course project: final deliverables",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "f84",
    "date": "2026-12-10",
    "start": "12:00",
    "end": "12:40",
    "task": "OBHR course project: finish + submit early (+15 extra points)",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "f85",
    "date": "2026-12-10",
    "start": "14:00",
    "end": "14:40",
    "task": "UT SOP: draft, part 1",
    "category": "Grad apps",
    "done": false
  },
  {
    "id": "f86",
    "date": "2026-12-10",
    "start": "15:00",
    "end": "15:40",
    "task": "UT SOP: draft, part 2",
    "category": "Grad apps",
    "done": false
  },
  {
    "id": "f87",
    "date": "2026-12-10",
    "start": "16:00",
    "end": "16:40",
    "task": "OS Ch 11: tabbed notes (I/O + disk scheduling)",
    "category": "OS",
    "done": false
  },
  {
    "id": "f88",
    "date": "2026-12-10",
    "start": "19:00",
    "end": "19:40",
    "task": "UT app: fill in the forms, upload transcript + resume",
    "category": "Grad apps",
    "done": false
  },
  {
    "id": "f89",
    "date": "2026-12-11",
    "start": "09:00",
    "end": "09:40",
    "task": "OS Ch 12: tabbed notes (file management)",
    "category": "OS",
    "done": false
  },
  {
    "id": "f90",
    "date": "2026-12-11",
    "start": "10:00",
    "end": "10:40",
    "task": "OS Ch 14: tabbed notes (virtualization)",
    "category": "OS",
    "done": false
  },
  {
    "id": "f91",
    "date": "2026-12-11",
    "start": "11:00",
    "end": "11:40",
    "task": "UT SOP: revise",
    "category": "Grad apps",
    "done": false
  },
  {
    "id": "f92",
    "date": "2026-12-11",
    "start": "12:00",
    "end": "12:40",
    "task": "OS: worked problems for scheduling algorithms",
    "category": "OS",
    "done": false
  },
  {
    "id": "f93",
    "date": "2026-12-11",
    "start": "14:00",
    "end": "14:40",
    "task": "OS: worked problems for disk scheduling + paging",
    "category": "OS",
    "done": false
  },
  {
    "id": "f94",
    "date": "2026-12-11",
    "start": "15:00",
    "end": "15:40",
    "task": "UT SOP: final polish",
    "category": "Grad apps",
    "done": false
  },
  {
    "id": "f95",
    "date": "2026-12-12",
    "start": "10:00",
    "end": "10:40",
    "task": "OS: sample exam, timed",
    "category": "OS",
    "done": false
  },
  {
    "id": "f96",
    "date": "2026-12-12",
    "start": "11:00",
    "end": "11:40",
    "task": "OS: review the misses, add them to your binder",
    "category": "OS",
    "done": false
  },
  {
    "id": "f97",
    "date": "2026-12-12",
    "start": "13:00",
    "end": "13:40",
    "task": "Submit the UT Austin app (due 12/15) 🎉",
    "category": "Grad apps",
    "done": false
  },
  {
    "id": "f98",
    "date": "2026-12-12",
    "start": "14:00",
    "end": "14:40",
    "task": "OS: weak spots from the sample exam",
    "category": "OS",
    "done": false
  },
  {
    "id": "f99",
    "date": "2026-12-13",
    "start": "10:00",
    "end": "10:40",
    "task": "OS: binder polish, make it fast to flip through",
    "category": "OS",
    "done": false
  },
  {
    "id": "f100",
    "date": "2026-12-13",
    "start": "11:00",
    "end": "11:40",
    "task": "OS: second practice set",
    "category": "OS",
    "done": false
  },
  {
    "id": "f101",
    "date": "2026-12-13",
    "start": "13:00",
    "end": "13:40",
    "task": "Nudge recommenders about the 12/20 letter deadline",
    "category": "Grad apps",
    "done": false
  },
  {
    "id": "f102",
    "date": "2026-12-13",
    "start": "22:00",
    "end": "22:15",
    "task": "LITMP check-in due",
    "category": "Admin",
    "done": false
  },
  {
    "id": "f103",
    "date": "2026-12-14",
    "start": "10:00",
    "end": "10:40",
    "task": "OS: light review of the binder",
    "category": "OS",
    "done": false
  },
  {
    "id": "f104",
    "date": "2026-12-14",
    "start": "11:00",
    "end": "11:40",
    "task": "OS: timed practice set",
    "category": "OS",
    "done": false
  },
  {
    "id": "f105",
    "date": "2026-12-14",
    "start": "14:00",
    "end": "14:40",
    "task": "OS: last skim, then rest",
    "category": "OS",
    "done": false
  },
  {
    "id": "f106",
    "date": "2026-12-14",
    "start": "17:45",
    "end": "19:00",
    "task": "🎯 OS EXAM 3 (Ch 9–12, 14, open book; confirm time + room)",
    "category": "Exam",
    "done": false
  }
]

export const SEED_DEADLINES: Deadline[] = [
  {
    "id": "d1",
    "title": "OBHR After-class #8",
    "date": "2026-11-30",
    "note": "Try Negotiation Once, 11:59 PM"
  },
  {
    "id": "d2",
    "title": "Venture Scholars app",
    "date": "2026-11-30",
    "note": "Due today"
  },
  {
    "id": "d3",
    "title": "SE Exam 3",
    "date": "2026-12-03",
    "note": "10:00 AM in class"
  },
  {
    "id": "d4",
    "title": "GOVT Q5",
    "date": "2026-12-04",
    "note": "9:00 AM in class"
  },
  {
    "id": "d5",
    "title": "GOVT E1 retake + 1 quiz",
    "date": "2026-12-06",
    "note": "Window Sat 9 AM – Sun 11:30 PM"
  },
  {
    "id": "d6",
    "title": "OBHR After-class #9",
    "date": "2026-12-06",
    "note": "Best Self Reflection, 11:59 PM"
  },
  {
    "id": "d7",
    "title": "OBHR Exam 3",
    "date": "2026-12-08",
    "note": "5:40 PM, closed book, Ch 15/16/18"
  },
  {
    "id": "d8",
    "title": "Automata E2",
    "date": "2026-12-09",
    "note": "4:00 PM: CFGs, PDAs, TMs, undecidability"
  },
  {
    "id": "d9",
    "title": "Automata HW 5",
    "date": "2026-12-09",
    "note": "Plan: submit Mon 12/7"
  },
  {
    "id": "d10",
    "title": "OS Project 3 + HW 6",
    "date": "2026-12-09",
    "note": "11:59 PM. Plan: submit Mon 12/7"
  },
  {
    "id": "d11",
    "title": "SE P3 (MidMeet final)",
    "date": "2026-12-09",
    "note": "Report, tests, demo, 11:59 PM"
  },
  {
    "id": "d12",
    "title": "GOVT Test 5",
    "date": "2026-12-10",
    "note": "Open book Ch 12–15, window opens 12/7"
  },
  {
    "id": "d13",
    "title": "OBHR Course Project",
    "date": "2026-12-11",
    "note": "Submit early for +15"
  },
  {
    "id": "d14",
    "title": "OS Exam 3",
    "date": "2026-12-14",
    "note": "5:45 PM (confirm finals schedule)"
  },
  {
    "id": "d15",
    "title": "UT Austin CS grad app",
    "date": "2026-12-15",
    "note": "Plan: submit Sat 12/12"
  },
  {
    "id": "d16",
    "title": "UT recommendation letters",
    "date": "2026-12-20",
    "note": "Ask today"
  },
  {
    "id": "d17",
    "title": "CLEP US History I + II",
    "date": null,
    "note": "Winter break: finish Modern States first"
  }
]
