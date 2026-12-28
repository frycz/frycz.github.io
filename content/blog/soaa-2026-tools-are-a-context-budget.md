---
title: "SOAA 2026 (4): Tools are a context budget"
date: "2026-12-24"
slug: "soaa-2026-tools-are-a-context-budget"
description: "Why every tool definition costs context, how tool search, Skills and code execution reduce that cost, where MCP stands at the end of 2026, and why business context beats a model upgrade for data agents."
---

This article is part of the [State of AI Agents: End of 2026](/blog/state-of-ai-agents-2026) series.

Previous: [SOAA 2026 (3): Context is the binding constraint](/blog/soaa-2026-context-is-the-binding-constraint).

Next: [SOAA 2026 (5): Security sits outside the model](/blog/soaa-2026-security-sits-outside-the-model).

A setup with five MCP servers and 58 tools ate about 55K tokens before the conversation even started. Every tool definition is text in the context window, and it competes with the task for the same attention budget.

I will look at tool overhead, the techniques that reduce it, code execution, the state of MCP, and an example from data agents where a few kilobytes of context outweigh a model upgrade.

Many figures in this field are vendor-reported, relayed through secondary sources, or come from a single fresh preprint. I mark those inline, so you know how much to trust them.

## Tool overhead

Tool definitions are loaded into the context at the start of a run, whether the task needs them or not. In Anthropic's measurement, five MCP servers with 58 tools consumed about 55K tokens before the first user message. Deferred loading through tool search, where the agent first searches for relevant tools and loads only their definitions, cut token usage by 85% in their example and raised Opus 4.5 accuracy on their MCP evaluations from 79.5% to 88.1% (vendor-reported) ([Anthropic](https://www.anthropic.com/engineering/advanced-tool-use)).

And it's not just about cost. Fewer irrelevant tool definitions in the context made the model more accurate.

## Tool design

Anthropic's advice on tool design comes down to four points ([Anthropic](https://www.anthropic.com/engineering/writing-tools-for-agents)):

- A few thoughtful tools aimed at high-impact workflows, rather than one tool per API endpoint.
- Tools that consolidate several operations under the hood, so one call does a meaningful unit of work.
- Clear descriptions, since the description is the only thing the model knows about the tool.
- Token-efficient outputs that return what the next step needs, not the full raw response.

And tools get tested on realistic tasks, just like the agent.

## Code execution

Code execution is the other answer to tool overhead. Instead of calling tools one at a time and passing every result through the model, the agent writes code against a tool API and runs it in a sandbox. Intermediate data stays in the sandbox, and only the final result enters the context.

In Anthropic's example, this cut a Drive-to-Salesforce task from about 150,000 to 2,000 tokens and kept personal data out of the model's context (vendor-reported) ([Anthropic](https://www.anthropic.com/engineering/code-execution-with-mcp)).

Code execution comes with two costs, though. First, it requires a sandbox. The market splits by isolation (Firecracker microVMs for E2B and Vercel, gVisor or microVMs for Modal, containers by default on Daytona's original platform), lifetime and billing. Only a few providers, among them Vercel and Cloudflare, bill CPU only while it is working, which matters for agents that idle while waiting on humans (from a comparison written by one of the listed vendors) ([Lizard](https://lizard.build/blog/best-ai-agent-sandboxes)). Second, it opens up a new risk, which is injected instructions that turn into executed code.

## Tool count is a budget question

Tool count isn't a hard limit anymore. It is a context-budget question, answered above the protocol by three mechanisms:

- Tool search: load tool definitions on demand.
- Skills: load procedural knowledge on demand, with a short description at startup.
- Code APIs: expose tools as a library the agent writes code against, instead of as individual tool calls.

## MCP as plumbing

The Model Context Protocol is the settled standard for connecting agents to tools. It has been governed by the Linux Foundation's Agentic AI Foundation since 9 December 2025 ([Linux Foundation](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation)), and its SDKs passed 700M downloads in the 30 days to 23 November 2026, up from 90M in November 2025 ([MCP blog](https://blog.modelcontextprotocol.io/posts/mcp-turns-two/)). The 2026-07-28 revision made servers stateless by removing sessions and the initialize handshake, so they can run behind load balancers. It also formalised an extensions framework covering Tasks, MCP Apps and Enterprise-Managed Authorization (via a secondary summary of the changelog) ([Pento](https://www.pento.ai/blog/mcp-in-2026-what-changed)). The official registry, launched in September 2025, still carries a preview warning, though (same source).

Usage surveys bring adoption down to earth. Among 455 builders, 57% use MCP to connect chat clients to tools and data (up from 33% a year earlier), while direct tool calling is slightly more common at 61%. Among teams building their own MCP servers, the share building them only for internal users rose from 44% to 67% ([Theory Ventures](https://theoryvc.com/blog-posts/ai-in-practice-survey-2026)). So MCP mostly lives inside organisations, as a uniform way to plug internal systems into agents.

With the protocol settled, the interesting part moved elsewhere. Frameworks consolidated. Microsoft merged AutoGen and Semantic Kernel into Agent Framework 1.0 in April 2026 ([Microsoft](https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/)), and OpenAI sunset the Assistants API on 26 August 2026 ([OpenAI](https://developers.openai.com/api/docs/assistants/migration)). With graphs, human-in-the-loop and MCP common to every framework, what sets products apart is the harness and evaluation.

## Example: data agents

Data agents show the context effect best. A text-to-SQL agent rarely fails on SQL syntax. Its errors are overwhelmingly semantic, where the query runs cleanly but answers a subtly different question, most often because of a wrong join, filter or formula ([arXiv 2606.19319](https://arxiv.org/abs/2606.19319)).

The evidence on business context is pretty consistent. Adding a hand-written semantic file of about 2,200 tokens (metric definitions, business terms, join rules) raised accuracy by 17 to 23 points across Opus 4.7, Sonnet 4.6 and GPT-5.4, while differences between models within the same condition were not significant ([Cube](https://github.com/cubedevinc/semantic-layer-benchmark/blob/master/REPORT.md)). The benchmark is vendor-run, with 99 questions on a single schema, but an independent study found a similar gain of 15.0 to 18.3 points on a synthetic schema, with weaker models benefiting more ([IEEE](https://ieeexplore.ieee.org/abstract/document/11627365/)). And in one 2026 data agent, removing the clarification policy, its rule to ask the user instead of retrying after repeated failed attempts, dropped task success on BIRD-Interact from 55.7% to 14.5% (single preprint) ([arXiv 2606.19319](https://arxiv.org/abs/2606.19319)).

In other words, a few kilobytes of the right context and the ability to ask a question beat the next model upgrade.

## Summary

- Tool definitions consume context and reduce accuracy when irrelevant.
- Tool search, Skills and code APIs turn tool count into a context-budget question.
- Code execution saves tokens and keeps data out of context, at the cost of sandboxes and a new injection risk.
- MCP is settled plumbing, mostly used for internal systems; differentiation moved to the harness and evaluation.
- For data agents, business context moves accuracy more than model choice.

Every tool the agent can call is also something it can misuse. What the agent is allowed to do is the topic of the next article, [Security sits outside the model](/blog/soaa-2026-security-sits-outside-the-model).

Series: [State of AI Agents: End of 2026](/blog/state-of-ai-agents-2026).

Previous: [SOAA 2026 (3): Context is the binding constraint](/blog/soaa-2026-context-is-the-binding-constraint).

Next: [SOAA 2026 (5): Security sits outside the model](/blog/soaa-2026-security-sits-outside-the-model).
