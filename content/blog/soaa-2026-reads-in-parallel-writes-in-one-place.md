---
title: "SOAA 2026 (2): Reads in parallel, writes in one place"
date: "2026-12-20"
slug: "soaa-2026-reads-in-parallel-writes-in-one-place"
description: "Why parallel agents work for gathering information but not for changing things, what independent research says about multi-agent gains, and the rule that follows."
---

This article is part of the [State of AI Agents: End of 2026](/blog/state-of-ai-agents-2026) series.

Previous: [SOAA 2026 (1): The harness is getting thinner](/blog/soaa-2026-harness-is-getting-thinner).

Next: [SOAA 2026 (3): Context is the binding constraint](/blog/soaa-2026-context-is-the-binding-constraint).

In 2025 the question was whether to build multi-agent systems at all. By the end of 2026 the answer got narrower - use parallel agents for gathering information, and one agent for changing anything.

I will look at how we got there, what the independent evidence says, and what is the rule that follows from it.

Many figures in this field are vendor-reported, relayed through secondary sources, or come from a single fresh preprint.

## Reads and writes

First, two terms the rule depends on.

A read is work that gathers or judges information, such as searching a codebase or the web, reading files, querying data or reviewing a diff. A read produces findings and doesn't change anything.

A write is work that changes something, such as editing code or files, committing, updating a database, sending a message or changing a budget.

## How it developed

In 2025, Anthropic's research system, an Opus lead with parallel Sonnet subagents, beat single-agent Opus by 90.2% on an internal eval while using about 15x the tokens of chat ([Anthropic](https://www.anthropic.com/engineering/multi-agent-research-system)). Around the same time, Cognition argued against multi-agent designs, because separate agents make implicit decisions that drift apart ([Cognition](https://cognition.ai/blog/dont-build-multi-agents)). In April 2026 Cognition changed its position to "multiple agents contribute intelligence to a task while writes stay single-threaded". A clean-context reviewer catches about 2 bugs per pull request, while swarms of parallel writers remain "mostly a distraction" ([Cognition](https://cognition.com/blog/multi-agents-working)).

So the two vendors started at opposite ends and ended up in the same place. It makes sense when looking closer. The research system that gained most from parallel agents was doing research, which is almost entirely reads. The reviewer that works is a reader. The swarms that fail are writers.

## What independent research says

Independent research is much less optimistic than vendors what say:

- **Task type is important**: Adding more AI agents does not guarantee better results. A study of 260 setups showed that multi-agent systems improved performance by 80.8% on tasks that could be split into separate parts (like financial reasoning), but worsened performance by 70.0% on step-by-step planning ([Kim et al.](https://arxiv.org/abs/2512.08296)).
- **It’s about computing power**: When given the exact same amount of processing power ("thinking tokens"), a single AI agent performs just as well as, or better than a team of agents. Many claimed improvements from multi-agent setups simply come from throwing more computing power at the problem ([arXiv 2604.02460](https://arxiv.org/abs/2604.02460)).
- **Design flaws cause failures**: When multi-agent systems fail, it is usually because of poor instructions and bad teamwork design, not because the underlying AI models are weak ([Cemri et al.](https://arxiv.org/abs/2503.13657v3)).

## The rule

1. **Isolate context for reads**: Search, research and review run in subagents with clean context windows, in parallel, and return condensed findings.
2. **Keep a single owner for writes**: One agent holds the full context and makes every change, so no two agents act on diverging assumptions.

## Why the split works

Reads parallelise nicely. A wrong finding can be checked and discarded before anything changes. A clean context window gives a subagent the full attention budget for one narrow question. And the lead agent receives a condensed result instead of the raw material, which keeps its own context small.

Writes don't parallelise. Each write is based on implicit decisions about structure and interpretation of the task. Two agents writing to the same system make those decisions separately and produce a result neither of them planned. On top of that, a wrong write has a cost even if it is later reverted, and with several writers it's hard to tell which agent's assumption caused it.

## Applying the rule

Some common patterns that follow the rule:

- A lead agent that spawns search subagents and integrates their findings.
- A writer agent paired with a clean-context reviewer that reads the change and reports problems without fixing them.
- Parallel analysis of independent sources, with one agent reconciling the results.

And some that break it:

- Several agents editing the same codebase or document at once.
- One agent per channel or department, each acting on shared systems without a single owner.
- Handoffs where an agent passes a partially finished change to another agent with a different context.

One thing the rule doesn't cover is cost. Parallel reads multiply token usage, and the gain has to be weighed against equal-budget single-agent runs.

## Summary

Many multi-agent gains fade when compute is equal, task structure decides whether decomposition is helpful, and multi-agent failures are mostly design failures in specification and coordination.

Clean context windows help subagents because context is **the binding constraint** of the whole agent. That's the topic of the next article, [Context is the binding constraint](/blog/soaa-2026-context-is-the-binding-constraint).

Series: [State of AI Agents: End of 2026](/blog/state-of-ai-agents-2026).

Previous: [SOAA 2026 (1): The harness is getting thinner](/blog/soaa-2026-harness-is-getting-thinner).

Next: [SOAA 2026 (3): Context is the binding constraint](/blog/soaa-2026-context-is-the-binding-constraint).
