import type { ProductStatus } from "@/lib/api";

export function StatusBadge({ status }: { status: ProductStatus }) {
  const styles =
    status === "published" ? "bg-green-50 text-green-700" : status === "draft" ? "bg-amber-50 text-amber-700" : "bg-neutral-100 text-neutral-600";
  return <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium capitalize ${styles}`}>{status}</span>;
}
