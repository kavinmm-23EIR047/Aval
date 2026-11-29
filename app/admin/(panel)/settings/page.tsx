import { getSettings } from '@/lib/store';
import { getAdmin } from '@/lib/auth';
import { SettingsForm, PasswordForm } from '@/components/admin/SettingsForm';

export default async function SettingsAdmin() {
  const [s, admin] = await Promise.all([getSettings(), getAdmin()]);
  return (
    <div className="mx-auto max-w-4xl">
      <p className="eyebrow">Store</p>
      <h1 className="mt-1 text-5xl text-leaf">Settings</h1>
      <SettingsForm initial={s} />
      <PasswordForm email={admin!.email} />
    </div>
  );
}
