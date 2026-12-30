---
title: "SOAA 2026 (6): Capability outruns reliability"
date: "2026-12-27"
slug: "soaa-2026-capability-outruns-reliability"
description: "What METR's 40-hour time horizon means, why one-shot success makes agents look more reliable than they are, why public benchmarks are a weak guide, and which evaluation methods are worth trusting."
---

This article is part of the [State of AI Agents: End of 2026](/blog/state-of-ai-agents-2026) series.

Previous: [SOAA 2026 (5): Security sits outside the model](/blog/soaa-2026-security-sits-outside-the-model).

Next: [SOAA 2026 (7): The default agent of 2027](/blog/soaa-2026-the-default-agent-of-2027).

At the end of 2026, frontier models succeed about half the time on tasks that take a human expert around 40 hours. In March 2025 the same measure was about 1 hour. Capability grows fast. Reliability doesn't keep up, and in most setups it isn't even measured.

The metric is easy to misread, so let me explain. **"40 hours" measures task difficulty, not runtime**. It's how long the task takes a skilled human, and the agent usually finishes much faster. **"half the time" is the success rate**, so the horizon is the task length at which the model succeeds half the time.

In this article I look at why one-shot success makes agents look more reliable than they really are, why public benchmarks are a weak guide, and which evaluation methods are worth trusting.

Many numbers in this field come from vendors themselves, get passed along by secondary sources, or come from a single fresh preprint. I mark those inline, to show how much weight each one carries.

## The 40-hour horizon

METR's November 2026 update puts the pooled 50% time horizon at 40 hours for GPT-6 Astra and 39 hours for Claude Opus 5.5, with a doubling time of about 3.6 months ([METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)).

METR's own caveats take the number down a notch:

- Only 9% of the task-time estimates come directly from human baselines.
- Model judges overrate outputs from similarly strong or stronger models.
- Models show worse judgment than human experts on tasks without clear empirical feedback.
- 80% horizons appear only in an appendix figure.

On the verifiable subset of tasks alone, METR estimates a horizon of up to 27 hours, which isn't the same measure as the pooled numbers (same source).

METR sees weak judgment, meaning the ability to make good choices without clear and fast feedback, a likely candidate for what holds back a big speed-up in AI R&D the most. And most business tasks don't have fast feedback.

## pass@1 and pass^k

A 50% success rate describes a single attempt. Unattended agents need a different metric. **pass@1** is the probability that one attempt succeeds, while **pass^k** is the probability that all k independent attempts at the same task succeed.

pass^k is the key metric for an agent that runs again and again unwatched, and it drops fast. GPT-4o's retail score on tau-bench fell from about 61% at pass^1 to under 25% at pass^8 ([tau-bench](https://arxiv.org/abs/2406.12045)). On tau-Knowledge, the best pass^1 was 25.52%, while the best pass^4 was at most 13.40% ([arXiv 2603.04370](https://arxiv.org/html/2603.04370v1)).

The gap comes down to compounding. An agent that is 95% reliable per step succeeds on a 20-step task about 36% of the time (0.95^20 ≈ 0.36).

