import Container from "../ui/Container";
import CaseStudyNavbar from "../layout/CaseStudyNavbar";
import {
  SOVEREIGN_AI_EVAL_RUNS_URL,
  SOVEREIGN_AI_README_URL,
  SOVEREIGN_AI_REPO_URL,
  sovereignAiEvalReportUrl,
} from "../../data/projectLinks";

const pipelineStages = [
  {
    number: "01",
    title: "Dataset",
    description:
      "PubMedQA is cached locally as JSONL: a deterministic 50,000-example subset of the artificial pool for train/val (45,000 / 5,000), and the 1,000-example expert-labeled split held out for evaluation. The eval digest stays fixed across every run.",
    nodes: ["dataset.py", "data/ (gitignored)", "cf1baeb44f3774af"],
  },
  {
    number: "02",
    title: "Baseline",
    description:
      "Zero-shot evaluation of the base model (Qwen/Qwen3-0.6B, Apache-2.0) with greedy decoding: accuracy, per-class precision/recall/F1, latency p50/p95/p99 and throughput.",
    nodes: ["evaluate.py", "backends.py", "1,000 examples"],
  },
  {
    number: "03",
    title: "Fine-tune",
    description:
      "A LoRA adapter is trained on 2,000 examples: r=8 on q/v_proj, alpha 16, learning rate 0.0002, one epoch, seed 42. That is 1,146,880 trainable parameters, 250 optimizer steps and 5,377 s on CPU, with checkpoint/resume supported.",
    nodes: ["train.py", "lora-r8-2k", "train report"],
  },
  {
    number: "04",
    title: "Quantize & benchmark",
    description:
      "int8 dynamic quantization of the base model, then the same 1,000-example eval plus a fp32-vs-int8 benchmark of latency, throughput and state-dict size. Embeddings and norms stay fp32.",
    nodes: ["quantize.py", "benchmark.py", "fp32 vs int8"],
  },
  {
    number: "05",
    title: "Serve on loopback",
    description:
      "A loopback-only HTTP server exposes GET /health and POST /answer using the same prompt template, greedy decoding and answer parser as the eval harness. It binds 127.0.0.1 and refuses non-loopback hosts.",
    nodes: ["serve.py", "GET /health", "POST /answer"],
  },
];

const evalRows = [
  {
    run: "Baseline · Qwen3-0.6B base",
    report: "20261211T193246Z_baseline-hf-qwen3-0_6B.json",
    backend: "hf:Qwen3-0.6B base (fp32 CPU)",
    n: "1,000",
    accuracy: "0.155",
    macroF1: "0.1234",
    p95: "1,905",
    p99: "2,203",
    tok: "5.33",
  },
  {
    run: "LoRA r=8 · 2k examples",
    report: "20261223T070706Z_lora-r8-2k.json",
    backend: "hf:Qwen3-0.6B + LoRA r=8 (fp32 CPU)",
    n: "1,000",
    accuracy: "0.655",
    macroF1: "0.419",
    p95: "1,234",
    p99: "1,450",
    tok: "2.23",
  },
  {
    run: "int8 dynamic",
    report: "20261223T095148Z_quant-int8.json",
    backend: "hf:Qwen3-0.6B base + int8 (fp32 CPU)",
    n: "1,000",
    accuracy: "0.425",
    macroF1: "0.282",
    p95: "1,057",
    p99: "1,183",
    tok: "9.83",
  },
  {
    run: "Llama 3.2 3B · zero-shot",
    report: "20261211T181114Z_baseline-llama3_2-3b.json",
    backend: "ollama:llama3.2:3b (local, Q4_K_M)",
    n: "1,000",
    accuracy: "0.722",
    macroF1: "0.5013",
    p95: "2,577",
    p99: "3,077",
    tok: "1.72",
  },
  {
    run: "Majority · always “yes”",
    report: null,
    backend: "reference (not a model run)",
    n: "1,000",
    accuracy: "0.552",
    macroF1: "0.237",
    p95: "—",
    p99: "—",
    tok: "—",
  },
];

