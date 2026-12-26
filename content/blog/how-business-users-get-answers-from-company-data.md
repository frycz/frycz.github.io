---
title: "How business users get answers from company data (2026)"
date: "2026-12-26"
slug: "how-business-users-get-answers-from-company-data"
description: "Business users still get answers from dashboards, the data team and spreadsheets. AI data tools score 84% on clean benchmarks but 9 to 30% on warehouse-style tasks, and most errors come from missing business context, not the model."
---

I've been playing with AI agents a lot lately, trying to figure out where the industry is right now ([State of AI Agents: End of 2026](/blog/state-of-ai-agents-2026)) and how agents help companies automate their processes. It was a real eye-opener to dig through research papers and surveys and see how low the adoption of AI agents still is. The most obvious reason is that **non-technical users just don't trust the outputs**. What surprised me even more was where the mistakes come from. Turns out they mostly come neither from the LLM nor from the harness, but from **missing business context and definitions**.

## TL;DR

My research covers business users who can't write SQL, in mid-size and larger companies with a data warehouse, evidence from 2024 to 2026. Business users still get most answers pretty much the way they did before generative AI came along. **Dashboards cover known metrics, new questions go to a swamped data team, and spreadsheet exports cover whatever's left**. AI for data questions shows up in lots of pilots but hardly ever in day-to-day work. AI answers are about 84% correct on clean academic schemas and 9% to 30% on ambiguous, warehouse-style tasks, the wrong answers look like totally normal numbers, and users rarely catch them. **The biggest surveys rank data quality, security and governance above trust in AI**, and the fixes that actually show measured results all add business context or a human check rather than just throwing a bigger model at the problem.

One big catch is that almost every large survey asks data leaders, not business users, and most user studies have 12 to 38 participants.

## 1. Needs and current paths

### Questions go beyond dashboards

