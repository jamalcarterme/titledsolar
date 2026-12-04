'use client';
import { Search } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Empty, Pagination } from '../ui';

export interface Column<T> { header: string; cell(row: T): ReactNode }
export interface Filter<T> { label: string; options: { value: string; label: string }[]; test(row: T, value: string): boolean }

const PER_PAGE = 8;

/** Table on desktop, stacked cards on phones. */
export function DataTable<T extends { id: string }>({ rows, columns, searchText, filter, actions }: {
  rows: T[]; columns: Column<T>[]; searchText(row: T): string; filter?: Filter<T>; actions(row: T): ReactNode;
}) {
  const [q, setQ] = useState('');
  const [value, setValue] = useState('');
  const [page, setPage] = useState(1);
  const shown = rows.filter((r) => searchText(r).toLowerCase().includes(q.toLowerCase()) && (!value || !filter || filter.test(r, value)));
  const pages = Math.max(1, Math.ceil(shown.length / PER_PAGE));
  const current = Math.min(page, pages);
  const slice = shown.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  return (
    <div>
      <div className="mb-4 flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input type="search" className="input !pl-9" placeholder="Search" aria-label="Search" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
        </div>
        {filter && (
          <select className="input sm:w-52" aria-label={filter.label} value={value} onChange={(e) => { setValue(e.target.value); setPage(1); }}>
            <option value="">{filter.label}: all</option>
            {filter.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        )}
      </div>
      {slice.length === 0 ? <Empty title="Nothing to show" /> : (
        <>
          <div className="card hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b text-xs uppercase text-slate-500"><tr>{columns.map((c) => <th key={c.header} className="px-4 py-3">{c.header}</th>)}<th className="px-4 py-3 text-right">Actions</th></tr></thead>
              <tbody className="divide-y">
                {slice.map((r) => <tr key={r.id}>{columns.map((c) => <td key={c.header} className="px-4 py-3">{c.cell(r)}</td>)}<td className="px-4 py-3"><div className="flex justify-end gap-1">{actions(r)}</div></td></tr>)}
              </tbody>
            </table>
          </div>
          <ul className="space-y-3 md:hidden">
            {slice.map((r) => (
              <li key={r.id} className="card p-4">
                <dl className="space-y-1.5 text-sm">{columns.map((c) => <div key={c.header} className="flex justify-between gap-4"><dt className="text-slate-500">{c.header}</dt><dd className="min-w-0 break-words text-right">{c.cell(r)}</dd></div>)}</dl>
                <div className="mt-3 flex justify-end gap-1 border-t pt-2">{actions(r)}</div>
              </li>
            ))}
          </ul>
        </>
      )}
      <Pagination page={current} pages={pages} onChange={setPage} />
    </div>
  );
}

export const IconButton = ({ label, onClick, children, danger }: { label: string; onClick(): void; children: ReactNode; danger?: boolean }) => (
  <button type="button" title={label} aria-label={label} onClick={onClick} className={`rounded-lg p-2.5 hover:bg-mist ${danger ? 'text-red-600' : 'text-navy'}`}>{children}</button>
);
