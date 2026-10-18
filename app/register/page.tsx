import type { Metadata } from 'next';
import { AuthShell } from '@/components/layout/auth-shell';
import { RegisterForm } from '@/components/forms/auth-forms';

export const metadata: Metadata = {
  title: 'Create Account',
  description: 'Create a CargoLink account to request quotes and manage your shipments online.',
};

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Track shipments, request quotes and manage invoices — all in one place."
    >
      <RegisterForm />
    </AuthShell>
  );
}
