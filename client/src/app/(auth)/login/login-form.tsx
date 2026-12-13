"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { signInWithPassword, sendMagicLink, type FormState } from "../actions";
import { Field } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";

export function LoginForm({ next, initialError }: { next: string; initialError?: string | undefined }) {
  const [mode, setMode] = useState<"password" | "magic-link">("password");
  const [passwordState, passwordAction] = useActionState<FormState, FormData>(signInWithPassword, {});
  const [linkState, linkAction] = useActionState<FormState, FormData>(sendMagicLink, {});
  const state = mode === "password" ? passwordState : linkState;
  // The ?error from the URL (e.g. an expired link) shows until the user submits a form
  const submitted = Boolean(passwordState.values || linkState.values);
  const error = state.error ?? (submitted ? undefined : initialError);

  return (
    <div className="space-y-4">
      <div role="tablist" aria-label="Login method" className="grid grid-cols-2 rounded-lg bg-neutral-100 p-1 text-sm">
        {(["password", "magic-link"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => setMode(m)}
            className={`rounded-md py-2 font-medium transition-colors ${
              mode === m ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-500 hover:text-neutral-800"
            }`}
          >
            {m === "password" ? "Password" : "Email me a link"}
          </button>
        ))}
      </div>

      {error && <Alert>{error}</Alert>}

      {mode === "password" ? (
        <form action={passwordAction} className="space-y-4" noValidate>
          <input type="hidden" name="next" value={next} />
          <Field
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            defaultValue={passwordState.values?.email}
            errors={passwordState.fieldErrors?.email}
          />
          <div className="space-y-1.5">
            <Field
              label="Password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              errors={passwordState.fieldErrors?.password}
            />
            <div className="text-right">
              <Link href="/forgot-password" className="text-xs font-medium text-brand hover:underline">
                Forgot password?
              </Link>
            </div>
          </div>
          <SubmitButton pendingText="Logging in…">Log in</SubmitButton>
        </form>
      ) : (
        <form action={linkAction} className="space-y-4" noValidate>
          <input type="hidden" name="next" value={next} />
          <Field
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            defaultValue={linkState.values?.email}
            errors={linkState.fieldErrors?.email}
            hint="We'll email you a link that logs you in. No password needed."
          />
          <SubmitButton pendingText="Sending link…">Send login link</SubmitButton>
        </form>
      )}
    </div>
  );
}
