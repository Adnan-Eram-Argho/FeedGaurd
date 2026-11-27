import Link from "next/link";

export const dynamic = "force-static";

const SOURCES = [
  {
    tag: "SOURCE A",
    title: "Digital Stock Ledger",
    body: "Book stock from the corrected stock-flow equation: purchases − issuance. This is what the farm says it has. It fails when an entry is wrong or feed leaves unrecorded.",
    chip: "no audit · no biology",
  },
  {
    tag: "SOURCE B",
    title: "Biological Baseline",
    body: "Cobb-500 objectives, derated for hot housing — how much 2,933 birds should have eaten by day 24, inside a provisional ±8% band. It fails only if the birds themselves deviate.",
    chip: "±8% band · provisional",
  },
  {
    tag: "SOURCE C",
    title: "Physical Owner Audit",
    body: "The owner's own audit: full bags counted, partials weighed, photos attached. It fails only if the counting is sloppy — which is why every number carries evidence.",
    chip: "no ledger · no model",
  },
];

export default function HowItWorks() {
  return (
    <div className="fg-anim space-y-8">
      <div>
        <p className="text-xs font-bold tracking-[0.2em] text-stone-500">HOW IT WORKS</p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#1a3c2a] sm:text-3xl">
          Three independent sources, one explainable report
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600">
          FeedGuard does not validate what users type — it checks whether the records agree with the physical
          farm and biological reality. No single source is trusted; each fails in a different way, so where
          they disagree is where you look.
        </p>
      </div>

      {/* sources */}
      <div className="grid gap-4 md:grid-cols-3">
        {SOURCES.map((s) => (
          <div key={s.tag} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <p className="text-[11px] font-black tracking-[0.16em] text-[#a85408]">{s.tag}</p>
            <h2 className="mt-1.5 text-lg font-extrabold text-[#1a3c2a]">{s.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">{s.body}</p>
            <p className="mt-3 inline-block rounded-full bg-stone-100 px-2.5 py-1 text-[11px] font-bold text-stone-600">
              {s.chip}
            </p>
          </div>
        ))}
      </div>

      {/* engine math */}
      <section className="rounded-2xl bg-[#0d2418] p-6 text-white shadow">
        <p className="text-xs font-bold tracking-[0.18em] text-emerald-200">RECONCILIATION ENGINE</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-white/5 p-4">
            <p className="fg-mono text-sm font-bold text-emerald-200">A − C → stock gap</p>
            <p className="mt-2 text-sm leading-relaxed text-emerald-50/85">
              Book stock minus audited stock, in kg and BDT. In this demo:{" "}
              <span className="fg-mono font-bold text-white">384 − 326 = 58 kg</span> ≈ 1.2 bags ≈ 4,060 BDT
              at 70 BDT/kg.
            </p>
          </div>
          <div className="rounded-xl bg-white/5 p-4">
            <p className="fg-mono text-sm font-bold text-emerald-200">B vs issuance → plausibility</p>
            <p className="mt-2 text-sm leading-relaxed text-emerald-50/85">
              Cumulative issuance vs the derated baseline for the birds alive. In this demo:{" "}
              <span className="fg-mono font-bold text-white">3,580 vs 3,388 kg = +5.7%</span> — inside the ±8%
              band, so the gap is not explained by over-eating.
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-emerald-100/80">
          Deterministic arithmetic, no trained model. Every intermediate number is shown on the report and can
          be re-derived from the ledger table by hand. When the data exists — several cycles, many farms —
          EWMA deviation detection and Isolation Forest anomaly detection arrive as later, data-gated stages.
        </p>
      </section>

      {/* flow */}
      <section>
        <h2 className="text-sm font-bold tracking-[0.16em] text-stone-500">THE FOUR-STEP LOOP</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["1", "Worker logs bags", "Under 30 seconds per shift, Bangla-first, icon-based.", "/worker"],
            ["2", "Owner audits stock", "Full bags counted, partials weighed, photos taken — unannounced.", "/audit"],
            ["3", "Engine reconciles", "Ledger, biology and audit cross-checked deterministically.", "/how-it-works"],
            ["4", "Owner gets the report", "Discrepancy report plus a WhatsApp evidence summary.", "/"],
          ].map(([n, t, d, href]) => (
            <Link
              key={n}
              href={href}
              className="group rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition hover:border-[#1a3c2a]"
            >
              <span className="grid size-8 place-items-center rounded-full bg-[#1a3c2a] text-sm font-black text-white">
                {n}
              </span>
              <p className="mt-2.5 font-bold text-[#1a3c2a] group-hover:underline">{t}</p>
              <p className="mt-1 text-xs leading-relaxed text-stone-500">{d}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* honesty box */}
      <section className="rounded-2xl border-l-4 border-[#a85408] bg-white p-5 shadow-sm">
        <h2 className="font-extrabold text-[#1a3c2a]">Honest about AI</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
          The Round 1 demo is deterministic arithmetic — no training data, no learned model. Machine-learning
          stages are data-gated, not promised: EWMA deviation detection needs farm daily logs from 1–3 cycles;
          Isolation Forest anomaly detection needs several cycles across many farms. All data on this site is
          synthetic and labeled as such on every page.
        </p>
      </section>
    </div>
  );
}
