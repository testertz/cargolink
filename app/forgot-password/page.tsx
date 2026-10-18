import type { Metadata } from 'next';
import { AuthShell } from '@/components/layout/auth-shell';
import { ForgotPasswordForm } from '@/components/forms/auth-forms';

export const metadata: Metadata = {
  title: 'Forgot Password',
  description: 'Reset your CargoLink account password.',
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Forgot your password?"
      subtitle="Enter your email and we'll send you a reset link."
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
