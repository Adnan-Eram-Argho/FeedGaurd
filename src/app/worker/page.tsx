"use client";

import { useState } from "react";
import Link from "next/link";

/**
 * WORKER APP — the daily log. Bangla-first, icon-based, under 30 seconds.
 * The count prompt is decided by the system (unannounced) — not shown here
 * until the audit day arrives; this demo shows the day-24 flow where the
 * system has just prompted a count alongside the normal log.
 */

type Step = "bags" | "partial" | "mortality" | "done";

const STEPS: { id: Step; bn: string; en: string; icon: string }[] = [
  { id: "bags", bn: "পূর্ণ বস্তা", en: "Full bags issued", icon: "🏠" },
  { id: "partial", bn: "খোলা বস্তা (কেজি)", en: "Partial bag kg", icon: "⚖️" },
  { id: "mortality", bn: "মৃত্যু", en: "Mortality", icon: "🪦" },
];

export default function WorkerPage() {
  const [step, setStep] = useState<Step>("bags");
  const [bags, setBags] = useState(5);
  const [partial, setPartial] = useState(15);
  const [mortality, setMortality] = useState(1);

  const issuedKg = bags * 50 + partial;

  return (
    <div className="fg-anim mx-auto max-w-md space-y-4">
      {/* phone frame */}
      <div className="overflow-hidden rounded-[2rem] border-[6px] border-stone-900 bg-white shadow-xl">
        {/* status bar */}
        <div className="flex items-center justify-between bg-stone-900 px-5 py-1.5 text-[10px] font-semibold text-stone-300">
          <span>৯:০০</span>
          <span className="flex items-center gap-1">
            <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[9px] font-black text-stone-900">FG</span>
            FeedGuard
          </span>
          <span>শিফট · সকাল</span>
        </div>

        {/* header */}
        <div className="bg-[#1a3c2a] px-5 py-4 text-white">
          <p className="text-[11px] font-bold tracking-widest text-emerald-200">শিফট লগ · দিন ২৪</p>
          <h1 className="bn mt-0.5 text-xl font-extrabold">আজকের খাদ্য লগ</h1>
          <p className="mt-1 text-xs text-emerald-100/80">Today&apos;s feed log · day 24 · grower</p>
        </div>

        {/* system count prompt (appears on audit day, unannounced) */}
        <div className="border-b border-amber-200 bg-amber-50 px-5 py-3">
          <p className="bn text-sm font-bold text-amber-900">🔔 গণনার নির্দেশ এসেছে</p>
          <p className="mt-0.5 text-[11px] leading-relaxed text-amber-800">
            The system has prompted a count. Proof is photos — not anyone&apos;s word. (মালিক অডিট চলছে —
            ছবি দিয়ে প্রমাণ)
          </p>
          <Link href="/audit" className="mt-1.5 inline-block text-[11px] font-bold text-amber-900 underline">
            Owner audit view →
          </Link>
        </div>

        {/* progress dots */}
        <div className="flex items-center gap-1.5 px-5 pt-4">
          {STEPS.map((s, i) => {
            const active = STEPS.findIndex((x) => x.id === step) === i;
            const done = STEPS.findIndex((x) => x.id === step) > i || step === "done";
            return (
              <div key={s.id} className="flex flex-1 items-center gap-1.5">
                <span
                  className={`grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-black ${
                    done ? "bg-emerald-600 text-white" : active ? "bg-[#a85408] text-white" : "bg-stone-200 text-stone-500"
                  }`}
                >
                  {done ? "✓" : i + 1}
                </span>
                {i < STEPS.length - 1 && (
                  <span className={`h-1 flex-1 rounded ${done ? "bg-emerald-600" : "bg-stone-200"}`} />
                )}
              </div>
            );
          })}
        </div>

        {/* step body */}
        <div className="min-h-[300px] px-5 py-4">
          {step === "done" ? (
            <div className="flex h-full flex-col items-center justify-center py-8 text-center">
              <span className="grid size-16 place-items-center rounded-full bg-emerald-100 text-3xl">✅</span>
              <p className="bn mt-4 text-lg font-extrabold text-[#1a3c2a]">লগ সম্পন্ন!</p>
              <p className="mt-1 text-xs text-stone-500">Log complete — 3 of 3 steps</p>
              <div className="fg-mono mt-4 w-full rounded-xl bg-stone-50 p-3 text-sm">
                <div className="flex justify-between py-0.5">
                  <span className="text-stone-500">Full bags</span>
                  <b>{bags}</b>
                </div>
                <div className="flex justify-between py-0.5">
                  <span className="text-stone-500">Partial</span>
                  <b>{partial} kg</b>
                </div>
                <div className="flex justify-between py-0.5">
                  <span className="text-stone-500">Mortality</span>
                  <b>{mortality}</b>
                </div>
                <div className="mt-1 flex justify-between border-t border-stone-200 pt-1.5 text-emerald-700">
                  <span className="font-semibold">Issued</span>
                  <b>{issuedKg} kg</b>
                </div>
              </div>
              <button
                onClick={() => setStep("bags")}
                className="mt-5 rounded-xl border border-stone-300 px-4 py-2 text-xs font-bold text-stone-600 hover:bg-stone-50"
              >
                ↺ আবার দেখুন (replay)
              </button>
            </div>
          ) : (
            (() => {
              const s = STEPS.find((x) => x.id === step)!;
              const value = step === "bags" ? bags : step === "partial" ? partial : mortality;
              const setValue = step === "bags" ? setBags : step === "partial" ? setPartial : setMortality;
              return (
                <div className="fg-anim flex flex-col items-center">
                  <span className="text-5xl" role="img" aria-label={s.en}>
                    {s.icon}
                  </span>
                  <h2 className="bn mt-3 text-2xl font-extrabold text-[#1a3c2a]">{s.bn}</h2>
                  <p className="text-xs text-stone-500">{s.en}</p>

                  <p className="fg-mono mt-6 text-6xl font-black text-[#1a3c2a]">{value}</p>
                  <div className="mt-6 grid w-full grid-cols-4 gap-2">
                    {[1, 5, 10, 25].map((n) => (
                      <button
                        key={n}
                        onClick={() => setValue(value + n)}
                        className="fg-mono rounded-xl border border-stone-300 bg-white py-3 text-lg font-black text-[#1a3c2a] active:scale-95 active:bg-stone-100"
                      >
                        +{n}
                      </button>
                    ))}
                  </div>
                  <div className="mt-2 grid w-full grid-cols-2 gap-2">
                    <button
                      onClick={() => setValue(Math.max(0, value - 1))}
                      className="fg-mono rounded-xl border border-stone-300 bg-white py-2.5 font-black text-stone-600 active:scale-95 active:bg-stone-100"
                    >
                      − 1
                    </button>
                    <button
                      onClick={() => setValue(0)}
                      className="rounded-xl border border-stone-300 bg-white py-2.5 text-sm font-bold text-stone-600 active:scale-95 active:bg-stone-100"
                    >
                      ০ করুন
                    </button>
                  </div>
                </div>
              );
            })()
          )}
        </div>

        {/* bottom action */}
        <div className="border-t border-stone-200 bg-stone-50 px-5 py-4">
          {step !== "done" ? (
            <button
              onClick={() => {
                const i = STEPS.findIndex((x) => x.id === step);
                setStep(i === STEPS.length - 1 ? "done" : STEPS[i + 1].id);
              }}
              className="w-full rounded-xl bg-[#1a3c2a] py-3 text-sm font-extrabold text-white active:scale-[0.98]"
            >
              পরবর্তী ধাপ →
            </button>
          ) : (
            <p className="text-center text-[11px] text-stone-500">
              প্রতি শিফটে ৩০ সেকেন্ডের কম · under 30 seconds per shift
            </p>
          )}
        </div>
      </div>

      {/* side explanation */}
      <div className="rounded-2xl border border-stone-200 bg-white p-4 text-sm leading-relaxed text-stone-600 shadow-sm">
        <p>
          <b className="text-[#1a3c2a]">Why it looks like this:</b> the worker sees Bangla first, three
          icon-steps, big tap targets — usable with wet hands in a dim feed room. The log is also the
          worker&apos;s own proof of work: it timestamps what they were given, not what they are blamed for.
        </p>
        <p className="mt-2">
          Try it: tap <b>+5</b> / <b>−1</b> and step through. In the real product this writes to Source A
          (the digital stock ledger) — the demo replays the seeded day-24 entry.
        </p>
      </div>
    </div>
  );
}
