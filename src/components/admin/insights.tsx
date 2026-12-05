'use client';
import { Download, Eye, Mail, Package, PackageCheck, PackageX, Tags, Trash2, CheckCheck } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { env } from '@/config/env';
import { useQuery } from '@/hooks/useQuery';
import { formatDate, telLink, waLink } from '@/lib/format';
import { api } from '@/services';
import { useToast } from '@/store/toast';
import type { Message } from '@/types';
import { ConfirmDialog, Modal, Spinner } from '../ui';
import { DataTable, IconButton } from './DataTable';

const Title = ({ children }: { children: string }) => <h1 className="mb-5 text-2xl font-bold">{children}</h1>;
const Sample = () => !env.useMocks ? null : <span className="rounded bg-sun/25 px-2 py-0.5 text-xs font-semibold text-midnight">Sample data</span>;

function Bars({ title, items }: { title: string; items: { label: string; value: number }[] }) {
  const max = Math.max(1, ...items.map((i) => i.value));
  return (
    <section className="card p-5">
      <div className="mb-4 flex items-center justify-between gap-2"><h2 className="font-semibold">{title}</h2><Sample /></div>
      <ul className="space-y-3">
        {items.map((i) => (
          <li key={i.label} className="text-sm">
            <div className="mb-1 flex justify-between gap-3"><span>{i.label}</span><b>{i.value}</b></div>
            <div className="h-2 rounded-full bg-soft"><div className="h-2 rounded-full bg-electric" style={{ width: `${(i.value / max) * 100}%` }} /></div>
          </li>
        ))}
      </ul>
    </section>
  );
}

const loadStats = async () => {
  const [products, categories, messages, analytics] = await Promise.all([api.products.list(), api.categories.list(), api.messages.list(), api.analytics.get()]);
  const top = analytics.topProducts.map((t) => ({ label: products.find((p) => p.id === t.id)?.name ?? 'Removed product', value: t.views }));
  return { products, categories, messages, analytics, top };
};

export function Dashboard() {
  const { data, error } = useQuery(loadStats);
  if (error) return <p role="alert" className="text-red-600">{error}</p>;
  if (!data) return <Spinner />;
  const { products, categories, messages, analytics, top } = data;
  const stats = [
    ['Total products', products.length, Package], ['Published', products.filter((p) => p.published).length, PackageCheck],
    ['Out of stock', products.filter((p) => p.availability === 'out_of_stock').length, PackageX], ['Categories', categories.length, Tags],
    [env.useMocks ? 'Product views (sample)' : 'Product views (7 days)', analytics.views.reduce((s, v) => s + v.value, 0), Eye], ['Enquiries', messages.length, Mail],
  ] as const;
  const activity = [
    ...messages.map((m) => ({ id: m.id, at: m.createdAt, text: `Enquiry from ${m.name}: ${m.subject}` })),
    ...products.map((p) => ({ id: p.id, at: p.createdAt, text: `Product added: ${p.name}` })),
  ].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 6);

  return (
    <>
      <Title>Dashboard</Title>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {stats.map(([label, value, Icon]) => (
          <div key={label} className="card p-4"><Icon className="mb-2 h-5 w-5 text-orange" /><p className="font-head text-2xl font-bold text-midnight">{value}</p><p className="text-xs text-slate-500">{label}</p></div>
        ))}
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className="card p-5">
          <h2 className="mb-3 font-semibold">Recent activity</h2>
          <ul className="divide-y text-sm">{activity.map((a) => <li key={a.id} className="py-2.5">{a.text}<span className="block text-xs text-slate-500">{formatDate(a.at)}</span></li>)}</ul>
          <Link href="/admin/messages" className="mt-3 inline-block text-sm font-semibold text-electric">View messages</Link>
        </section>
        <Bars title="Most viewed products" items={top} />
      </div>
    </>
  );
}

export function Analytics() {
  const { data, error } = useQuery(loadStats);
  if (error) return <p role="alert" className="text-red-600">{error}</p>;
  if (!data) return <Spinner />;
  return (
    <>
      <Title>Analytics</Title>
      <p className="-mt-3 mb-5 text-sm">{env.useMocks ? 'Illustrative figures only.' : 'Product views and enquiries recorded by your website.'}</p>
      <div className="grid gap-4 lg:grid-cols-2">
        <Bars title="Product views by day" items={data.analytics.views} />
        <Bars title="Most viewed products" items={data.top} />
        <Bars title="Enquiry actions" items={data.analytics.sources} />
      </div>
    </>
  );
}

