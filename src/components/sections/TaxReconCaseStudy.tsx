import Container from "../ui/Container";
import CaseStudyNavbar from "../layout/CaseStudyNavbar";
import {
  TAXRECON_DEMO_URL,
  TAXRECON_EVAL_REPORT_URL,
  TAXRECON_LIVE_URL,
  TAXRECON_RECONCILE_URL,
  TAXRECON_REPO_URL,
} from "../../data/projectLinks";

const shipped = [
  {
    title: "Purchase-register parsers",
    text: "CSV and XLSX register ingestion with header aliasing, row caps and ingest error envelopes, so a malformed file produces a coded JSON error rather than a stack trace.",
  },
  {
    title: "GSTR-2B parser",
    text: "JSON ingestion for b2b invoices and cdnr notes, with line-level normalization into the same internal shape the register produces.",
  },
  {
    title: "Deterministic matching T0–T2",
    text: "Exact invoice-key match (T0), key-variant match (T1) and fuzzy match (T2), with confidence, bucket, explanation and flags kept with every row.",
  },
  {
    title: "Reviewable ledger",
    text: "Every line lands in a bucket — matched, matched-with-diff, open, missing, ambiguous, or RCM-excluded — with a side-by-side evidence panel showing source rows, scores and tax-head differences.",
  },
  {
    title: "Exports and metrics",
    text: "Flagged-CSV and JSON exports, a synthetic October 2026 demo ledger, and read-only eval metrics generated from the committed report, not hand-typed.",
  },
  {
    title: "Upload workspace",
    text: "A multipart upload endpoint (5 MB per file) runs the same engine synchronously and returns the full reconciliation; nothing is stored.",
  },
];

const measured = [
  {
    value: "39 / 39",
    label: "Expected pairs matched",
    note: "50 synthetic gold cases, measured 2026-12-28",
  },
  {
    value: "1.0",
    label: "Precision & recall",
    note: "0 false matches · gate PASS (≥0.995 / ≥0.97 / ≤0)",
  },
  {
    value: "19",
    label: "Rows in the demo ledger",
    note: "15 register × 13 GSTR-2B → 12 exceptions",
  },
  {
    value: "55",
    label: "Backend unit tests",
    note: "CI + eval gate + gold-set validator",
  },
];

const notShipped = [
  {
    title: "LLM diagnosis",
    text: "No model is called. The diagnosis layer is not built, so nothing here is described as model work. Shipping an unmeasured LLM layer would be a claim I would rather not make.",
  },
  {
    title: "Persistence and auth",
    text: "Uploads are processed in memory for a single response. There is no database, login, stored upload, audit trail or rate limiter.",
  },
  {
    title: "T3+ capabilities",
    text: "No GSTR-2B Excel ingestion, no carry-forward matching, no IMS actions, no PDF bill parsing, no statutory deadline or interest calculation.",
  },
  {
    title: "Production-scale evidence",
    text: "The eval gate uses a small synthetic gold set (39 expected pairs). It checks execution contracts for matching T0–T2 — not tax correctness, real-client accuracy or production latency.",
  },
];

const nextSteps = [
  {
    title: "Diagnosis gold set, then diagnosis",
    text: "Write and validate a diagnosis gold set before any LLM layer ships. The same eval discipline — a committed report, a gate and a committed expected set — applies to the diagnosis work as it does to matching.",
  },
  {
    title: "Real-file validation",
    text: "Run the engine on real (anonymized) registers and GSTR-2B exports, and only then claim real-file accuracy. The current numbers are synthetic.",
  },
  {
    title: "Latency and cold-start notes",
    text: "Add serverless latency evidence: cold start, upload latency and small-payload round-trip time on the current Vercel profile, published before any performance claims are made.",
  },
  {
    title: "Durable edition",
    text: "The self-hosted edition (Render/Neon/GHCR) remains the production-shaped path in the plan. The hosted demo deliberately does not pretend to be it.",
  },
];