const highlights = [
  {
    value: "0.155 → 0.655",
    label: "ACCURACY · BASE → LORA",
    note: "Same frozen 1,000-example eval set",
  },
  {
    value: "1.64×",
    label: "P95 SPEEDUP · FP32 → INT8",
    note: "Base model only; 1,736 → 1,057 ms on CPU",
  },
  {
    value: "0.80×",
    label: "STATE DICT SIZE · FP32 → INT8",
    note: "1.52 GB → 1.22 GB; embeddings stay fp32",
  },
  {
    value: "77",
    label: "OFFLINE TESTS PASSED",
    note: "No network needed; CI runs on Python 3.12",
  },
];

const findings = [
  {
    title: "The accuracy jump was mostly format recovery",
    text: "The 0.6B base model predicted “maybe” on 930 of 1,000 eval examples zero-shot, so most of the gain is format recovery rather than new biomedical knowledge. LoRA never predicts “maybe” afterwards, and it still trails llama3.2:3b zero-shot (0.722 accuracy) on this task.",
  },
  {
    title: "A structural cap, not a tuning problem",
    text: "The training split contains only yes/no labels: 41,731 yes and 3,269 no, with zero “maybe” examples. Any model trained on it has zero “maybe” recall by construction, so macro F1 is capped at 0.667.",
  },
  {
    title: "int8 moved quality without improving capability",
    text: "Measured accuracy rose from 0.155 to 0.425 with 207 unknown answers. That is a shift in the zero-shot output distribution, not a quality gain. The real result is speed and size: p95 1.64× faster and a state dict 0.80× the size.",
  },
  {
    title: "CPU latency is not a constant",
    text: "The standalone fp32 base run measured p95 1,905 ms, while the fp32 leg of the int8 benchmark measured 1,736 ms on the same machine. Single-run CPU numbers move, so they are reported with that caveat rather than as guarantees.",
  },
];

const limitations = [
  {
    title: "Single seed, single run",
    text: "Every number comes from one seed (42) and one run; no confidence intervals are claimed.",
  },
  {
    title: "CPU-only training",
    text: "The 2,000-example LoRA run took 5,377 s on CPU. QLoRA on GPU is a noted scale-up path, not something this project ran.",
  },
  {
    title: "Quantization scope",
    text: "int8 was benchmarked on the base model only. Quantized + adapter is rejected by the backend by design, so the LoRA gain under quantization is untested.",
  },
  {
    title: "The adapter never predicts “maybe”",
    text: "With zero “maybe” labels in training, that class stays at zero recall regardless of model quality.",
  },
  {
    title: "int8 is not a serving story",
    text: "9.8 tok/s on CPU PyTorch is a measured tradeoff on this machine, not a production serving benchmark. GGUF/llama.cpp would be the realistic local path to test.",
  },
  {
    title: "Code, weights and dataset terms",
    text: "Project code is Apache-2.0. Qwen3-0.6B weights and PubMedQA data are downloaded at runtime, never committed; review the upstream dataset terms before redistributing any portion of it.",
  },
];

const nextSteps = [
  {
    title: "Source labeled “maybe” examples",
    text: "Add training coverage for the missing class while keeping the frozen 1,000-example eval set untouched.",
  },
  {
    title: "Merge the adapter, then quantize",
    text: "Lift the backend's by-design rejection and measure whether the LoRA gain survives int8 dynamic quantization.",
  },
  {
    title: "Test a realistic local serving path",
    text: "Benchmark GGUF/llama.cpp against the current CPU PyTorch loopback server before making serving claims.",
  },
  {
    title: "Add seeds and confidence intervals",
    text: "Turn single-run measurements into ranges before treating latency or accuracy deltas as stable.",
  },
];

const tryCommands = `# 1. offline test suite (no downloads, ~10s)
.\\.venv\\Scripts\\python.exe -m pytest -q

# 2. offline end-to-end eval with the deterministic dummy backend
.\\.venv\\Scripts\\python.exe -m sovereign.evaluate --backend dummy --synthetic 200 --tag smoke

# 3. loopback server + health check (needs local Qwen3-0.6B + adapter cache)
$env:SOVEREIGN_OFFLINE = "1"
.\\.venv\\Scripts\\python.exe -m sovereign.serve --backend hf --model-path models/Qwen3-0.6B --adapter-path models/lora-r8-2k/adapter --port 8000
Invoke-RestMethod http://127.0.0.1:8000/health`;

