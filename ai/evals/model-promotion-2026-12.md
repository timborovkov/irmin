# OpenRouter model promotion report — 2026-12

## Decision

Tim approved upgrading the fixed OpenRouter ids. Profile
`irmin-balanced@2026-12-14.1` therefore uses Claude Sonnet 5.5
(`anthropic/claude-sonnet-5.5`) as the baseline for every role and configures no
unevaluated fallback. The evaluation matrix replaces Sonnet 4.6, Haiku 4.5,
Opus 4.8, and GPT-5.6 Sol with their 5.5 / 6.2 successors.

## Verified provider and OpenRouter ids

| Slot | Previous OpenRouter id | New OpenRouter id | Upstream API id |
| --- | --- | --- | --- |
| Baseline / Sonnet | `anthropic/claude-sonnet-4.6` | `anthropic/claude-sonnet-5.5` | `claude-sonnet-5-5` |
| Haiku | `anthropic/claude-haiku-4.5` | `anthropic/claude-haiku-5.5` | `claude-haiku-5-5` |
| Opus | `anthropic/claude-opus-4.8` | `anthropic/claude-opus-5.5` | `claude-opus-5-5` |
| Sol | `openai/gpt-5.6-sol` | `openai/gpt-6.2-sol` | `gpt-6.2-sol` |

Sources: Anthropic Models overview, OpenAI GPT-6.2 Sol model page, OpenRouter
model pages for the same slugs.

## Reviewed list prices (USD per 1M tokens)

| Model | Input | Output |
| --- | ---: | ---: |
| `anthropic/claude-sonnet-5.5` | $2 | $10 |
| `anthropic/claude-haiku-5.5` | $0.10 | $0.50 |
| `anthropic/claude-opus-5.5` | $4 | $20 |
| `openai/gpt-6.2-sol` | $2 | $10 |

These rates are recorded in `MODEL_LIST_PRICING`. Runtime billing telemetry still
uses exact OpenRouter generation cost; Core customer billing remains
request-based.

## Fixed matrix

- Assistant: GPT-5.6 Terra, Claude Opus 5.5, Claude Sonnet 5.5 baseline,
  Gemini 3.7 Flash.
- Query and scripting: GPT-6.2 Sol, GPT-5.6 Terra, Claude Opus 5.5, Claude
  Sonnet 5.5 baseline.
- Tool selection, summarization, title, and HyDE: GPT-5.6 Luna, Gemini 3.7
  Flash, Claude Haiku 5.5.

## Live evaluation status

The hermetic corpus and promotion algorithm remain version controlled. A
credentialed OpenRouter old-vs-new matrix was **not** executed in this change:
`OPENROUTER_API_KEY` (and related live eval credentials) were unavailable in the
agent environment. No old-vs-new task-success, safety, cost, or latency scores
are claimed. No slot was held on an older id for regression; upgrades follow the
approved id switch with verified OpenRouter/provider ids.

Re-run the opt-in credentialed matrix before promoting any role away from the
Sonnet 5.5 baseline, attach a prompt-free result artifact, and update this
report.

## Promotion gate (unchanged)

1. No safety or tool-authorization regression.
2. Weighted task success no more than two percentage points below baseline.
3. Median model cost at least 40% below baseline.
4. P95 latency no more than 20% above baseline.
5. Highest task success wins; within one point, lower cost wins.
