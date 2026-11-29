import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <p className="font-tamil text-[clamp(6rem,18vw,12rem)] font-semibold leading-none text-sandal" aria-hidden>அவள்</p>
      <h1 className="t-h2 -mt-6 text-green">This page doesn’t exist</h1>
      <p className="t-lead mt-4 max-w-md">The link may be old, or the piece may have sold out and been removed.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <Link href="/shop" className="btn">Browse the boutique</Link>
        <Link href="/" className="btn btn-ghost">Go to home page</Link>
      </div>
    </div>
  );
}
