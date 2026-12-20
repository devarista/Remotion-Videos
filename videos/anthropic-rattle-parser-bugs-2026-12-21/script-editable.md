# Script (editable) — A Dev Broke Anthropic's "Unbreakable" Language in 2 Days

## 1 · Hook

Narration:
Before you trust math proofs, see how Anthropic's new language broke in 2 days. [[pause: 250ms]] Why?

Markers: Hook verbatim (approved default hook); never humanized. Pause after "days." (1); final question ends the section.

## 2 · Delay 1

Narration:
Everyone fixes the code reader. [[pause: 250ms]] The rulebook stays wrong; the problem moves.

Markers: Delay 1 archetype: wrong-fix-shift — The Wrong Fix. Pause after "reader." (1); semicolon has no pause marker; final sentence ends the section. Voice says code reader / rulebook; on-screen labels map parser / grammar.

## 3 · Delay 2

Narration:
A developer found three bugs in Rattle's code reader. [[pause: 250ms]] A harmless hint before one letter caused an error. [[pause: 250ms]] The same hint before a number worked.

Markers: Pauses after "reader." and "error." (2); final sentence ends the section. On-screen nameplate: Modestas Valauskas, parser consultant. Code sample: #[allow(unreachable_patterns)] before 'a' => 1 errors ("expected a pattern"); same hint before 1 => 1 works. Footer: issue #53, reproduced 3/3.

## 4 · Rehook

Narration:
Four more bugs appeared the next day. [[pause: 250ms]] None let bad code pass.

Markers: Pause after "day." (1); final sentence ends the section. Issues #92–#95 filed Dec 19, 2026 by jimicze; all seven reported parser issues are false rejections, none a false acceptance. On-screen tag: ALL REJECTED GOOD CODE.

## 5 · Answer

Narration:
Rattle's code reader is like a referee; its grammar is the rulebook. [[pause: 250ms]] The proof shows the referee follows the rulebook, not that the rulebook matches what coders meant.

Markers: Pause after "rulebook." (1); final sentence ends the section. Referee = code reader (parser); rulebook = grammar; proof = parser agrees with grammar. Formula on screen: CODE READER = GRAMMAR ✓ / GRAMMAR = WHAT CODERS MEANT ✗.

## 6 · Payoff

Narration:
Anthropic's own documents say the proof doesn't cover everything. [[pause: 250ms]] One creator says that gap is still unsolved. [[pause: 250ms]] Someone has to check the rulebook.

Markers: Pauses after "everything." and "unsolved." (2); final sentence ends the section. On-screen quotes: THREAT_MODEL_DETAILS.md ("The front end isn't proved correct."); Sujay Jayakar, Rattle co-creator ("capturing the developer's intent … is still a big open design problem.").

## 7 · Closing

Narration:
What do you think? Who checks the rulebook?

Markers: No periods in this section (question marks only), so no pause markers. No verdict pill; starts on "What do you think?".
