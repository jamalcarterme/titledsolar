'use client';
import { MessageCircle, Minus, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useSite } from '@/hooks/useSite';
import { waLink } from '@/lib/format';
import { PageHero } from '../layout/PageHero';

/** watts = running power, surge = start-up power as a multiple of running power, hours = typical hours a day it runs. */
interface Preset { id: string; name: string; watts: number; surge: number; hours: number; heating?: boolean; ac?: boolean }

// Typical figures. Check the label on the appliance and edit the watts if it differs.
const presets: Preset[] = [
  { id: 'ac1', name: 'Air conditioner 1 HP', watts: 900, surge: 3, hours: 8, ac: true },
  { id: 'ac15', name: 'Air conditioner 1.5 HP', watts: 1300, surge: 3, hours: 8, ac: true },
  { id: 'ac2', name: 'Air conditioner 2 HP', watts: 1800, surge: 3, hours: 8, ac: true },
  { id: 'ac3', name: 'Air conditioner 3 HP', watts: 2600, surge: 3, hours: 8, ac: true },
  { id: 'fridge', name: 'Refrigerator', watts: 150, surge: 3, hours: 10 },
  { id: 'freezer', name: 'Deep freezer', watts: 250, surge: 3, hours: 10 },
  { id: 'tv', name: 'Television', watts: 100, surge: 1, hours: 6 },
  { id: 'decoder', name: 'Decoder', watts: 25, surge: 1, hours: 6 },
  { id: 'fan', name: 'Ceiling or standing fan', watts: 70, surge: 1.5, hours: 8 },
  { id: 'bulb', name: 'LED bulb', watts: 10, surge: 1, hours: 6 },
  { id: 'laptop', name: 'Laptop', watts: 65, surge: 1, hours: 6 },
  { id: 'desktop', name: 'Desktop computer', watts: 250, surge: 1, hours: 6 },
  { id: 'router', name: 'Wi-Fi router', watts: 15, surge: 1, hours: 24 },
  { id: 'pump', name: 'Water pump 1 HP', watts: 750, surge: 3, hours: 1 },
  { id: 'wash', name: 'Washing machine', watts: 500, surge: 3, hours: 1 },
  { id: 'dispenser', name: 'Water dispenser', watts: 500, surge: 1, hours: 3 },
  { id: 'micro', name: 'Microwave', watts: 1200, surge: 1, hours: 0.5, heating: true },
  { id: 'iron', name: 'Electric iron', watts: 1000, surge: 1, hours: 0.5, heating: true },
  { id: 'kettle', name: 'Electric kettle', watts: 1500, surge: 1, hours: 0.5, heating: true },
  { id: 'cooker', name: 'Electric cooker or hot plate', watts: 2000, surge: 1, hours: 1, heating: true },
];

interface Row extends Preset { key: number; qty: number }

const SIZES = [1, 1.5, 2, 3, 3.5, 5, 6, 8, 10, 12, 15, 20]; // common inverter sizes in kVA
const POWER_FACTOR = 0.8; // inverter watts = kVA x 0.8
const BIGGEST = 10; // above this, suggest several units in parallel
const num = (v: string) => Math.max(0, Number(v) || 0);
const fmt = (n: number, d = 1) => n.toLocaleString('en-NG', { maximumFractionDigits: d });