function TaxReconCaseStudy() {
  return (
    <>
      <CaseStudyNavbar projectName="TAXRECON" githubUrl={TAXRECON_REPO_URL} />

      <section
        id="case-study"
        className="relative overflow-hidden border-t border-border/40 py-28 lg:py-36"
      >
        <Container>
          {/* Back / Eyebrow */}
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-8 bg-accent" />

            <span className="text-xs font-semibold tracking-[0.16em] text-accent">
              CASE STUDY · 04
            </span>
          </div>

          {/* Hero */}
          <div className="max-w-4xl">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-accent/30 bg-accent/5 px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-accent">
                RECONCILIATION ENGINE
              </span>

              <span className="text-xs tracking-[0.1em] text-subtle">
                DETERMINISTIC · LIVE DEMO
              </span>
            </div>

            <h1 className="font-display text-5xl font-medium leading-[1.08] tracking-[-0.035em] text-foreground md:text-7xl">
              TaxRecon.
              <br />
              <span className="text-accent">Shows its work.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-[1.7] text-muted">
              A deterministic GST input tax credit reconciliation that puts
              every line into a reviewable bucket — with the rule, the score,
              the flags and the raw source rows behind each decision. No model
              is called. The engine shows its work instead.
            </p>
          </div>

          {/* Project Metadata */}
          <div className="mt-16 grid border-y border-border/60 py-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border-border/60 py-4 sm:border-r sm:px-6 sm:first:pl-0">
              <span className="block text-[10px] font-semibold tracking-[0.14em] text-subtle">
                TYPE
              </span>
              <span className="mt-2 block text-sm text-foreground">
                Deterministic engine + eval
              </span>
            </div>

            <div className="border-border/60 py-4 sm:px-6 lg:border-r">
              <span className="block text-[10px] font-semibold tracking-[0.14em] text-subtle">
                STACK
              </span>
              <span className="mt-2 block text-sm text-foreground">
                Python · FastAPI · React · Vercel
              </span>
            </div>

            <div className="border-border/60 py-4 sm:border-r sm:px-6">
              <span className="block text-[10px] font-semibold tracking-[0.14em] text-subtle">
                EVIDENCE
              </span>
              <span className="mt-2 block text-sm text-foreground">
                Eval gate + committed report
              </span>
            </div>

            <div className="py-4 sm:px-6">
              <span className="block text-[10px] font-semibold tracking-[0.14em] text-subtle">
                STATUS
              </span>
              <span className="mt-2 flex items-center gap-2 text-sm text-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Engine-only demo · Live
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
                  <a href="#live" className="text-muted hover:text-accent">
                    What Is Live
                  </a>
                  <a href="#measured" className="text-muted hover:text-accent">
                    Measured
                  </a>
                  <a href="#evidence" className="text-muted hover:text-accent">
                    Evidence &amp; CI
                  </a>
                  <a href="#not-shipped" className="text-muted hover:text-accent">
                    What This Is Not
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
                  GST credit reconciliation
                  <br />
                  is easy to demo and hard to trust.
                </h2>

                <p className="mt-6 max-w-3xl text-[15px] leading-[1.8] text-muted">
                  A purchase register and a GSTR-2B export almost never line up.
                  Small differences — a key variant, a fuzzy invoice match, a
                  tax-head mismatch — decide whether an ITC claim is reviewable
                  or dismissible. The tempting shortcut is an LLM layer that
                  diagnoses the mismatch in free text. That would be an
                  unmeasured claim, because no diagnosis gold set exists yet.
                </p>

                <div className="mt-8 border-l border-accent/60 pl-6">
                  <span className="text-xs font-semibold tracking-[0.14em] text-accent">
                    THE ENGINE-FIRST RULE
                  </span>
                  <p className="mt-3 max-w-2xl text-[15px] leading-[1.7] text-muted">
                    Match, explain and flag with deterministic rules first. A
                    model is only added once the evidence exists to evaluate it
                    against — and TaxRecon ships no model today.
                  </p>
                </div>
              </section>

              {/* Live */}
              <section id="live" className="mt-20 scroll-mt-28 border-t border-border/50 pt-16">
                <span className="text-xs font-semibold tracking-[0.14em] text-accent">
                  02 — WHAT IS LIVE
                </span>

                <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-foreground md:text-4xl">
                  A real pipeline in a
                  <br />
                  stateless demo.
                </h2>

                <p className="mt-6 max-w-3xl text-[15px] leading-[1.8] text-muted">
                  The hosted build is a static React SPA plus one stateless
                  Python Vercel Function (<code className="font-mono text-xs text-accent-light">api/index.py</code>) running
                  the same FastAPI engine as the repo. Uploads and the synthetic
                  demo both go through the same parse → match → explain
                  pipeline, in memory, per request.
                </p>

                <div className="mt-8 grid gap-3 md:grid-cols-2">
                  {shipped.map((item) => (
                    <div
                      key={item.title}
                      className="border border-border/60 bg-surface p-6 transition-colors hover:border-accent/40"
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

              {/* Measured */}
              <section id="measured" className="mt-20 scroll-mt-28 border-t border-border/50 pt-16">
                <span className="text-xs font-semibold tracking-[0.14em] text-accent">
                  03 — MEASURED
                </span>

                <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-foreground md:text-4xl">
                  Every number from
                  <br />
                  a committed report.
                </h2>

                <p className="mt-6 max-w-3xl text-[15px] leading-[1.8] text-muted">
                  The landing page reads its metrics from{" "}
                  <code className="font-mono text-xs text-accent-light">/api/v1/showcase/metrics</code>,
                  which is generated from the committed eval report — never
                  hand-typed. The headline numbers come from one committed
                  report (measured 2026-12-28).
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {measured.map((metric) => (
                    <div
                      key={metric.label}
                      className="border border-border/60 bg-surface p-5"
                    >
                      <div className="font-display text-2xl text-foreground">
                        {metric.value}
                      </div>
                      <div className="mt-2 text-[10px] font-semibold tracking-[0.14em] text-accent">
                        {metric.label.toUpperCase()}
                      </div>
                      <p className="mt-2 text-xs leading-[1.6] text-subtle">
                        {metric.note}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 border border-accent/30 bg-accent/[0.03] p-7">
                  <span className="text-[10px] font-semibold tracking-[0.14em] text-accent">
                    SYNTHETIC DEMO LEDGER (2026-10)
                  </span>
                  <p className="mt-3 max-w-3xl text-[15px] leading-[1.8] text-muted">
                    15 register lines and 13 GSTR-2B lines reconcile into 19
                    rows: 7 matched, 2 matched with a tax-head diff, 3 open, 3
                    missing in register, 3 ambiguous, 1 RCM-excluded — 12
                    exceptions, ₹89,498.00 taxable value eligible in this pass,
                    with ₹41,500.00 of unmatched register taxable and ₹24,700.00
                    of GSTR-2B-only taxable not eligible. Every number is
                    recomputed from the fixtures at request time.
                  </p>
                </div>

                <p className="mt-5 max-w-3xl text-[13px] leading-[1.8] text-subtle">
                  The eval gate is a synthetic match check on execution
                  contracts (T0–T2), not a tax-correctness or real-client
                  metric. It does not cover diagnosis — the layer that does
                  not exist yet.
                </p>
              </section>

              {/* Evidence */}
              <section id="evidence" className="mt-20 scroll-mt-28 border-t border-border/50 pt-16">
                <span className="text-xs font-semibold tracking-[0.14em] text-accent">
                  04 — EVIDENCE &amp; CI
                </span>

                <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-foreground md:text-4xl">
                  Same standard
                  <br />
                  as the rest of the repo.
                </h2>

                <p className="mt-6 max-w-3xl text-[15px] leading-[1.8] text-muted">
                  The hosted demo is kept behind the same checks the repo runs.
                  CI (GitHub Actions) runs ruff (check + format), strict mypy
                  (26 files), pytest (55), the gold-set validator, the eval gate
                  and the docs check on every push; the frontend gates on lint,
                  typecheck and a production build.
                </p>

                <div className="mt-8 grid gap-3 md:grid-cols-2">
                  <div className="border border-border/60 bg-surface p-6">
                    <span className="text-[10px] font-semibold tracking-[0.14em] text-accent">
                      ACCESSIBILITY
                    </span>
                    <p className="mt-3 text-[13px] leading-[1.8] text-muted">
                      axe-core (wcag2a/aa, wcag21aa, wcag22aa, best-practice)
                      reports 0 violations across landing, demo, detail,
                      reconcile and 404 routes — desktop and mobile. The
                      evidence panel is a focus-managed landmark: opening moves
                      focus to it, closing returns focus to the triggering row.
                    </p>
                  </div>
                  <div className="border border-border/60 bg-surface p-6">
                    <span className="text-[10px] font-semibold tracking-[0.14em] text-accent">
                      RESPONSIVE &amp; ACCESSIBLE
                    </span>
                    <p className="mt-3 text-[13px] leading-[1.8] text-muted">
                      The desktop table becomes mobile cards below 900px; the
                      header keeps the brand and nav inside 320px widths. The
                      width sweep 320/360/390/1280 finds no horizontal overflow
                      on any page.
                    </p>
                  </div>
                </div>
              </section>

              {/* Not shipped */}
              <section id="not-shipped" className="mt-20 scroll-mt-28 border-t border-border/50 pt-16">
                <span className="text-xs font-semibold tracking-[0.14em] text-accent">
                  05 — WHAT THIS IS NOT
                </span>

                <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-foreground md:text-4xl">
                  The honest line
                  <br />
                  between demo and product.
                </h2>

                <div className="mt-10 grid gap-4 md:grid-cols-2">
                  {notShipped.map((item) => (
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

                <p className="mt-6 max-w-3xl text-xs leading-[1.8] text-subtle">
                  TaxRecon is an engine-only, pre-alpha demo and not tax or
                  legal advice. The synthetic ledger is invented data — its
                  parsers, matcher and explanations are the same code paths used
                  for uploads.
                </p>
              </section>

              {/* Next steps */}
              <section id="next" className="mt-20 scroll-mt-28 border-t border-border/50 pt-16">
                <span className="text-xs font-semibold tracking-[0.14em] text-accent">
                  06 — NEXT STEPS
                </span>

                <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-foreground md:text-4xl">
                  The path from
                  <br />
                  demo to durable product.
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
                  href={TAXRECON_LIVE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-accent/50 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  Live demo
                  <span>↗</span>
                </a>

                <a
                  href={TAXRECON_DEMO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm text-muted transition-colors hover:border-accent hover:text-foreground"
                >
                  Demo ledger
                  <span>↗</span>
                </a>

                <a
                  href={TAXRECON_RECONCILE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm text-muted transition-colors hover:border-accent hover:text-foreground"
                >
                  Reconcile your own files
                  <span>↗</span>
                </a>

                <a
                  href={TAXRECON_REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm text-muted transition-colors hover:border-accent hover:text-foreground"
                >
                  View repository
                  <span>↗</span>
                </a>

                <a
                  href={TAXRECON_EVAL_REPORT_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm text-muted transition-colors hover:border-accent hover:text-foreground"
                >
                  Eval report (JSON)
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

export default TaxReconCaseStudy;
