'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { z } from 'zod';
import { toast } from 'sonner';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { loginSchema, registerSchema, forgotPasswordSchema } from '@/lib/schemas';

function AuthField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  error,
  autoComplete,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5"
      />
      {error && <p className="mt-1 text-sm text-destructive">{error}</p>}
    </div>
  );
}

function PasswordField({
  id,
  label,
  value,
  onChange,
  error,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  autoComplete?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <div className="relative mt-1.5">
        <Input
          id={id}
          type={show ? 'text' : 'password'}
          value={value}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          className="pr-10"
        />
        <button
          type="button"
          aria-label={show ? 'Hide password' : 'Show password'}
          onClick={() => setShow(!show)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
        >
          {show ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
        </button>
      </div>
      {error && <p className="mt-1 text-sm text-destructive">{error}</p>}
    </div>
  );
}

function extractErrors(err: z.ZodError): Record<string, string> {
  const errs: Record<string, string> = {};
  for (const issue of err.issues) errs[issue.path[0] as string] = issue.message;
  return errs;
}

export function LoginForm() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = loginSchema.safeParse(form);
    if (!result.success) {
      setErrors(extractErrors(result.error));
      return;
    }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    toast.success('Welcome back! (Demo sign-in)');
    router.push('/dashboard');
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <AuthField
        id="l-email"
        label="Email"
        type="email"
        autoComplete="email"
        value={form.email}
        onChange={(v) => setForm((f) => ({ ...f, email: v }))}
        error={errors.email}
      />
      <PasswordField
        id="l-password"
        label="Password"
        autoComplete="current-password"
        value={form.password}
        onChange={(v) => setForm((f) => ({ ...f, password: v }))}
        error={errors.password}
      />
      <div className="flex items-center justify-between text-sm">
        <Link href="/forgot-password" className="text-brand-orange hover:underline">
          Forgot password?
        </Link>
      </div>
      <Button type="submit" disabled={loading} className="w-full bg-brand-orange text-white hover:bg-brand-orange-500">
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden /> Signing in...
          </>
        ) : (
          'Sign In'
        )}
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{' '}
        <Link href="/register" className="font-medium text-brand-orange hover:underline">
          Create one
        </Link>
      </p>
    </form>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', company: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = registerSchema.safeParse(form);
    if (!result.success) {
      setErrors(extractErrors(result.error));
      return;
    }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1100));
    setLoading(false);
    toast.success('Account created! (Demo registration)');
    router.push('/dashboard');
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <AuthField id="r-name" label="Full name" autoComplete="name" value={form.name} onChange={(v) => setForm((f) => ({ ...f, name: v }))} error={errors.name} />
      <AuthField id="r-email" label="Email" type="email" autoComplete="email" value={form.email} onChange={(v) => setForm((f) => ({ ...f, email: v }))} error={errors.email} />
      <AuthField id="r-company" label="Company" autoComplete="organization" value={form.company} onChange={(v) => setForm((f) => ({ ...f, company: v }))} error={errors.company} />
      <PasswordField id="r-password" label="Password" autoComplete="new-password" value={form.password} onChange={(v) => setForm((f) => ({ ...f, password: v }))} error={errors.password} />
      <PasswordField id="r-confirm" label="Confirm password" autoComplete="new-password" value={form.confirmPassword} onChange={(v) => setForm((f) => ({ ...f, confirmPassword: v }))} error={errors.confirmPassword} />
      <Button type="submit" disabled={loading} className="w-full bg-brand-orange text-white hover:bg-brand-orange-500">
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden /> Creating account...
          </>
        ) : (
          'Create Account'
        )}
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        Already registered?{' '}
        <Link href="/login" className="font-medium text-brand-orange hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}

export function ForgotPasswordForm() {
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = forgotPasswordSchema.safeParse({ email });
    if (!result.success) {
      setErrors(extractErrors(result.error));
      return;
    }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSent(true);
  }

  if (sent) {
    return (
      <div className="space-y-4 text-center">
        <h2 className="font-heading text-xl font-semibold">Check your inbox</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          If an account exists for <span className="font-medium text-foreground">{email}</span>,
          a password reset link is on its way. (Demo — no email is actually sent.)
        </p>
        <Button asChild variant="outline" className="w-full">
          <Link href="/login">Back to sign in</Link>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <AuthField id="f-email" label="Email" type="email" autoComplete="email" value={email} onChange={setEmail} error={errors.email} />
      <Button type="submit" disabled={loading} className="w-full bg-brand-orange text-white hover:bg-brand-orange-500">
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden /> Sending...
          </>
        ) : (
          'Send Reset Link'
        )}
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        Remembered it?{' '}
        <Link href="/login" className="font-medium text-brand-orange hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
