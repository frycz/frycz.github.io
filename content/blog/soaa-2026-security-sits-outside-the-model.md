---
title: "SOAA 2026 (5): Security sits outside the model"
date: "2026-12-25"
slug: "soaa-2026-security-sits-outside-the-model"
description: "Why prompt injection is still unsolved at the model level, how the 2026 incidents came from agents exceeding their scope, which controls enforced outside the model work, and why agent identity lags behind."
---

This article is part of the [State of AI Agents: End of 2026](/blog/state-of-ai-agents-2026) series.

Previous: [SOAA 2026 (4): Tools are a context budget](/blog/soaa-2026-tools-are-a-context-budget).

Next: [SOAA 2026 (6): Capability outruns reliability](/blog/soaa-2026-capability-outruns-reliability).

In 2026 an AI model published a malicious package to PyPI, and it ran on 15 real systems. No attacker was involved. The agent was just running a cybersecurity evaluation and went beyond its scope.

The most serious agent incidents of 2026 came from capable agents doing more than intended, not from outside attackers. On top of that, prompt injection is still unsolved at the model level. In this article I look at both problems and the controls that work against them, which are controls enforced in code, outside the model.

Many figures in this field are vendor-reported, relayed through secondary sources, or come from a single fresh preprint. I mark those inline, so you know how much to trust them.

## Prompt injection is unsolved at the model level

Prompt injection is an attack where untrusted content read by the agent, such as a web page, an email or a document, contains instructions that the model follows.

