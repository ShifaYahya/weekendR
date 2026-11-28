import Link from "next/link";
export default function NotFound() {
  return (
    <div className="container py-24 text-center grid place-items-center gap-4">
      <p className="font-display font-extrabold text-7xl text-pink">404</p>
      <h1 className="font-display font-extrabold text-3xl">This page wandered off</h1>
      <p className="text-muted max-w-md">The event may have ended or moved. Here's what's on today instead.</p>
      <Link href="/explore?when=today" className="btn-primary">What's on today</Link>
    </div>
  );
}
