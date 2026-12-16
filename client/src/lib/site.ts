// Public store pages (mindvill.com/<store>) are live, so the share kit is unlocked.
// Set to false to lock sharing again (e.g. during maintenance) without removing the UI.
export const STORE_PAGES_LIVE = true;

export function siteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "https://mindvill.com").replace(/\/+$/, "");
}

/** Full public link to a store, e.g. https://mindvill.com/ada-books */
export function storeUrl(slug: string): string {
  return `${siteUrl()}/${slug}`;
}
