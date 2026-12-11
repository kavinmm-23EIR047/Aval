import { redirect } from 'next/navigation';
import { getAdmin } from '@/lib/auth';
import { AdminLogin } from '@/components/admin/AdminLogin';
import { Wordmark } from '@/components/illustrations/Wordmark';
import { Figure } from '@/components/illustrations/Figures';

export const metadata = { title: 'Admin sign in', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function AdminLoginPage() {
  if (await getAdmin()) redirect('/admin');
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col items-center justify-center overflow-hidden bg-sandal px-16 py-10 lg:flex">
        <div className="w-full max-w-[min(440px,calc((100vh-11rem)*0.8))] pt-6"><div className="arch aspect-[10/13] overflow-hidden"><Figure look="anarkali" className="h-full w-full" /></div></div>
        <p className="mt-8 text-center font-display text-2xl text-green">Manage products, orders and offers for Aval.</p>
      </div>
      <div className="grid place-items-center px-5 py-12">
        <div className="w-full max-w-sm">
          <Wordmark size={52} immediate fast />
          <h1 className="t-h3 mt-8">Sign in to the admin panel</h1>
          <p className="mt-2 text-sm text-muted">Only staff accounts with admin access can sign in here.</p>
          <div className="mt-8"><AdminLogin /></div>
        </div>
      </div>
    </div>
  );
}