function SovereignAiCaseStudy() {
  return (
    <>
      <CaseStudyNavbar projectName="SOVEREIGN AI" githubUrl={SOVEREIGN_AI_REPO_URL} />

      <section
        id="case-study"
        className="relative overflow-hidden border-t border-border/40 py-28 lg:py-36"
      >
        <Container>
          {/* Back / Eyebrow */}
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-8 bg-accent" />

            <span className="text-xs font-semibold tracking-[0.16em] text-accent">
              CASE STUDY · 01
            </span>
          </div>

          {/* Hero */}
          <div className="max-w-4xl">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-accent/30 bg-accent/5 px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-accent">
                LOCAL-FIRST ML
              </span>

              <span className="text-xs tracking-[0.1em] text-subtle">
                BIOMEDICAL QA · REPRODUCIBLE EVIDENCE
              </span>
            </div>

            <h1 className="font-display text-5xl font-medium leading-[1.08] tracking-[-0.035em] text-foreground md:text-7xl">
              Sovereign
              <br />
              <span className="text-accent">AI.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-[1.7] text-muted">
              A local-first LLM lifecycle in one repository: fine-tune a small
              open-weight model on PubMedQA, quantize it, serve it on loopback
              — with every claim backed by a reproducible report committed
              under <code className="font-mono text-sm text-accent-light">eval-runs/</code>.
            </p>
          </div>

          {/* Project Metadata */}
          <div className="mt-16 grid border-y border-border/60 py-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border-border/60 py-4 sm:border-r sm:px-6 sm:first:pl-0">
              <span className="block text-[10px] font-semibold tracking-[0.14em] text-subtle">
                TYPE
              </span>
              <span className="mt-2 block text-sm text-foreground">
                Local-first ML project
              </span>
            </div>

            <div className="border-border/60 py-4 sm:px-6 lg:border-r">
              <span className="block text-[10px] font-semibold tracking-[0.14em] text-subtle">
                STACK
              </span>
              <span className="mt-2 block text-sm text-foreground">
                Python · PyTorch · LoRA · int8
              </span>
            </div>

            <div className="border-border/60 py-4 sm:border-r sm:px-6">
              <span className="block text-[10px] font-semibold tracking-[0.14em] text-subtle">
                EVIDENCE
              </span>
              <span className="mt-2 block text-sm text-foreground">
                Committed JSON reports
              </span>
            </div>

            <div className="py-4 sm:px-6">
              <span className="block text-[10px] font-semibold tracking-[0.14em] text-subtle">
                STATUS
              </span>
              <span className="mt-2 flex items-center gap-2 text-sm text-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Complete · Local-first (no hosted demo)
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="mt-20 grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)]">
            {/* Side Navigation */}
            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <span className="text-[10px] font-semibold tracking-[0.16em] text-subtle">
                  OVERVIEW
                </span>

                <div className="mt-5 flex flex-col gap-3 text-sm">
                  <a href="#problem" className="text-muted hover:text-accent">
                    The Problem
                  </a>
                  <a href="#pipeline" className="text-muted hover:text-accent">
                    The Pipeline
                  </a>
                  <a href="#demo" className="text-muted hover:text-accent">
                    Demo Video
                  </a>
                  <a href="#results" className="text-muted hover:text-accent">
                    Results
                  </a>
                  <a href="#findings" className="text-muted hover:text-accent">
                    What Surprised Me
                  </a>
                  <a href="#limitations" className="text-muted hover:text-accent">
                    Limitations
                  </a>
                  <a href="#try-it" className="text-muted hover:text-accent">
                    Try It
                  </a>
                  <a href="#next" className="text-muted hover:text-accent">
                    Next Steps
                  </a>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="max-w-5xl">
              {/* Problem */}
              <section id="problem" className="scroll-mt-28">
                <span className="text-xs font-semibold tracking-[0.14em] text-accent">
                  01 — PROBLEM
                </span>

                <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-foreground md:text-4xl">
                  Model claims are easy to make
                  <br />
                  and hard to reproduce.
                </h2>

                <p className="mt-6 max-w-3xl text-[15px] leading-[1.8] text-muted">
                  Fine-tuning and quantization write-ups often report a single
                  accuracy or latency number without the run, dataset digest,
                  config or predictions behind it. This project asked a narrower
                  question: can a small open-weight model be fine-tuned,
                  quantized and served on a CPU-only machine with every claim
                  traceable to a committed report?
                </p>

                <div className="mt-8 border-l border-accent/60 pl-6">
                  <span className="text-xs font-semibold tracking-[0.14em] text-accent">
                    LOCAL-FIRST CONSTRAINT
                  </span>
                  <p className="mt-3 max-w-2xl text-[15px] leading-[1.7] text-muted">
                    No paid APIs, no secrets, no auto-publish. The only network
                    use is one-time free downloads of the dataset and model,
                    cached locally afterwards. Setting{" "}
                    <code className="font-mono text-xs text-accent-light">
                      SOVEREIGN_OFFLINE=1
                    </code>{" "}
                    makes the pipeline fail closed without those caches.
                  </p>
                </div>
              </section>

              {/* Pipeline */}
              <section
                id="pipeline"
                className="mt-20 scroll-mt-28 border-t border-border/50 pt-16"
              >
                <span className="text-xs font-semibold tracking-[0.14em] text-accent">
                  02 — THE PIPELINE
                </span>

                <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-foreground md:text-4xl">
                  One repository, from dataset
                  <br />
                  to loopback server.
                </h2>

                <p className="mt-6 max-w-3xl text-[15px] leading-[1.8] text-muted">
                  PubMedQA is the task. A deterministic 50,000-example subset of
                  the artificial pool is split 45,000 / 5,000 for train and
                  validation, while the 1,000-example expert-labeled split stays
                  frozen as held-out evaluation (digest{" "}
                  <code className="font-mono text-xs text-accent-light">
                    cf1baeb44f3774af
                  </code>
                  , never trained on). Model weights, adapters and datasets stay
                  out of git; reports carry config, git commit, digest and all
                  1,000 per-item predictions.
                </p>

                <div className="mt-8 overflow-x-auto border border-border/60 bg-surface px-5 py-4">
                  <code className="font-mono text-[11px] leading-[1.7] text-accent-light">
                    dataset.py → evaluate.py (baseline) → train.py (LoRA) →
                    evaluate.py → quantize.py / benchmark.py → serve.py
                  </code>
                </div>

                <div className="mt-6 grid gap-3 md:grid-cols-2">
                  {pipelineStages.map((stage) => (
                    <div
                      key={stage.number}
                      className="border border-border/60 bg-surface p-5 transition-colors hover:border-accent/40"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-accent/40 bg-accent/5 font-display text-xs text-accent">
                          {stage.number}
                        </span>
                        <h3 className="font-display text-base text-foreground">
                          {stage.title}
                        </h3>
                      </div>

                      <p className="mt-4 text-xs leading-[1.75] text-muted">
                        {stage.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {stage.nodes.map((node) => (
                          <code
                            key={node}
                            className="border border-border/60 bg-background/60 px-2 py-1 font-mono text-[10px] text-accent-light"
                          >
                            {node}
                          </code>
                        ))}
                      </div>
                    </div>
                  ))}

                  <div className="border border-accent/30 bg-accent/[0.03] p-5 md:col-span-2">
                    <span className="text-[10px] font-semibold tracking-[0.14em] text-accent">
                      THE TEST SUITE
                    </span>
                    <p className="mt-2 text-[13px] leading-[1.8] text-muted">
                      The pytest suite (77 tests) runs fully offline with a
                      deterministic dummy backend and synthetic examples. CI runs
                      the same command on Python 3.12 via the{" "}
                      <code className="font-mono text-[10px] text-accent-light">
                        sovereign-ai-tests
                      </code>{" "}
                      workflow.
                    </p>
                  </div>
                </div>
              </section>

              {/* Demo video */}
              <section
                id="demo"
                className="mt-20 scroll-mt-28 border-t border-border/50 pt-16"
              >
                <span className="text-xs font-semibold tracking-[0.14em] text-accent">
                  03 — DEMO VIDEO
                </span>

                <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-foreground md:text-4xl">
                  The whole loop,
                  <br />
                  in 41 seconds.
                </h2>

                <p className="mt-6 max-w-3xl text-[15px] leading-[1.8] text-muted">
                  One edited terminal recording: the offline test suite, a
                  10-example smoke eval that loads the base model, writes a
                  report and prints its metrics, and the loopback server
                  answering a question over HTTP. The benchmark numbers further
                  down come from the 1,000-example reports, not this smoke run.
                </p>

                <div className="mt-8 overflow-hidden border border-border/60 bg-surface">
                  <video
                    className="h-auto w-full"
                    controls
                    playsInline
                    preload="metadata"
                    poster="/sovereign-ai-demo-poster.jpg"
                    aria-label="Sovereign AI terminal demo: offline tests, a smoke evaluation and loopback HTTP serving"
                  >
                    <source src="/sovereign-ai-demo.mp4" type="video/mp4" />
                    Your browser cannot play the embedded demo video.{" "}
                    <a href="/sovereign-ai-demo.mp4" className="text-accent">
                      Download the MP4
                    </a>
                    .
                  </video>
                </div>

                <p className="mt-4 max-w-3xl text-xs leading-[1.8] text-subtle">
                  Edited for length: clipboard overlays removed, waits sped up,
                  and local file paths redacted. No audio. No hosted demo —
                  Sovereign AI is local-first by design, so the video and poster
                  are served from this portfolio while the project itself runs
                  only on the machine you clone it to.
                </p>
              </section>

              {/* Results */}
              <section
                id="results"
                className="mt-20 scroll-mt-28 border-t border-border/50 pt-16"
              >
                <span className="text-xs font-semibold tracking-[0.14em] text-accent">
                  04 — RESULTS
                </span>

                <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-foreground md:text-4xl">
                  Same frozen eval set,
                  <br />
                  four measured runs.
                </h2>

                <p className="mt-6 max-w-3xl text-[15px] leading-[1.8] text-muted">
                  Every row below evaluates the same 1,000-example held-out
                  split (digest{" "}
                  <code className="font-mono text-xs text-accent-light">
                    cf1baeb44f3774af
                  </code>
                  ). Each run name links to its committed JSON report.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {highlights.map((metric) => (
                    <div
                      key={metric.label}
                      className="border border-border/60 bg-surface p-5"
                    >
                      <div className="font-display text-xl text-foreground">
                        {metric.value}
                      </div>
                      <div className="mt-2 text-[10px] font-semibold tracking-[0.12em] text-accent">
                        {metric.label}
                      </div>
                      <p className="mt-2 text-xs leading-[1.6] text-subtle">
                        {metric.note}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 overflow-x-auto border border-border/60 bg-surface">
                  <table className="w-full min-w-[820px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-border/60 text-[10px] font-semibold tracking-[0.12em] text-subtle">
                        <th className="px-5 py-4 font-semibold">RUN</th>
                        <th className="px-4 py-4 font-semibold">BACKEND</th>
                        <th className="px-4 py-4 text-right font-semibold">N</th>
                        <th className="px-4 py-4 text-right font-semibold">
                          ACCURACY
                        </th>
                        <th className="px-4 py-4 text-right font-semibold">
                          MACRO F1
                        </th>
                        <th className="px-4 py-4 text-right font-semibold">
                          P95 MS
                        </th>
                        <th className="px-4 py-4 text-right font-semibold">
                          P99 MS
                        </th>
                        <th className="px-5 py-4 text-right font-semibold">
                          TOK/S
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {evalRows.map((row) => (
                        <tr
                          key={row.run}
                          className="border-b border-border/40 last:border-b-0"
                        >
                          <td className="px-5 py-4 font-medium text-foreground">
                            {row.report ? (
                              <a
                                href={sovereignAiEvalReportUrl(row.report)}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 text-accent transition-opacity hover:opacity-80"
                              >
                                {row.run}
                                <span className="text-[10px]">↗</span>
                              </a>
                            ) : (
                              <span>{row.run}</span>
                            )}
                          </td>
                          <td className="px-4 py-4 text-xs text-muted">
                            {row.backend}
                          </td>
                          <td className="px-4 py-4 text-right font-mono text-xs text-muted">
                            {row.n}
                          </td>
                          <td className="px-4 py-4 text-right font-mono text-xs text-foreground">
                            {row.accuracy}
                          </td>
                          <td className="px-4 py-4 text-right font-mono text-xs text-foreground">
                            {row.macroF1}
                          </td>
                          <td className="px-4 py-4 text-right font-mono text-xs text-muted">
                            {row.p95}
                          </td>
                          <td className="px-4 py-4 text-right font-mono text-xs text-muted">
                            {row.p99}
                          </td>
                          <td className="px-5 py-4 text-right font-mono text-xs text-muted">
                            {row.tok}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="mt-4 max-w-3xl text-xs leading-[1.8] text-subtle">
                  The majority reference (always “yes”) is computed in the{" "}
                  <a
                    href={sovereignAiEvalReportUrl(
                      "20261223T065026Z_train-lora-r8-2k.json",
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="text-accent hover:underline"
                  >
                    training report
                  </a>
                  , not a model run. The base, LoRA and int8 rows were all
                  measured on the same CPU-only machine.
                </p>

                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  <div className="border border-border/60 bg-surface p-6">
                    <span className="text-[10px] font-semibold tracking-[0.14em] text-accent">
                      LORA · WHAT CHANGED
                    </span>
                    <p className="mt-3 text-[13px] leading-[1.8] text-muted">
                      Accuracy rose 0.155 → 0.655 and macro F1 0.1234 → 0.419
                      on the frozen eval set, above the always-“yes” majority
                      baseline (0.552 / 0.237). The base model predicted “maybe”
                      on 930 of 1,000 eval examples, so most of the gain is
                      format recovery rather than new biomedical knowledge. With
                      no “maybe” examples in training (41,731 yes / 3,269 no),
                      maybe recall is zero by construction and macro F1 is
                      capped at 0.667.
                    </p>
                  </div>

                  <div className="border border-border/60 bg-surface p-6">
                    <span className="text-[10px] font-semibold tracking-[0.14em] text-accent">
                      INT8 · SPEED AND SIZE, NOT QUALITY
                    </span>
                    <p className="mt-3 text-[13px] leading-[1.8] text-muted">
                      On the base model, int8 dynamic quantization moved p95
                      latency 1,736 → 1,057 ms (1.64× faster), p99 2,043 →
                      1,183 ms (1.73×), throughput 5.83 → 9.83 tok/s (1.69×) and
                      the state dict 1.52 GB → 1.22 GB (0.80×). Measured
                      accuracy also rose 0.155 → 0.425, but with 207 unknown
                      answers that is an output-distribution shift, not a
                      capability gain. Quantized + adapter is rejected by the
                      backend by design.
                    </p>
                  </div>
                </div>

                <p className="mt-5 max-w-3xl text-xs leading-[1.8] text-subtle">
                  Latency was measured with CPU PyTorch on one machine. The
                  standalone base run reported p95 1,905 ms while the benchmark's
                  fp32 leg reported 1,736 ms, so treat millisecond deltas as
                  run-specific rather than production guarantees.
                </p>
              </section>

              {/* Findings */}
              <section
                id="findings"
                className="mt-20 scroll-mt-28 border-t border-border/50 pt-16"
              >
                <span className="text-xs font-semibold tracking-[0.14em] text-accent">
                  05 — WHAT SURPRISED ME
                </span>

                <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-foreground md:text-4xl">
                  The metrics said less
                  <br />
                  than they first appeared to.
                </h2>

                <div className="mt-10 grid gap-4 md:grid-cols-2">
                  {findings.map((item) => (
                    <div
                      key={item.title}
                      className="border border-border/60 bg-surface p-6"
                    >
                      <h3 className="font-display text-base text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[13px] leading-[1.75] text-muted">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Limitations */}
              <section
                id="limitations"
                className="mt-20 scroll-mt-28 border-t border-border/50 pt-16"
              >
                <span className="text-xs font-semibold tracking-[0.14em] text-accent">
                  06 — LIMITATIONS
                </span>

                <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-foreground md:text-4xl">
                  What these numbers
                  <br />
                  do not prove.
                </h2>

                <div className="mt-10 grid gap-4 md:grid-cols-2">
                  {limitations.map((item) => (
                    <div
                      key={item.title}
                      className="border border-border/60 bg-surface p-6"
                    >
                      <h3 className="font-display text-base text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[13px] leading-[1.75] text-muted">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Try it */}
              <section
                id="try-it"
                className="mt-20 scroll-mt-28 border-t border-border/50 pt-16"
              >
                <span className="text-xs font-semibold tracking-[0.14em] text-accent">
                  07 — TRY IT LOCALLY
                </span>

                <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-foreground md:text-4xl">
                  Clone it and run
                  <br />
                  the evidence yourself.
                </h2>

                <p className="mt-6 max-w-3xl text-[15px] leading-[1.8] text-muted">
                  The test suite and dummy eval need no downloads and no model
                  weights. The loopback serve step assumes the local{" "}
                  <code className="font-mono text-xs text-accent-light">
                    models/
                  </code>{" "}
                  cache exists. The README covers creating the virtual
                  environment, installing CPU torch from the PyTorch index and
                  the full POST body for{" "}
                  <code className="font-mono text-xs text-accent-light">
                    /answer
                  </code>
                  .
                </p>

                <div className="mt-8 overflow-x-auto border border-border/60 bg-surface p-5 md:p-6">
                  <pre className="font-mono text-xs leading-[1.9] text-muted">
                    <code>{tryCommands}</code>
                  </pre>
                </div>

                <p className="mt-4 max-w-3xl text-xs leading-[1.8] text-subtle">
                  Commands are PowerShell 5.1-safe. The README uses{" "}
                  <code className="font-mono text-[10px] text-accent-light">
                    Invoke-RestMethod
                  </code>{" "}
                  instead of{" "}
                  <code className="font-mono text-[10px] text-accent-light">
                    curl.exe -d
                  </code>{" "}
                  because PowerShell 5.1 strips quotes from single-quoted JSON.
                </p>
              </section>

              {/* Next steps */}
              <section
                id="next"
                className="mt-20 scroll-mt-28 border-t border-border/50 pt-16"
              >
                <span className="text-xs font-semibold tracking-[0.14em] text-accent">
                  08 — NEXT STEPS
                </span>

                <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-foreground md:text-4xl">
                  What would make the
                  <br />
                  claims stronger.
                </h2>

                <div className="mt-10 grid gap-4 md:grid-cols-2">
                  {nextSteps.map((item) => (
                    <div
                      key={item.title}
                      className="border border-border/60 bg-surface p-6"
                    >
                      <h3 className="font-display text-base text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[13px] leading-[1.75] text-muted">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Links */}
              <div className="mt-24 flex flex-wrap gap-4 border-t border-border/50 pt-10">
                <a
                  href={SOVEREIGN_AI_REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm text-muted transition-colors hover:border-accent hover:text-foreground"
                >
                  View Project Folder
                  <span>↗</span>
                </a>

                <a
                  href={SOVEREIGN_AI_README_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm text-muted transition-colors hover:border-accent hover:text-foreground"
                >
                  Read the README
                  <span>↗</span>
                </a>

                <a
                  href={SOVEREIGN_AI_EVAL_RUNS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm text-muted transition-colors hover:border-accent hover:text-foreground"
                >
                  View Eval Reports
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export default SovereignAiCaseStudy;
