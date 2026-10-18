'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const profileSchema = z.object({
  name: z.string().min(2, 'Full name is required.'),
  email: z.string().email('Enter a valid email address.'),
  phone: z.string().min(7, 'Enter a valid phone number.'),
  company: z.string().min(1, 'Company name is required.'),
  address: z.string().min(2, 'Address is required.'),
});

const passwordSchema = z
  .object({
    current: z.string().min(1, 'Enter your current password.'),
    next: z.string().min(6, 'New password must be at least 6 characters.'),
    confirm: z.string(),
  })
  .refine((d) => d.next === d.confirm, {
    message: 'Passwords do not match.',
    path: ['confirm'],
  });

export default function DashboardSettingsPage() {
  const [profile, setProfile] = useState({
    name: 'Joseph Mwakalinga',
    email: 'joseph@mwaenterprises.co.tz',
    phone: '+255 754 000 111',
    company: 'Mwa Enterprises Ltd',
    address: 'Nyerere Road, Dar es Salaam',
  });
  const [profileErrors, setProfileErrors] = useState<Record<string, string>>({});
  const [savingProfile, setSavingProfile] = useState(false);

  const [pw, setPw] = useState({ current: '', next: '', confirm: '' });
  const [pwErrors, setPwErrors] = useState<Record<string, string>>({});
  const [savingPw, setSavingPw] = useState(false);

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    const result = profileSchema.safeParse(profile);
    if (!result.success) {
      const errs: Record<string, string> = {};
      for (const i of result.error.issues) errs[i.path[0] as string] = i.message;
      setProfileErrors(errs);
      return;
    }
    setProfileErrors({});
    setSavingProfile(true);
    await new Promise((r) => setTimeout(r, 900));
    setSavingProfile(false);
    toast.success('Profile updated');
  }

  async function savePassword(e: React.FormEvent) {
    e.preventDefault();
    const result = passwordSchema.safeParse(pw);
    if (!result.success) {
      const errs: Record<string, string> = {};
      for (const i of result.error.issues) errs[i.path[0] as string] = i.message;
      setPwErrors(errs);
      return;
    }
    setPwErrors({});
    setSavingPw(true);
    await new Promise((r) => setTimeout(r, 900));
    setSavingPw(false);
    toast.success('Password changed');
    setPw({ current: '', next: '', confirm: '' });
  }

  function pField(key: keyof typeof profile, label: string, type = 'text') {
    return (
      <div>
        <Label htmlFor={`p-${key}`}>{label}</Label>
        <Input
          id={`p-${key}`}
          type={type}
          value={profile[key]}
          onChange={(e) => setProfile((p) => ({ ...p, [key]: e.target.value }))}
          className="mt-1.5"
        />
        {profileErrors[key] && <p className="mt-1 text-sm text-destructive">{profileErrors[key]}</p>}
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage your profile and security.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={saveProfile} noValidate className="grid gap-5 sm:grid-cols-2">
            {pField('name', 'Full name')}
            {pField('email', 'Email', 'email')}
            {pField('phone', 'Phone')}
            {pField('company', 'Company')}
            <div className="sm:col-span-2">{pField('address', 'Address')}</div>
            <div className="sm:col-span-2">
              <Button type="submit" disabled={savingProfile} className="bg-brand-orange text-white hover:bg-brand-orange-500">
                {savingProfile && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />}
                Save changes
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Change password</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={savePassword} noValidate className="grid max-w-md gap-5">
            <div>
              <Label htmlFor="pw-current">Current password</Label>
              <Input
                id="pw-current"
                type="password"
                value={pw.current}
                onChange={(e) => setPw((p) => ({ ...p, current: e.target.value }))}
                className="mt-1.5"
              />
              {pwErrors.current && <p className="mt-1 text-sm text-destructive">{pwErrors.current}</p>}
            </div>
            <div>
              <Label htmlFor="pw-next">New password</Label>
              <Input
                id="pw-next"
                type="password"
                value={pw.next}
                onChange={(e) => setPw((p) => ({ ...p, next: e.target.value }))}
                className="mt-1.5"
              />
              {pwErrors.next && <p className="mt-1 text-sm text-destructive">{pwErrors.next}</p>}
            </div>
            <div>
              <Label htmlFor="pw-confirm">Confirm new password</Label>
              <Input
                id="pw-confirm"
                type="password"
                value={pw.confirm}
                onChange={(e) => setPw((p) => ({ ...p, confirm: e.target.value }))}
                className="mt-1.5"
              />
              {pwErrors.confirm && <p className="mt-1 text-sm text-destructive">{pwErrors.confirm}</p>}
            </div>
            <Button type="submit" disabled={savingPw} className="w-fit bg-navy text-white hover:bg-navy-600">
              {savingPw && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />}
              Update password
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
