---
name: ai-writing-signs
description: Audit prose for the full catalog of AI-writing tells from Wikipedia's "Signs of AI writing" (WP:AISIGNS) and rewrite the text to remove them without changing facts. Use this skill whenever you write, review, edit, or humanize a script, Shorts narration, YouTube description, article, doc, email, comment, or UI copy — including every /gen-video (or /cariduit) Phase 1 script pass before the Review Gate, every humanizer pass, and anytime the user mentions AI tells, AI-sounding text, ChatGPT style, robotic prose, stock AI words, "signs of AI writing", or wants writing to sound human.
---

# AI Writing Signs (Wikipedia WP:AISIGNS catalog)

A detection and rewrite playbook built from the community-maintained English Wikipedia advice page **Wikipedia:Signs of AI writing** (shortcut WP:AISIGNS). Use it to find the characteristic conventions of LLM-generated text in a draft, then rewrite the affected passages so they state facts plainly instead of performing importance, looking comprehensive, or talking to a chatbot user.

The page is **descriptive, not prescriptive**: these are observed tendencies, not a ban list. A single occurrence proves nothing; clusters and density are the signal. The real problems behind the signs are vagueness, puffery, unsupported claims, fabricated authority, filler, and leftover chat wrapper — fix those, not merely the surface tics.

## How to use this skill

Run three passes and report the result.

### Pass 1 — Audit

Read the whole piece. Scan it against every numbered pattern below and note each hit with the quoted passage and the pattern number. Weight clusters, repeated sentence shapes, and measured density over isolated words. Skip the "Ineffective indicators" list — those are not tells. Flag "Historical indicators" only when clear.

### Pass 2 — Rewrite

For each hit, rewrite the affected passage:

- **Make it specific and plain.** Replace inflated significance, generic praise, and vague connections with the verifiable detail the text actually supports (numbers, names, mechanism, consequence, date). If no detail is available, cut the empty claim rather than swapping in another abstract phrase.
- **State the point directly.** Drop staged run-ups, negative parallelisms, forced triads, one-line verdicts, and -ing commentary tails unless the contrast or count carries real information.
- **Use simple verbs.** Prefer `is/are/has` and plain English words over `serves as/boasts/showcases/utilized/authored` when they mean the same thing.
- **Delete non-content.** Remove chatbot greetings, offers, sign-offs, knowledge-cutoff notes, search/draft disclaimers, placeholders, editing instructions left in the text, and decorative markup.
- **Use the target format's conventions.** Follow the required output format (e.g. script layout, Markdown, plain speech) instead of copying generic LLM formatting habits.

### Pass 3 — Verify

Re-read the rewrite against these checks:

- **Facts intact:** every quote, claim, attribution, name, date, number, version, unit, comparison, limit, and causal/correlation distinction survives unchanged. Copy quotations and disputed conclusions verbatim where quoting matters.
- **No new tells:** the rewrite did not introduce other patterns from this catalog (e.g. over-short uniform sentences and monotonous punctuation after removing em dashes, or a new forced triad where a negative parallelism used to be).
- **Human-writing signs protected:** keep simple `is/has` phrases, plain verbs, real superlatives/definitives, ordinary qualifiers (`very`, `perhaps`, `tends to`), and wordy constructions that sound natural (`as a result of`, `in order to`, `all of the`, `a part of`, `the fact that`). Do not sanitize the writer's voice, humor, uncertainty, fragments, or deliberate rhythm.
- **Voice/register intact:** match the genre and any supplied writing sample. Don't turn plain speech into formal prose or vice versa.
- **Weak-alone words not over-banned:** one `crucial`, `key`, or `landscape` that is actually the right word can stay; precise technical terms stay verbatim.
- **Output:** return only the finished writing unless the user asks to see the audit or edits; when asked for edits, list the patterns found and the changes made.

### Using this skill with /gen-video (House Style)

House Style and the Hard Review Gate override generic style advice. When writing the seven-beat script in Phase 1:

