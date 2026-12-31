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

I will look at tool overhead, the techniques that reduce it, code execution, the state of MCP, and an example from data agents where a few kilobytes of context can do more that a better model.

Many figures in this field are vendor-reported, relayed through secondary sources, or come from a single fresh preprint.

## Tool overhead

Tool definitions are loaded into the context at the start of a run, whether the task needs them or not. In Anthropic's measurement, five MCP servers with 58 tools consumed about 55K tokens before the first user message. Deferred loading through tool search, where the agent first searches for relevant tools and loads only their definitions, cut token usage by 85% in their example and raised Opus 4.5 accuracy on their MCP evaluations from 79.5% to 88.1% (vendor-reported) ([Anthropic](https://www.anthropic.com/engineering/advanced-tool-use)).

And it's not just about cost. Fewer irrelevant tool definitions in the context made the model more accurate.

## Tool design

Anthropic's advice on tool design comes down to four points ([Anthropic](https://www.anthropic.com/engineering/writing-tools-for-agents)):

- A few thoughtful tools aimed at high-impact workflows, rather than one tool per API endpoint.
- Tools that consolidate several operations under the hood, so one call does something meaningful.
- Clear descriptions, because the description is the only thing the model knows about the tool.
- Token-efficient outputs that return exactly what the next step needs instead of a full raw response.

And tools should be tested on realistic tasks, just like the agent.

## Code execution

Code execution is the other answer to tool overhead. Instead of calling tools one at a time and passing every result through the model, the agent can write code against a tool API and run it in a sandbox. Intermediate data stays in the sandbox, and only the final result enters the context.

In Anthropic's example, this cut a Drive-to-Salesforce task from about 150,000 to 2,000 tokens and kept personal data out of the model's context (vendor-reported) ([Anthropic](https://www.anthropic.com/engineering/code-execution-with-mcp)).

Code execution comes with two costs, though. First, it requires a sandbox. The market splits by isolation (Firecracker microVMs for E2B and Vercel, gVisor or microVMs for Modal, containers by default on Daytona's original platform), lifetime and billing. Only a few providers (including Vercel and Cloudflare) bill CPU only while it is working. That is important for agents that idle when waiting on humans ([Lizard](https://lizard.build/blog/best-ai-agent-sandboxes)). Second, it opens up a new risk, which is injected instructions that turn into executed code.

## Number of tools

Tool count isn't an issue anymore. It is a matter of proper context management with these techniques:

- **Tool search**: load tool definitions on demand.
- **Skills**: load procedural knowledge on demand, with a short description at startup.
- **Code APIs**: expose tools as a library the agent writes code against, instead of as individual tool calls.

## MCP is a standard

The Model Context Protocol is the standard for connecting agents to tools that has been run by the Linux Foundation's Agentic AI Foundation since 9 December 2025 ([Linux Foundation](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation)). The 2026-07-28 revision made servers stateless by removing sessions and the initialize handshake, so they can run behind load balancers. It also formalised an extensions framework covering Tasks, MCP Apps and Enterprise-Managed Authorization ([Pento](https://www.pento.ai/blog/mcp-in-2026-what-changed)).

Usage surveys show low adoption of MCP though. Among 455 builders, 57% use MCP to connect chat clients to tools and data, while direct tool calling is slightly more common at 61%. Among teams building their own MCP servers, the share building them only for internal users rose from 44% to 67% ([Theory Ventures](https://theoryvc.com/blog-posts/ai-in-practice-survey-2026)). So MCP is mostly used inside organisations, as a convenient way to connect internal systems with AI agents.

MCP protocol is settled and AI agents frameworks consolidated. Microsoft merged AutoGen and Semantic Kernel into Agent Framework 1.0 in April 2026 ([Microsoft](https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/)), and OpenAI sunset the Assistants API on 26 August 2026 ([OpenAI](https://developers.openai.com/api/docs/assistants/migration)). What really makes the difference is the harness engineering and evaluation.

## Data agents as an example

Data agents are a good example of how context management influences the agent output. A text-to-SQL agent's errors are semantic, it rarely fails on SQL syntax. The query runs perfectly but the result is subtly different from the correct answer, most often because of a wrong join, filter or formula ([arXiv 2606.19319](https://arxiv.org/abs/2606.19319)).

Here we have some good evidence. Adding a hand-written semantic file of about 2,200 tokens (metric definitions, business terms, join rules) improved accuracy for Opus 4.7, Sonnet 4.6 and GPT-5.4 ([Cube](https://github.com/cubedevinc/semantic-layer-benchmark/blob/master/REPORT.md)). The benchmark is vendor-run, with 99 questions on a single schema, but an independent study also found a similar improvement on a synthetic schema. Weaker models benefited more ([IEEE](https://ieeexplore.ieee.org/abstract/document/11627365/)). And in another experiment, task success dropped on BIRD-Interact from 55.7% to 14.5% after removing the clarification policy and agent's rule to ask the user instead of retrying ([arXiv 2606.19319](https://arxiv.org/abs/2606.19319)).

In other words, a few kilobytes of the right context and the ability to ask a question can beat a better model.

## Summary

- Irrelevant tool definitions consume context and reduce accuracy.
- Tool search, Skills and code APIs turn tool are part of the context budget.
- Code execution saves tokens and keeps data out of context, but the cost is sandboxes and a new injection risk.
- MCP is a standard, mostly used for internal systems. Harness engineering and evaluation are elements that make the difference now.
- For data agents, business context moves accuracy more than the modal quality.

Every tool the agent can call is also something it can misuse. What the agent is allowed to do is the topic of the next article, [Security sits outside the model](/blog/soaa-2026-security-sits-outside-the-model).

Series: [State of AI Agents: End of 2026](/blog/state-of-ai-agents-2026).

Previous: [SOAA 2026 (3): Context is the binding constraint](/blog/soaa-2026-context-is-the-binding-constraint).

Next: [SOAA 2026 (5): Security sits outside the model](/blog/soaa-2026-security-sits-outside-the-model).
