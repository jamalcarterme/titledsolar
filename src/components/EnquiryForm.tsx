'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { MessageCircle, Send } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { env } from '@/config/env';
import { useSite } from '@/hooks/useSite';
import { waLink } from '@/lib/format';
import { enquirySchema, type EnquiryInput } from '@/lib/schemas';
import { api } from '@/services';
import { useToast } from '@/store/toast';
import { Field } from './ui';

export function EnquiryForm({ type = 'contact', subject = '' }: { type?: 'contact' | 'quote'; subject?: string }) {
  const { branding } = useSite();
  const toast = useToast((s) => s.push);
  const [sent, setSent] = useState<EnquiryInput | null>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema), defaultValues: { name: '', phone: '', email: '', subject, body: '' },
  });

  const submit = handleSubmit(async (values) => {
    try {
      await api.messages.create({ ...values, type, status: 'new' });
      setSent(values);
      reset();
    } catch (e) { toast(e instanceof Error ? e.message : 'Could not send', 'error'); }
  });

  if (sent) {
    const text = `Hello Titled Solar. ${sent.subject}\n\n${sent.body}\n\n${sent.name}, ${sent.phone}`;
    return (
      <div role="status" className="rounded-xl bg-soft p-6">
        {/* Without a backend nothing reaches the company, so say so. */}
        <h3 className="mb-2 text-lg font-semibold">{env.useMocks ? 'One more step to reach us' : 'Thank you, your message was sent'}</h3>
        <p className="mb-4 text-sm">{env.useMocks ? 'Online delivery is not connected yet. Send your message on WhatsApp so we receive it.' : 'We will get back to you.'}</p>
        <div className="flex flex-wrap gap-2">
          <a className="btn-primary" href={waLink(branding.whatsapp, text)} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" /> Send on WhatsApp</a>
          <button className="btn-outline" onClick={() => setSent(null)}>Write another</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <Field label="Full name" error={errors.name?.message}><input className="input" autoComplete="name" {...register('name')} /></Field>
      <Field label="Phone" error={errors.phone?.message}><input className="input" type="tel" autoComplete="tel" {...register('phone')} /></Field>
      <Field label="Email (optional)" error={errors.email?.message}><input className="input" type="email" autoComplete="email" {...register('email')} /></Field>
      <Field label="Subject" error={errors.subject?.message}><input className="input" {...register('subject')} /></Field>
      <div className="sm:col-span-2"><Field label="Message" error={errors.body?.message}><textarea rows={4} className="input" {...register('body')} /></Field></div>
      <div className="sm:col-span-2">
        <button className="btn-primary w-full sm:w-auto" disabled={isSubmitting}><Send className="h-4 w-4" /> {isSubmitting ? 'Sending…' : type === 'quote' ? 'Request quote' : 'Send message'}</button>
      </div>
    </form>
  );
}
