'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useState } from 'react';
import { useForm, type FieldValues } from 'react-hook-form';
import type { ZodTypeAny } from 'zod';
import { useQuery } from '@/hooks/useQuery';
import { useSiteStore } from '@/hooks/useSite';
import { brandingSchema, contentSchema } from '@/lib/schemas';
import { api } from '@/services';
import { useToast } from '@/store/toast';
import { Spinner } from '../ui';
import { FormFields, type FieldDef } from './FormFields';

function SingletonForm({ values, schema, groups, save }: { values: FieldValues; schema: ZodTypeAny; groups: Record<string, FieldDef[]>; save(v: FieldValues): Promise<unknown> }) {
  const toast = useToast((s) => s.push);
  const names = Object.keys(groups);
  const [tab, setTab] = useState(names[0]);
  const { register, control, handleSubmit, formState: { errors, isSubmitting } } = useForm<FieldValues>({ resolver: zodResolver(schema), defaultValues: values });
  const submit = handleSubmit(
    async (v) => {
      try { await save(v); await useSiteStore.getState().load(true); toast('Changes saved'); }
      catch (e) { toast(e instanceof Error ? e.message : 'Could not save', 'error'); }
    },
    (errs) => {
      const bad = names.find((n) => groups[n].some((f) => errs[f.name]));
      if (bad) setTab(bad);
      toast('Please fix the highlighted fields', 'error');
    },
  );
  return (
    <form onSubmit={submit} noValidate>
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1" role="tablist">
        {names.map((n) => <button key={n} type="button" role="tab" aria-selected={tab === n} onClick={() => setTab(n)} className={`${tab === n ? 'btn-navy' : 'btn-outline'} btn-sm shrink-0`}>{n}</button>)}
      </div>
      <div className="card space-y-4 p-5"><FormFields key={tab} fields={groups[tab]} register={register} control={control} errors={errors} /></div>
      <button className="btn-primary mt-4 w-full sm:w-auto" disabled={isSubmitting}>{isSubmitting ? 'Saving…' : 'Save changes'}</button>
    </form>
  );
}

const t = (name: string, label: string, type?: FieldDef['type'], hint?: string): FieldDef => ({ name, label, type, hint });

export function ContentForm() {
  const { data } = useQuery(() => api.content.get());
  return (
    <>
      <h1 className="mb-2 text-2xl font-bold">Website content</h1>
      <p className="mb-5 text-sm">Individual services are edited on the <Link className="text-electric underline" href="/admin/services">Services page</Link>. Phone, address and company name are in <Link className="text-electric underline" href="/admin/settings">Settings</Link>.</p>
      {!data ? <Spinner /> : (
        <SingletonForm values={data} schema={contentSchema} save={(v) => api.content.update(v as typeof data)} groups={{
          Hero: [t('heroHeading', 'Heading'), t('heroDescription', 'Description', 'textarea'), t('heroVideo', 'Background video', 'video', 'Remove to show the image only.'), t('heroImage', 'Fallback image', 'image')],
          About: [t('aboutTitle', 'Title'), t('aboutBody', 'About text', 'textarea'), t('aboutImage', 'Image', 'image'), t('mission', 'Mission', 'textarea'), t('vision', 'Vision', 'textarea')],
          'Services & CTA': [t('servicesHeading', 'Services heading'), t('servicesIntro', 'Services introduction', 'textarea'), t('ctaHeading', 'Call-to-action heading'), t('ctaText', 'Call-to-action text', 'textarea')],
          'Social & Footer': [t('facebookName', 'Facebook page name'), t('facebookUrl', 'Facebook link'), t('instagramUrl', 'Instagram link'), t('footerText', 'Footer text', 'textarea')],
          SEO: [t('seoTitle', 'Page title'), t('seoDescription', 'Meta description', 'textarea', 'Applied to search engines once the backend supplies metadata at build time.')],
        }} />
      )}
    </>
  );
}

export function BrandingForm() {
  const { data } = useQuery(() => api.branding.get());
  return (
    <>
      <h1 className="mb-5 text-2xl font-bold">Settings</h1>
      {!data ? <Spinner /> : (
        <SingletonForm values={data} schema={brandingSchema} save={(v) => api.branding.update(v as typeof data)} groups={{
          Branding: [t('logo', 'Logo', 'image', 'Empty uses the official supplied logo.'), t('favicon', 'Favicon', 'image'), t('primary', 'Primary colour', 'color'), t('secondary', 'Secondary colour', 'color'), t('accent', 'Accent colour', 'color')],
          Company: [t('companyName', 'Company name'), t('shortName', 'Short name')],
          Contact: [t('phone', 'Phone'), t('whatsapp', 'WhatsApp'), t('email', 'Email'), t('address', 'Office address', 'textarea')],
        }} />
      )}
    </>
  );
}
