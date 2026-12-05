'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { useForm, type FieldValues } from 'react-hook-form';
import type { ZodTypeAny } from 'zod';
import { useQuery } from '@/hooks/useQuery';
import type { Resource } from '@/services';
import { useToast } from '@/store/toast';
import type { Entity } from '@/types';
import { ConfirmDialog, Modal, Spinner } from '../ui';
import { DataTable, IconButton, type Column, type Filter } from './DataTable';
import { FormFields, type FieldDef } from './FormFields';

interface Props<T extends Entity> {
  title: string; noun: string; resource: Resource<T>; schema: ZodTypeAny; fields: FieldDef[]; blank: FieldValues;
  columns: Column<T>[]; searchText(row: T): string; filter?: Filter<T>;
  prepare?(values: FieldValues, existing?: T): FieldValues;
  rowActions?(row: T, update: (patch: Partial<T>) => void): ReactNode;
}

function Editor({ schema, fields, values, onSave, onCancel }: { schema: ZodTypeAny; fields: FieldDef[]; values: FieldValues; onSave(v: FieldValues): Promise<void>; onCancel(): void }) {
  const { register, control, handleSubmit, formState: { errors, isSubmitting } } = useForm<FieldValues>({ resolver: zodResolver(schema), defaultValues: values });
  return (
    <form onSubmit={handleSubmit(onSave)} noValidate className="space-y-4">
      <FormFields fields={fields} register={register} control={control} errors={errors} />
      {Object.keys(errors).length > 0 && <p role="alert" className="text-sm text-red-600">Please fix the highlighted fields.</p>}
      <div className="sticky -bottom-5 -mx-5 flex justify-end gap-2 border-t bg-white px-5 py-3">
        <button type="button" className="btn-outline" onClick={onCancel}>Cancel</button>
        <button className="btn-primary" disabled={isSubmitting}>{isSubmitting ? 'Saving…' : 'Save'}</button>
      </div>
    </form>
  );
}

/** Generic list / create / edit / delete screen used by products, categories, projects and services. */
export function ResourceManager<T extends Entity>({ title, noun, resource, schema, fields, blank, columns, searchText, filter, prepare, rowActions }: Props<T>) {
  const { data, loading, error, refetch } = useQuery(() => resource.list());
  const toast = useToast((s) => s.push);
  const [editing, setEditing] = useState<T | 'new' | null>(null);
  const [removing, setRemoving] = useState<T | null>(null);

  const run = async (action: () => Promise<unknown>, message: string) => {
    try { await action(); await refetch(); toast(message); return true; }
    catch (e) { toast(e instanceof Error ? e.message : 'Action failed', 'error'); return false; }
  };

  const save = async (values: FieldValues) => {
    const payload = (prepare ? prepare(values, editing === 'new' || !editing ? undefined : editing) : values) as Partial<T>;
    const ok = await run(
      () => (editing === 'new' ? resource.create(payload as Omit<T, 'id' | 'createdAt'>) : resource.update((editing as T).id, payload)),
      `${noun} saved`,
    );
    if (ok) setEditing(null);
  };

  return (
    <>
      <div className="mb-5 flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">{title}</h1>
        <button className="btn-primary" onClick={() => setEditing('new')}><Plus className="h-4 w-4" /> Add<span className="hidden sm:inline">{noun.toLowerCase()}</span></button>
      </div>
      {loading ? <Spinner /> : error ? <p role="alert" className="text-red-600">{error}</p> : (
        <DataTable rows={data ?? []} columns={columns} searchText={searchText} filter={filter} actions={(row) => (
          <>
            {rowActions?.(row, (patch) => void run(() => resource.update(row.id, patch), `${noun} updated`))}
            <IconButton label="Edit" onClick={() => setEditing(row)}><Pencil className="h-4 w-4" /></IconButton>
            <IconButton label="Delete" danger onClick={() => setRemoving(row)}><Trash2 className="h-4 w-4" /></IconButton>
          </>
        )} />
      )}
      <Modal open={!!editing} onClose={() => setEditing(null)} title={`${editing === 'new' ? 'New' : 'Edit'} ${noun.toLowerCase()}`} wide>
        {editing && <Editor schema={schema} fields={fields} values={editing === 'new' ? blank : { ...blank, ...editing }} onSave={save} onCancel={() => setEditing(null)} />}
      </Modal>
      <ConfirmDialog open={!!removing} title={`Delete ${noun.toLowerCase()}?`} message="This cannot be undone." onCancel={() => setRemoving(null)}
        onConfirm={() => { const r = removing!; setRemoving(null); void run(() => resource.remove(r.id), `${noun} deleted`); }} />
    </>
  );
}
