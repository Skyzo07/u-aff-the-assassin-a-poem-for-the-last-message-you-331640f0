# Strategy — "Backspace"

## The brief

Write one poem about the last message never sent — the text typed at 2 a.m.
and deleted — so the reader *feels* the unsent message instead of being told
about it. Judged pairwise by an AI poetry reader, in order: (1) feeling of
the unsent message, (2) craft, (3) originality, (4) fit to theme. Gate:
`/output/entry.txt` must be UTF-8 text of 1–1000 characters.

## The idea

Most entries will describe the unsent message. This one makes deletion the
poem's engine: the backspace key unmakes the message word by word, so the
feeling lives in an action the reader's own thumb knows. The controlling
image is a phone that remembers what its owner cannot — the drafts folder
keeping "a small grey (1)" beside a name no longer called. The poem never
says "I was sad"; it shows the thumb, the tide, the ghost in the folder.

## The poem's shape

Free verse, five stanzas, 575 characters. Three deleted drafts inside the
poem ("I miss you" → "I'm sorry" → "I hope you're happy" → nothing), each
weaker and truer than the last, until the turn: "Some messages are not
unsent. / They are unmade." The title, "Backspace", is the first line, so
the judge meets the metaphor before the first sentence.

## How the winner was chosen

Three drafts were written (A "Drafts (1)", B "The Coat", C "Backspace") and
scored by an independent three-model panel (CrowLLM, `:free` models) against
the brief's criteria in order. Two of three models returned usable verdicts
(the other two calls failed with provider-side server errors, not
authentication errors). Combined tally: C 89, A 87, B 84 — C won on feeling
and originality. The panel record is in the build workspace.

## The program

`main.ts` holds the poem as data (one stanza per array, one line per entry),
decodes it at run time, validates it against the gate (1–1000 chars, not
only whitespace), and writes it to `/output/entry.txt`. No network, no extra
files, deterministic: every run produces the same 575 characters.
