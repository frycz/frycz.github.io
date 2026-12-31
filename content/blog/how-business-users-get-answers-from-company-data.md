---
title: "How business users get answers from company data (2026)"
date: "2026-12-26"
slug: "how-business-users-get-answers-from-company-data"
description: "Business users still get answers from dashboards, the data team and spreadsheets. AI data tools score 84% on clean benchmarks but 9 to 30% on warehouse-style tasks, and most errors come from missing business context, not the model."
---

I've been playing with AI agents a lot lately, trying to figure out where the industry is right now ([State of AI Agents: End of 2026](/blog/state-of-ai-agents-2026)) and how agents help companies automate their processes. It was a real eye-opener to dig through research papers and surveys and see how low the adoption of AI agents still is. The most obvious reason is that **non-technical users just don't trust the outputs**. What surprised me even more was where the mistakes come from. Turns out they mostly come neither from the LLM nor from the harness, but from **missing business context and definitions**.

## TL;DR

My research covers business users who can't write SQL, in mid-size and larger companies with a data warehouse. Business users still get most answers pretty much the way they did before generative AI became popular. **Dashboards cover known metrics, new questions go to a busy data team, and spreadsheet exports cover the rest**. AI data agents show up in lots of pilots but hardly ever in day-to-day work. AI answers are about 84% correct on clean academic schemas and 9% to 30% on ambiguous, warehouse-style tasks, the wrong answers look like totally normal numbers, and users rarely catch them. **The biggest surveys rank data quality, security and governance above trust in AI** as main reasons for low AI data agents, and the fixes that actually help all add business context or a human check rather than just using a bigger model.

## 1. Current needs and methods

### Dashboards can't answer everything

