# LinkedIn profile kit — copy/paste ready

Everything here matches the new resume, site, and identity: **AI Engineer (Data & Evaluation)**.
LinkedIn is login-gated, so I can't edit the profile directly — paste these into your own profile.

---

## 1. Headline (220 char limit)

**Use this (primary, 217/220 characters):**

```
AI Engineer (Data & Evaluation) | I don't trust an agent until I can measure it. Two years scoring how LLM responses fail for Meta's model programs — now building evaluation-first agents that reason, retrieve and act.
```

**Why this replaces the old label list**

- The first sentence is a stance, not a title: it tells a hiring manager you care about measurable reliability before shipping.
- "Two years scoring how LLM responses fail for Meta's model programs" is the proof only you have — it earns the right to say "evaluation-first".
- It ends with what you build now, so it reads as an engineer with a point of view instead of a candidate listing categories.
- It keeps `AI Engineer (Data & Evaluation)` at the front for recruiter search, drops `Open to applied AI roles` from the headline (use LinkedIn's Open to Work settings for availability), and avoids four pipe-separated labels nobody remembers.

**Shorter fallback (186 characters):**

```
AI Engineer (Data & Evaluation) | I don't trust an agent until I can measure it. Two years scoring how LLM responses fail for Meta's model programs. Now building evaluation-first agents.
```

**Do not add:** "passionate", "results-driven", "leveraging AI", "Open to opportunities", or a long tool list. Those are what everyone else writes.

---

## 2. About (2,000 char limit)

The first two lines are what people see before "see more" — keep them first.

```
I work at the data and evaluation layer of AI.

For two years at Innodata, I produced training-ready multimodal data and quality signals for Meta's model programs:

• Segmented objects, activities and PII across extensive video datasets
• Scored model responses on hallucination, factuality, safety, originality, helpfulness and harmlessness — per-dimension signals consumed by engineering teams in RLHF and alignment cycles (100/100 internal + client QA on most jobs)
• Segmented and labeled robotic actions against instructions (90+/100 average QA)
• Rated 4/5 annually in both precision and productivity

That work taught me what most agent builders skip: a system is only as good as the data behind it and the evaluation around it.

So I build agents with that discipline.

• Agentic Financial Research Assistant — a deployed tool-calling research agent with multi-provider LLM support (Groq, Gemini, Ollama), minimum-sufficient tool selection and grounded answers.
• Adaptive Customer Voice Interviewer — a LangGraph interviewer that generates the next question from what it has already learned, instead of following a fixed questionnaire, with structured evidence tracking, adaptive termination and a hosted demo link.
• Sovereign AI — a local-first LLM lifecycle (PubMedQA data pipeline, evaluation harnesses, LoRA fine-tuning, int8 dynamic quantization, loopback-only HTTP server), with every claim backed by committed JSON reports and 77 offline tests in CI.
• TaxRecon — an engine-only GST input-credit reconciliation demo: deterministic T0–T2 matching, reviewable buckets, source-row evidence and 39/39 synthetic gold pairs matched — no AI layer; live on Vercel.

I'm looking for applied AI, agent-evaluation and data/evaluation engineering roles — and I'm open to collaborations where model quality and agent reliability matter.

New Delhi (IST) · Remote-friendly · jatin9427@gmail.com
```

**Why this works:** it leads with the truthful identity, uses your four numbers, names Meta, bridges your day job to your projects, and ends with a clear availability statement.

---

## 3. Experience

### AI-LLM Analyst — Innodata India Pvt. Ltd.
**Jun 2024 – Nov 2026 · Full-time**

```
Produced training-ready multimodal data and quality signals for Meta's model programs.

• Video: object, activity and PII segmentation across extensive datasets under defined labeling guidelines and quality benchmarks.
• Response evaluation: scored hallucination, factuality, safety, originality, helpfulness and harmlessness; per-dimension signals consumed by engineering teams in RLHF and alignment cycles — 100/100 internal and client QA on most jobs.
• Robotics: action segmentation and instruction-alignment labeling — 90+/100 average quality score.
• Annual performance: 4/5 in both precision and productivity across multiple concurrent programs and modalities.
```

**Skills field for this role:** `Multimodal Annotation · LLM Evaluation · RLHF Data · Video Segmentation · PII Handling · Quality Calibration · Robotics Data`

### Content Writer — AR Group of Education
**2023 – 2024 · Full-time**

```
Created structured educational content and research material — the documentation and communication foundation behind the annotation guidelines and evaluation rubrics used in AI data work.
```

**Skills field:** `Technical Writing · Research · Content Strategy`

---

## 4. Projects (LinkedIn Projects section)

### Agentic Financial Research Assistant
```
A tool-calling research agent with multi-provider LLM support (Groq, Gemini and local Ollama). It selects only the data tools needed for each question, grounds multi-step answers in retrieved data, and renders source-backed charts deterministically. Built with Python, FastAPI, LangChain and OpenBB; designed explicit rules to prefer retrieved data, disclose provider limits, and never fabricate values.
LinkedIn URL/skills: LangChain · FastAPI · Tool Calling · OpenAI · REST APIs
```
Links: [GitHub](https://github.com/JatinKumarSharma/Agentic_AI_Projects/tree/main/financial-research-assistant) · [Web app](https://financial-research-assistant-web.vercel.app) · [Case study](https://jatin-sharma-portfolio-ten.vercel.app/case-study/financial-analyst-agent)

### Adaptive Customer Voice Interviewer
```
A LangGraph interviewer for autonomous consumer research. It maintains a knowledge state, analyses information gaps, generates and evaluates candidate questions, tracks evidence with confidence and verification status, and terminates adaptively. Voice interaction via STT/TTS; FastAPI service with a hosted Researcher Dashboard demo link.
Skills: LangGraph · LangChain · Groq · FastAPI · Speech-to-Text
```
Links: [GitHub](https://github.com/JatinKumarSharma/Agentic_AI_Projects/tree/main/adaptive-customer-voice-interviewer) · [Case study](https://jatin-sharma-portfolio-ten.vercel.app/case-study/customer-voice-interviewer) · [Demo link](https://cvi-portfolio.onrender.com/researcher)
Image: [customer-voice-og.png](https://jatin-sharma-portfolio-ten.vercel.app/customer-voice-og.png) (1200×630)

### Sovereign AI — local-first, evals-first
```
A local-first LLM lifecycle in one repository: deterministic PubMedQA pipeline, evaluation harnesses for HF/Ollama/offline backends, LoRA training with checkpoint/resume, int8 dynamic quantization and a loopback-only HTTP server. Every claim is backed by a committed JSON report (config, git commit, dataset digest, all 1,000 predictions) and 77 offline tests in CI.
Skills: Python · PyTorch · LoRA · Quantization · Evaluation
```
Links: [GitHub](https://github.com/JatinKumarSharma/Agentic_AI_Projects/tree/main/sovereign-ai) · [Case study](https://jatin-sharma-portfolio-ten.vercel.app/case-study/sovereign-ai)
Image: [sovereign-ai-og.png](https://jatin-sharma-portfolio-ten.vercel.app/sovereign-ai-og.png) (1200×630)

### TaxRecon — engine-only reconciliation demo
```
An engine-only GST input-credit reconciliation demo: CSV/XLSX purchase-register and GSTR-2B JSON parsers, deterministic T0–T2 matching, reviewable buckets and source-row evidence, served by a stateless FastAPI Vercel Function and React/TypeScript SPA. Evaluated on a synthetic gold set: 39/39 expected register↔GSTR-2B pairs matched with precision 1.0, recall 1.0 and 0 false matches, enforced by a CI eval gate alongside 55 backend tests; the demo ledger reconciles 19 rows into 12 exceptions. No model is called — no diagnosis layer, persistence or auth; uploads are processed in memory (5 MB per file).
Skills: Python · FastAPI · React · TypeScript · Vercel · Evaluation
```
Links: [GitHub](https://github.com/JatinKumarSharma/TaxRecon) · [Live demo](https://taxrecon-gamma.vercel.app) · [Case study](https://jatin-sharma-portfolio-ten.vercel.app/case-study/taxrecon)
Image: [taxrecon-og.png](https://jatin-sharma-portfolio-ten.vercel.app/taxrecon-og.png) (1200×630)

---

## 5. Skills — pin these three

1. **Large Language Models (LLM)**
2. **Artificial Intelligence (AI)**
3. **Data Annotation** *(swap for "Model Evaluation" if available in LinkedIn's skill list)*

Then add, in this order: `Prompt Engineering · LangChain · LangGraph · Retrieval-Augmented Generation (RAG) · Multimodal Data · Model Evaluation · Python · FastAPI · Quality Assurance · Technical Writing`

**Endorsements:** ask 3 former teammates to endorse the top three. Endorsements on the pinned skills are the cheapest credibility signal on LinkedIn.

---

## 6. Featured section (in this order)

1. **Portfolio** — `https://jatin-sharma-portfolio-ten.vercel.app/`
2. **Case study: Adaptive Customer Voice Interviewer** — `https://jatin-sharma-portfolio-ten.vercel.app/case-study/customer-voice-interviewer`
3. **Case study: Financial Analyst Agent** — `https://jatin-sharma-portfolio-ten.vercel.app/case-study/financial-analyst-agent`
4. **Case study: Sovereign AI** — `https://jatin-sharma-portfolio-ten.vercel.app/case-study/sovereign-ai`
5. **Case study: TaxRecon — engine-only reconciliation demo** — `https://jatin-sharma-portfolio-ten.vercel.app/case-study/taxrecon`
6. **Financial research assistant web app** — `https://financial-research-assistant-web.vercel.app`
7. **Resume** — `https://github.com/JatinKumarSharma/Jatin_Sharma_Portfolio/raw/main/Jatin_Sharma_Resume.pdf`

**Images for Featured links:**
- **Adaptive Customer Voice Interviewer:** `https://jatin-sharma-portfolio-ten.vercel.app/customer-voice-og.png` (1200×630) · local file `public/customer-voice-og.png`
- **Sovereign AI:** `https://jatin-sharma-portfolio-ten.vercel.app/sovereign-ai-og.png` (1200×630) · local file `public/sovereign-ai-og.png`
- **TaxRecon:** `https://jatin-sharma-portfolio-ten.vercel.app/taxrecon-og.png` (1200×630) · local file `public/taxrecon-og.png`

**TaxRecon Featured title/description (if LinkedIn lets you edit them):**
- Title: `TaxRecon — engine-only GST reconciliation demo` (46 chars)
- Description: `Deterministic T0–T2 matching for purchase registers vs GSTR-2B with source-row evidence, 39/39 synthetic gold pairs matched and no AI layer. Live demo and case study.` (166 chars)

The case-study pages publish these as their Open Graph images, so adding the case-study URLs to Featured should populate the right previews automatically. If LinkedIn asks you to upload an image directly, upload the matching local file. Use the same images in Projects wherever LinkedIn exposes a media/image field; the case-study URL is the project link.

---

## 7. Settings worth changing

- **Open to Work:** "AI Engineer", "LLM Evaluation Engineer", "Data & Evaluation Engineer", "Applied AI Engineer" · Locations: New Delhi + Remote · Start: immediately.
- **Custom URL:** already `linkedin.com/in/jatin-sharma-ai-engineer` — keep it.
- **Banner:** a simple dark banner with one line — `Evaluation-first agentic systems` — matches the site. No photo needed.
- **Photo:** current professional headshot is fine; keep the same image as GitHub/portfolio if possible for recognition.

---

## 8. Availability announcement post (publish after you flip the settings)

```
I've just wrapped up two years at Innodata, producing multimodal training data and quality signals for Meta's model programs.

The work was specific: segmenting objects, activities and PII in video; scoring model responses on hallucination, factuality, safety, originality, helpfulness and harmlessness; and labeling robotic actions against instructions. Annual ratings of 4/5 in precision and productivity, 100/100 QA on most response-scoring jobs, 90+/100 on robotics.

Here's what that work taught me: most agent demos fail not because the model is weak, but because nobody measured whether it was right.

So I build agents the same way I evaluated models — with evidence, guardrails and an eval mindset:

1. Agentic Financial Research Assistant: a tool-calling research agent with multi-provider LLM support, grounded answers and deterministic source-backed charts.
2. Adaptive Customer Voice Interviewer: a LangGraph interviewer that generates the next question from what it learned, with structured evidence tracking and a hosted demo link.
3. Sovereign AI: a local-first LLM lifecycle with a deterministic PubMedQA pipeline, evaluation harnesses, LoRA fine-tuning and int8 quantization — every claim backed by committed JSON reports and 77 offline tests in CI.
4. TaxRecon: an engine-only GST input-credit reconciliation demo — deterministic T0–T2 matching, reviewable buckets, source-row evidence and 39/39 synthetic gold pairs matched, with no AI layer; live on Vercel.

I'm now open to applied AI, agent-evaluation and data/evaluation engineering roles, and to collaborations where reliability matters.

If you're building an agent and can't tell whether it's working — I'd love to talk.

#AIEngineering #LLM #AgenticAI #Evaluation #OpenToWork
```

**Post this in week 1**, then follow up with 2–3 posts/week on the content pillars from `BRAND_AUDIT.md` §10.

---

## 9. Consistency check

These phrases must be identical everywhere — resume, site, LinkedIn:

- `AI Engineer (Data & Evaluation)`
- `evaluation-first agents`
- `100/100 internal and client QA`
- `90+/100`
- `4/5 in both precision and productivity`
- `reason, retrieve and act`
- `engine-only` (with `no AI layer` / `no model is called`)
- `39/39 expected pairs · precision 1.0 · recall 1.0 · 0 false matches` (synthetic gold set)

---

## 10. TaxRecon launch post

Publish this after TaxRecon is added to Projects and Featured. Put external links in the first comment rather than the post body so reach is not suppressed.

### Primary post (1,392 chars)

```
GST input-credit reconciliation is easy to demo and hard to trust.

A purchase register and a GSTR-2B export almost never line up, and the difference decides whether an ITC claim is reviewable or dismissible.

So I shipped TaxRecon, a live engine-only reconciliation demo.

Upload a CSV/XLSX purchase register and a GSTR-2B JSON export. TaxRecon parses both, runs deterministic T0–T2 matching, and puts every line into a reviewable bucket: matched, matched with a tax-head diff, open, missing, ambiguous or RCM-excluded. Open any row and you see the rule, score, flags and the raw source rows behind it. Uploads are processed in memory for a single response and nothing is stored (5 MB per file).

I evaluated it on a synthetic gold set: 50 cases, 39 expected register↔GSTR-2B pairs, and 39/39 matched with precision 1.0, recall 1.0 and 0 false matches. A CI eval gate enforces those thresholds alongside 55 backend tests. The synthetic October 2026 demo ledger reconciles 19 rows into 12 exceptions.

The LLM diagnosis layer is the part I left out on purpose. I don't have a diagnosis gold set to evaluate it against yet, so shipping a model now would be an unmeasured claim. The engine-first path gives me the labels and pipeline to build that eval next.

Live demo, case study and code are in the comments.

If you work with GST input credits, which mismatch types are hardest to classify?
```

**First comment:**
```
Live demo: https://taxrecon-gamma.vercel.app/
Case study: https://jatin-sharma-portfolio-ten.vercel.app/case-study/taxrecon
Code: https://github.com/JatinKumarSharma/TaxRecon
```

### Shorter version (668 chars)

```
GST input-credit reconciliation is easy to demo and hard to trust.

I shipped TaxRecon, an engine-only reconciliation demo: CSV/XLSX purchase register + GSTR-2B JSON in, deterministic T0–T2 matching, reviewable buckets and the rule, score, flags and raw source rows behind every line.

On a synthetic gold set: 39/39 expected pairs matched with precision 1.0, recall 1.0 and 0 false matches; 55 backend tests and a CI eval gate keep it there. The demo ledger reconciles 19 rows into 12 exceptions.

The LLM diagnosis layer is not built yet. I want a diagnosis gold set to evaluate it against first, so the engine ships alone.

Live demo and case study in the comments.
```

**Posting notes:**
- Attach a real screenshot of the `/demo` ledger with an evidence panel open; the next best option is the OG image `public/taxrecon-og.png` (1200×630).
- Hashtags if wanted: `#AIEngineering #Evaluation #GST #TaxTech #Python`
- Do not lead with "no AI"; lead with the reconciliation trust problem and let the scope honesty land in context.