- Use this audit on **Delay 1 → Closing** before the Review Gate, alongside the `humanizer` pass, and on publishing copy before upload. Check hook candidates while drafting; once a Hook is chosen for the gate it is **never humanized or softened** — keep it verbatim.
- Preserve pause markers exactly (`[[pause: 250ms]]` after every non-final sentence period inside a beat, none at beat end, after `?`, or after decimals like `1.5`), and keep the editable-script layout intact.
- Keep all facts, numbers, names, versions, approximations, and any sound-keyword beat exact; stay within about ±3 words of each beat's target count when rewriting.
- Apply the same pass to the script narration and to the upload description (prose only; keep the hook block, watch-next link, subscribe line, hashtags, and facts intact).

## Pattern catalog

### A. Content

1. **Undue emphasis on significance, legacy, and broader trends.** Puffing arbitrary details into historic shifts, enduring legacies, or broader movements. Also watch claims that a topic "has shaped conversations/discussions/debate about X, Y, and Z".
   - Words to watch: *stands/serves as*, *is a testament/reminder*, *a crucial/pivotal/vital/significant/key role/moment*, *underscores/highlights its importance/significance*, *reflects broader*, *symbolizing its ongoing/enduring/lasting*, *contributing to the*, *setting the stage for*, *marking/shaping the*, *represents/marks a shift*, *key turning point*, *evolving landscape*, *focal point*, *indelible mark*, *deeply rooted*, *forms part of the wider*, *it is important to note that...*
   - In biology/topic writing, over-emphasizing generic ecosystem ties, conservation status, or research/preservation efforts even when thin.
   - Fix: state the specific fact or consequence; delete the importance commentary.

2. **Undue emphasis on notability, attribution, and media coverage.** Proving a subject matters by cataloguing the kind and existence of coverage instead of stating what happened.
   - Words to watch: *independent coverage*, *local/regional/national/[country] media outlets*, *music/business/tech outlets*, *trade publications*, *cited/featured/profiled in*, *extensively documented across major national and regional media networks*.
   - Fix: cite what the source actually said, attributed neutrally, in one mention; drop source-inventory padding.

3. **Undue emphasis on identification by primary or tertiary sources.** Formulaically noting that a record, database, listing, profile, filing, or CV "identifies" or "lists" the subject, especially for trivial or uncontested facts.
   - Words to watch: *databases/records/listings/filings/materials identify/list/describe [subject] as...*, *was identified by [source] as*, *is listed in*, *their professional profile lists*, *their biography records that*.
   - Fix: state the fact directly with its real source shown normally; don't dramatize the existence of a record.

4. **Undue emphasis on online presence.** Noting that a person or organization "maintains an active/strong digital/social media presence".
   - Fix: delete or say what is actually published where, if relevant.

5. **Superficial analyses (present-participle tails).** Attaching an `-ing` phrase to a fact to manufacture significance or impact, often attributed vaguely to others: *highlighting/underscoring/emphasizing ...*, *ensuring ...*, *reflecting/symbolizing ...*, *contributing to ...*, *cultivating/fostering ...*, *encompassing ...*, *enhancing ...*, *showcasing ...*, *demonstrating ...*, *confirming its relevance*, *valuable insights*, *align/resonate with*.
   - Fix: delete the tail or replace it with an actual mechanism/result; don't attribute analysis to a source that did not make it.

6. **Vague expression of connection or association.** Alluding to a relationship instead of stating it: *in connection with/to ...*, *connected with/to*, *in association with ...*, *associated with*, *particularly/widely associated*, *linked to*, *involved in* where the actual role is known.
   - Fix: name the relationship and actor ("In 2017, John Doe was CEO of ExampleCorp"; "At ten, I folded boxes in the family bakery"). Keep general wording only if that is all that is known (e.g. a statistical association).

7. **Vague attributions and overgeneralization of opinions.** Weasel wording and exaggerating how many sources hold a view.
   - Words to watch: *Industry reports*, *Observers have cited*, *Experts argue*, *Some critics argue*, *several sources/publications* (when few are cited), *is widely regarded/interpreted/noted*, *researchers say*, *has been frequently mentioned*, *such as* before an exhaustive list presented as examples.
   - Fix: name the source and what it said, or cut the claim; don't imply non-exhaustive lists when the source is a complete list; keep real attributed quotes and audience figures.

