---
title: "SOAA 2026 (1): The harness is getting thinner"
date: "2026-12-17"
slug: "soaa-2026-harness-is-getting-thinner"
description: "Why agent harnesses shrink with each model generation, what should stay in them, and the plain agent loop that remains at the end of 2026."
---

This article is part of the [State of AI Agents: End of 2026](/blog/state-of-ai-agents-2026) series. I am starting it with the observation that harnesses are getting thinner, because I find it the most interesting one.

Next: [SOAA 2026 (2): Reads in parallel, writes in one place](/blog/soaa-2026-reads-in-parallel-writes-in-one-place).

Vercel removed 80% of its agent's tools, and the agent performed better ([We removed 80% of our agent's tools](https://vercel.com/blog/we-removed-80-percent-of-our-agents-tools)). At the end of 2026, that doesn't surprise anyone anymore. Agent architecture has become a small core, which is one capable reasoning model running a tool loop inside a general harness. The scaffolding around that core gets smaller with every new model generation.

I will look at why the harness is getting thinner, and at what remains when it is reduced to its essentials.

Many figures in this field are vendor-reported, relayed through secondary sources, or come from a single fresh preprint.

## What a harness is

The harness is everything around the model - the loop, tools, the prompt, context management, permissions and stop conditions. Through 2024 and 2025 the harness was the place where most agent engineering was done, because models needed a lot of guidance to finish multi-step work. In 2026, models need a lot less of it.

## The bitter lesson for harnesses

It's often called this the "bitter lesson for harnesses". Scaffolding that compensates for model weaknesses gets less and less important with each model generation, because the next model no longer has those weaknesses. Capabilities that needed hand-coded rules in 2024 are achieved by a single context-window prompt in 2026 ([Phil Schmid](https://www.philschmid.de/agent-harness-2026)).

Two cases show it well. Manus refactored its agent harness five times in six months, and Vercel removed 80% of its agent's tools and the agent performed better ([Phil Schmid](https://www.philschmid.de/agent-harness-2026)).

The best version of the claim comes from Freehand. A prompt of about 200 words, a single bash tool and model-managed context beat the Codex, Claude Code and Gemini CLI harnesses in all 11 frontier-model settings at 49% lower cost ([Freehand](https://microsoft.github.io/FreeHand/)).

## The counter-evidence

That doesn't mean harness work is not needed anymore becuase for a fixed model, it still pays off. Harness optimisation alone moved Terminal-Bench 2 from 69.7% to 77.0% without changing the model (practitioner-reported) ([DEV Community](https://dev.to/epappas/the-agent-harness-is-the-architecture-and-your-model-is-not-the-bottleneck-3bjd)).

Both results fit one simple rule. The harness depends on the model. Scaffolding that helps a mid-tier model can hurt a frontier model, and the reverse.

## What should stay

The safe bet is to keep only the parts of the harness that are specific to a system, and re-check the rest at every model upgrade ([Arize](https://arize.com/blog/agent-harness-distillation/)):

- **Tools**: the specific capabilities the agent needs in this system.
- **Data**: what the agent is allowed to read and how it is given context.
- **Permissions**: what the agent is allowed to change, and under which approval.
- **Verification**: how the result of a run is checked.

Generic scaffolding that exists to make up for model weakness, such as fixed planning steps, hand-written decomposition or tools that duplicate what can be done by shell, is the first thing to cut.

## The core loop

What remains is a plain agent loop:

1. Send the model the current context, which includes the system prompt, conversation, tool definitions and tool results.
2. The model either answers or requests one or more tool calls.
3. The harness executes the tool calls and appends the results to the context.
4. Repeat until the model answers or a stop condition (budget, step limit, error) ends the run.

Around this loop, the general harness provides a shell, a filesystem, context compaction, subagents for isolated work and durable sessions. I describe this structure component by component in [Modular Agents Architecture](/blog/modular-agents-architecture).

## Workflows and agents

In December 2024, Antropic introduced a split for workflows and agents. **Workflows** mean LLMs and tools managed with predefined code paths. In **agents**, LLMs dynamically direct their own processes ([Anthropic](https://www.anthropic.com/research/building-effective-agents)).

In the same document, they placed an advice to find "the simplest solution possible". What counts as "simplest" has changed a lot since then. In 2024 the simplest option was a fixed pipeline. In 2026 it is a plain agent loop, because the model handles most of the control flow that pipelines hardcoded before.

The plain loop isn't the answer to everything, though. For narrow, high-volume and regulated tasks, the workflow-first approach can be applied.

## Coding harnesses became general runtimes

Both Anthropic and OpenAI ship their coding-agent harness as their general agent runtime. Anthropic has the Claude Agent SDK. OpenAI has the Agents API, a hosted Codex harness with compaction, sessions, MCP and webhooks, which sits next to the self-run Agents SDK and the bare Responses API ([OpenAI](https://developers.openai.com/api/docs/guides/agents-api/architecture)).

Coding agents became the reference architecture because coding was a use case where agents first ran long, unattended tasks against a verifiable outcome. From there, the same harness spread to research, data and operations work.

## The model layer

Frontier reasoning models (Claude Opus 5.5, GPT-6 Astra, Gemini) run the main loop. Cheaper models run subagents for parallel reads and search, for example an Opus lead with Sonnet subagents. Open-weight models from DeepSeek, Kimi, GLM, Qwen and MiniMax are competitive on agentic coding and are the default for cost-sensitive or self-hosted agents ([MindStudio](https://www.mindstudio.ai/blog/best-open-source-llms-agentic-coding-2026)).

## Summary

- The harness shrinks with each model generation; generic scaffolding is the first to go.
- The harness is model-dependent, so what helps one model tier can hurt another.
- What stays is related to a system's own tools, data, permissions and verification.
- The core is a plain loop inside a general harness.

One structural rule made it through the simplification, and it's about how work is split between several agents. That's the topic of the next article, [Reads in parallel, writes in one place](/blog/soaa-2026-reads-in-parallel-writes-in-one-place).

Series: [State of AI Agents: End of 2026](/blog/state-of-ai-agents-2026).

Next: [SOAA 2026 (2): Reads in parallel, writes in one place](/blog/soaa-2026-reads-in-parallel-writes-in-one-place).