In a CHI 2025 study of 22 business professionals, 20 of 22 run "what if" analysis, all in spreadsheets, half slice segments by hand, and 20 of 22 spend 1 to 4 hours a day on analysis themselves ([Gathani et al.](https://arxiv.org/pdf/2212.13643)). Dashboard users work with data only now and then, lean on experts, and juggle several tools to get it done ([Tory et al. 2021](https://vis.khoury.northeastern.edu/pubs/Tory2021FindingTheirData)). Only 49% of 3,852 business leaders say they can count on getting insights in time (vendor, [Salesforce](https://www.salesforce.com/news/stories/data-analytics-trends-2026/)).

### Spreadsheets are the last mile

In the CHI 2025 study all 22 participants mostly stuck to Excel and only 5 used BI dashboards ([Gathani et al.](https://arxiv.org/pdf/2212.13643)). One participant talked about pulling data into Excel, building a pivot table and sending it around ([Bartram et al. 2021](https://ar5iv.arxiv.org/html/2106.15005)).

### BI stuck at a quarter of employees

On average 25% of employees use BI every day, 44% in small companies and only 16% in large enterprises (n above 1,000, 2025) ([BARC](https://barc.com/news/what-1000-users-say-about-their-bi-tools/)), and that number barely budged for seven years up to 2022 ([BARC](https://barc.com/news/new-study-identifies-drivers-of-bi-and-analytics-adoption-in-companies-today/)). Low use doesn't necessarily mean employees are missing out.

### The data team is slow

No recent study has measured how long business users wait for the data team. The only number I could trace back is from 2020, when 55% of data experts reported one to four weeks per request, and 25% of business employees had given up on an answer because it took too long (vendor, Sigma, n=801 plus 800) ([Business Wire](https://www.businesswire.com/news/home/20200616005035/en/New-Research-from-Sigma-Computing-Reveals-Frustration-Embarrassment-and-Insecurity-Dominate-the-Data-Conversation)). All 22 CHI 2025 participants said there aren't enough analysts. 63% of 3,800 analytics leaders say turning business questions into queries is error-prone (vendor, [Salesforce](https://www.salesforce.com/news/stories/data-analytics-trends-2026/)).

### Company data goes into chatbots

54% of 510 analysts use tools like ChatGPT on company data outside approved systems (vendor, [dbt Labs](https://www.getdbt.com/blog/new-report-analyst-revolution-research-2025)), and browser telemetry shows about 18% of all enterprise employees paste data into AI tools (vendor, LayerX, via [The Register](https://theregister.com/2025/10/07/gen_ai_shadow_it_secrets)).

## 2. AI in practice

### Lots of trying, not much using

Data analysis is the top generative AI use case among US enterprise decision makers, named by 73% ([Wharton and GBK 2025](https://ai.wharton.upenn.edu/wp-content/uploads/2025/10/2025-Wharton-GBK-AI-Adoption-Report_Full-Report.pdf)). Among 201 data leaders at companies above $1B revenue, 93% use or test AI in analytics, but 81% still lean mainly on dashboards and one-off requests, 7% use AI analytics in every line of business, and what actually runs in production is mostly automated charts (54%) and summaries (43%) (vendor, WisdomAI, via [BigDataWire](https://www.hpcwire.com/bigdatawire/this-just-in/wisdomai-survey-finds-trust-still-limits-ai-analytics-adoption/)).

### Every big vendor builds it the same way

Snowflake, Databricks, Microsoft, ThoughtSpot and Looker all ask a data team to curate a scoped space or semantic model, and business users ask inside it ([Databricks docs](https://docs.databricks.com/gcp/en/genie/); [Microsoft Learn](https://learn.microsoft.com/power-bi/create-reports/copilot-prepare-data-ai); [ThoughtSpot docs](https://docs.thoughtspot.com/cloud/latest/spotter-before-you-start.html)). Vendor accuracy claims (Snowflake over 90%, Databricks 91%) come from their own benchmarks on curated setups ([Snowflake](https://www.snowflake.com/engineering-blog/cortex-analyst-text-to-sql-accuracy-bi/); [Databricks](https://www.databricks.com/blog/genie-genie-ontology-delivers-16-accuracy-less-half-tokens)), and Databricks even describes a space that answered 0 of 13 test questions before context was added ([Databricks](https://www.databricks.com/blog/how-build-production-ready-genie-spaces-and-build-trust-along-way)). Adoption gets counted per customer account, never as a share of employees.

### In-house tools serve SQL users

Uber QueryGPT reached about 300 daily users ([Uber](https://www.uber.com/en-US/blog/query-gpt/)). LinkedIn SQL Bot has over 300 weekly users, and 80% of sessions use "Fix with AI" on failed queries, which only helps users who already write SQL ([arXiv 2507.14372](https://arxiv.org/abs/2507.14372v1)). Pinterest's first-shot acceptance went from 20% to over 40% ([Pinterest](https://medium.com/pinterest-engineering/how-we-built-text-to-sql-at-pinterest-30bad30dabff)).

## 3. How good AI answers are

### Accuracy drops off a cliff

- On BIRD, which uses clean academic schemas, the best system gets 83.6% right, while humans get 93.0% ([BIRD](https://bird-bench.github.io/)).
- Spider 2.0 (ICLR 2025) moves to enterprise workflows, and an o1-preview agent drops to 21.3%, down from 91.2% on the original Spider 1.0 ([arXiv 2411.07763](https://arxiv.org/abs/2411.07763)).
- BIRD-Interact (ICLR 2026) adds ambiguous tasks, and GPT-5 solves only 8.7% of them in conversation mode and 17.0% in agent mode ([BIRD](https://bird-bench.github.io/)).
- BEAVER is built from real query logs of private warehouses, and GPT-5.2 agents get 10.8% right, going up to 30.1% when they get a hint for each subtask ([arXiv 2409.02038](https://arxiv.org/abs/2409.02038)).

Spider 2.0-Snow leaderboard scores above 96% look way off, but its gold answers have been out in the open since 2024 and 2025 ([Spider 2.0](https://spider2-sql.github.io/)). The BEAVER jump with hints points to missing business context, not SQL skill, as the reason for a lot of the failures.

### The benchmarks themselves are messy

Expert audits find annotation errors in 52.8% of BIRD Mini-Dev and 62.8% of audited Spider 2.0-Snow examples, and re-scoring 16 agents on a corrected sample of BIRD Dev shuffled them by up to 9 places ([arXiv 2601.08778](https://arxiv.org/abs/2601.08778)). Plenty of business questions just have more than one reasonable reading.

### Errors are mostly silent

No study has measured what share of wrong queries run without errors, but the most common error types still return a result just fine. A 2024 analysis found wrong column (31%), missing or extra clause (33%), wrong value (27%) and wrong table (17%) ([arXiv 2402.07304](https://arxiv.org/html/2402.07304)). LinkedIn found wrong filters most common, at 24% ([arXiv 2507.14372](https://arxiv.org/html/2507.14372v1)). Syntax checks won't catch a single one of these.

### Users rarely notice wrong answers

No study has tested non-SQL users on their own company data yet.

- 20 SQL-literate professionals using a GPT-4o interface were 31% faster but answered 46% of queries correctly, against 64% with manual SQL (p = 0.08; the gap shrinks to 14 points if one timed-out session is left out) ([arXiv 2511.14718](https://arxiv.org/abs/2511.14718)).
- At LinkedIn, 95% of surveyed users rated accuracy "passes" or better, while expert review found 53% correct or close ([arXiv 2507.14372](https://arxiv.org/abs/2507.14372v1)).
- In a planted-error test with more than 100 business users, 5% caught all three real errors and 25% caught none; 74% said they had acted on a wrong AI number (vendor, [Databox](https://databox.com/research-reports/using-ai-you-dont-trust)).

## 4. What holds adoption back

### Data quality ranks first

BARC's 2026 survey of 1,579 participants puts data quality management at number one, and it's been in the top two for five years ([BARC](https://barc.com/news/barc-publishes-the-data-bi-and-analytics-trend-monitor-2026/)). Gartner expects that organisations abandon 60% of AI projects not backed by AI-ready data through 2026 ([Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk)). 49% of 1,400 leaders name data quality the top factor for agentic AI (vendor, [Alteryx](https://smartling.alteryx.com/about-us/newsroom/press-release/new-alteryx-research-highlights-trust-and-data-as-keys-to-scaling-ai-pilots)).

### Security and governance rank second

Among 114 data leaders, security and governance is the top barrier to production (58%), ahead of inaccurate outputs (39%) and not being able to verify results (31%), and 53% want audit trails (vendor, [insightsoftware](https://www.insightsoftware.com/blog/why-dont-data-leaders-trust-ai-and-other-insights-from-our-2026-ai-survey/)).

### Low trust is a symptom, not the cause

Heads up, most of the evidence here comes from vendors. Only 19% of 201 large-company data leaders are very confident in AI answers (vendor, WisdomAI), and 59% of about 800 report business issues from AI errors (vendor, [Dataiku](https://www.dataiku.com/press-releases/global-ai-confessions-report-data-leaders-edition/)). But only 33% of WisdomAI's respondents think better models would improve accuracy, while 94% plan to change how they manage business context ([BankInfoSecurity](https://bankinfosecurity.com/ai-analytics-hits-trust-barrier-a-32632)).

### Value and workflow fit matter too

Measuring business impact is the top challenge for 30% of 504 chief data officers ([BigDataWire](https://bigdatawire.com/2025/02/24/cdoas-are-struggling-to-measure-data-analytics-and-ai-impact-gartner-report)). MIT NANDA blames most failed pilots on tools that don't learn or fit into how employees work, not on the model itself ([The Register](https://www.theregister.com/software/2025/08/18/generative-ai-does-nothing-for-95-percent-of-companies/1118115)).

Ranked by how much evidence backs them up, the barriers are data quality, security and governance, low trust, unclear value and cost, workflow fit, skills, missing business definitions (plausible, rarely measured directly).

## 5. What works

### Business definitions in context

Every study that measured it finds a gain, but the studies don't agree on how big it is. A 4 KB document of measures and rules bumped three frontier models from about 46 to 51% to about 68% on 100 questions, with a third still wrong ([arXiv 2604.25149](https://arxiv.org/abs/2604.25149)). In LinkedIn's ablation, schemas alone give 9% high-quality answers against 48% with full curated context ([arXiv 2507.14372](https://arxiv.org/html/2507.14372v1)). Vendor studies report gains of 8 to 72 points on 11 to 43 questions, with layers written by authors who knew the test questions, and dbt reports 0% on questions its layer did not cover ([dbt](https://docs.getdbt.com/blog/semantic-layer-vs-text-to-sql-2026)). In my own [semantic layer eval](/blog/does-a-semantic-layer-help-ai-agents), adding business definitions lifted an agent from 23% to 74% correct, on a synthetic warehouse where I wrote both the documentation and the questions.

### Example queries

Taking them out halved LinkedIn's high-quality answers, from 48% to 24% ([arXiv 2507.14372](https://arxiv.org/html/2507.14372v1)).

### Clarifying questions

In 50 failed BIRD-Interact cases, over 80% came from unresolved ambiguity, and models ask about once per task when tasks hold about four ambiguities ([arXiv 2510.05318](https://arxiv.org/html/2510.05318v3)). Removing the clarification policy from C3 AI's agent dropped task success from 55.7% to 14.5% (vendor, simulated user) ([arXiv 2606.19319](https://arxiv.org/html/2606.19319)). The catch is that real users may not know the answer to the clarifying question.

### Explanations that can be checked

Step-by-step explanations with intermediate results significantly improved accuracy in two user studies with 38 participants ([arXiv 2409.06178](https://arxiv.org/html/2409.06178v1)), and editable step explanations roughly doubled correct tasks in a study of 24 ([arXiv 2305.07372](https://arxiv.org/abs/2305.07372)). Showing or visualising SQL did not significantly improve repair (26 participants, p = 0.82) ([arXiv 2402.07304](https://arxiv.org/html/2402.07304)).

### Saying "unsure"

It's expensive, though. One 2026 study had to skip 73% of questions to get the error rate on the rest down to 24% ([arXiv 2607.06799](https://arxiv.org/abs/2607.06799)). No study measures whether abstention improves business users' trust or decisions.

### Fixing syntax doesn't fix answers

LinkedIn's query fixer raised compile success from 76% to 96% but didn't move answer quality at all, 47% against 48% ([arXiv 2507.14372](https://arxiv.org/html/2507.14372v1)).

## 6. Summary

Business users still get their answers from dashboards, the data team and spreadsheets. AI tools for data questions pop up in plenty of pilots but hardly ever in day-to-day work. The model isn't really the problem. Most wrong answers come from questions the AI doesn't read the way the business means them, and those answers look just as legit as the right ones.

So what makes an AI data tool that business users can actually rely on? The evidence points to six things:

- **A curated scope.** Written business definitions and example queries make the biggest measured difference. LinkedIn's share of high-quality answers drops from 48% with full context to 24% without example queries, and down to 9% with just the schemas.
- **Clarifying questions.** Over 80% of failed BIRD-Interact cases come down to unresolved ambiguity, and taking the clarification policy out of one agent cut task success from 55.7% to 14.5%.
- **Honest uncertainty.** "Not sure" beats a confident wrong number, even if it means leaving lots of questions unanswered.
- **Explanations in business terms.** The definition, filters, time range and intermediate results help users check an answer. Raw SQL doesn't.
- **Existing permissions and an audit trail.** Data leaders call out security and governance as a blocker more often than wrong outputs, 58% against 39%.
- **Accuracy checked by experts.** At LinkedIn 95% of users think the answers are good enough, while experts find only 53% correct. Happy users don't mean correct answers.

None of this needs a bigger model. It needs business knowledge written down where the AI can get to it, and a human in the loop whenever the AI can't be sure.
