import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand">Mindvill</p>
      <h1 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
        Sell your ebooks, courses and templates. Get paid in minutes.
      </h1>
      <p className="mt-4 max-w-xl text-base text-neutral-600">
        Set up your store in minutes and get paid straight to your bank account. Real people answer support.
      </p>
      <div className="mt-8 flex w-full max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
        <Link
          href="/signup"
          className="inline-flex h-11 items-center justify-center rounded-lg bg-brand px-6 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          Start selling for free
        </Link>
        <Link
          href="/login"
          className="inline-flex h-11 items-center justify-center rounded-lg border border-neutral-300 px-6 text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
        >
          Log in
        </Link>
      </div>
    </main>
  );
}
