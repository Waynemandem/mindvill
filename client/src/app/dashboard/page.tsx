import { Suspense } from "react";
import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import Link from "next/link";
import { apiFetch, ApiError, type ProductSummary, type Profile, type Store } from "@/lib/api";
import { storeLink } from "@/lib/slug";
import { Alert } from "@/components/ui/alert";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage({ searchParams }: PageProps<"/dashboard">) {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <Dashboard searchParams={searchParams} />
    </Suspense>
  );
}

async function Dashboard({ searchParams }: Pick<PageProps<"/dashboard">, "searchParams">) {
  await getCurrentUser(); // verifies the session; redirects to /login if there is none

  let profile: Profile;
  let store: Store | null;
  try {
    [{ profile }, { store }] = await Promise.all([
      apiFetch<{ profile: Profile }>("/me"),
      apiFetch<{ store: Store | null }>("/stores/me"),
    ]);
  } catch (error) {
    const message =
      error instanceof ApiError && error.code === "api_unreachable"
        ? process.env.NODE_ENV === "development"
          ? "Couldn't reach the API. Is the server running? (cd server && npm run dev)"
          : "We couldn't load your account right now. Please refresh in a moment."
        : error instanceof ApiError
          ? error.message
          : "Something went wrong loading your account.";
    return <Alert>{message}</Alert>;
  }

  // Product counts are a nice-to-have on this page; don't fail the dashboard over them.
  const products = store
    ? await apiFetch<{ products: ProductSummary[] }>("/products").then((r) => r.products, () => null)
    : null;
  const live = products?.filter((p) => p.status === "published").length ?? 0;

  const firstName = profile.fullName?.trim().split(/\s+/)[0];
  const justCreated = (await searchParams).store === "created";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-neutral-900">Welcome, {firstName || "there"} 👋</h1>
        <p className="mt-1 text-sm text-neutral-500">Here’s where you’ll manage your store, products and payouts.</p>
      </div>

      <section className="rounded-2xl border border-neutral-200 bg-white p-5">
        <h2 className="text-sm font-semibold text-neutral-900">Your account</h2>
        <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-neutral-500">Name</dt>
            <dd className="font-medium text-neutral-900">{profile.fullName || "Not set"}</dd>
          </div>
          <div>
            <dt className="text-neutral-500">Email</dt>
            <dd className="break-all font-medium text-neutral-900">{profile.email}</dd>
          </div>
          <div>
            <dt className="text-neutral-500">Verification</dt>
            <dd className="font-medium capitalize text-neutral-900">{profile.kycStatus}</dd>
          </div>
        </dl>
      </section>

      {store ? (
        <section className="rounded-2xl border border-neutral-200 bg-white p-5">
          {justCreated && (
            <p className="mb-3 rounded-lg bg-green-50 px-3 py-2 text-sm text-green-800">🎉 Your store is ready.</p>
          )}
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-neutral-900">{store.name}</h2>
              <p className="mt-0.5 truncate text-sm text-brand">{storeLink(store.slug)}</p>
              {store.bio && <p className="mt-2 text-sm text-neutral-600">{store.bio}</p>}
            </div>
            <Link
              href="/dashboard/store"
              className="shrink-0 rounded-lg border border-neutral-300 px-3 py-1.5 text-sm font-medium text-neutral-800 hover:bg-neutral-50"
            >
              Edit
            </Link>
          </div>
          <div className="mt-4 flex items-center justify-between gap-4 border-t border-neutral-100 pt-4">
            <p className="text-sm text-neutral-600">
              {products === null
                ? "Your products"
                : products.length === 0
                  ? "No products yet. Add your first one to start selling."
                  : `${products.length} ${products.length === 1 ? "product" : "products"} · ${live} live`}
            </p>
            <Link
              href={products?.length === 0 ? "/dashboard/products/new" : "/dashboard/products"}
              className="shrink-0 rounded-lg bg-brand px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              {products?.length === 0 ? "Add product" : "Manage products"}
            </Link>
          </div>
        </section>
      ) : (
        <section className="rounded-2xl border border-dashed border-neutral-300 bg-white p-5">
          <h2 className="text-sm font-semibold text-neutral-900">Create your store</h2>
          <p className="mt-1 text-sm text-neutral-500">Pick a name and a link buyers will remember. Takes a minute.</p>
          <Link
            href="/dashboard/store/new"
            className="mt-4 inline-flex h-10 items-center rounded-lg bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            Create store
          </Link>
        </section>
      )}
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6" aria-hidden="true">
      <div className="h-8 w-64 animate-pulse rounded bg-neutral-200" />
      <div className="h-28 animate-pulse rounded-2xl bg-neutral-200" />
    </div>
  );
}
