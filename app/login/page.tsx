import type { Metadata } from 'next';
import { AuthShell } from '@/components/layout/auth-shell';
import { LoginForm } from '@/components/forms/auth-forms';

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'Sign in to your CargoLink client dashboard to track shipments, quotes and invoices.',
};

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to manage your shipments, quotes and invoices."
    >
      <LoginForm />
    </AuthShell>
  );
}
