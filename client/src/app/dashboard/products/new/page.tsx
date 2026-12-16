import Link from "next/link";
import type { Metadata } from "next";
import { ProductForm } from "../product-form";
import { createProductAction } from "../actions";

export const metadata: Metadata = { title: "New product" };

export default function NewProductPage() {
  return (
    <div className="mx-auto max-w-lg">
      <Link href="/dashboard/products" className="text-sm text-neutral-500 hover:text-neutral-800">
        ← Products
      </Link>
      <h1 className="mt-3 font-display text-[2rem] font-medium leading-tight text-ink">New product</h1>
      <p className="mt-1 text-sm text-neutral-500">Start with the basics. You’ll upload files and a cover on the next step.</p>
      <div className="mt-6 rounded-[1.75rem] border border-sand bg-paper p-5 sm:p-6">
        <ProductForm action={createProductAction} submitLabel="Continue" pendingLabel="Creating…" />
      </div>
    </div>
  );
}
