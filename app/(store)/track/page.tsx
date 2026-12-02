import { TrackForm } from '@/components/store/TrackForm';
import { PageHeader } from '@/components/store/PageHeader';

export const metadata = { title: 'Track your order' };

export default function TrackPage() {
  return (
    <>
      <PageHeader title="Track your order" intro="Enter your order number and checkout email." crumbs={[{ href: '/track', label: 'Track order' }]} />
      <div className="container-x max-w-xl py-14"><TrackForm /></div>
    </>
  );
}
