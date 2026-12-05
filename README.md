# Backspace — A Poem for the Last Message You Never Sent

[![make.fun](https://make.fun/badge.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![Build Status](https://github.com/Skyzo07/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/actions/workflows/build.yml/badge.svg)](https://github.com/Skyzo07/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/actions)
[![Status](https://img.shields.io/badge/status-live-brightgreen)](https://github.com/Skyzo07/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)

A program that writes one original poem — "Backspace" — about the last message
never sent: the text typed at 2:14 a.m. and deleted, letter by letter, until
nothing is left but the ghost of it in the drafts folder.

## The poem

> Backspace
>
> I wrote I miss you at 2:14 a.m.
> and held the key down until the words
> came back off the screen one letter at a time,
> the way a tide takes a name from the sand.
>
> Then I wrote I'm sorry and did the same.
> Then I hope you're happy.
> Then nothing, which was the truest thing,
> and also the easiest to delete.
>
> The phone remembers what I don't:
> the drafts folder keeps a ghost
> of every almost — a small grey (1)
> beside a name I no longer call.
>
> Some messages are not unsent.
> They are unmade, word by word,
> by a thumb that knows exactly
> what the heart cannot afford to say.

575 characters, 21 lines — inside the 1–1000 character gate.

## How it works

`main.ts` holds the poem as data (one stanza per array, one line per entry),
decodes it at run time, validates it against the gate (UTF-8, 1–1000
characters, not only whitespace), and writes it to `/output/entry.txt`.
No network, no extra files, deterministic — every run produces the same text.

## Why this poem

Three drafts were written and scored by an independent three-model panel
(CrowLLM, `:free` models) against the brief's criteria in order — feeling,
craft, originality, fit. "Backspace" won the combined tally (89 vs 87 vs 84):
the backspace key turns deletion into an act of unmaking, so the unsent
message is felt in the body, not explained. The full panel record is in
`panel-results.json` in the build workspace.

## Run

```sh
node main.ts
```

Output: `/output/entry.txt`, plain text, 575 characters.