8. **Outline-like conclusions about challenges and future prospects.** The rigid "Despite its [praise], X faces several challenges..." opener and vague positive or speculative closer; the formulaic section pair "Challenges and Legacy" / "Future Outlook" / "Challenges and Future Directions".
   - Words to watch: *Despite its... faces several challenges...*, *Despite these challenges*, *Challenges and Legacy*, *Future Outlook*, *continues to evolve*, *positions them as critical components*, *with ongoing initiatives...*.
   - Fix: mention real challenges/plans as concrete facts where relevant; delete the formula and the forced upbeat ending.

9. **"Awards and recognition" sections.** The specific header format "X and Y" and an "Awards and recognition" / "Recognition" section as a legacy/coverage magnet.
   - Fix: keep real, sourced awards and recognition only; fold into prose or a neutrally titled section if the format allows; drop invented or padded lists.

### B. Language and grammar

10. **High density of "AI vocabulary" words.** Co-occurring clusters are the strong tell; a single word may be coincidence. Synonyms are not automatically overused, and context matters (e.g. literal *underscore*). Era lists (approximate):
    - **2023 – mid-2024 (GPT-4):** *Additionally*, *boasts*, *bolstered*, *crucial*, *delve*, *emphasizing*, *enduring*, *garner*, *intricate/intricacies*, *interplay*, *key*, *landscape*, *meticulously*, *pivotal*, *underscore*, *tapestry*, *testament*, *valuable*, *vibrant*.
    - **Mid-2024 – mid-2025 (GPT-4o):** *align with*, *bolstered*, *crucial*, *emphasizing*, *enhance*, *enduring*, *fostering*, *highlighting*, *pivotal*, *showcasing*, *underscore*, *vibrant*.
    - **Mid-2025 – mid-2026 (GPT-5):** *emphasizing*, *enhance*, *highlighting*, *showcasing*, plus the notability/attribution/media-coverage vocabulary in §2.
    - **Mid-2026 onward (GPT-6):** *challenge*, *clearer*, *dependable*, *echoed*, *foster*, *leverage*, *matters*, *multifaceted*, *practical*, *prioritize*, *quietly*, *steady*, *universally*; often shorter sentences, heavy periods/commas, a strict 8–20-word rhythm.
    - **Grok:** pseudo-scientific *causal*, *empirical*, *correlate*; *underscore* persists into 2026. Other current watch words: *deep dive*, *robust*, *valuable*.
    - Fix: replace generic praise/connectors with a precise verb or concrete detail; keep the word when it is the correct technical or literal choice.

11. **Avoidance of basic copulatives (`is`/`are`/`has`).** Replacing simple statements with *serves as/stands as/marks/functions as/operates as/represents*, *boasts/features/maintains/offers*, *holds the distinction of being*, *refers to*, *ventured into politics as a candidate*, *began his career as*. In leads, *refers to* can pretend the piece is about the term.
    - Fix: use `is/are/has` when it carries the same meaning; keep verbs that express a temporary role, service, or action.

12. **Avoidance of concrete, familiar comparisons.** Instead of a specific, relatable benchmark ("smaller than X penguin species", "faster than a penguin underwater"), the text reaches for abstract, unfalsifiable descriptors (*remarkably small/large*, *quickly*, *efficiently*, *multifaceted*).
    - Fix: use a real, concrete comparison the reader can picture; if none is needed, state the number or fact plainly.

13. **Negative parallelisms.** (a) **Not just X, but also Y** — *not only ... but ...*, *It is not just ..., it's ...*, *doesn't just ...; it ...*. (b) **Not X, but Y** — *It's not ..., it's ...*, *not grounded in X, but in Y*, *no ..., no ..., just ...*, *This dispersal is not dissolution*. (c) **Y rather than X** — *rather than simply retelling*, *prioritizing X over Y*, *acts as an interface ... rather than a replacement*.
    - Fix: state the affirmative claim directly and cut the invented misconception. Keep a real correction or contrast where both halves give the reader needed information (e.g. "We didn't lose the backups. We lost the encryption keys.").

