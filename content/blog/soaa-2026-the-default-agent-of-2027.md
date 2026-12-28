---
title: "SOAA 2026 (7): The default agent of 2027"
date: "2026-12-28"
slug: "soaa-2026-the-default-agent-of-2027"
description: "The default agent design that follows from the series, the research and standards directions that extend it into 2027, and the questions that are still open."
---

This is the last article of the [State of AI Agents: End of 2026](/blog/state-of-ai-agents-2026) series.

Previous: [SOAA 2026 (6): Capability outruns reliability](/blog/soaa-2026-capability-outruns-reliability).

The agent loop is a commodity at the end of 2026. Labs ship it as a product and retrain their models around it. The engineering that decides whether an agent actually works sits at the edges of the loop. It's about what enters the context, what the agent may change, under which identity it acts, and how the result is verified.

In this article I pull the previous articles together into one default design and list the directions that extend it.

## The design

Put together, the previous articles describe one design. Each element answers a problem covered earlier in the series:

- **The agent loop** is plain and runs inside a general harness. The harness is thin and rebuilt for each model generation, keeping only what is tied to the system's tools, data, permissions and verification ([SOAA 2026 (1): The harness is getting thinner](/blog/soaa-2026-harness-is-getting-thinner)).
- **A single writer agent** owns every change, while read-only subagents run in parallel for search, research and review ([SOAA 2026 (2): Reads in parallel, writes in one place](/blog/soaa-2026-reads-in-parallel-writes-in-one-place)).
- **A governed context layer** sits underneath. It is made of definitions, memory and retrieval that the agent reads from rather than reconstructs, and state is kept in files or a durable runtime ([SOAA 2026 (3): Context is the binding constraint](/blog/soaa-2026-context-is-the-binding-constraint)).
- **Tools** are loaded on demand through tool search, Skills and code APIs, and connected through MCP ([SOAA 2026 (4): Tools are a context budget](/blog/soaa-2026-tools-are-a-context-budget)).
- **A deterministic policy gateway** sits outside the model. It is bound to a scoped agent identity, and execution is sandboxed ([SOAA 2026 (5): Security sits outside the model](/blog/soaa-2026-security-sits-outside-the-model)).
- **Evaluation** is built from real traces and reported as pass^k with cost ([SOAA 2026 (6): Capability outruns reliability](/blog/soaa-2026-capability-outruns-reliability)).

Every element except the loop is about boundaries, whether of context, writes, permissions or trust in the result.

## Directions that extend the design

Three research and standards directions build on this design:

- **Continual learning** is located in the harness rather than in model weights. The agent keeps its notes, memories and prompts as plain text and rewrites them after each task, so it improves without any change to the model (arXiv preprint) ([arXiv 2610.12668](https://arxiv.org/html/2610.12668v1)).
- **Heterogeneous fleets** use small models for routine, narrow tasks and large models for complex reasoning. So far this is argued in a position paper rather than shown in experiments ([NVIDIA Research](https://research.nvidia.com/labs/lpr/slm-agents/)).
- **MCP** has new features in beta. Events let agents react when something happens, and Skills over MCP show agents how to handle a task. Authorization extensions that let cloud agents sign in with their own identity are in the works, and the next spec release is planned for March 2027 ([MCP blog](https://blog.modelcontextprotocol.io/posts/mcp-turns-two/)).

## Open standards fights

The standards fights still going on are about identity and payments:

- **Agent identity** has no interoperable standard yet. NIST has proposed ten design tenets, and an IETF draft on agent authentication has moved into the WIMSE working group ([NIST](https://www.nist.gov/blogs/cybersecurity-insights/design-tenets-agent-identity-management-systems); [IETF](https://datatracker.ietf.org/doc/html/draft-klrc-aiagent-auth-03)).
- **Agent payments** are split between ACP (OpenAI and Stripe), AP2 (Google, since donated to the FIDO Alliance) and x402 (Coinbase and Cloudflare). All three are described as in production, though AP2 is at version 0.2 ([OpenHermit](https://www.openhermit.com/blog/agent-payment-protocols-compared)).
- **Agent-to-agent protocols** won the governance battle, but not the users. A2A reached v1.0 and claims 150+ supporting organisations, but mentions production deployments without naming a single customer ([Linux Foundation](https://www.linuxfoundation.org/press/a2a-protocol-surpasses-150-organizations-lands-in-major-cloud-platforms-and-sees-enterprise-production-use-in-first-year)), and teams using A2A fell from 17% to 8% between the 2025 and 2026 surveys ([Theory Ventures](https://theoryvc.com/blog-posts/ai-in-practice-survey-2026)). In practice, people compose agents inside one framework and expose them to each other as MCP tools.

## Forecasts

Through 2026, capability forecasts sped up, while value forecasts got more cautious. METR notes that naive extrapolation would reach the 200-hour top of its task set around July 2027 ([METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)). Forrester predicts that only one in four enterprise context-layer efforts will be able to support agentic AI at production scale ([Forrester](https://www.forrester.com/blogs/predictions-2027-disruption-unleashed/)). And Gartner's forecast that over 40% of agentic projects will be cancelled by the end of 2027 is a 2025 prediction that nobody has checked yet ([Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)).

## Open questions

There are a few questions my research for this series couldn't answer, and they matter for agents in production:

- How much harness features such as compaction and progress files extend reliable task length, independent of the model.
- How often approval gates catch harmful actions in production, and how fast approval fatigue sets in.
- Whether 80% time horizons, rather than 50% horizons, are short enough to keep write actions gated by a human by default.
- How the coming identity standards map onto connector credentials that belong to whoever configured them.

## Summary

The default agent of 2027 is a single writer with parallel readers, a thin harness, a governed context layer, a policy gateway outside the model and evaluations based on repeated runs. The loop at its centre is solved. Whether a given agent can be trusted with a given task is, in most cases, something nobody has measured yet.

That's it. I hope you enjoyed the series :) I am looking forward to the end of 2027, to see what has changed, which predictions came true and which turned out to be wrong. Happy New Year!

Series: [State of AI Agents: End of 2026](/blog/state-of-ai-agents-2026).

Previous: [SOAA 2026 (6): Capability outruns reliability](/blog/soaa-2026-capability-outruns-reliability).
