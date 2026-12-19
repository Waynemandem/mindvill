import type { Metadata } from "next";
import Link from "next/link";
import { ChartIcon } from "@/components/dashboard/icons";

export const metadata: Metadata = { title: "Sales" };

export default function SalesPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-[2.4rem] font-medium leading-none tracking-tight sm:text-5xl">Sales</h1>
      <section className="rounded-[1.75rem] border border-sand bg-paper p-7 sm:p-10">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-accent-light">
          <ChartIcon width={24} height={24} />
        </span>
        <h2 className="font-display mt-5 max-w-lg text-2xl font-medium leading-tight sm:text-3xl">Every order will show up here, the moment it’s paid.</h2>
        <p className="mt-3 max-w-xl text-dust">
          Who bought, what they paid, and whether their download went through. Checkout is the next big thing we’re
          building. Until then, get your products ready so they’re live on day one.
        </p>
        <Link
          href="/dashboard/products"
          className="mt-6 inline-flex h-11 items-center rounded-full bg-forest px-5 text-sm font-semibold text-cream hover:bg-forest-soft"
        >
          Go to products
        </Link>
      </section>
    </div>
  );
}