In the CHI 2025 study of 22 business professionals, 90% run daily "what-if" scenarios in spreadsheets, spending 1 to 4 hours a day on analysis and often sorting data by hand. ([Gathani et al.](https://arxiv.org/pdf/2212.13643)). Dashboard users rarely work with data, rely on experts, and switch between multiple tools to get the job done. ([Tory et al. 2021](https://vis.khoury.northeastern.edu/pubs/Tory2021FindingTheirData)). Only 49% of 3,852 business leaders say they can count on getting insights in time (vendor, [Salesforce](https://www.salesforce.com/news/stories/data-analytics-trends-2026/)).

### Spreadsheets are still used

In the CHI 2025 study all 22 participants relied mostly on Excel, while only 5 used BI dashboards ([Gathani et al.](https://arxiv.org/pdf/2212.13643)). One participant explained that they simply pull data into Excel, create a pivot table, and share it with others ([Bartram et al. 2021](https://ar5iv.arxiv.org/html/2106.15005)).

### BI adoption is stuck at 25%

On average 25% of employees use BI every day, 44% in small companies and only 16% in large enterprises ([BARC](https://barc.com/news/what-1000-users-say-about-their-bi-tools/)).

### The data team is slow

No recent study measured how long business users wait for the data team. The only number I could find is from 2020, when 55% of data experts reported one to four weeks per request, and 25% of business employees had given up on an answer because it took too long ([Business Wire](https://www.businesswire.com/news/home/20200616005035/en/New-Research-from-Sigma-Computing-Reveals-Frustration-Embarrassment-and-Insecurity-Dominate-the-Data-Conversation)). All 22 CHI 2025 participants said there aren't enough analysts. 63% of 3,800 analytics leaders say turning business questions into queries is error-prone (vendor, [Salesforce](https://www.salesforce.com/news/stories/data-analytics-trends-2026/)).

### Company data goes into chatbots

54% of 510 analysts use tools like ChatGPT on company data outside approved systems (vendor, [dbt Labs](https://www.getdbt.com/blog/new-report-analyst-revolution-research-2025)), and browser telemetry shows about 18% of all enterprise employees paste data into AI tools (vendor, LayerX, via [The Register](https://theregister.com/2025/10/07/gen_ai_shadow_it_secrets)).

## 2. AI in practice

### Lots of trying, not much using

US business leaders use generative AI most often for data analysis ([Wharton and GBK 2025](https://ai.wharton.upenn.edu/wp-content/uploads/2025/10/2025-Wharton-GBK-AI-Adoption-Report_Full-Report.pdf)). A survey of 201 data leaders at $1B+ companies found that while 93% use or test AI in analytics, 81% still rely mostly on dashboards and manual requests. Only 7% use AI across every business unit. The actual usage is mostly limited to automated charts (54%) and summaries (43%) (vendor, WisdomAI, via [BigDataWire](https://www.hpcwire.com/bigdatawire/this-just-in/wisdomai-survey-finds-trust-still-limits-ai-analytics-adoption/)).

### Big vendors have similar approach

Snowflake, Databricks, Microsoft, ThoughtSpot and Looker all require data teams to organize the data first, so business users can safely ask questions on their own ([Databricks docs](https://docs.databricks.com/gcp/en/genie/); [Microsoft Learn](https://learn.microsoft.com/power-bi/create-reports/copilot-prepare-data-ai); [ThoughtSpot docs](https://docs.thoughtspot.com/cloud/latest/spotter-before-you-start.html)).

### In-house tools serve SQL users

Uber QueryGPT reached about 300 daily users ([Uber](https://www.uber.com/en-US/blog/query-gpt/)). LinkedIn SQL Bot has over 300 weekly users, and 80% of sessions use "Fix with AI" on failed queries, which only helps users who already write SQL ([arXiv 2507.14372](https://arxiv.org/abs/2507.14372v1)). Pinterest's first-shot acceptance went from 20% to over 40% ([Pinterest](https://medium.com/pinterest-engineering/how-we-built-text-to-sql-at-pinterest-30bad30dabff)).

## 3. How good AI answers are

### Accuracy drops

- On BIRD, which uses clean academic schemas, the best system gets 83.6% right, while humans get 93.0% ([BIRD](https://bird-bench.github.io/)).
- Spider 2.0 (ICLR 2025) moves to enterprise workflows, and an o1-preview agent drops to 21.3%, down from 91.2% on the original Spider 1.0 ([arXiv 2411.07763](https://arxiv.org/abs/2411.07763)).
- BIRD-Interact (ICLR 2026) adds ambiguous tasks, and GPT-5 solves only 8.7% of them in conversation mode and 17.0% in agent mode ([BIRD](https://bird-bench.github.io/)).
- BEAVER is built from real query logs of private warehouses, and GPT-5.2 agents get 10.8% right, going up to 30.1% when they get a hint for each subtask ([arXiv 2409.02038](https://arxiv.org/abs/2409.02038)).

Spider 2.0-Snow leaderboard scores above 96% look way off, but its gold answers have been public since 2024 and 2025 so they may be already included in models training datasets ([Spider 2.0](https://spider2-sql.github.io/)).

### The benchmarks are messy

Experts found mistakes in more than half of the test questions used to grade AI coding tools (52.8% in BIRD Mini-Dev and 62.8% in Spider 2.0-Snow). Fixing these errors changed the leaderboard, shifting the rankings of 16 AI models by up to 9 places. ([arXiv 2601.08778](https://arxiv.org/abs/2601.08778)). Many of business questions just have more than one reasonable reading.

### Errors are mostly silent

No study has measured what share of wrong queries run without errors, but the most common error types still return a result and look correct. A 2024 analysis found these error types and most common: wrong column (31%), missing or extra clause (33%), wrong value (27%) and wrong table (17%) ([arXiv 2402.07304](https://arxiv.org/html/2402.07304)). LinkedIn found wrong filters most common, at 24% ([arXiv 2507.14372](https://arxiv.org/html/2507.14372v1)). Syntax checks won't catch a single one of these.

### Users rarely notice wrong answers

No study has tested non-SQL users on their own company data yet.

- 20 SQL-literate professionals using a GPT-4o interface were 31% faster but answered 46% of queries correctly, compared to 64% with manual SQL ([arXiv 2511.14718](https://arxiv.org/abs/2511.14718)).
- At LinkedIn, 95% of users rated the accuracy acceptable or better, but experts found only 53% to be actually correct ([arXiv 2507.14372](https://arxiv.org/abs/2507.14372v1)).
- In a planted-error test with more than 100 business users, 5% caught all real errors and 25% caught none; 74% said they had acted on a wrong AI number (vendor, [Databox](https://databox.com/research-reports/using-ai-you-dont-trust)).

## 4. What holds adoption back

### Data quality ranks first

BARC's 2026 survey (1,579 respondents) ranks data quality management as number one priority for five years in a row ([BARC](https://barc.com/news/barc-publishes-the-data-bi-and-analytics-trend-monitor-2026/)). Gartner expected that organisations would abandon 60% of AI projects not backed by AI-ready data in 2026 ([Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk)). 49% of 1,400 leaders point at data quality as the top factor for successful agentic AI scaling (vendor, [Alteryx](https://smartling.alteryx.com/about-us/newsroom/press-release/new-alteryx-research-highlights-trust-and-data-as-keys-to-scaling-ai-pilots)).

### Security and governance rank second

Among 114 data leaders, security and governance is the top barrier for putting AI data agents to production (58%). After that, there are inaccurate outputs (39%) and not being able to verify results (31%), and 53% want audit trails (vendor, [insightsoftware](https://www.insightsoftware.com/blog/why-dont-data-leaders-trust-ai-and-other-insights-from-our-2026-ai-survey/)).

### Low trust is a symptom

Only 19% of surveyed data leaders at large companies trust AI answers completely, and 59% say AI mistakes have caused business problems (vendor, [Dataiku](https://www.dataiku.com/press-releases/global-ai-confessions-report-data-leaders-edition/)). But only 33% of WisdomAI's respondents think better models would improve accuracy, while 94% plan to change how they manage business context ([BankInfoSecurity](https://bankinfosecurity.com/ai-analytics-hits-trust-barrier-a-32632)).

### Value and workflow fit matter too

Measuring business impact is the top challenge for 30% of 504 chief data officers ([BigDataWire](https://bigdatawire.com/2025/02/24/cdoas-are-struggling-to-measure-data-analytics-and-ai-impact-gartner-report)). MIT NANDA blames most failed pilots on tools that don't learn or fit into how employees work, not on the model itself ([The Register](https://www.theregister.com/software/2025/08/18/generative-ai-does-nothing-for-95-percent-of-companies/1118115)).

Ranked by how much evidence backs them up, the barriers are data quality, security and governance, low trust, unclear value and cost, workflow fit, skills, missing business definitions (plausible, rarely measured directly).

## 5. What works

### Business definitions in context

Every study saw visible improvements on agents output when measuring the influence of business definitions in context. A 4 KB document of measures and rules bumped three frontier models from about 51% to about 68% on 100 questions ([arXiv 2604.25149](https://arxiv.org/abs/2604.25149)). In LinkedIn's ablation, schemas alone give 9% high-quality answers against 48% with full curated context ([arXiv 2507.14372](https://arxiv.org/html/2507.14372v1)). In my own [semantic layer eval](/blog/does-a-semantic-layer-help-ai-agents), adding business definitions lifted an agent from 23% to 74% correct, on a synthetic warehouse.

### Example queries

Taking them out halved LinkedIn's high-quality answers, from 48% to 24% ([arXiv 2507.14372](https://arxiv.org/html/2507.14372v1)).

### Clarifying questions

In 50 failed BIRD-Interact cases, over 80% came from unresolved ambiguity, and models asked about once per task when tasks had about four ambiguities ([arXiv 2510.05318](https://arxiv.org/html/2510.05318v3)). Removing the clarification policy from C3 AI's agent dropped task success from 55.7% to 14.5% (vendor, simulated user) ([arXiv 2606.19319](https://arxiv.org/html/2606.19319)). The catch is that real users may not know the answer to the clarifying question.

### Explanations that can be checked

Step-by-step explanations with intermediate results significantly improved accuracy in two user studies with 38 participants ([arXiv 2409.06178](https://arxiv.org/html/2409.06178v1)), and editable step explanations roughly doubled correct tasks ([arXiv 2305.07372](https://arxiv.org/abs/2305.07372)). Showing or visualising SQL did not significantly help ([arXiv 2402.07304](https://arxiv.org/html/2402.07304)).

### Saying "unsure"

One 2026 study had to skip 73% of questions to get the error rate on the rest down to 24% ([arXiv 2607.06799](https://arxiv.org/abs/2607.06799)). No study measures whether abstention improves business users' trust or decisions.

### Fixing syntax doesn't fix answers

LinkedIn's query fixer raised compile success from 76% to 96% but didn't move answer quality at all, 47% against 48% ([arXiv 2507.14372](https://arxiv.org/html/2507.14372v1)).

## 6. Summary

Business users still get their answers from dashboards, the data team and spreadsheets. AI tools for data questions show up in many pilots but almost never in day-to-day work. The model isn't really the problem. Most wrong answers come from questions the AI doesn't read the way the business means them, and those answers look just as legit as the right ones.

So what makes an AI data tool that business users can actually rely on? We have six things:

- **A curated scope.** Written business definitions and example queries make the biggest measured difference. LinkedIn's share of high-quality answers drops from 48% with full context to 24% without example queries, and down to 9% with just the schemas.
- **Clarifying questions.** Over 80% of failed BIRD-Interact cases come down to unresolved ambiguity, and taking the clarification policy out of one agent cut task success from 55.7% to 14.5%.
- **Honest uncertainty.** "Not sure" beats a confident wrong number, even if it means leaving lots of questions unanswered.
- **Explanations in business terms.** The definition, filters, time range and intermediate results help users check an answer.
- **Existing permissions and an audit trail.** Data leaders call out security and governance as a blocker more often than wrong outputs, 58% against 39%.
- **Accuracy checked by experts.** At LinkedIn 95% of users think the answers are good enough, while experts find only 53% correct. Happy users don't mean correct answers.

None of this needs a bigger model. It needs business knowledge written down where the AI can get to it, and a human in the loop whenever the AI can't be sure.
