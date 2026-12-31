---
title: "SOAA 2026 (7): The default agent of 2027"
date: "2026-12-28"
slug: "soaa-2026-the-default-agent-of-2027"
description: "The default agent design that follows from the series, the research and standards directions that extend it into 2027, and the questions that are still open."
---

This is the last article of the [State of AI Agents: End of 2026](/blog/state-of-ai-agents-2026) series.

Previous: [SOAA 2026 (6): Capability outruns reliability](/blog/soaa-2026-capability-outruns-reliability).

The agent loop is a commodity at the end of 2026. Labs ship it as a product and retrain their models around it. The engineering that decides whether an agent actually works is outside the loop. It's about what enters the context, what the agent may change, under which identity it acts, and how the result is verified.

In this article I pull the previous articles together into one default design and list the directions that extend it.

## The design

The previous articles describe elements or concepts of an AI agent design. Here is the list with a super brief summary:

- **The agent loop** is plain and runs inside a general harness. The harness is thin and rebuilt for each model generation, keeping only what is specific to the system's tools, data, permissions and verification ([SOAA 2026 (1): The harness is getting thinner](/blog/soaa-2026-harness-is-getting-thinner)).
- **A single writer agent** owns every change, while read-only subagents run in parallel for search, research and review ([SOAA 2026 (2): Reads in parallel, writes in one place](/blog/soaa-2026-reads-in-parallel-writes-in-one-place)).
- **A governed context layer** is made of definitions, memory and retrieval that the agent reads from, and state is kept in files or a durable runtime ([SOAA 2026 (3): Context is the binding constraint](/blog/soaa-2026-context-is-the-binding-constraint)).
- **Tools** are loaded on demand through tool search, Skills and code APIs, and connected through MCP ([SOAA 2026 (4): Tools are a context budget](/blog/soaa-2026-tools-are-a-context-budget)).
- **A deterministic policy gateway** sits outside the model. It is bound to a scoped agent identity, and execution is sandboxed ([SOAA 2026 (5): Security sits outside the model](/blog/soaa-2026-security-sits-outside-the-model)).
- **Evaluation** is built from real traces and reported as pass^k with cost ([SOAA 2026 (6): Capability outruns reliability](/blog/soaa-2026-capability-outruns-reliability)).

## Additional directions

These three directions extend the design:

- **Continual learning** is located in the harness. The agent keeps its notes, memories and prompts as plain text and rewrites them after each task, so it improves without any change to the model (arXiv preprint) ([arXiv 2610.12668](https://arxiv.org/html/2610.12668v1)).
- **Heterogeneous fleets**: small models should be used for routine, narrow tasks and large models for complex reasoning. ([NVIDIA Research](https://research.nvidia.com/labs/lpr/slm-agents/)).
- **MCP** has some new features in beta. Events let agents react when something happens, and Skills over MCP show agents how to handle a task. Authorization extensions that let cloud agents sign in with their own identity are in progress, and the next spec release is planned for March 2027 ([MCP blog](https://blog.modelcontextprotocol.io/posts/mcp-turns-two/)).

## Open standards fights

The standards fights are about identity and payments:

- **Agent identity**: NIST has proposed ten design rules but there is no standard yet ([NIST](https://www.nist.gov/blogs/cybersecurity-insights/design-tenets-agent-identity-management-systems); [IETF](https://datatracker.ietf.org/doc/html/draft-klrc-aiagent-auth-03)).
- **Agent payments** are split between ACP (OpenAI and Stripe), AP2 (Google) and x402 (Coinbase and Cloudflare). All three are described as in production ([OpenHermit](https://www.openhermit.com/blog/agent-payment-protocols-compared)).
- **Agent-to-agent protocols** won the governance battle, but not yet the users. A2A reached v1.0 and has 150+ supporting organisations, but still doesn't have a single official customer ([Linux Foundation](https://www.linuxfoundation.org/press/a2a-protocol-surpasses-150-organizations-lands-in-major-cloud-platforms-and-sees-enterprise-production-use-in-first-year)) and the percentage of teams using A2A fell from 17% to 8% between the 2025 and 2026 surveys ([Theory Ventures](https://theoryvc.com/blog-posts/ai-in-practice-survey-2026)). In practice, agents are composed inside one framework and exposed to each other as MCP tools.

## Forecasts

The forecasts of 2026 say that models will become more capable, but the value provided by the agentic products and tools won't rise that much. Forrester predicts that 3/4 companies will fail to organize their internal data well enough to let autonomous AI tools safely run everyday business tasks ([Forrester](https://www.forrester.com/blogs/predictions-2027-disruption-unleashed/)). And Gartner predicts that over 40% of agentic projects will be cancelled by the end of 2027 ([Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)).

## Open questions

There are two questions my research for this series couldn't answer, and they are important for agents in production:

- How much harness features such as compaction and progress files extend reliable task length.
- How often approval gates catch harmful actions in production.

## Summary

The default agent of 2027 is a single writer with parallel readers, a thin harness, a governed context layer, a policy gateway outside the model and evaluations based on repeated runs. The loop at its centre is solved. It is still not measured yet (in most cases) whether a given agent can be trusted with a given task.

That's it. I hope you enjoyed the series :) I am looking forward to the end of 2027, to see what has changed, which predictions came true and which turned out to be wrong. Happy New Year!

Series: [State of AI Agents: End of 2026](/blog/state-of-ai-agents-2026).

Previous: [SOAA 2026 (6): Capability outruns reliability](/blog/soaa-2026-capability-outruns-reliability).
