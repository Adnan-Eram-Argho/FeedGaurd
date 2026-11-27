// Seeded demo data — SYNTHETIC, clearly labeled everywhere in the UI.
// Tuned so the engine reproduces the deck numbers exactly:
// book 384 kg · audited 326 kg · gap 58 kg ≈ 1.2 bags · 4,060 BDT · +5.7% vs baseline.
import type { ReconciliationInput } from "./engine";

export const FARM = {
  id: "FG-DEMO-01",
  name: "Demo Broiler Farm",
  place: "Bogura, Bangladesh",
  cycle: "Cycle 7 · placed Nov 1, 2026",
  feedPricePerKg: 70, // BDT/kg
  bagKg: 50,
};

// Cobb-500 objectives derated for hot housing (provisional ±8% band).
export const BASELINE = {
  breed: "Cobb-500 (derated for hot housing)",
  birdsPlaced: 3000,
  cumFeedPerBird: [
    { day: 1, kg: 0.013 },
    { day: 10, kg: 0.251 },
    { day: 21, kg: 0.905 },
    { day: 24, kg: 1.155 },
    { day: 32, kg: 2.006 },
    { day: 38, kg: 2.793 },
  ],
  band: 0.08,
};

// Source A — digital stock ledger (24 days seeded; the gap window is days 21–24).
// Total issuance through day 24 = 3,580 kg (+5.7% vs derated baseline — inside the ±8% band).
export const LEDGER: ReconciliationInput["ledger"] = [
  { day: 1,  phase: "starter",  bagsIssuedFull: 1,  partialKg: 15, mortality: 12,  birdsAlive: 2988 },
  { day: 2,  phase: "starter",  bagsIssuedFull: 1,  partialKg: 20, mortality: 9,   birdsAlive: 2979 },
  { day: 3,  phase: "starter",  bagsIssuedFull: 1,  partialKg: 25, mortality: 7,   birdsAlive: 2972 },
  { day: 4,  phase: "starter",  bagsIssuedFull: 1,  partialKg: 30, mortality: 5,   birdsAlive: 2967 },
  { day: 5,  phase: "starter",  bagsIssuedFull: 1,  partialKg: 35, mortality: 4,   birdsAlive: 2963 },
  { day: 6,  phase: "starter",  bagsIssuedFull: 1,  partialKg: 40, mortality: 3,   birdsAlive: 2960 },
  { day: 7,  phase: "starter",  bagsIssuedFull: 1,  partialKg: 45, mortality: 3,   birdsAlive: 2957 },
  { day: 8,  phase: "starter",  bagsIssuedFull: 2,  partialKg: 0,  mortality: 2,   birdsAlive: 2955 },
  { day: 9,  phase: "starter",  bagsIssuedFull: 2,  partialKg: 5,  mortality: 2,   birdsAlive: 2953 },
  { day: 10, phase: "starter",  bagsIssuedFull: 2,  partialKg: 10, mortality: 2,   birdsAlive: 2951 },
  { day: 11, phase: "grower",   bagsIssuedFull: 2,  partialKg: 20, mortality: 3,   birdsAlive: 2948 },
  { day: 12, phase: "grower",   bagsIssuedFull: 2,  partialKg: 30, mortality: 2,   birdsAlive: 2946 },
  { day: 13, phase: "grower",   bagsIssuedFull: 2,  partialKg: 40, mortality: 2,   birdsAlive: 2944 },
  { day: 14, phase: "grower",   bagsIssuedFull: 3,  partialKg: 0,  mortality: 1,   birdsAlive: 2943 },
  { day: 15, phase: "grower",   bagsIssuedFull: 3,  partialKg: 10, mortality: 1,   birdsAlive: 2942 },
  { day: 16, phase: "grower",   bagsIssuedFull: 3,  partialKg: 20, mortality: 1,   birdsAlive: 2941 },
  { day: 17, phase: "grower",   bagsIssuedFull: 3,  partialKg: 30, mortality: 1,   birdsAlive: 2940 },
  { day: 18, phase: "grower",   bagsIssuedFull: 3,  partialKg: 40, mortality: 1,   birdsAlive: 2939 },
  { day: 19, phase: "grower",   bagsIssuedFull: 4,  partialKg: 0,  mortality: 1,   birdsAlive: 2938 },
  { day: 20, phase: "grower",   bagsIssuedFull: 4,  partialKg: 5,  mortality: 1,   birdsAlive: 2937 },
  // gap window: shift logs claim more issuance than reached the sheds
  { day: 21, phase: "grower",   bagsIssuedFull: 5,  partialKg: 15, mortality: 1,   birdsAlive: 2936 },
  { day: 22, phase: "grower",   bagsIssuedFull: 5,  partialKg: 15, mortality: 1,   birdsAlive: 2935 },
  { day: 23, phase: "grower",   bagsIssuedFull: 5,  partialKg: 15, mortality: 1,   birdsAlive: 2934 },
  { day: 24, phase: "grower",   bagsIssuedFull: 5,  partialKg: 15, mortality: 1,   birdsAlive: 2933 },
];

// Source C — the owner's own audit (unannounced, day 24).
// Book stock says 384 kg should be on hand; the audit finds 326 kg → gap 58 kg.
export const AUDIT: ReconciliationInput["audit"] = {
  id: "AUD-2026-1124-07",
  day: 24,
  fullBagsCounted: 6,
  partialWeighedKg: 26,
  entries: [
    { kind: "count",  label: "Full bags counted",     detail: "6 × 50 kg sealed bags, store room", by: "owner-audit", at: "2026-11-24T16:10:00+06:00" },
    { kind: "weigh",  label: "Partial bag weighed",   detail: "26.0 kg in opened bag, scale photo", by: "owner-audit", at: "2026-11-24T16:24:00+06:00" },
    { kind: "photo",  label: "Store photo",           detail: "panorama of stacked bags with count sheet", by: "owner-audit", at: "2026-11-24T16:11:00+06:00" },
    { kind: "photo",  label: "Scale photo",           detail: "partial bag on scale, display visible", by: "owner-audit", at: "2026-11-24T16:24:00+06:00" },
    { kind: "photo",  label: "Ledger-page photo",     detail: "days 21–24 shift entries, worker initials", by: "owner-audit", at: "2026-11-24T16:31:00+06:00" },
    { kind: "photo",  label: "Shed feeder photo",     detail: "feeder trays at day-24 fill level", by: "owner-audit", at: "2026-11-24T16:40:00+06:00" },
    { kind: "weigh",  label: "Second partial weigh-in", detail: "empty-bag tare re-check, scale zeroed", by: "owner-audit", at: "2026-11-24T16:26:00+06:00" },
  ],
};

export function demoInput(): ReconciliationInput {
  return { farm: FARM, ledger: LEDGER, baseline: BASELINE, audit: AUDIT };
}

// Book stock math the demo relies on (for README + sanity check):
// purchases = 79 bags × 50 + 14 = 3,964 kg
// issued (ledger, through day 24) = 3,580 kg → +5.7% vs derated baseline (inside ±8%)
// book = 3,964 − 3,580 = 384 kg
// audited = 6 × 50 + 26 = 326 kg → gap 58 kg ≈ 1.16 bags × 70 BDT = 4,060 BDT