Benchmarks built on realistic work show the same drop. On CRMArena-Pro, success fell from about 58% in single-turn tasks to about 35% in multi-turn tasks, and agents showed almost no sense of confidentiality ([arXiv 2505.18878](https://arxiv.org/abs/2505.18878)).

Nondeterminism adds noise to every single-run result. 1,000 completions at temperature 0 gave 80 different outputs, because the inference kernels were not batch-invariant ([Thinking Machines](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/)). A single run is not a measurement but a sample.

## Value lags capability

Business value follows reliability, not capability. Among firms with more than $1 billion in revenue, the share scaling AI agents rose from 27% to 40%, while the share of respondents reporting any EBIT impact stayed at about 37% (McKinsey survey, via a vendor summary) ([Civic](https://www.civic.com/field-notes/big-companies-scaled-agents)). Forrester predicts that "exorbitant AI economics" will force marketers to scale back a third of AI initiatives in 2027 ([Forrester](https://www.forrester.com/blogs/predictions-2027-cmos-reckon-with-an-ai-reality-check/)).

## Evaluation practice lags tooling

87% of agent teams now run evals, up from 71% a year earlier, but only 31% use production data to catch regressions and 23% use it to create online evals. Only 12% are very confident that they would detect a regression ([LangChain](https://www.langchain.com/state-of-agent-engineering); survey fielded November to December 2026). Teams run evals, but few feed production back into them.

Tracing tools are consolidating. ClickHouse announced it is acquiring Langfuse ([SiliconANGLE](https://siliconangle.com/2026/01/16/database-maker-clickhouse-raises-400m-acquires-ai-observability-startup-langfuse/)), and Datadog's Agent Observability supports the OpenTelemetry GenAI conventions natively ([Datadog](https://www.datadoghq.com/blog/llm-otel-semantic-convention/)). Those conventions, including agent spans, are still in "Development" status, so attribute renames are still likely ([OpenTelemetry](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/invoke-agent.md)).

## Public benchmarks are unreliable

Public benchmarks age fast. They max out, get replaced or leak into training data:

- OpenAI stopped reporting SWE-bench Verified in February 2026, over flawed tests and training exposure ([OpenAI](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/)).
- Vals.ai archived Terminal-Bench 2.0 after Terminal-Bench 4.0 replaced it, and no longer runs it on new models ([Vals.ai](https://vals.ai/benchmarks/terminal-bench-2)).
- Text-to-SQL leaderboards look nearly solved, with Spider 2.0-Snow near 96.7% and BIRD near 83% ([Count.co](https://count.co/ai/text-to-sql)), while on the interactive BIRD-Interact benchmark GPT-5 completed only 8.67% of tasks in conversational mode ([arXiv 2510.05318](https://arxiv.org/abs/2510.05318)).

## Evaluation methods with solid evidence

The methods with the strongest support are pretty plain:

- **Error analysis first**. Real traces should be read and the failures grouped before any evals are written, and only for the categories that count ([Hamel Husain](https://hamel.dev/blog/posts/field-guide/)).
- **Evals as specifications**. Evals force a team to specify what success means. A good task is one where two domain experts independently reach the same pass/fail verdict, and a task where they don't needs more work ([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)).
- **Simple LLM judges**. LLM-as-judge is standard. Binary outputs, where possible, make it easy to check a judge against human labels with standard classification metrics ([Eugene Yan](https://eugeneyan.com/writing/llm-evaluators/)).
- **Repeated runs**. Results should be reported as pass^k over repeated attempts, not as a single pass@1.
- **Cost next to accuracy**. Accuracy alone can be pushed up with tricks that add nothing, such as retrying, which rewards costly agents on leaderboards. Evals need to account for cost, with results shown on an accuracy-cost Pareto curve ([Kapoor et al.](https://arxiv.org/abs/2407.01502)).

Cost is worth tracking because two trends pull in opposite directions. The price of the same capability falls by a median of about 50x per year ([Epoch AI](https://epoch.ai/data-insights/llm-inference-price-trends)), but agents use about 4x the tokens of chat and multi-agent systems about 15x, and token usage alone explains 80% of performance variance on BrowseComp (vendor-reported) ([Anthropic](https://www.anthropic.com/engineering/built-multi-agent-research-system)). Prompt caching, with cache reads at 10% of the input price or less, is the biggest way to cut cost for long loops with stable prompts ([Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)).

## Checklist for an agent claim

Five questions to ask of any reported agent result:

1. Which benchmark version, and is it saturated or contaminated?
2. Which harness ran the model?
3. Is the result self-reported by the vendor or produced independently?
4. How much compute did it use, and is it compared at equal compute?
5. Is it pass@1 from one run, or pass^k from repeated runs?

Honestly, most of the numbers in this series fail at least one of these checks.

## Summary

Agents can now take on much longer tasks, but how often they succeed is a separate question, and it is rarely measured:

- The 50% time horizon is about 40 hours and doubles every few months, with wide uncertainty.
- One-shot success makes agents look more reliable than they actually are; pass^k falls fast with repeated runs.
- Business value tracks reliability, and few teams feed production data back into their evals.
- Public benchmarks saturate, get replaced and leak into training data.
- Error analysis, evals as specifications, repeated runs and cost reporting are the best-supported methods.

The last article of the series, [The default agent of 2027](/blog/soaa-2026-the-default-agent-of-2027), pulls everything together into one default design.

Series: [State of AI Agents: End of 2026](/blog/state-of-ai-agents-2026).

Previous: [SOAA 2026 (5): Security sits outside the model](/blog/soaa-2026-security-sits-outside-the-model).

Next: [SOAA 2026 (7): The default agent of 2027](/blog/soaa-2026-the-default-agent-of-2027).
