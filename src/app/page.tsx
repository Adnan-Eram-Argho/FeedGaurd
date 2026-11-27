import Link from "next/link";
import { reconcile } from "@/lib/engine";
import { demoInput, LEDGER, AUDIT } from "@/lib/demoData";

export const dynamic = "force-static";

const fmt = (n: number, d = 0) =>
  n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

export default function ReportPage() {
  const r = reconcile(demoInput());
  const dev = (r.biology.deviationPct * 100).toFixed(1);
  const bandPct = (r.biology.band * 100).toFixed(0);

  return (
    <div className="fg-anim space-y-6">
      {/* ---- heading ---- */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-stone-500">DISCREPANCY REPORT</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#1a3c2a] sm:text-3xl">
            {r.farm.name} — unexplained stock gap
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            {r.farm.place} · {r.farm.cycle} · audit {AUDIT.id} · {r.gap.window} · generated{" "}
            {new Date(r.generatedAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}
          </p>
        </div>
        <span className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
          synthetic demo data
        </span>
      </div>

      {/* ---- headline number ---- */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-[#1a3c2a] p-5 text-white shadow sm:col-span-2">
          <p className="text-xs font-bold tracking-[0.18em] text-emerald-200">UNEXPLAINED GAP · A − C</p>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="fg-mono text-5xl font-black tracking-tight sm:text-6xl">
              {fmt(r.gap.gapKg)} kg
            </span>
            <span className="text-sm font-semibold text-emerald-100">
              ≈ {r.gap.gapBags.toFixed(1)} bags · {fmt(r.gap.gapBdt)} BDT
            </span>
          </div>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-emerald-50/90">
            Book stock said <b className="text-white">{fmt(r.gap.bookKg)} kg</b> should be on hand; the
            owner&apos;s audit found <b className="text-white">{fmt(r.gap.auditedKg)} kg</b>. The window is{" "}
            {r.gap.window}.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-bold">
            {r.flags.map((f) => (
              <span key={f} className="rounded-full bg-white/10 px-2.5 py-1 tracking-wide text-emerald-100">
                {f}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold tracking-[0.18em] text-stone-500">STOCK A − C</p>
            <p className="fg-mono mt-2 text-2xl font-black text-[#1a3c2a]">
              {fmt(r.gap.bookKg)} <span className="text-stone-400">vs</span> {fmt(r.gap.auditedKg)} kg
            </p>
            <p className="mt-1 text-xs text-stone-500">book stock vs audited stock (day {r.gap.day})</p>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold tracking-[0.18em] text-stone-500">BIOLOGY B</p>
            <p className="fg-mono mt-2 text-2xl font-black text-[#1a3c2a]">
              +{dev}% <span className="text-stone-400">/ ±{bandPct}%</span>
            </p>
            <p className="mt-1 text-xs text-stone-500">
              issuance vs derated baseline — <b className={r.biology.verdict === "inside" ? "text-emerald-700" : "text-amber-700"}>
                {r.biology.verdict === "inside" ? "inside the band" : "outside the band"}
              </b>
            </p>
          </div>
        </div>
      </div>

      {/* ---- biology verdict strip ---- */}
      <div className="rounded-2xl border-l-4 border-[#a85408] bg-white p-5 shadow-sm">
        <p className="text-sm leading-relaxed text-stone-700">
          <b className="text-[#1a3c2a]">Reading:</b> the birds did not over-eat. Cumulative issuance ran{" "}
          <b className="fg-mono">{fmt(r.biology.issuedKg)} kg</b> against a derated biological expectation of{" "}
          <b className="fg-mono">{fmt(r.biology.baselineKg)} kg</b> for {fmt(r.biology.birds)} birds — a{" "}
          <b className="fg-mono">+{dev}%</b> deviation, inside the provisional ±{bandPct}% band. A stock gap of{" "}
          <b className="fg-mono">{fmt(r.gap.gapKg)} kg</b> with normal biology means the feed left the chain
          somewhere other than the feeders.
        </p>
      </div>

      {/* ---- ranked causes ---- */}
      <section>
        <h2 className="text-sm font-bold tracking-[0.16em] text-stone-500">RANKED LIKELY CAUSES — never names a suspect</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {r.causes.map((c) => (
            <div key={c.rank} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="grid size-7 place-items-center rounded-full bg-stone-100 text-sm font-black text-stone-600">
                  {c.rank}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    c.likelihood === "high"
                      ? "bg-red-50 text-red-700"
                      : c.likelihood === "medium"
                        ? "bg-amber-50 text-amber-700"
                        : "bg-stone-100 text-stone-600"
                  }`}
                >
                  {c.likelihood} likelihood
                </span>
              </div>
              <h3 className="mt-2.5 text-sm font-bold leading-snug text-[#1a3c2a]">{c.cause}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-stone-600">{c.why}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---- evidence chain ---- */}
      <section>
        <h2 className="text-sm font-bold tracking-[0.16em] text-stone-500">EVIDENCE CHAIN — {r.evidence.length} ITEMS</h2>
        <div className="mt-3 overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-sm">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50 text-xs font-bold tracking-wide text-stone-500">
                <th className="px-4 py-2.5">#</th>
                <th className="px-4 py-2.5">TYPE</th>
                <th className="px-4 py-2.5">ITEM</th>
                <th className="px-4 py-2.5">DETAIL</th>
                <th className="px-4 py-2.5">AUDITOR</th>
                <th className="px-4 py-2.5">TIME</th>
              </tr>
            </thead>
            <tbody>
              {r.evidence.map((e, i) => (
                <tr key={i} className="border-b border-stone-100 last:border-0">
                  <td className="px-4 py-2.5 font-bold text-stone-400">{String(i + 1).padStart(2, "0")}</td>
                  <td className="px-4 py-2.5">
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                      {e.kind}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 font-semibold text-[#1a3c2a]">{e.label}</td>
                  <td className="px-4 py-2.5 text-stone-600">{e.detail}</td>
                  <td className="px-4 py-2.5 fg-mono text-xs text-stone-500">{e.by}</td>
                  <td className="px-4 py-2.5 fg-mono text-xs text-stone-500">
                    {new Date(e.at).toLocaleString("en-GB", { dateStyle: "short", timeStyle: "short" })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ---- next step + whatsapp ---- */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-[#0d2418] p-5 text-white shadow">
          <p className="text-xs font-bold tracking-[0.18em] text-emerald-200">NEXT VERIFICATION STEP</p>
          <p className="mt-2 text-sm leading-relaxed text-emerald-50">{r.nextStep}</p>
          <p className="mt-4 text-xs text-emerald-200/70">
            The report ranks causes and proposes a verification step. It never names a suspect — evidence, not
            accusation.
          </p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-[#e8f7ec] p-5 shadow-sm">
          <p className="text-xs font-bold tracking-[0.18em] text-emerald-800">WHATSAPP SUMMARY — OWNER</p>
          <div className="mt-3 space-y-2 rounded-xl bg-white p-4 text-[13px] leading-relaxed shadow-inner">
            <div className="ml-auto w-fit max-w-full rounded-2xl rounded-tr-sm bg-[#dcf8c6] px-3.5 py-2 text-stone-800">
              🔔 FeedGuard cycle check (demo)
            </div>
            <div className="ml-auto w-fit max-w-full rounded-2xl rounded-tr-sm bg-[#dcf8c6] px-3.5 py-2 text-stone-800">
              <b>⚠ Unexplained gap: 58 kg</b> (≈1.2 bags · 4,060 BDT)
              <br />
              Days 21–24 · grower phase
              <br />
              Book 384 kg vs audited 326 kg
              <br />
              Biology +{dev}% — inside ±{bandPct}%
              <br />
              Evidence: 4 photos · 2 weigh-ins
              <br />
              Next: unannounced recount
              <br />
              <i>Synthetic demo data</i>
            </div>
            <div className="fg-mono text-right text-[10px] text-stone-400">delivered 16:41 ✓✓</div>
          </div>
        </div>
      </div>

      {/* ---- ledger table ---- */}
      <section>
        <h2 className="text-sm font-bold tracking-[0.16em] text-stone-500">
          SOURCE A — DIGITAL STOCK LEDGER · {LEDGER.length} DAYS
        </h2>
        <div className="mt-3 overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-sm">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50 text-xs font-bold tracking-wide text-stone-500">
                <th className="px-4 py-2.5">Day</th>
                <th className="px-4 py-2.5">Phase</th>
                <th className="px-4 py-2.5">Full bags issued</th>
                <th className="px-4 py-2.5">Partial kg</th>
                <th className="px-4 py-2.5">Issued kg</th>
                <th className="px-4 py-2.5">Mortality</th>
                <th className="px-4 py-2.5">Birds alive</th>
              </tr>
            </thead>
            <tbody>
              {LEDGER.map((d) => {
                const inWindow = d.day >= 21;
                return (
                  <tr
                    key={d.day}
                    className={`border-b border-stone-100 last:border-0 ${inWindow ? "bg-amber-50/60" : ""}`}
                  >
                    <td className="px-4 py-2 fg-mono font-bold text-stone-600">{d.day}</td>
                    <td className="px-4 py-2 capitalize text-stone-600">{d.phase}</td>
                    <td className="px-4 py-2 fg-mono">{d.bagsIssuedFull}</td>
                    <td className="px-4 py-2 fg-mono">{d.partialKg}</td>
                    <td className="px-4 py-2 fg-mono font-semibold">{d.bagsIssuedFull * 50 + d.partialKg}</td>
                    <td className="px-4 py-2 fg-mono text-stone-500">{d.mortality}</td>
                    <td className="px-4 py-2 fg-mono text-stone-500">{d.birdsAlive.toLocaleString()}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-stone-500">
          Days 21–24 are highlighted — the audit window. Issuance over the full 24 days totals{" "}
          <b className="fg-mono">{fmt(r.biology.issuedKg)} kg</b>.
        </p>
      </section>

      {/* ---- cross-links ---- */}
      <div className="grid gap-3 sm:grid-cols-3">
        <Link
          href="/worker"
          className="group rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition hover:border-[#1a3c2a]"
        >
          <p className="text-xs font-bold tracking-widest text-stone-400">STEP 1</p>
          <p className="mt-1 font-bold text-[#1a3c2a] group-hover:underline">Worker logs bags →</p>
          <p className="mt-0.5 text-xs text-stone-500">Bangla-first · under 30 seconds · icon-based</p>
        </Link>
        <Link
          href="/audit"
          className="group rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition hover:border-[#1a3c2a]"
        >
          <p className="text-xs font-bold tracking-widest text-stone-400">STEP 2</p>
          <p className="mt-1 font-bold text-[#1a3c2a] group-hover:underline">Owner audits stock →</p>
          <p className="mt-0.5 text-xs text-stone-500">count · weigh · photograph — unannounced</p>
        </Link>
        <Link
          href="/how-it-works"
          className="group rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition hover:border-[#1a3c2a]"
        >
          <p className="text-xs font-bold tracking-widest text-stone-400">ENGINE</p>
          <p className="mt-1 font-bold text-[#1a3c2a] group-hover:underline">How reconciliation works →</p>
          <p className="mt-0.5 text-xs text-stone-500">three sources · deterministic · explainable</p>
        </Link>
      </div>
    </div>
  );
}
