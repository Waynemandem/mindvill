import type { Metadata } from "next";
import { WalletIcon } from "@/components/dashboard/icons";
import { Amount, HideAmountsToggle } from "@/components/dashboard/amounts";

export const metadata: Metadata = { title: "Payouts" };

const PLAN = [
  { title: "Add your bank account", body: "Any Nigerian bank. We check the account name matches yours before the first payout." },
  { title: "Sell", body: "Each sale shows up in your balance as soon as the buyer’s payment clears." },
  { title: "Get paid", body: "Money goes to your account automatically. You’ll see when each payout was sent, to which account, and the reference." },
];

export default function PayoutsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-[2.4rem] font-medium leading-none tracking-tight sm:text-5xl">Payouts</h1>
        <HideAmountsToggle />
      </div>

      <section className="relative overflow-hidden rounded-[1.75rem] bg-forest p-7 text-cream sm:p-9">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-accent-light">Available balance</p>
        <p className="font-display mt-3 text-5xl font-medium leading-none sm:text-6xl">
          <Amount kobo={0} zero="₦0.00" />
        </p>
        <p className="mt-4 max-w-md text-sm text-cream/70">Payouts start with checkout. Nothing is held back from you here, there’s just nothing to pay out yet.</p>
        <WalletIcon aria-hidden="true" width={180} height={180} strokeWidth={0.6} className="pointer-events-none absolute -bottom-8 -right-6 text-cream/10" />
      </section>

      <section className="rounded-[1.75rem] border border-sand bg-paper p-7 sm:p-9">
        <h2 className="font-display text-2xl font-medium">How payouts will work</h2>
        <ol className="mt-6 grid gap-6 sm:grid-cols-3">
          {PLAN.map((step, i) => (
            <li key={step.title}>
              <span className="font-display text-4xl font-medium text-accent">0{i + 1}</span>
              <p className="mt-2 font-semibold">{step.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-dust">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
