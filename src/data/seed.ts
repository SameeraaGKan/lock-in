import type { Deadline, Session } from '@/lib/types'

// Finals push: Nov 30 – Dec 14, 2026 (50/10 sessions built around the class/work calendar)
export const SEED_SESSIONS: Session[] = [
  {
    "id": "g1",
    "date": "2026-11-30",
    "start": "11:10",
    "end": "12:00",
    "task": "Submit Venture Scholars (due today) + email UT recommenders (letters due 12/20)",
    "category": "Grad apps",
    "done": false
  },
  {
    "id": "g2",
    "date": "2026-11-30",
    "start": "14:00",
    "end": "14:50",
    "task": "HW 5: read every problem, map each to a chapter, watch the Neso video for the first topic",
    "category": "HW 5",
    "link": "https://www.youtube.com/results?search_query=neso+academy+turing+machine",
    "done": false
  },
  {
    "id": "g3",
    "date": "2026-11-30",
    "start": "15:00",
    "end": "15:50",
    "task": "HW 5: solve problems 1–2",
    "category": "HW 5",
    "done": false
  },
  {
    "id": "g4",
    "date": "2026-11-30",
    "start": "19:30",
    "end": "20:20",
    "task": "OBHR After-class #8: Try Negotiation Once (due 11:59 PM tonight)",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "g5",
    "date": "2026-11-30",
    "start": "20:30",
    "end": "21:20",
    "task": "SE: send Claude your Exam 3 slides → get the study guide, start the cheat sheet",
    "category": "SE",
    "done": false
  },
  {
    "id": "g6",
    "date": "2026-11-30",
    "start": "21:30",
    "end": "22:20",
    "task": "HW 5: next problem",
    "category": "HW 5",
    "done": false
  },
  {
    "id": "g7",
    "date": "2026-12-01",
    "start": "08:00",
    "end": "08:50",
    "task": "SE: copy the study guide onto your cheat sheet, part 1",
    "category": "SE",
    "done": false
  },
  {
    "id": "g8",
    "date": "2026-12-01",
    "start": "09:00",
    "end": "09:50",
    "task": "SE: finish the cheat sheet ✅",
    "category": "SE",
    "done": false
  },
  {
    "id": "g9",
    "date": "2026-12-01",
    "start": "14:00",
    "end": "14:50",
    "task": "HW 5: next problem (learn the topic first if needed)",
    "category": "HW 5",
    "done": false
  },
  {
    "id": "g10",
    "date": "2026-12-01",
    "start": "15:00",
    "end": "15:50",
    "task": "HW 5: next problem",
    "category": "HW 5",
    "done": false
  },
  {
    "id": "g11",
    "date": "2026-12-01",
    "start": "16:00",
    "end": "16:50",
    "task": "OS Project 3: read the spec + HW 6, start the core structure",
    "category": "OS",
    "done": false
  },
  {
    "id": "g12",
    "date": "2026-12-01",
    "start": "19:30",
    "end": "20:20",
    "task": "HW 5: next problem",
    "category": "HW 5",
    "done": false
  },
  {
    "id": "g13",
    "date": "2026-12-01",
    "start": "20:30",
    "end": "21:20",
    "task": "HW 5: remaining problems, flag any you're stuck on and send them to Claude",
    "category": "HW 5",
    "done": false
  },
  {
    "id": "g14",
    "date": "2026-12-01",
    "start": "21:30",
    "end": "22:20",
    "task": "OBHR project: read the requirements, outline what's left",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "g15",
    "date": "2026-12-02",
    "start": "08:00",
    "end": "08:50",
    "task": "SE: read through the cheat sheet once",
    "category": "SE",
    "done": false
  },
  {
    "id": "g16",
    "date": "2026-12-02",
    "start": "10:00",
    "end": "10:50",
    "task": "HW 5: finish the last problems",
    "category": "HW 5",
    "done": false
  },
  {
    "id": "g17",
    "date": "2026-12-02",
    "start": "11:00",
    "end": "11:50",
    "task": "HW 5: clean write-up",
    "category": "HW 5",
    "done": false
  },
  {
    "id": "g18",
    "date": "2026-12-02",
    "start": "12:00",
    "end": "12:50",
    "task": "HW 5: double-check + SUBMIT before class (due tonight) ✅",
    "category": "HW 5",
    "done": false
  },
  {
    "id": "g19",
    "date": "2026-12-02",
    "start": "14:00",
    "end": "14:50",
    "task": "OS Project 3: core implementation",
    "category": "OS",
    "done": false
  },
  {
    "id": "g20",
    "date": "2026-12-02",
    "start": "15:00",
    "end": "15:50",
    "task": "OBHR project: work session",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "g21",
    "date": "2026-12-02",
    "start": "19:30",
    "end": "20:20",
    "task": "Ch 5.1 CFGs + derivations: write grammars for aⁿbⁿ, palindromes, balanced parens",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+context+free+grammar",
    "done": false
  },
  {
    "id": "g22",
    "date": "2026-12-02",
    "start": "20:30",
    "end": "21:20",
    "task": "Ch 5.2–5.4 parse trees + ambiguity: show a grammar is ambiguous, then fix it",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+ambiguous+grammar",
    "done": false
  },
  {
    "id": "g23",
    "date": "2026-12-02",
    "start": "21:30",
    "end": "22:00",
    "task": "SE: skim the cheat sheet, then sleep early",
    "category": "SE",
    "done": false
  },
  {
    "id": "g24",
    "date": "2026-12-03",
    "start": "08:00",
    "end": "08:50",
    "task": "SE: last look at the cheat sheet",
    "category": "SE",
    "done": false
  },
  {
    "id": "g25",
    "date": "2026-12-03",
    "start": "10:00",
    "end": "11:15",
    "task": "🎯 SE EXAM 3",
    "category": "Exam",
    "done": false
  },
  {
    "id": "g26",
    "date": "2026-12-03",
    "start": "14:00",
    "end": "14:50",
    "task": "Ch 6.1–6.2 PDA definition, IDs, final-state vs empty-stack acceptance",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+pushdown+automata",
    "done": false
  },
  {
    "id": "g27",
    "date": "2026-12-03",
    "start": "15:00",
    "end": "15:50",
    "task": "Ch 6.3 CFG ↔ PDA: convert 1 grammar into a PDA + build 2 PDAs",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+cfg+to+pda+conversion",
    "done": false
  },
  {
    "id": "g28",
    "date": "2026-12-03",
    "start": "16:00",
    "end": "16:50",
    "task": "OS Project 3: keep building",
    "category": "OS",
    "done": false
  },
  {
    "id": "g29",
    "date": "2026-12-03",
    "start": "22:00",
    "end": "22:15",
    "task": "Quick journal page, then sleep",
    "category": "Journal",
    "done": false
  },
  {
    "id": "g30",
    "date": "2026-12-04",
    "start": "08:00",
    "end": "08:50",
    "task": "GOVT Q5 prep (quiz in class at 9)",
    "category": "GOVT",
    "done": false
  },
  {
    "id": "g31",
    "date": "2026-12-04",
    "start": "10:00",
    "end": "10:50",
    "task": "Ch 7.1–7.2 CNF + CFL pumping lemma: convert 1 grammar, 1 proof",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+pumping+lemma+context+free+languages",
    "done": false
  },
  {
    "id": "g32",
    "date": "2026-12-04",
    "start": "11:00",
    "end": "11:50",
    "task": "Ch 7.3–7.4 CFL closure + CYK: run CYK on one string by hand",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+cyk+algorithm",
    "done": false
  },
  {
    "id": "g33",
    "date": "2026-12-04",
    "start": "12:00",
    "end": "12:50",
    "task": "OBHR project: work session",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "g34",
    "date": "2026-12-04",
    "start": "14:00",
    "end": "14:50",
    "task": "OBHR project: work session",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "g35",
    "date": "2026-12-04",
    "start": "15:00",
    "end": "15:50",
    "task": "OS Project 3: finish features",
    "category": "OS",
    "done": false
  },
  {
    "id": "g36",
    "date": "2026-12-04",
    "start": "16:00",
    "end": "16:50",
    "task": "SE P3 (MidMeet): sync with the team on the final report, tests + demo split",
    "category": "SE",
    "done": false
  },
  {
    "id": "g37",
    "date": "2026-12-04",
    "start": "19:00",
    "end": "19:50",
    "task": "OS Project 3: test the edge cases",
    "category": "OS",
    "done": false
  },
  {
    "id": "g38",
    "date": "2026-12-04",
    "start": "20:00",
    "end": "20:50",
    "task": "Ch 8.1–8.2 TM definition + IDs: build a TM for 0ⁿ1ⁿ",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+turing+machine",
    "done": false
  },
  {
    "id": "g39",
    "date": "2026-12-05",
    "start": "09:00",
    "end": "09:50",
    "task": "Ch 8.3–8.4 TM techniques, multitape + nondeterministic TMs",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+multitape+turing+machine",
    "done": false
  },
  {
    "id": "g40",
    "date": "2026-12-05",
    "start": "10:00",
    "end": "10:50",
    "task": "Ch 9.1–9.2 diagonalization + universal language, why L_u is undecidable",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=neso+academy+undecidability+halting+problem",
    "done": false
  },
  {
    "id": "g41",
    "date": "2026-12-05",
    "start": "11:00",
    "end": "11:50",
    "task": "Ch 9.3 reductions + Rice's theorem: 2 practice problems",
    "category": "Automata",
    "link": "https://www.youtube.com/results?search_query=rice%27s+theorem+undecidability",
    "done": false
  },
  {
    "id": "g42",
    "date": "2026-12-05",
    "start": "13:00",
    "end": "13:50",
    "task": "OS Project 3: final testing + README",
    "category": "OS",
    "done": false
  },
  {
    "id": "g43",
    "date": "2026-12-05",
    "start": "14:00",
    "end": "14:50",
    "task": "SE P3 (MidMeet): your part of the report/tests",
    "category": "SE",
    "done": false
  },
  {
    "id": "g44",
    "date": "2026-12-05",
    "start": "15:00",
    "end": "15:50",
    "task": "GOVT: prep for the E1 retake",
    "category": "GOVT",
    "done": false
  },
  {
    "id": "g45",
    "date": "2026-12-05",
    "start": "16:00",
    "end": "16:50",
    "task": "GOVT: take the E1 retake + 1 quiz (window ends Sun 11:30 PM)",
    "category": "GOVT",
    "done": false
  },
  {
    "id": "g46",
    "date": "2026-12-05",
    "start": "19:00",
    "end": "19:50",
    "task": "OBHR project: final pass + SUBMIT EARLY for +15 😤",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "g47",
    "date": "2026-12-06",
    "start": "10:00",
    "end": "10:50",
    "task": "OBHR exam prep day 1: go through the study guide once (Ch 15–16)",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "g48",
    "date": "2026-12-06",
    "start": "11:00",
    "end": "11:50",
    "task": "OS HW 6: first half",
    "category": "OS",
    "done": false
  },
  {
    "id": "g49",
    "date": "2026-12-06",
    "start": "13:00",
    "end": "13:50",
    "task": "OS HW 6: second half",
    "category": "OS",
    "done": false
  },
  {
    "id": "g50",
    "date": "2026-12-06",
    "start": "14:00",
    "end": "14:50",
    "task": "Automata: mixed set, 1 problem per chapter (Ch 5–9), no notes",
    "category": "Automata",
    "done": false
  },
  {
    "id": "g51",
    "date": "2026-12-06",
    "start": "15:00",
    "end": "15:50",
    "task": "SE P3 (MidMeet): report + AI-use log",
    "category": "SE",
    "done": false
  },
  {
    "id": "g52",
    "date": "2026-12-06",
    "start": "16:00",
    "end": "16:50",
    "task": "Automata: redo HW 3–4 problems cold, send Claude any you can't check",
    "category": "Automata",
    "done": false
  },
  {
    "id": "g53",
    "date": "2026-12-06",
    "start": "19:00",
    "end": "19:50",
    "task": "OBHR After-class #9: Best Self Reflection (due 11:59 PM)",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "g54",
    "date": "2026-12-06",
    "start": "20:00",
    "end": "20:50",
    "task": "UT SOP: outline (why an MS, AI/ML + agents, Predica + hackathons, why UT)",
    "category": "Grad apps",
    "done": false
  },
  {
    "id": "g55",
    "date": "2026-12-07",
    "start": "08:00",
    "end": "08:50",
    "task": "OBHR exam prep day 2: study guide Ch 18",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "g56",
    "date": "2026-12-07",
    "start": "10:00",
    "end": "10:50",
    "task": "Automata: redo HW 5 problems cold",
    "category": "Automata",
    "done": false
  },
  {
    "id": "g57",
    "date": "2026-12-07",
    "start": "11:00",
    "end": "11:50",
    "task": "Automata: starred Ch 6–7 textbook exercises, check against the book's solutions",
    "category": "Automata",
    "done": false
  },
  {
    "id": "g58",
    "date": "2026-12-07",
    "start": "12:00",
    "end": "12:50",
    "task": "Automata: starred Ch 8–9 exercises",
    "category": "Automata",
    "done": false
  },
  {
    "id": "g59",
    "date": "2026-12-07",
    "start": "14:00",
    "end": "14:50",
    "task": "SE P3 (MidMeet): final report pass",
    "category": "SE",
    "done": false
  },
  {
    "id": "g60",
    "date": "2026-12-07",
    "start": "15:00",
    "end": "15:50",
    "task": "Automata: weak spots from Sunday's mixed set",
    "category": "Automata",
    "done": false
  },
  {
    "id": "g61",
    "date": "2026-12-07",
    "start": "19:30",
    "end": "20:20",
    "task": "OBHR: second skim of the full study guide",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "g62",
    "date": "2026-12-07",
    "start": "20:30",
    "end": "21:20",
    "task": "Submit OS Project 3 + OS HW 6 early, get them off Wednesday",
    "category": "OS",
    "done": false
  },
  {
    "id": "g63",
    "date": "2026-12-07",
    "start": "21:30",
    "end": "22:20",
    "task": "Automata: PDA + TM construction drills",
    "category": "Automata",
    "done": false
  },
  {
    "id": "g64",
    "date": "2026-12-08",
    "start": "08:00",
    "end": "08:50",
    "task": "OBHR: quick review of the study guide",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "g65",
    "date": "2026-12-08",
    "start": "09:00",
    "end": "09:50",
    "task": "Automata: Ch 5–6 recap",
    "category": "Automata",
    "done": false
  },
  {
    "id": "g66",
    "date": "2026-12-08",
    "start": "11:30",
    "end": "12:40",
    "task": "Automata: timed 75-min mock (in two halves with no break)",
    "category": "Automata",
    "done": false
  },
  {
    "id": "g67",
    "date": "2026-12-08",
    "start": "14:00",
    "end": "14:50",
    "task": "Automata: grade the mock, redo every miss",
    "category": "Automata",
    "done": false
  },
  {
    "id": "g68",
    "date": "2026-12-08",
    "start": "15:00",
    "end": "15:50",
    "task": "OBHR: last skim (closed book, so key terms only)",
    "category": "OBHR",
    "done": false
  },
  {
    "id": "g69",
    "date": "2026-12-08",
    "start": "17:30",
    "end": "18:45",
    "task": "🎯 OBHR EXAM 3 (Ch 15, 16, 18)",
    "category": "Exam",
    "done": false
  },
  {
    "id": "g70",
    "date": "2026-12-08",
    "start": "19:30",
    "end": "20:20",
    "task": "Automata: one-page summary of constructions + proof templates",
    "category": "Automata",
    "done": false
  },
  {
    "id": "g71",
    "date": "2026-12-08",
    "start": "20:30",
    "end": "21:20",
    "task": "Automata: Ch 8–9 recap",
    "category": "Automata",
    "done": false
  },
  {
    "id": "g72",
    "date": "2026-12-08",
    "start": "21:30",
    "end": "22:00",
    "task": "Automata: light skim, then sleep early",
    "category": "Automata",
    "done": false
  },
  {
    "id": "g73",
    "date": "2026-12-09",
    "start": "08:00",
    "end": "08:50",
    "task": "Automata: review your one-page summary",
    "category": "Automata",
    "done": false
  },
  {
    "id": "g74",
    "date": "2026-12-09",
    "start": "10:00",
    "end": "10:50",
    "task": "Automata: redo 3 problems you missed before",
    "category": "Automata",
    "done": false
  },
  {
    "id": "g75",
    "date": "2026-12-09",
    "start": "11:00",
    "end": "11:50",
    "task": "Automata: PDA + TM construction warm-ups",
    "category": "Automata",
    "done": false
  },
  {
    "id": "g76",
    "date": "2026-12-09",
    "start": "12:00",
    "end": "12:50",
    "task": "SE P3 (MidMeet): final check + submit (due 11:59 PM)",
    "category": "SE",
    "done": false
  },
  {
    "id": "g77",
    "date": "2026-12-09",
    "start": "14:00",
    "end": "14:50",
    "task": "Automata: light skim only, no new problems",
    "category": "Automata",
    "done": false
  },
  {
    "id": "g78",
    "date": "2026-12-09",
    "start": "16:00",
    "end": "17:15",
    "task": "🎯 AUTOMATA E2",
    "category": "Exam",
    "done": false
  },
  {
    "id": "g79",
    "date": "2026-12-09",
    "start": "17:30",
    "end": "18:45",
    "task": "OS class: Exam 3 review session, don't skip it",
    "category": "OS",
    "done": false
  },
  {
    "id": "g80",
    "date": "2026-12-09",
    "start": "20:00",
    "end": "20:30",
    "task": "Make sure OS P3, OS HW 6 + SE P3 all show as submitted",
    "category": "Admin",
    "done": false
  },
  {
    "id": "g81",
    "date": "2026-12-10",
    "start": "09:00",
    "end": "09:50",
    "task": "OS Ch 9: tabbed notes (uniprocessor scheduling)",
    "category": "OS",
    "done": false
  },
  {
    "id": "g82",
    "date": "2026-12-10",
    "start": "10:00",
    "end": "10:50",
    "task": "OS Ch 10: tabbed notes (multiprocessor, multicore, real-time)",
    "category": "OS",
    "done": false
  },
  {
    "id": "g83",
    "date": "2026-12-10",
    "start": "11:00",
    "end": "11:50",
    "task": "GOVT Test 5: set up your notes for Ch 12–15 (open book)",
    "category": "GOVT",
    "done": false
  },
  {
    "id": "g84",
    "date": "2026-12-10",
    "start": "12:00",
    "end": "12:50",
    "task": "GOVT Test 5: take it (window closes today) ✅",
    "category": "GOVT",
    "done": false
  },
  {
    "id": "g85",
    "date": "2026-12-10",
    "start": "14:00",
    "end": "14:50",
    "task": "UT SOP: draft, part 1",
    "category": "Grad apps",
    "done": false
  },
  {
    "id": "g86",
    "date": "2026-12-10",
    "start": "15:00",
    "end": "15:50",
    "task": "UT SOP: draft, part 2",
    "category": "Grad apps",
    "done": false
  },
  {
    "id": "g87",
    "date": "2026-12-10",
    "start": "16:00",
    "end": "16:50",
    "task": "OS Ch 11: tabbed notes (I/O + disk scheduling)",
    "category": "OS",
    "done": false
  },
  {
    "id": "g88",
    "date": "2026-12-10",
    "start": "19:00",
    "end": "19:50",
    "task": "UT app: fill in the forms, upload transcript + resume",
    "category": "Grad apps",
    "done": false
  },
  {
    "id": "g89",
    "date": "2026-12-11",
    "start": "09:00",
    "end": "09:50",
    "task": "OS Ch 12: tabbed notes (file management)",
    "category": "OS",
    "done": false
  },
  {
    "id": "g90",
    "date": "2026-12-11",
    "start": "10:00",
    "end": "10:50",
    "task": "OS Ch 14: tabbed notes (virtualization)",
    "category": "OS",
    "done": false
  },
  {
    "id": "g91",
    "date": "2026-12-11",
    "start": "11:00",
    "end": "11:50",
    "task": "UT SOP: revise",
    "category": "Grad apps",
    "done": false
  },
  {
    "id": "g92",
    "date": "2026-12-11",
    "start": "12:00",
    "end": "12:50",
    "task": "OS: worked problems for scheduling algorithms",
    "category": "OS",
    "done": false
  },
  {
    "id": "g93",
    "date": "2026-12-11",
    "start": "14:00",
    "end": "14:50",
    "task": "OS: worked problems for disk scheduling + paging",
    "category": "OS",
    "done": false
  },
  {
    "id": "g94",
    "date": "2026-12-11",
    "start": "15:00",
    "end": "15:50",
    "task": "UT SOP: final polish",
    "category": "Grad apps",
    "done": false
  },
  {
    "id": "g95",
    "date": "2026-12-12",
    "start": "10:00",
    "end": "10:50",
    "task": "OS: sample exam, timed",
    "category": "OS",
    "done": false
  },
  {
    "id": "g96",
    "date": "2026-12-12",
    "start": "11:00",
    "end": "11:50",
    "task": "OS: review the misses, add them to your binder",
    "category": "OS",
    "done": false
  },
  {
    "id": "g97",
    "date": "2026-12-12",
    "start": "13:00",
    "end": "13:50",
    "task": "Submit the UT Austin app (due 12/15) 🎉",
    "category": "Grad apps",
    "done": false
  },
  {
    "id": "g98",
    "date": "2026-12-12",
    "start": "14:00",
    "end": "14:50",
    "task": "OS: weak spots from the sample exam",
    "category": "OS",
    "done": false
  },
  {
    "id": "g99",
    "date": "2026-12-13",
    "start": "10:00",
    "end": "10:50",
    "task": "OS: binder polish, make it fast to flip through",
    "category": "OS",
    "done": false
  },
  {
    "id": "g100",
    "date": "2026-12-13",
    "start": "11:00",
    "end": "11:50",
    "task": "OS: second practice set",
    "category": "OS",
    "done": false
  },
  {
    "id": "g101",
    "date": "2026-12-13",
    "start": "13:00",
    "end": "13:50",
    "task": "Nudge recommenders about the 12/20 letter deadline",
    "category": "Grad apps",
    "done": false
  },
  {
    "id": "g102",
    "date": "2026-12-13",
    "start": "22:00",
    "end": "22:15",
    "task": "LITMP check-in due",
    "category": "Admin",
    "done": false
  },
  {
    "id": "g103",
    "date": "2026-12-14",
    "start": "10:00",
    "end": "10:50",
    "task": "OS: light review of the binder",
    "category": "OS",
    "done": false
  },
  {
    "id": "g104",
    "date": "2026-12-14",
    "start": "11:00",
    "end": "11:50",
    "task": "OS: timed practice set",
    "category": "OS",
    "done": false
  },
  {
    "id": "g105",
    "date": "2026-12-14",
    "start": "14:00",
    "end": "14:50",
    "task": "OS: last skim, then rest",
    "category": "OS",
    "done": false
  },
  {
    "id": "g106",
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
    "note": "5:40 PM, closed book. Study guide pass Sun + Mon"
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
    "date": "2026-12-02",
    "note": "Submit by noon Wed, before class"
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
    "note": "Open book Ch 12–15. Plan: take it Thu 12/10"
  },
  {
    "id": "d13",
    "title": "OBHR Course Project",
    "date": "2026-12-11",
    "note": "Plan: submit Sat 12/5 for the +15"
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
