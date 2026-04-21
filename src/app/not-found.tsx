import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-6 py-24 text-center">
      <div className="text-7xl font-bold tracking-tight text-[var(--accent)]">
        404
      </div>
      <h1 className="mt-4 text-2xl font-semibold">Not found</h1>
      <p className="mt-2 text-[var(--muted)]">
        The day or topic you are looking for does not exist yet.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-lg bg-[var(--accent)] text-white px-5 py-2.5 text-sm font-medium hover:opacity-90 transition"
      >
        Back to home
      </Link>
    </div>
  );
}