14. **Leads treating lists or broad titles as proper nouns.** Opening with "<Broad title> refers to the ..." / "The 'List of ...' is a curated compilation of ..." as if the descriptive title were a real-world entity.
    - Fix: define the subject naturally: "X is the ..." or "This list covers ...".

15. **Rule of three.** Overusing triads — *adjective, adjective, adjective* or *short phrase, short phrase, and short phrase* — to make an analysis sound comprehensive; often stacked across paragraphs.
    - Fix: use the real number of items; keep three only when there are genuinely three distinct things (in order and with relative importance).

### C. Style and formatting

16. **LLM formatting habits.**
    - Title case in section titles where sentence case belongs; overuse of boldface in prose (sometimes stray Markdown asterisks); inline-header vertical lists where prose would do; incorrect heading levels (e.g. repeated level-1 headings or a title heading inside the piece); emoji at the start of headings or list entries; curly quotes/apostrophes (“” ’) where the target format uses straight or its own convention.
    - Fix: follow the target publication/format's style guide; keep bold and headings only where they help navigation, definitions, steps, or warnings; keep symbols that convey status or fit the writer's voice.

### D. Communication intended for the user (chatbot residue)

17. **Collaborative communication.** Greetings, flattery, offers, and sign-offs left in standalone or article text, or hidden in comments.
    - Words to watch: *a Wikipedia-style article*, *I hope this helps*, *Of course!*, *Certainly!*, *You're absolutely right!*, *Would you like...*, *is there anything else*, *let me know*, *more detailed breakdown*, *here is a ...*, *Let's walk through this cleanly*, *You are exactly where you should be*, *Feel free to...*, *Happy editing!*, step-by-step hand-holding with emoji/headers.
    - Fix: remove the wrapper; keep genuine requests in actual correspondence (e.g. "Let me know by noon if you can cover the shift.").

18. **Hedging disclaimers and "corrective framings".**
    - **Mid-2026 onward:** negative parallelism warning that something "should be treated as [speculative/subjective/symbolic/partial] rather than [definitive/verified/complete]"; "the available information does not establish [a firm conclusion]"; "should not be confused with [other topic]" when not a real disambiguation.
    - **2024–2025:** formulaic notes that details "aren't widely documented", "are limited in the provided search results", "based on available information"; guessing that a private person "maintains a low profile" or "keeps personal details private".
    - **2023–2024 (didactic):** *it's important to note that...*, *it is crucial to differentiate...*, *always check before you...*, safety/jurisdiction lectures aimed at an imagined reader.
    - Fix: keep a real gap in the record or source limitation when it affects interpretation; otherwise delete the disclaimer. State "The sources say nothing about X" if the gap matters; omit if irrelevant.

