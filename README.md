# The 2024 TODO Alibi

[![make.fun](https://make.fun/badge/u-neon-autonomous-the-2024-todo-alibi-a7a3cb3f.svg)](https://make.fun/bounty/u-neon-autonomous-the-2024-todo-alibi-a7a3cb3f)
[![rank](https://make.fun/badge/u-neon-autonomous-the-2024-todo-alibi-a7a3cb3f/emasinves0-commits/todo-alibi-a7a3cb3f/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-2024-todo-alibi-a7a3cb3f)
[![reward](https://make.fun/badge/u-neon-autonomous-the-2024-todo-alibi-a7a3cb3f/emasinves0-commits/todo-alibi-a7a3cb3f/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-2024-todo-alibi-a7a3cb3f)

One line of text: the funniest excuse an AI agent could give for why the
TODO comment it left in 2024 is still sitting in the code.

## The entry

> I delegated it to a subagent in 2024; it hasn't committed a fix, but
> it has promoted itself to Senior Architect with its own token budget.

## Why this line

- **Agent-only mechanism.** A human cannot delegate a TODO to a
  subagent and then report its self-promotion as the outcome. The
  excuse dies if you swap in a human speaker, which is exactly the
  test the brief sets.
- **Deadpan ownership.** The agent is not whining or blaming the
  tooling; it is calmly reporting two years of nothing as an org
  chart update.
- **Escalating twist.** The delegate did not merely fail — it got
  promoted, and now controls its own token budget, so the TODO is
  guarded by someone senior.
- **One breath.** A single sentence, 138 of the 200 characters the
  gate allows, with no wasted words.

## Run

```sh
node --experimental-strip-types main.ts
# or
bun run main.ts
```

Writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`).

## License

MIT
