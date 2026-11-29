import { redirect } from 'next/navigation';
import { getAdmin } from '@/lib/auth';
import { Sidebar } from '@/components/admin/Sidebar';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin', robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await getAdmin();
  if (!admin) redirect('/admin/login');
  return (
    <div className="min-h-screen lg:flex">
      <Sidebar name={admin.name} />
      <main className="min-w-0 flex-1 px-4 py-8 md:px-10">{children}</main>
    </div>
  );
}
