"use client";

import { useState } from "react";
import Link from "next/link";
import { reconcile } from "@/lib/engine";
import { demoInput } from "@/lib/demoData";

/**
 * OWNER AUDIT — Source C. Count full bags, weigh partials, attach photos.
 * When the owner hits "Run reconciliation", the engine computes A − C and
 * checks issuance against the derated biological baseline (B).
 */

type Stage = "count" | "weigh" | "photos" | "result";

const fmt = (n: number, d = 0) =>
  n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

export default function AuditPage() {
  const [stage, setStage] = useState<Stage>("count");
  const [bags, setBags] = useState(6);
  const [partial, setPartial] = useState(26);
  const [photos, setPhotos] = useState<string[]>([]);
  const [report, setReport] = useState<ReturnType<typeof reconcile> | null>(null);

  const allPhotos = ["store panorama", "scale display", "ledger page", "feeder trays"];
  const togglePhoto = (p: string) =>
    setPhotos((cur) => (cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p]));

  const run = () => {
    const input = demoInput();
    input.audit = { ...input.audit, fullBagsCounted: bags, partialWeighedKg: partial };
    setReport(reconcile(input));
    setStage("result");
  };

  const canRun = photos.length >= 2;

  return (
    <div className="fg-anim mx-auto max-w-2xl space-y-5">
      <div>
        <p className="text-xs font-bold tracking-[0.2em] text-stone-500">SOURCE C · OWNER AUDIT</p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#1a3c2a] sm:text-3xl">
          The unannounced count
        </h1>
        <p className="mt-1 text-sm text-stone-500">
          Day 24 · grower phase · prompted by the system — the worker was not told in advance. Photos are the
          proof, not anyone&apos;s word.
        </p>
      </div>

      {/* stage tabs */}
      <div className="flex items-center gap-2 text-xs font-bold">
        {(["count", "weigh", "photos"] as Stage[]).map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <span
              className={`rounded-full px-3 py-1 capitalize ${
                stage === s ? "bg-[#a85408] text-white" : "bg-stone-200 text-stone-600"
              }`}
            >
              {i + 1}. {s}
            </span>
            {i < 2 && <span className="text-stone-400">→</span>}
          </div>
        ))}
      </div>

      {stage === "count" && (
        <div className="fg-anim rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <span className="text-5xl" role="img" aria-label="bags">🏠</span>
            <div>
              <h2 className="text-lg font-extrabold text-[#1a3c2a]">Count full bags</h2>
              <p className="text-xs text-stone-500">Sealed 50 kg bags in the store room</p>
            </div>
          </div>
          <p className="fg-mono mt-6 text-center text-7xl font-black text-[#1a3c2a]">{bags}</p>
          <div className="mt-6 grid grid-cols-4 gap-2">
            {[1, 2, 5, 10].map((n) => (
              <button
                key={n}
                onClick={() => setBags(bags + n)}
                className="fg-mono rounded-xl border border-stone-300 py-3 text-lg font-black text-[#1a3c2a] active:scale-95 active:bg-stone-100"
              >
                +{n}
              </button>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              onClick={() => setBags(Math.max(0, bags - 1))}
              className="fg-mono rounded-xl border border-stone-300 py-2.5 font-black text-stone-600 active:scale-95 active:bg-stone-100"
            >
              − 1
            </button>
            <button
              onClick={() => setBags(0)}
              className="rounded-xl border border-stone-300 py-2.5 text-sm font-bold text-stone-600 active:scale-95 active:bg-stone-100"
            >
              reset
            </button>
          </div>
          <button
            onClick={() => setStage("weigh")}
            className="mt-6 w-full rounded-xl bg-[#1a3c2a] py-3 text-sm font-extrabold text-white"
          >
            Counted {bags} bags → weigh partials
          </button>
        </div>
      )}

      {stage === "weigh" && (
        <div className="fg-anim rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <span className="text-5xl" role="img" aria-label="scale">⚖️</span>
            <div>
              <h2 className="text-lg font-extrabold text-[#1a3c2a]">Weigh the opened bag</h2>
              <p className="text-xs text-stone-500">Scale photo attached automatically (demo)</p>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={() => setPartial(Math.max(0, partial - 5))}
              className="fg-mono size-14 rounded-full border border-stone-300 text-2xl font-black text-stone-600 active:scale-95 active:bg-stone-100"
            >
              −
            </button>
            <p className="fg-mono text-6xl font-black text-[#1a3c2a]">
              {partial}
              <span className="text-2xl text-stone-400"> kg</span>
            </p>
            <button
              onClick={() => setPartial(Math.min(50, partial + 5))}
              className="fg-mono size-14 rounded-full border border-stone-300 text-2xl font-black text-stone-600 active:scale-95 active:bg-stone-100"
            >
              +
            </button>
          </div>
          <div className="mt-4 rounded-xl bg-stone-50 p-3 text-center text-xs text-stone-500">
            Audited stock so far: <b className="fg-mono text-[#1a3c2a]">{bags * 50 + partial} kg</b> ({bags} ×
            50 + {partial})
          </div>
          <button
            onClick={() => setStage("photos")}
            className="mt-6 w-full rounded-xl bg-[#1a3c2a] py-3 text-sm font-extrabold text-white"
          >
            Weighed → attach photos
          </button>
        </div>
      )}

      {stage === "photos" && (
        <div className="fg-anim rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <span className="text-5xl" role="img" aria-label="camera">📷</span>
            <div>
              <h2 className="text-lg font-extrabold text-[#1a3c2a]">Attach photos as proof</h2>
              <p className="text-xs text-stone-500">At least two — the engine cites them in the report</p>
            </div>
          </div>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {allPhotos.map((p) => {
              const on = photos.includes(p);
              return (
                <button
                  key={p}
                  onClick={() => togglePhoto(p)}
                  className={`flex items-center gap-3 rounded-xl border-2 p-3 text-left transition active:scale-[0.98] ${
                    on ? "border-emerald-500 bg-emerald-50" : "border-stone-200 bg-white"
                  }`}
                >
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-lg text-sm font-black ${
                      on ? "bg-emerald-600 text-white" : "bg-stone-100 text-stone-400"
                    }`}
                  >
                    {on ? "✓" : "＋"}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#1a3c2a]">{p}</p>
                    <p className="text-[11px] text-stone-500">demo photo stub · would be JPG from camera</p>
                  </div>
                </button>
              );
            })}
          </div>
          <button
            onClick={run}
            disabled={!canRun}
            className={`mt-6 w-full rounded-xl py-3.5 text-sm font-extrabold text-white transition ${
              canRun ? "bg-[#a85408] active:scale-[0.98]" : "cursor-not-allowed bg-stone-300"
            }`}
          >
            {canRun ? "▶ Run reconciliation" : `Attach ${2 - photos.length} more photo${2 - photos.length > 1 ? "s" : ""}`}
          </button>
        </div>
      )}

      {stage === "result" && report && (
        <div className="fg-anim space-y-4">
          <div className="rounded-2xl bg-[#1a3c2a] p-6 text-white shadow">
            <p className="text-xs font-bold tracking-[0.18em] text-emerald-200">RECONCILIATION COMPLETE</p>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-4">
              <span className="fg-mono text-5xl font-black">{fmt(report.gap.gapKg)} kg</span>
              <span className="text-sm font-semibold text-emerald-100">
                ≈ {report.gap.gapBags.toFixed(1)} bags · {fmt(report.gap.gapBdt)} BDT
              </span>
            </div>
            <div className="fg-mono mt-4 grid grid-cols-3 gap-3 text-center text-sm">
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-[10px] font-bold tracking-wide text-emerald-200">A · BOOK</p>
                <p className="mt-1 text-xl font-black">{fmt(report.gap.bookKg)} kg</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-[10px] font-bold tracking-wide text-emerald-200">C · AUDITED</p>
                <p className="mt-1 text-xl font-black">{fmt(report.gap.auditedKg)} kg</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-[10px] font-bold tracking-wide text-emerald-200">B · BIOLOGY</p>
                <p className="mt-1 text-xl font-black">
                  +{(report.biology.deviationPct * 100).toFixed(1)}%
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-emerald-50/90">
              Issuance {(report.biology.deviationPct * 100).toFixed(1)}% above the derated baseline —{" "}
              <b className="text-white">
                {report.biology.verdict === "inside" ? "inside" : "outside"} the ±
                {(report.biology.band * 100).toFixed(0)}% band
              </b>
              . The birds did not over-eat; the feed left the chain another way.
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold tracking-[0.16em] text-stone-500">EVIDENCE ATTACHED</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {photos.map((p) => (
                <span key={p} className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                  📷 {p}
                </span>
              ))}
              <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-bold text-stone-600">
                ⚖️ {bags} × 50 kg + {partial} kg
              </span>
              <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-bold text-stone-600">
                👤 auditor: owner-audit
              </span>
            </div>
            <p className="mt-3 text-sm text-stone-600">{report.nextStep}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/"
              className="flex-1 rounded-xl bg-[#1a3c2a] px-4 py-3 text-center text-sm font-extrabold text-white"
            >
              Open the full Discrepancy Report →
            </Link>
            <button
              onClick={() => {
                setStage("count");
                setReport(null);
              }}
              className="rounded-xl border border-stone-300 px-4 py-3 text-sm font-bold text-stone-600"
            >
              ↺ Re-run audit
            </button>
          </div>

          <p className="text-xs leading-relaxed text-stone-500">
            Try changing the counted bags or the weighed kilos and re-running — the gap, the BDT figure and
            the ranked causes all follow. That is the demo point: every number is deterministic arithmetic you
            can check, not a black box. (With the seeded values — 6 bags + 26 kg — you get the deck&apos;s
            numbers: 384 vs 326, gap 58 kg, 4,060 BDT.)
          </p>
        </div>
      )}
    </div>
  );
}