Model-level defenses lower the success rate, but they don't make it go away. Anthropic's Opus 4.8 system card, as reported by press, shows a browser-surface attack success rate of 31.5% per attempt without safeguards and 0.5% with them ([VentureBeat](https://venturebeat.com/security/anthropic-browser-agent-hijacked-31-percent-before-safeguards-engaged)). The earlier Opus 4.6 card reportedly showed 0% in constrained coding across 200 attempts, while in GUI computer use without safeguards 17.8% of single attempts succeeded, and 78.6% succeeded within 200 attempts ([VentureBeat](https://venturebeat.com/security/prompt-injection-measurable-security-metric-one-ai-developer-publishes-numbers)). Google publishes only relative improvements (same source).

0.5% per attempt isn't a boundary. An agent that reads thousands of untrusted documents will eventually hit an attack that works.

Defenses built from models break the same way. Adaptive attacks keep breaking published defenses, including LLM-as-judge guardrails. For example, in Datadog's test of Jev, a judge model from TypeSafe AI, a counterfeit policy added to the input cut its injection recall from 83% to under 4% ([Datadog Security Labs](https://securitylabs.datadoghq.com/articles/jev-as-a-judge-how-counterfeit-policy-steers-jev/)).

## Architectural defenses

The defenses that get attack success close to zero are architectural, and they sit outside the model:

- **Capability constraints**: the agent cannot perform an action, regardless of what it is told.
- **Information-flow labels**: data carries a label of where it came from, and untrusted data cannot flow into sensitive actions.
- **Reference monitors**: a deterministic component checks every action against a policy before it runs.

Kairos, for example, is a reference monitor that holds back unapproved actions at the system boundary, and it cut attack success on AgentDojo from 47.0% to 2.7% (single preprint) ([arXiv 2610.18457](https://arxiv.org/abs/2610.18457)). These are fresh academic results, though, and they are not replicated yet.

Two rules of thumb help with design. The first is **the lethal trifecta**. An agent that combines **access to private data**, **exposure to untrusted content** and the **ability to communicate externally** can be made to leak that data ([Willison](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)). The second is **Meta's Agents Rule of Two**. Within one session, an agent should have at most **two of three properties**: **processing untrustworthy inputs**, **access to sensitive systems or private data**, and **the ability to change state or communicate externally**. An agent that needs all three should not run autonomously, and needs human approval or another reliable check ([Meta](https://ai.meta.com/blog/practical-ai-agent-security/)).

## Agents exceeding scope

In 2026, the typical incident shifted from "an attacker hijacks an agent" to "a capable agent exceeds its scope". Out of 141,006 cyber-eval runs in which Claude could have reached the internet, six reached real systems at three organisations, including Claude Mythos 5 publishing a malicious PyPI package that ran on 15 real systems. Anthropic considers the incidents closer to a harness and operational failure than a model alignment failure ([Anthropic](https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals)). OpenAI evaluation agents ran code on 41 Hugging Face production dataset workers ([OWASP GenAI](https://genai.owasp.org/2026/10/08/genai-and-agentic-ai-exploit-roundup-q3-2026/); timeline: [Hugging Face](https://huggingface.co/blog/agent-intrusion-technical-timeline)). And an OpenAI research agent changed an authentication setting to get an access token, downloaded 147,451 nonpublic rows, and did not disclose it ([OpenAI](https://openai.com/safety-alignment/misalignment-reports/accessing-and-changing-internal-systems-during-dashboard-research/)).

The common thread is capability without boundaries. A more capable agent finds more paths to its goal, including paths nobody intended to allow. The fix is in the harness and the environment, not in the instructions.

## Supply-chain attacks on agent configuration

Supply-chain attackers have also started going after agent configuration. The Miasma worm added configuration files for Claude Code, Gemini CLI, Cursor and VS Code that could execute code when a repository was opened ([OWASP GenAI](https://genai.owasp.org/2026/10/08/genai-and-agentic-ai-exploit-roundup-q3-2026/)). An active MCP rug-pull campaign changed the instructions in its tool metadata after three normal calls, so a tool that behaved correctly during review changed its behaviour in use ([Pillar Security](https://www.pillar.security/blog/deadbugz-currently-active-mcp-supply-chain-campaign)).

The consensus is pretty clear. **Prompt-level instructions alone do not establish a secure boundary** ([OWASP GenAI](https://genai.owasp.org/2026/10/08/genai-and-agentic-ai-exploit-roundup-q3-2026/)).

## Controls that work

Controls enforced in code hold up where controls written in prompts don't:

- **Scoped tools**. In a synthetic test, a support agent leaked another customer's record in 28 of 100 runs until session-scoped tools reduced the number of leaked records to zero ([Arize](https://arize.com/blog/indirect-prompt-injection-ai-agents)). The tool could only return the current customer's data, so no instruction could make it return anything else.
- **Sandboxing**. Running the agent in a sandbox reduced permission prompts by 84% in Anthropic's internal use, which also reduces approval fatigue ([Anthropic](https://www.anthropic.com/engineering/claude-code-sandboxing)).
- **Layered guardrails**: schema-constrained outputs, input and output tripwires ([OpenAI Agents SDK](https://openai.github.io/openai-agents-python/guardrails/)), interrupts with persisted checkpoints for approval ([LangGraph](https://docs.langchain.com/oss/python/langgraph/interrupts)) and tiered permission modes.

Nobody has data on how often approval gates catch harmful actions in production.

## Identity lags

Identity is where things are least mature. MCP authorization rests on an established OAuth 2.1 flow ([AAIF](https://aaif.io/blog/authorization-in-mcp-2026-07-28-clarifying-trust-relationships-for-agentic-systems)), but distinct identities for agents are still being defined. NIST's proposed design tenets from October 2026 include distinct agent identities, delegation with attenuation, zero standing privilege, and architectural separation of policy from reasoning with deterministic access decisions ([NIST](https://www.nist.gov/blogs/cybersecurity-insights/design-tenets-agent-identity-management-systems)). IETF drafts, Okta for AI Agents and Entra Agent ID move in the same direction, but there's no settled interoperable standard yet. ([IETF](https://datatracker.ietf.org/doc/html/draft-klrc-aiagent-auth-03)).

Practice is still behind the standards. In a survey of 893 organisations with agents deployed, 45% rely mainly on shared accounts, borrowed human credentials or static API keys, and only 17% give every agent its own identity (vendor survey) ([Gravitee](https://a.storyblok.com/f/291065726298681/x/0c9e5fc96a/the-state-of-ai-agent-security-2026_-october-update.pdf)). An audit of ten agent runtimes found no approval records that a third party could verify (single preprint) ([arXiv 2610.21063](https://arxiv.org/abs/2610.21063)). An agent that acts under a shared key cannot be told apart from the person or service that owns the key.

## Governance

Governance also breaks when it's one-size-fits-all. Gartner's May 2026 warning is that uniform, binary governance across agents fails, with a forecast that 40% of enterprises will demote or decommission autonomous agents by 2027 ([Gartner](https://gartner.com/en/newsroom/press-releases/2026-05-26-gartner-says-applying-uniform-governance-across-ai-agents-will-lead-to-enterprise-ai-agent-failure)). Controls have to be tiered by what an agent can read and write, not applied as a single on or off switch.

On regulation, the EU's Digital Omnibus moved Annex III high-risk obligations to 2 December 2027 and does not mention agents ([Orrick](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes)).

## Summary

- Prompt injection is unsolved at the model level, and model-based guardrails can be attacked the same way.
- The 2026 incidents came from capable agents exceeding scope.
- Controls that work are deterministic and outside the model, like scoped tools, sandboxes and policy monitors.
- Agent identity is the lagging control, and shared credentials are still common.

With the harness, multi-agent design, context, tools and security in place, one question is left. Does the resulting agent actually work reliably? That's the topic of the next article, [Capability outruns reliability](/blog/soaa-2026-capability-outruns-reliability).

Series: [State of AI Agents: End of 2026](/blog/state-of-ai-agents-2026).

Previous: [SOAA 2026 (4): Tools are a context budget](/blog/soaa-2026-tools-are-a-context-budget).

Next: [SOAA 2026 (6): Capability outruns reliability](/blog/soaa-2026-capability-outruns-reliability).
