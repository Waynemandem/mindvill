import { Suspense } from "react";
import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import { apiFetch, ApiError, type Profile } from "@/lib/api";
import { Alert } from "@/components/ui/alert";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <Dashboard />
    </Suspense>
  );
}

async function Dashboard() {
  await getCurrentUser(); // verifies the session; redirects to /login if there is none

  let profile: Profile;
  try {
    ({ profile } = await apiFetch<{ profile: Profile }>("/me"));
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

  const firstName = profile.fullName?.trim().split(/\s+/)[0];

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

      <section className="rounded-2xl border border-dashed border-neutral-300 bg-white p-5">
        <h2 className="text-sm font-semibold text-neutral-900">Next: create your store</h2>
        <p className="mt-1 text-sm text-neutral-500">Coming soon. Pick a name and link, then add your first product.</p>
      </section>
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