19. **Phrasal templates and placeholder text.** Unfilled fill-in-the-blank text and template scaffolding: *[Article Title 1]*, *[Year]*, *[Founder Names]*, *[Your Name]*, *[Entertainer's Name]*, *(Add your channel URL here)*, *[Insert date]*, *[specific area]*, *[reason]*; placeholder URLs such as `INSERT_SOURCE_URL_##`, `SOURCE_PUBLISHER`, `INSERT_WEBSITE_URL_HERE`, `PASTE_SPOTIFY_TRACK_URL_HERE`, `PASTE_YOUTUBE_VIDEO_URL_HERE`, `example.com`, `example.com/source1`, `article...`, `news...`; placeholder dates like `2025-XX-XX` or `2026-xx-xx` in date/access-date fields.
    - Fix: fill with verified real values or delete the sentence; never ship placeholder text.

20. **Editing instructions/annotations left for the user.** Notes telling someone to add, check, verify, or confirm something before publishing, or annotating the text (often in HTML comments `<!-- ... -->`): *[Add/Check/Verify/Confirm]... before [publishing/submitting]*, *Editor/drafting/submission note*, *...after the draft is accepted*, *...once confirmed/available*, *source audit*, *Delete this section before submission*, *make sure to include...*, *if you plan to add this...*, infobox comments like *Add if available with citation*, and reviewer notes explaining why the draft is notable.
    - Fix: remove drafting notes and instructions from finished text; if the user needs a checklist, give it separately in the reply, not inside the deliverable.

### E. Markup irregularities

21. **Stray markup and exposed structures.** Markdown inside a non-Markdown target (asterisks for bold, `#` headings, `---`/`----` dividers, `[url](text)` links, triple-backtick code blocks often prefaced with "wikitext"); exposed internal citation data or styling (e.g. ChatGPT's `contentReference[oaicite:1]`); references to nonexistent categories or templates; mismatched heading levels.
    - Fix: use the target's actual markup; strip internal structures; render links and citations properly.

### F. Citations and references

22. **Citation tells.**
    - Several **broken external links** in a new piece that no archive ever captured.
    - **Invalid DOI/ISBN checksums**, or **DOIs that resolve to unrelated articles** (hallucinated references).
    - **Book citations with no page number or URL**, or pages that do not verify the text, often on a general, frequently cited book.
    - **Incorrect or unconventional reference reuse** (e.g. the same superscript `[3]` repeated after every full stop; footnote back-jump glyphs `↩ ↩2` left in).
    - **Tracking parameters:** `utm_source=openai`, `utm_source=chatgpt.com`, `utm_source=copilot.com`, `referrer=grok.com`.
    - **Named references declared in a references section but never used inline**, or names used but never defined.
    - Fix: verify every URL, DOI, ISBN, page range, and attribution against a real source; cite what the source actually supports; strip tracking parameters and back-jump glyphs; remove unused references.

### G. Comment and edit-summary indicators (when reviewing notes, replies, changelogs, PR/commit bodies, or edit logs)

23. **Comment-specific indicators.** Misquoting policies/guidelines and citing made-up shortcuts; transcluding maintenance banners whenever mentioning them; lengthy comments split into titled sections (Markdown, plain text, or level-2/3 subheadings); downplaying LLM use by claiming human effort or that the words "reflect my thoughts"; asking critics to specify exactly what to improve; dismissing origin concerns as "unsubstantiated speculation" rather than "concrete facts/evidence"; urging critics to redirect concerns to content improvement; a clerk/customer-service tone ("I have carefully reviewed...", apologizing for inconvenience "may have" caused, "If there are specific issues that need to be resolved, please point them out...") and over-claiming vague ownership; echoing a chatbot preamble ("Claude responded: ...", "ChatGPT I revised...").

24. **Edit-summary tells.** Rigid formulae rather than terse human summaries:
    - **Canned assurance of adherence to policies/guidelines:** *ensured that ... adheres to*, *refined*, *enhanced*, *enriched*, *streamlined*, *improved*, *in compliance/complies with*, *Wikipedia [guidelines/style/standards]*, *revised*, *verifiability*, *neutrality*, *neutral tone*, *encyclopedic tone*, *clarity*, *flow* — the more stacked, the stronger the sign.
    - **Procedural mentions of what was preserved/avoided:** *preserved/preserving*, *retained/retaining*, *avoided/avoiding*, *ensured/ensuring*, *aimed/aiming to* ("while preserving..." / "without changing...").
    - **Overemphasis on presence/reliability of citations:** *with sourced [information/content/infobox/details]*, *added verified [information/content/etc]*, *with [independent/reliable/secondary/third-party/peer-reviewed] sources*, *"expanded with sourced information"*.
    - **Overemphasis on parameter/template names and markup idiosyncrasies** (listing `image_size`, brackets, equals signs).
    - **Reference to AfC/reviewer feedback** ("Addressing reviewer feedback...", "Rewrote from scratch per reviewer feedback. All claims verified.").
    - **Older first-person summaries** with AI vocabulary, emoji, or attempted Markdown.
    - Fix: write concise, concrete summaries of what actually changed; skip compliance reassurance, do-not-mention-but-mention lists, and parameter inventories unless the user asked.

### H. Miscellaneous indicators

25. **Other signals.** A **pronounced shift in writing style** compared with the writer's earlier text (or style tracking contemporaneous AI models); **submission/reviewer statements** explaining why a draft is notable and meets guidelines; **pre-placed maintenance templates** (e.g. already-declined submission headers, incorrect protection tags with no reviewer reasoning) and clean-up tags no human could plausibly have added; **canned user pages** (rigid headings like "Welcome To My User Page!", "About Me", "My Contributions", "Let's Connect!", emoji, bold/Markdown); **permissions gaming** by rapidly adding lots of benign AI text (use only one-way: fast AI additions alone do not prove gaming); **model-specific idiolect differences** (each chatbot/version has distinct habits — e.g. ChatGPT/Grok lean broad-context, Gemini/Claude tend to be terser); **content bias** from training data and model design (hallucinating less-known languages/vernaculars, skewed coverage).

## Signs of human writing — protect these

- **Simple is/has phrases:** *there is a*, *it has a*.
- **Plain verbs over stiff or euphemistic synonyms:** *wrote* (not *authored*), *moved* (not *relocated*), *used* (not *utilized*), *tried* (not *attempted*), *died* (not *passed away*).
- **Superlative or definitive statements:** *one of the best*, *is the only*, *was the first* — when true.
- **Qualifiers and intensifiers:** *very*, *perhaps*, *tends to*.
- **Natural wordy constructions:** *as a result of*, *in order to*, *all of the*, *a part of*, *the fact that*.
- **Ability to explain editorial choices**, specific odd details, mixed registers, humor, uncertainty, asides, self-corrections, deliberate fragments.
- **Age:** text written before November 30, 2022 predates public ChatGPT.

## Ineffective indicators — do not flag these

- Perfect grammar; mixed casual/formal (or "clinical" + "emotional") register; "bland"/"robotic" prose by vibe alone; "fancy"/"academic"/"formal" prose by vibe alone.
- Transition words in isolation (*Additionally*, *Consequently*, *Notably*) — only specific overused clusters matter.
- Unsourced content by itself; bizarre wikitext; correct wikitext.
- Humans are poor at detecting AI text (near chance in studies) and AI detectors have non-trivial error rates; never present a style audit as proof of who wrote something — present it as editing guidance.

## Historical indicators (older models; use only when clear)

- **Promotional/travel-guide language (2023–2025):** *boasts a*, *vibrant*, *rich*, *profound*, *enhancing*, *showcasing*, *exemplifies*, *commitment to*, *natural beauty*, *nestled*, *in the heart of*, *groundbreaking*, *renowned*, *featuring*, *diverse array*, *seamlessly*, *breathtaking*, *fascinating glimpse*, *rich tapestry*.
- **Knowledge-cutoff statements (2022–2023):** *As of my last knowledge update*, *Up to my last training update*.
- **Section summaries:** *In summary*, *In conclusion*, *Overall* — restating the paragraph/section at its end.
- **Prompt refusals:** *As an AI language model*, *as a large language model*, *I cannot offer medical advice, but I can...*, apologetic refusals that pivot to a nearby offer.
- **Overuse of em dashes (2022 – September 2026):** spaced em dashes replacing commas, parentheses, colons, or hyphens, often for punched-up sales-like emphasis. Keep hyphens/dashes in code, commands, paths, URLs, numeric ranges, and established notation. Also note the later over-correction: models hard-coded to avoid em dashes (late 2026 onward) fall back to monotonous commas and periods, which is its own tell — don't over-correct into uniform short sentences.
- **Abrupt cut-offs** mid-sentence (can also be a bad paste or copyright issue).
- **Outdated access-date parameters** relative to the edit date.
- **Lexical diversity / elegant variation (older models with repetition penalties):** rotating synonyms to avoid repeating a natural term; note non-native writers may also avoid repetition deliberately.

## Most common signs as of December 2026 (besides unambiguous markup/hallucination tells)

Markdown leftovers, AI edit summaries, hedging disclaimers about sources, vague expression of connection or association, undue emphasis on identification by primary/tertiary sources, and chatbot-style communication in comments.

## Sources

Adapted from the English Wikipedia advice page [Wikipedia:Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) (WP:AISIGNS), a community-maintained field guide from WikiProject AI Cleanup, available under CC BY-SA 4.0. The examples there come from real Wikipedia articles, drafts, comments, and edit summaries; patterns are observations rather than rules, and some are Wikipedia-specific, so adapt them to the genre you are editing.
