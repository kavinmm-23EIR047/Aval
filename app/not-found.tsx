import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <p className="text-[clamp(5rem,14vw,9rem)] font-semibold leading-none text-sandal" aria-hidden>404</p>
      <h1 className="t-h2 -mt-6 text-ink">Page not found</h1>
      <p className="t-lead mt-4 max-w-md">This page is unavailable or has moved.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <Link href="/shop" className="btn">Shop collection</Link>
        <Link href="/" className="btn btn-ghost">Home</Link>
      </div>
    </div>
  );
}
