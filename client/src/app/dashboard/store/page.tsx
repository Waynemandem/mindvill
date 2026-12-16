import { Suspense } from "react";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { apiFetch, type Store } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";
import { StoreForm } from "./store-form";
import { updateStoreAction } from "./actions";

export const metadata: Metadata = { title: "Store settings" };

export default function StoreSettingsPage() {
  return (
    <div className="mx-auto max-w-lg">
      <h1 className=" font-display text-[2rem] font-medium leading-tight text-ink">Store settings</h1>
      <div className="mt-6 rounded-[1.75rem] border border-sand bg-paper p-5 sm:p-6">
        <Suspense fallback={<div className="h-80 animate-pulse rounded-lg bg-neutral-100" />}>
          <EditStoreForm />
        </Suspense>
      </div>
    </div>
  );
}

async function EditStoreForm() {
  await getCurrentUser();
  const { store } = await apiFetch<{ store: Store | null }>("/stores/me");
  if (!store) redirect("/dashboard/store/new");
  return (
    <StoreForm
      action={updateStoreAction}
      initial={{ name: store.name, slug: store.slug, bio: store.bio }}
      submitLabel="Save changes"
      pendingLabel="Saving…"
    />
  );
}
