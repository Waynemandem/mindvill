// Public store pages (mindvill.com/<store>) aren't built yet. Until they are, the dashboard
// shows the share kit but keeps it locked, so sellers never send buyers to a page that 404s.
// Flip this to true in the PR that ships store pages.
export const STORE_PAGES_LIVE = false;

export function siteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "https://mindvill.com").replace(/\/+$/, "");
}

/** Full public link to a store, e.g. https://mindvill.com/ada-books */
export function storeUrl(slug: string): string {
  return `${siteUrl()}/${slug}`;
}