export function Messages() {
  const { data, loading, refetch } = useQuery(() => api.messages.list());
  const toast = useToast((s) => s.push);
  const [open, setOpen] = useState<Message | null>(null);
  const [removing, setRemoving] = useState<Message | null>(null);
  const run = async (action: () => Promise<unknown>, ok?: string) => {
    try { await action(); await refetch(); if (ok) toast(ok); }
    catch (e) { toast(e instanceof Error ? e.message : 'Action failed', 'error'); }
  };
  const view = (m: Message) => { setOpen(m); if (m.status === 'new') void run(() => api.messages.update(m.id, { status: 'read' })); };
  if (loading) return <Spinner />;
  return (
    <>
      <Title>Messages</Title>
      <DataTable rows={data ?? []} searchText={(m) => `${m.name} ${m.phone} ${m.subject} ${m.body}`}
        filter={{ label: 'Status', options: ['new', 'read', 'resolved'].map((v) => ({ value: v, label: v })), test: (m, v) => m.status === v }}
        columns={[
          { header: 'From', cell: (m) => <span className={m.status === 'new' ? 'font-bold text-midnight' : ''}>{m.name}</span> },
          { header: 'Subject', cell: (m) => <button className="font-medium text-electric underline" onClick={() => view(m)}>{m.subject}</button> },
          { header: 'Type', cell: (m) => m.type }, { header: 'Status', cell: (m) => m.status }, { header: 'Date', cell: (m) => formatDate(m.createdAt) },
        ]}
        actions={(m) => (
          <>
            <IconButton label="Mark resolved" onClick={() => void run(() => api.messages.update(m.id, { status: 'resolved' }), 'Marked resolved')}><CheckCheck className="h-4 w-4" /></IconButton>
            <IconButton label="Delete" danger onClick={() => setRemoving(m)}><Trash2 className="h-4 w-4" /></IconButton>
          </>
        )} />
      <Modal open={!!open} onClose={() => setOpen(null)} title={open?.subject ?? ''}>
        {open && (
          <>
            <p className="text-sm text-slate-500">{open.name} · {open.phone}{open.email && ` · ${open.email}`}</p>
            <p className="my-4 whitespace-pre-wrap">{open.body}</p>
            <div className="flex gap-2"><a className="btn-navy" href={telLink(open.phone)}>Call</a><a className="btn-primary" target="_blank" rel="noreferrer" href={waLink(open.phone, `Hello ${open.name}, this is Titled Solar.`)}>Reply on WhatsApp</a></div>
          </>
        )}
      </Modal>
      <ConfirmDialog open={!!removing} title="Delete message?" message="This cannot be undone." onCancel={() => setRemoving(null)}
        onConfirm={() => { const m = removing!; setRemoving(null); void run(() => api.messages.remove(m.id), 'Message deleted'); }} />
    </>
  );
}

/** Customers are derived from enquiries, grouped by phone number. */
export function Customers() {
  const { data, loading } = useQuery(() => api.messages.list());
  if (loading) return <Spinner />;
  const map = new Map<string, { id: string; name: string; phone: string; email: string; count: number; last: string }>();
  for (const m of data ?? []) {
    const c = map.get(m.phone) ?? { id: m.phone, name: m.name, phone: m.phone, email: m.email, count: 0, last: m.createdAt };
    c.count += 1;
    if (m.createdAt > c.last) c.last = m.createdAt;
    map.set(m.phone, c);
  }
  const rows = Array.from(map.values());
  const exportCsv = () => {
    // Prefix formula characters so spreadsheet apps treat visitor input as text.
    const safe = (v: string | number) => `"${String(v).replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""')}"`;
    const csv = [['Name', 'Phone', 'Email', 'Enquiries'], ...rows.map((r) => [r.name, r.phone, r.email, r.count])].map((l) => l.map(safe).join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = 'customers.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  };
  return (
    <>
      <div className="mb-5 flex items-center justify-between"><h1 className="text-2xl font-bold">Customers</h1><button className="btn-outline" onClick={exportCsv} disabled={!rows.length}><Download className="h-4 w-4" /> CSV</button></div>
      <DataTable rows={rows} searchText={(c) => `${c.name} ${c.phone} ${c.email}`}
        columns={[{ header: 'Name', cell: (c) => c.name }, { header: 'Phone', cell: (c) => c.phone }, { header: 'Email', cell: (c) => c.email || '—' }, { header: 'Enquiries', cell: (c) => c.count }, { header: 'Last contact', cell: (c) => formatDate(c.last) }]}
        actions={(c) => <><a className="btn-outline btn-sm" href={telLink(c.phone)}>Call</a><a className="btn-outline btn-sm" target="_blank" rel="noreferrer" href={waLink(c.phone, `Hello ${c.name}, this is Titled Solar.`)}>WhatsApp</a></>} />
    </>
  );
}
