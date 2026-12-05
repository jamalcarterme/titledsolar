'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';
import { Field } from '@/components/ui';
import { env } from '@/config/env';
import { loginSchema } from '@/lib/schemas';
import { useAuth } from '@/store/auth';

export default function LoginPage() {
  const router = useRouter();
  const login = useAuth((s) => s.login);
  const session = useAuth((s) => s.session);
  const [error, setError] = useState('');
  useEffect(() => { if (session) router.replace('/admin/dashboard'); }, [session, router]);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof loginSchema>>({ resolver: zodResolver(loginSchema), defaultValues: { email: '', password: '' } });
  const submit = handleSubmit(async ({ email, password }) => {
    try { setError(''); await login(email, password); router.replace('/admin/dashboard'); }
    catch (e) { setError(e instanceof Error ? e.message : 'Login failed'); }
  });
  return (
    <main className="flex min-h-screen items-center justify-center bg-midnight p-5">
      <form onSubmit={submit} noValidate className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo.png" alt="Titled Solar" className="mx-auto w-32" />
        <h1 className="text-center text-xl font-bold">Admin sign in</h1>
        {env.useMocks && <p className="rounded-lg bg-sun/20 p-3 text-xs">Demo login, not real security: any valid email and a password of 8 or more characters will work. Do not use a real password.</p>}
        <Field label="Email" error={errors.email?.message}><input className="input" type="email" autoComplete="username" {...register('email')} /></Field>
        <Field label="Password" error={errors.password?.message}><input className="input" type="password" autoComplete="current-password" {...register('password')} /></Field>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button className="btn-primary w-full" disabled={isSubmitting}>{isSubmitting ? 'Signing in…' : 'Sign in'}</button>
        <Link href="/" className="block text-center text-sm text-electric">Back to website</Link>
      </form>
    </main>
  );
}
