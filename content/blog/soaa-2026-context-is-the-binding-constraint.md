---
title: "SOAA 2026 (3): Context is the binding constraint"
date: "2026-12-22"
slug: "soaa-2026-context-is-the-binding-constraint"
description: "Why the context window is the main limit on agent quality, what 2026 research says about long context, memory and retrieval, and where procedural knowledge and agent state live."
---

This article is part of the [State of AI Agents: End of 2026](/blog/state-of-ai-agents-2026) series.

Previous: [SOAA 2026 (2): Reads in parallel, writes in one place](/blog/soaa-2026-reads-in-parallel-writes-in-one-place).

Next: [SOAA 2026 (4): Tools are a context budget](/blog/soaa-2026-tools-are-a-context-budget).

One study from 2026 ([arXiv 2609.05441](https://arxiv.org/abs/2609.05441)) showed that even when agents retrieved the right fact, they acted on it only 55% of the time. Retrieving the right information and using it turned out to be two different things.

With a plain agent loop and a thin harness, the biggest lever on agent quality is simply what the model sees at each step. I will look at context engineering, why long context makes models worse, memory, retrieval, and procedural knowledge stored in files.

Many figures in this field are vendor-reported, relayed through secondary sources, or come from a single fresh preprint.

## Context engineering

By the end of 2026, everyone talks about "context engineering". The idea is that the context window is a finite attention budget, and each step should get "the smallest possible set of high-signal tokens" ([Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)).

The main tricks:

- **Compaction**: summarising older parts of the conversation when the window fills up.
- **Structured notes**: the agent writes its own notes to files and reads them back when needed.
- **Subagents with clean windows**: narrow questions are answered in a separate context and only the result returns.
- **Just-in-time retrieval**: the agent holds identifiers such as file paths or query names and loads content only when needed.

## Long context degrades

A bigger window doesn't fix alle the issues, because models are worse at using long context than short one ([arXiv 2502.05167](https://arxiv.org/abs/2502.05167)). The "context rot" study found that models get less reliable as the input grows, even on simple tasks ([Chroma](https://research.trychroma.com/context-rot)).

## Measuring instead of assuming

The big shift in 2026 research is to stop assuming context techniques help, and start measuring when they actually do. Repository context files such as AGENTS.md mostly didn't help task success, or even hurt it, while pushing cost up by over 20%. LLM-generated ones made things slightly worse, and developer-written ones helped just a bit ([arXiv 2602.11988](https://arxiv.org/abs/2602.11988)). Masking stale observations turned out to help only mid-range models ([arXiv 2606.00408](https://arxiv.org/abs/2606.00408)).

More context isn't better context. A technique that helps one model can do nothing or even hurt another, so you have to measure it on the model you actually use.

## Memory

On paper, memory benchmarks look almost solved. In practice, it's not that obvious. LoCoMo and LongMemEval scores mostly come from the vendors themselves, and they don't agree with each other. Mem0 reports 92.5% on LoCoMo (a memory benchark), while an independent verifier got results between 66.9% and 68.5% ([Mem0](https://mem0.ai/blog/state-of-ai-agent-memory-2026); [Bench'd](https://benchd.ai/benchmarks)).

The most detailed 2026 study I found is the study I mentioned at the start ([arXiv 2609.05441](https://arxiv.org/abs/2609.05441)). Its main findings:

- When a fact had changed, agents using embedding retrieval completed the task between 30% and 95% of the time, depending on the model and domain.
- Agents acted on a correctly retrieved value only 55% of the time (30 of 55 episodes, on one model).
- With a simple fact store that overwrites the old value on update, agents completed the task between 70% and 100% of the time.
- Combining the two did worse than the fact store alone.
- Swapping the memory implementation moved task success by up to 60 percentage points.

In a separate study, grep over conversation history beat vector retrieval across the Claude Code, Codex and Gemini CLI harnesses ([arXiv 2605.15184](https://arxiv.org/abs/2605.15184)).

Consumer assistants (OpenAI "Dreaming", Claude memory and Gemini Personal Intelligence) all went the same way. They tidy up memory in the background and keep it as summaries you can edit.

Two takeaways here. One - for facts that change, a simple store that overwrites the old value on update is more reliable than embedding retrieval. Second - a memory system that stores the right value isn't enough if the agent doesn't use it, so judge memory by what the agent does with it, not by retrieval accuracy.

## Retrieval

Retrieval moved from pre-indexed vector RAG to agentic search. Claude Code and Cline dropped embeddings in favour of grep, glob, file reads and the language server ([besthub](https://www.besthub.dev/articles/why-claude-code-and-cursor-abandoned-vector-databases-for-agentic-retrieval-9dad68e8f191)). Cursor's own benchmark found that semantic search adds 12.5% accuracy on average and works best when combined with grep ([Cursor](https://cursor.com/blog/semsearch)). In production, most teams mix lexical, semantic and entity retrieval.

Retrieval quality comes from the loop, where the agent reformulates the query, reads the result, verifies it and repeats. An index is just one tool in that loop, not the retrieval system itself.

## Procedural knowledge in files

Know-how moved into files.

Agent Skills are folders with a SKILL.md file, loaded when needed, which means about 100 tokens of description are loaded at startup and the full content only when the skill is used. The format became an open standard in December 2025 and spread to Codex, Copilot, Gemini CLI and Cursor ([skilldraft](https://skilldraft.io/learn/agent-skills-open-standard)).

## State in files and in durable runtimes

There are two ways to keep agent state.

Coding and research agents keep their state in files. In Anthropic's design for long-running agents, an initializer agent writes a features list and a progress log. Each later session picks one feature from the list and verifies it end to end. The architecture that makes multi-session work possible is surprisingly simple ([Anthropic](https://anthropic.com/engineering/effective-harnesses-for-long-running-agents)).

Business agents use durable-execution engines (Temporal, DBOS, Inngest, Cloudflare Workflows) integrated with agent SDKs, because "checkpoints are not durable execution". Something has to notice a failure and pick the run back up ([Temporal](https://temporal.io/blog/temporal-langgraph-plugin-durable-execution)). Durable runtimes don't make side effects idempotent, though. That's still the tools' job ([Zylos](https://zylos.ai/research/2026-04-24-durable-execution-agent-runtimes/)).

## Summary

- The context window is an attention budget, and long context makes models worse.
- Context techniques are model-dependent and need to be measured.
- For changing facts, simple update-on-write stores and grep beat embedding retrieval.
- Retrieval quality doesn't come from the index itself but from the agentic loop.
- Procedural knowledge and agent state live in files. Business agents add durable execution on top.

Tool definitions sit in the same context and compete with the task for the same budget. That's the topic of the next article, [Tools are a context budget](/blog/soaa-2026-tools-are-a-context-budget).

Series: [State of AI Agents: End of 2026](/blog/state-of-ai-agents-2026).

Previous: [SOAA 2026 (2): Reads in parallel, writes in one place](/blog/soaa-2026-reads-in-parallel-writes-in-one-place).

Next: [SOAA 2026 (4): Tools are a context budget](/blog/soaa-2026-tools-are-a-context-budget).