export function LoadCalculator() {
  const { branding } = useSite();
  const [rows, setRows] = useState<Row[]>([]);
  const [backup, setBackup] = useState(8);
  const [solar, setSolar] = useState(false);
  const [custom, setCustom] = useState({ name: '', watts: '' });

  const add = (p: Preset) => setRows((r) => r.some((x) => x.id === p.id)
    ? r.map((x) => (x.id === p.id ? { ...x, qty: x.qty + 1 } : x))
    : [...r, { ...p, key: Date.now() + r.length, qty: 1 }]);
  const edit = (key: number, patch: Partial<Row>) => setRows((r) => r.map((x) => (x.key === key ? { ...x, ...patch } : x)));
  const remove = (key: number) => setRows((r) => r.filter((x) => x.key !== key));

  const result = useMemo(() => {
    const live = rows.filter((r) => r.qty > 0 && r.watts > 0);
    if (!live.length) return null;
    const running = live.reduce((t, r) => t + r.watts * r.qty, 0);
    // Motors start one at a time, so add the biggest extra start-up draw once.
    const peak = running + Math.max(...live.map((r) => r.watts * (r.surge - 1)));
    // Keep 25% spare on the running load, and stay inside the 2x surge an inverter can give for a few seconds.
    const kva = Math.max((running * 1.25) / (1000 * POWER_FACTOR), peak / (2 * 1000 * POWER_FACTOR));
    const size = SIZES.find((s) => s >= kva);
    const units = size && size <= BIGGEST ? 1 : Math.ceil(kva / BIGGEST);
    const unitSize = size && size <= BIGGEST ? size : BIGGEST;
    const volts = kva <= 1.5 ? 12 : kva <= 3.5 ? 24 : 48;
    const dailyWh = live.reduce((t, r) => t + r.watts * r.qty * r.hours, 0);
    const batteryWh = live.reduce((t, r) => t + r.watts * r.qty * Math.min(r.hours, backup), 0) / (0.8 * 0.9); // 80% usable, 90% efficient
    const panelW = dailyWh / (4.5 * 0.75); // 4.5 sun hours, 25% system losses
    return {
      live, running, peak, kva, units, unitSize, volts, dailyWh, batteryKwh: batteryWh / 1000, batteryAh: batteryWh / volts,
      panelKw: panelW / 1000, panels: Math.ceil(panelW / 550),
      heating: live.some((r) => r.heating), ac: live.some((r) => r.ac),
    };
  }, [rows, backup]);

  const summary = result && [
    'Hello Titled Solar, I used your load calculator.',
    ...result.live.map((r) => `- ${r.qty} x ${r.name} (${r.watts}W, ${r.hours}h/day)`),
    `Running load: ${fmt(result.running, 0)}W, peak: ${fmt(result.peak, 0)}W`,
    `Estimate: ${result.units} x ${result.unitSize}kVA inverter (${result.volts}V), about ${fmt(result.batteryKwh)}kWh battery for ${backup}h backup`,
    solar ? `Solar: about ${result.panels} x 550W panels` : '',
    'Please advise and send me a quote.',
  ].filter(Boolean).join('\n');

  return (
    <>
      <PageHero eyebrow="Free tool" title="Inverter load calculator" text="Add what you want to power, air conditioners included, and see the inverter size and battery you are likely to need." />
      <div className="wrap grid gap-10 py-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="mb-3 text-xl font-bold">1. Tap the appliances you want to power</h2>
          <div className="flex flex-wrap gap-2">
            {presets.map((p) => <button key={p.id} type="button" onClick={() => add(p)} className="btn-outline btn-sm"><Plus className="h-3.5 w-3.5" />{p.name}</button>)}
          </div>
          <form className="mt-4 flex flex-wrap items-end gap-2" onSubmit={(e) => {
            e.preventDefault();
            const watts = num(custom.watts);
            if (!custom.name.trim() || !watts) return;
            add({ id: `c${Date.now()}`, name: custom.name.trim(), watts, surge: 1, hours: 4 });
            setCustom({ name: '', watts: '' });
          }}>
            <label className="text-sm">Other appliance<input className="input mt-1" value={custom.name} onChange={(e) => setCustom({ ...custom, name: e.target.value })} placeholder="e.g. Blender" /></label>
            <label className="w-28 text-sm">Watts<input className="input mt-1" inputMode="numeric" value={custom.watts} onChange={(e) => setCustom({ ...custom, watts: e.target.value })} placeholder="400" /></label>
            <button className="btn-navy btn-sm">Add</button>
          </form>

          <h2 className="mb-3 mt-10 text-xl font-bold">2. Check the numbers</h2>
          {!rows.length && <p className="rounded-xl bg-mist p-5">Nothing added yet. Tap an appliance above to start.</p>}
          <ul className="space-y-3">
            {rows.map((r) => (
              <li key={r.key} className="rounded-xl border p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-semibold text-midnight">{r.name}</p>
                  <button type="button" onClick={() => remove(r.key)} aria-label={`Remove ${r.name}`} className="text-slate-500 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-3 text-sm">
                  <div>
                    <span className="block">Quantity</span>
                    <div className="mt-1 flex items-center gap-1">
                      <button type="button" aria-label="Less" className="rounded border p-2" onClick={() => edit(r.key, { qty: Math.max(0, r.qty - 1) })}><Minus className="h-3.5 w-3.5" /></button>
                      <span className="w-6 text-center font-semibold">{r.qty}</span>
                      <button type="button" aria-label="More" className="rounded border p-2" onClick={() => edit(r.key, { qty: r.qty + 1 })}><Plus className="h-3.5 w-3.5" /></button>
                    </div>
                  </div>
                  <label>Watts each<input className="input mt-1" inputMode="numeric" value={r.watts || ''} placeholder="0" onChange={(e) => edit(r.key, { watts: num(e.target.value) })} /></label>
                  <label>Hours a day<input className="input mt-1" inputMode="decimal" value={r.hours || ''} placeholder="0" onChange={(e) => edit(r.key, { hours: Math.min(24, num(e.target.value)) })} /></label>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-slate-600">Watts are typical values. Check the label on your appliance and change it if different. For a fridge or freezer, count the hours the compressor actually runs, usually 8 to 10 a day.</p>

          <h2 className="mb-3 mt-10 text-xl font-bold">3. Backup time</h2>
          <label className="block text-sm">How many hours should the battery carry the load? (for example, your usual daily outage)
            <input type="range" min={1} max={24} value={backup} onChange={(e) => setBackup(Number(e.target.value))} className="mt-2 block w-full accent-orange" />
            <span className="font-semibold text-midnight">{backup} hours</span>
          </label>
          <label className="mt-4 flex items-center gap-2 text-sm"><input type="checkbox" checked={solar} onChange={(e) => setSolar(e.target.checked)} className="h-4 w-4 accent-orange" /> I also want solar panels to recharge the batteries</label>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl bg-midnight p-6 text-white">
            <h2 className="text-xl font-bold !text-white">Your estimate</h2>
            {!result ? <p className="mt-3 text-slate-300">Your result appears here once you add an appliance.</p> : (
              <div aria-live="polite">
                <p className="mt-4 text-sm text-slate-300">Recommended inverter</p>
                <p className="font-head text-3xl font-bold text-sun">{result.units} × {result.unitSize} kVA</p>
                <p className="text-sm text-slate-300">{result.units > 1 ? 'Units connected in parallel. ' : ''}{result.volts}V system</p>
                <dl className="mt-5 space-y-3 border-t border-white/15 pt-4 text-sm">
                  <div className="flex justify-between gap-4"><dt>Running load</dt><dd className="font-semibold">{fmt(result.running, 0)} W</dd></div>
                  <div className="flex justify-between gap-4"><dt>Peak when motors start</dt><dd className="font-semibold">{fmt(result.peak, 0)} W</dd></div>
                  <div className="flex justify-between gap-4"><dt>Energy used a day</dt><dd className="font-semibold">{fmt(result.dailyWh / 1000)} kWh</dd></div>
                  <div className="flex justify-between gap-4"><dt>Battery for {backup}h backup</dt><dd className="text-right font-semibold">{fmt(result.batteryKwh)} kWh<br /><span className="font-normal text-slate-300">about {fmt(result.batteryAh, 0)} Ah at {result.volts}V</span></dd></div>
                  {solar && <div className="flex justify-between gap-4"><dt>Solar panels</dt><dd className="text-right font-semibold">{result.panels} × 550 W<br /><span className="font-normal text-slate-300">about {fmt(result.panelKw)} kW</span></dd></div>}
                </dl>
                {result.ac && <p className="mt-4 rounded-lg bg-white/10 p-3 text-sm">Air conditioners draw a large surge when they start. Inverter-type ACs start gently and can need a smaller inverter than this.</p>}
                {result.heating && <p className="mt-3 rounded-lg bg-white/10 p-3 text-sm">Kettles, irons, cookers and microwaves use a lot of power and drain batteries fast. Gas for cooking is usually cheaper than a bigger system.</p>}
                <a className="btn-primary mt-5 w-full justify-center" href={waLink(branding.whatsapp, summary || undefined)} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" /> Send this to us on WhatsApp</a>
                <Link href="/contact" className="btn-outline mt-3 w-full justify-center !border-white/40 !text-white">Request a quote</Link>
              </div>
            )}
          </div>
          <p className="mt-4 text-xs text-slate-600">This is an estimate, not a final design. It assumes everything you add can run at once, keeps 25% spare capacity and allows for motor start-up surges. Battery size assumes lithium batteries with 80% usable capacity. Solar assumes 4.5 sun hours a day. We confirm the right system after checking your appliances and site.</p>
        </aside>
      </div>
    </>
  );
}
