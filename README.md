# The Loh-Down Command Center

[![Walkthrough checks](https://github.com/ColeLohman/loh-down-command-center/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/ColeLohman/loh-down-command-center/actions/workflows/tests.yml)

[Project map](https://github.com/ColeLohman) · [Engineering Notes](https://colelohman.github.io/loh-down-command-center/case-studies/) · [Release history](CHANGELOG.md)

[**Try the interactive walkthrough →**](https://colelohman.github.io/loh-down-command-center/)
**Cobra Investments · Product design, agent coordination and evaluation**

I built the Command Center because my research lived in too many places. A filing could change an assumption in a spreadsheet, a note I had drafted and a question I wanted to ask management. I wanted a way to follow that one change across the work.

This is a standalone, interactive case study of that process. It uses a fictional robotics supplier, Axis Nine. It does not include the private application.

## From The Loh-Down

- [Ask My Agent](https://thelohdown.substack.com/p/ask-my-agent) · May 2026. Why I started building my own investment workspace and a first look at the Command Center.
- [A Few Good Agents](https://thelohdown.substack.com/p/a-few-good-agents) · September 2026. How I organized the specialist agents and brought their research into the Command Center.

## Try the case study

Open [index.html](index.html) in a browser from a local copy of this folder. Keep [style.css](style.css) and [story.js](story.js) beside it. No server, package installation or account is needed.

1. **Intake:** Read the field update. Twelve installations are pilots, not purchase orders.
2. **Map:** Locate the camera supplier in the robotics chain. A shared theme is not proof of a customer relationship.
3. **Evaluate:** Apply the correction. The original summary still says twelve, but the source now says eight.
4. **Review:** Decide what evidence would justify changing the thesis. Restart to compare the original path.

The page simulates the decisions in JavaScript. The companion **Agent Evaluation Framework** implements a runnable Python check for the same correction.

## Follow a handoff

Select **Agent map** in the page header. Choose a role to see its input, output and next recipient, or use **Next handoff** to follow one simulated route.

| Source | First handoff | Why it matters |
| --- | --- | --- |
| Original: 12 pilots | Ingestion to Council Coordinator | Route a new commercial question to the analyst. |
| Correction: 8 pilots | Ingestion to Platform Risk Sentinel | Flag the old review before passing along the revised evidence. |

The gold node is the selected role. The outlined node is the next recipient. Both routes lead to my review. The Documentarian then asks a separate question: did the software change, or just the research? This example illustrates responsibilities, not a live dispatch trace.

## What I designed

I defined the workflows and the boundaries between agents, coordinated AI-assisted development, and tested the outputs against the questions I use as an investor. One design decision was to separate the act of collecting something from the decision to rely on it.

```mermaid
flowchart TD
  A[Filings and research] --> B[Knowledge ingestion]
  B --> C[Idea Lab and company research]
  D[Read-only account inputs] --> E[Portfolio analytics]
  C --> F[Command Center]
  E --> F
  F --> G[Human review]
  G --> H[Decision record]
  H --> I[Coordinator routes follow-up]
  I --> C
```

## How the underlying system evolved

| Starting question | Design response | What I test |
| --- | --- | --- |
| What do I own? | A local dashboard brings portfolio, options and watchlist views together. | Deposits should not appear as returns. Missing basis should not become zero. |
| What connects these businesses? | Idea Lab maps themes and suppliers alongside company research and filings. | A possible relationship stays separate from a documented contract. |
| Who follows up? | A coordinator routes questions to specialist agents. | A delivery receipt does not count as an accepted answer. |
| What changed after review? | Decision records preserve the original context. The Documentarian tracks changes to the platform itself. | A source correction triggers another look. Routine research is not a software release. |

**Scope:** The illustration and example are original to this walkthrough. No brokerage connection, investment execution, live agent, private research or production dashboard is included. The diagram is conceptual, not a deployment map.

## Verify the walkthrough

With Node 22 and npm, run the same checks as CI:

```sh
npm install --no-save --no-package-lock --ignore-scripts @playwright/test@1.61.0
npx --no-install playwright install chromium
node --test walkthrough.test.cjs
```

Two offline Chromium tests exercise the fictional correction, stale review, handoff order, replay and reset at 390 and 1366 pixels. They do not test the private system.

## Engineering in practice

[Engineering Notes](https://colelohman.github.io/loh-down-command-center/case-studies/)

- [Who Tests the Tests?](https://colelohman.github.io/loh-down-command-center/case-studies/who-tests-the-tests.html)
- [I Built a Team of AI Agents. Then I Had to Hire Them a COO.](https://colelohman.github.io/loh-down-command-center/case-studies/agent-coordinator.html)
- [The Difference Between Refreshing a Dashboard and Refreshing the Data](https://colelohman.github.io/loh-down-command-center/case-studies/refreshing-the-data.html)

These notes describe the private system. This repository uses fictional examples.
