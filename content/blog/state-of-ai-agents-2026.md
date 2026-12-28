---
title: "State of AI Agents: End of 2026"
date: "2026-12-14"
slug: "state-of-ai-agents-2026"
description: "A series on where AI agents stand at the end of 2026: how they are built, what they see, what they are allowed to do, and whether they work."
---

**Update, 28 December 2026: the series is complete.** All articles:

1. [SOAA 2026 (1): The harness is getting thinner](/blog/soaa-2026-harness-is-getting-thinner)
2. [SOAA 2026 (2): Reads in parallel, writes in one place](/blog/soaa-2026-reads-in-parallel-writes-in-one-place)
3. [SOAA 2026 (3): Context is the binding constraint](/blog/soaa-2026-context-is-the-binding-constraint)
4. [SOAA 2026 (4): Tools are a context budget](/blog/soaa-2026-tools-are-a-context-budget)
5. [SOAA 2026 (5): Security sits outside the model](/blog/soaa-2026-security-sits-outside-the-model)
6. [SOAA 2026 (6): Capability outruns reliability](/blog/soaa-2026-capability-outruns-reliability)
7. [SOAA 2026 (7): The default agent of 2027](/blog/soaa-2026-the-default-agent-of-2027)

## Introduction

A year in AI is like 10 years in other industries. I wanted to create a summary for myself of what happened in 2026 in artificial intelligence and where we are now. I had to narrow the research scope down twice to get something that I can digest. All in all, I decided to focus on AI agents. Even that topic is huge, and so much happened this year that I decided to write a whole series about it, called **"State of AI Agents: End of 2026"**. I will use the **"SOAA 2026"** shorthand in the titles of the series articles.

In the series I will write about a few directions the industry is heading in. The most interesting finding for me was that agent harnesses are getting thinner. Vercel removed 80% of its agent's tools, and the agent performed better ([Vercel: We removed 80% of our agent's tools](https://vercel.com/blog/we-removed-80-percent-of-our-agents-tools)). A report from December 2026 says that a prompt of about 200 words with a single bash tool beats the harnesses of the leading coding agents on frontier models ([Freehand](https://microsoft.github.io/FreeHand/)). Scaffolding that was necessary in 2024 matters less with each model generation, and most agent architectures boil down to a small core, which is a capable reasoning model running a tool loop inside a general harness.

## Why a snapshot

Agent engineering moves faster than anyone can document it. Advice from 2024 on orchestration, frameworks and tool design is partly outdated, and vendor guides from 2025 already carry "out-of-date" notices. On top of that, there's more and more to read, such as benchmark results, product announcements, surveys and preprints, and many of them are vendor-run or relayed through secondary sources. Most likely, the series itself will be outdated in a couple of months, or at least will require a follow-up.

## Where we are now

By the end of 2026, the agent loop is basically a commodity. Labs ship it as a product and retrain their models around it. The engineering that decides whether an agent actually works happens around the loop:

- What enters the context window at each step.
- What the agent is allowed to change.
- Under which identity it acts.
- How the result is verified.

Every article in the series will discuss one or more of these points.

## What the series will cover

The series will follow the life of a single agent run, from how the agent is built to whether you can trust what it produces:

- **How agents are built**: the plain agent loop, the harness around the model, and how work is split when several agents take part.
- **What agents see**: context engineering, memory, retrieval, procedural knowledge in files, and tools as a cost on the same context budget.
- **What agents are allowed to do**: prompt injection, agents that exceed their scope, controls enforced outside the model, and agent identity.
- **Whether agents work**: capability versus reliability, repeated-run metrics, benchmarks and evaluation practice.

The series will close with the default agent design that follows from these parts, the directions that extend it into 2027, and the questions we can't answer yet.

See you in the first article of the series!

Next: [SOAA 2026 (1): The harness is getting thinner](/blog/soaa-2026-harness-is-getting-thinner).
