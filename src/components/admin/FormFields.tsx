'use client';
import { Plus, Trash2, Upload } from 'lucide-react';
import { useState } from 'react';
import { Controller, type Control, type FieldValues, type UseFormRegister } from 'react-hook-form';
import { api } from '@/services';
import { useToast } from '@/store/toast';
import type { Spec } from '@/types';
import { Field, Img } from '../ui';

export type FieldType = 'text' | 'textarea' | 'number' | 'price' | 'date' | 'color' | 'select' | 'toggle' | 'image' | 'images' | 'video' | 'videos' | 'specs' | 'lines';
export interface FieldDef { name: string; label: string; type?: FieldType; options?: { value: string; label: string }[]; hint?: string; section?: string }

function Uploader({ value, onChange, multiple, video }: { value: string[]; onChange(v: string[]): void; multiple: boolean; video: boolean }) {
  const toast = useToast((s) => s.push);
  const [busy, setBusy] = useState(false);
  const add = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    try {
      const urls: string[] = [];
      for (const f of Array.from(files)) urls.push(await api.media.upload(f));
      onChange(multiple ? [...value, ...urls] : urls);
    } catch (e) { toast(e instanceof Error ? e.message : 'Upload failed', 'error'); }
    setBusy(false);
  };
  return (
    <div>
      <div className="mb-2 flex flex-wrap gap-2">
        {value.map((src, i) => (
          <div key={i} className="relative h-20 w-24 overflow-hidden rounded-lg border bg-midnight">
            {video ? <video src={src} muted preload="metadata" className="h-full w-full object-cover" /> : <Img src={src} alt="" className="h-full w-full" />}
            <button type="button" aria-label="Remove file" className="absolute right-1 top-1 rounded bg-white p-1 text-red-600" onClick={() => onChange(value.filter((_, n) => n !== i))}><Trash2 className="h-3.5 w-3.5" /></button>
          </div>
        ))}
      </div>
      <label className="btn-outline btn-sm cursor-pointer">
        <Upload className="h-4 w-4" /> {busy ? 'Uploading…' : `Upload ${video ? 'video' : 'image'}`}
        <input type="file" className="sr-only" accept={video ? 'video/*' : 'image/*'} multiple={multiple} disabled={busy} onChange={(e) => { void add(e.target.files); e.target.value = ''; }} />
      </label>
    </div>
  );
}

export function FormFields({ fields, register, control, errors }: { fields: FieldDef[]; register: UseFormRegister<FieldValues>; control: Control<FieldValues>; errors: Record<string, any> }) {
  return (
    <>
      {fields.map(({ name, label, type = 'text', options, hint, section }) => {
        const error: string | undefined = errors[name]?.message ?? (errors[name] ? 'Check these entries' : undefined);
        const heading = section && <h4 className="border-b pb-1 pt-3 font-semibold">{section}</h4>;
        let input;
        if (type === 'textarea') input = <textarea rows={3} className="input" {...register(name)} />;
        else if (type === 'number') input = <input type="number" className="input" {...register(name, { valueAsNumber: true })} />;
        else if (type === 'price') input = <input type="number" className="input" {...register(name, { setValueAs: (v) => (v === '' || v == null ? null : Number(v)) })} />;
        else if (type === 'select') input = <select className="input" {...register(name)}><option value="">Select…</option>{options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>;
        else if (type === 'text' || type === 'date' || type === 'color') input = <input type={type === 'date' ? 'date' : 'text'} className="input" {...register(name)} />;

        if (input) {
          return (
            <div key={name} className="space-y-3">{heading}
              <Field label={label} error={error} hint={hint}>
                {type === 'color' ? (
                  <span className="flex gap-2">
                    <Controller name={name} control={control} render={({ field }) => <input type="color" aria-label={`${label} picker`} className="h-11 w-14 rounded border" value={field.value} onChange={field.onChange} />} />
                    {input}
                  </span>
                ) : input}
              </Field>
            </div>
          );
        }
        return (
          <div key={name} className="space-y-3">{heading}
            <Controller name={name} control={control} render={({ field: { value, onChange } }) => {
              if (type === 'toggle') return <label className="flex items-center gap-3 text-sm font-medium"><input type="checkbox" className="h-5 w-5 accent-orange" checked={!!value} onChange={(e) => onChange(e.target.checked)} /> {label}</label>;
              const specs = (value ?? []) as Spec[];
              return (
                <div>
                  <p className="mb-1.5 text-sm font-medium text-midnight">{label}</p>
                  {(type === 'images' || type === 'videos') && <Uploader multiple video={type === 'videos'} value={value ?? []} onChange={onChange} />}
                  {(type === 'image' || type === 'video') && <Uploader multiple={false} video={type === 'video'} value={value ? [value] : []} onChange={(v) => onChange(v[0] ?? '')} />}
                  {type === 'lines' && <textarea aria-label={label} rows={4} className="input" value={(value ?? []).join('\n')} onChange={(e) => onChange(e.target.value.split('\n'))} />}
                  {type === 'specs' && (
                    <div className="space-y-2">
                      {specs.map((s, i) => (
                        <div key={i} className="flex gap-2">
                          {(['label', 'value'] as const).map((k) => <input key={k} className="input" placeholder={k === 'label' ? 'Name' : 'Value'} aria-label={`Specification ${i + 1} ${k}`} value={s[k]} onChange={(e) => onChange(specs.map((x, n) => (n === i ? { ...x, [k]: e.target.value } : x)))} />)}
                          <button type="button" aria-label="Remove specification" className="p-2 text-red-600" onClick={() => onChange(specs.filter((_, n) => n !== i))}><Trash2 className="h-4 w-4" /></button>
                        </div>
                      ))}
                      <button type="button" className="btn-outline btn-sm" onClick={() => onChange([...specs, { label: '', value: '' }])}><Plus className="h-4 w-4" /> Add specification</button>
                    </div>
                  )}
                  {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
                  {error && <p role="alert" className="mt-1 text-xs font-medium text-red-600">{error}</p>}
                </div>
              );
            }} />
          </div>
        );
      })}
    </>
  );
}
