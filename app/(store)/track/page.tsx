import { TrackForm } from '@/components/store/TrackForm';
import { PageHeader } from '@/components/store/PageHeader';
import { NOINDEX_ROBOTS } from '@/lib/seo';

export const metadata = { title: 'Track your order', robots: NOINDEX_ROBOTS };

export default function TrackPage() {
  return (
    <>
      <PageHeader title="Track your order" intro="Enter the order number from your confirmation page or email, and the email you used at checkout." crumbs={[{ href: '/track', label: 'Track order' }]} />
      <div className="container-x max-w-xl py-14"><TrackForm /></div>
    </>
  );
}
